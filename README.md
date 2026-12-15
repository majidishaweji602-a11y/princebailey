<div align="center">

# 👑 PRINCE BAILEYS

**A PRINCE TECH-maintained WhatsApp Multi-Device library based on Baileys v7**

[![Version](https://img.shields.io/badge/version-10.7.5-7c3aed?style=for-the-badge)](https://github.com/majidishaweji602-a11y/princebailey)
[![Node](https://img.shields.io/badge/Node.js-%3E%3D20-339933?style=for-the-badge&logo=node.js)](https://nodejs.org)
[![Base](https://img.shields.io/badge/Base-Baileys%207.0.0--rc14-blue?style=for-the-badge)](https://github.com/WhiskeySockets/Baileys)
[![License](https://img.shields.io/badge/License-MIT%20(with%20dependency%20notices)-blue?style=for-the-badge)](LICENSE)

**Built for reliable, maintainable WhatsApp automation.**

</div>

PRINCE BAILEYS is a community-maintained fork of the Baileys WhatsApp Multi-Device library. It keeps the Baileys-compatible socket API while providing additional multimedia helpers, interactive-message utilities, storage options and conservative memory defaults.

> **Project identity and attribution:** PRINCE BAILEYS is a fork, not the original WhatsApp Web protocol implementation. The upstream Baileys project and all third-party contributors retain their respective copyrights and licenses. See [Credits](#credits) and [License](#license).

## ✨ Features

- **Baileys v7 foundation** — based on `@whiskeysockets/baileys` 7.0.0-rc14.
- **Multi-device connection** — QR and pairing-code flows supported by the underlying Baileys implementation.
- **Multimedia helpers** — optional image resizing, audio conversion, video thumbnails and media metadata utilities.
- **Interactive messages** — classic buttons and lists, plus experimental carousel, native-flow, Rich Menu and A2UI helpers.
- **View-once message wrappers** — optional View Once V2 and V2 Extension send options.
- **Storage choices** — multi-file authentication, SQLite authentication on supported Node versions, and optional stores.
- **Memory-conscious defaults** — full history sync and recent-message cache are disabled by default.
- **ESM package** — modern JavaScript module format.

Some advanced interactive message formats are WhatsApp-internal and may not render on every WhatsApp client or server version. Test experimental features with a test account before production use.

## 📋 Requirements

| Requirement | Version |
|---|---|
| Node.js | 20 or newer |
| Module format | ESM |
| WhatsApp account | A test account is recommended during development |

Optional native/media dependencies depend on the feature being used. FFmpeg may be required for media conversion and thumbnail extraction.

## 📦 Installation

Install the repository version:

```bash
npm install github:majidishaweji602-a11y/princebailey#prince/rebrand-v10.7.5
```

Or add it to your `package.json`:

```json
{
  "dependencies": {
    "princebailey": "github:majidishaweji602-a11y/princebailey#prince/rebrand-v10.7.5"
  }
}
```

Optional packages (install only when you use the related feature):

| Package | Purpose |
|---|---|
| `audio-decode` | Voice-note waveform support |
| `sharp` | Image resize and compression |
| `jimp` | Alternative image processing |
| `fluent-ffmpeg` | Audio/video conversion and thumbnails |
| `cache-manager` | Optional cache-backed store |
| `link-preview-js` | Link preview generation |

## 🚀 Quick start

```js
import makeWASocket, {
  useMultiFileAuthState,
  DisconnectReason
} from 'princebailey';

const { state, saveCreds } = await useMultiFileAuthState('./prince-session');

const sock = makeWASocket({
  auth: state,
  syncFullHistory: false,
  enableRecentMessageCache: false
});

sock.ev.on('creds.update', saveCreds);

sock.ev.on('connection.update', ({ connection, lastDisconnect }) => {
  if (connection === 'open') {
    console.log('👑 PRINCE BAILEYS connected');
  }

  if (connection === 'close') {
    console.log('PRINCE BAILEYS connection closed:', lastDisconnect?.error?.message);
  }
});

sock.ev.on('messages.upsert', async ({ messages, type }) => {
  if (type !== 'notify') return;

  for (const msg of messages) {
    if (!msg.message || msg.key.fromMe) continue;

    const jid = msg.key.remoteJid;
    const body =
      msg.message.conversation ||
      msg.message.extendedTextMessage?.text ||
      '';

    if (body.trim().toLowerCase() === '!ping') {
      await sock.sendMessage(jid, { text: 'Pong! 👑 PRINCE BAILEYS' }, { quoted: msg });
    }
  }
});
```

## 🖼️ Multimedia examples

### Send an image

```js
await sock.sendMessage(jid, {
  image: { url: './photo.jpg' },
  caption: 'Sent with PRINCE BAILEYS'
});
```

### Send a voice note

```js
await sock.sendMessage(jid, {
  audio: { url: './voice.ogg' },
  mimetype: 'audio/ogg; codecs=opus',
  ptt: true
});
```

### Convert media

```js
import {
  convertToWhatsAppVideo,
  convertToOpusAudio,
  probeMedia
} from 'princebailey';

const mp4 = await convertToWhatsAppVideo(videoBuffer);
const opus = await convertToOpusAudio(audioBuffer);
const metadata = await probeMedia(audioBuffer, 'audio/mpeg');
```

These helpers may require optional packages or system tools. Check the implementation and install only the dependencies required by your use case.

## 💬 Interactive messages

Classic buttons and lists are generally the safer compatibility choice:

```js
import {
  buildButtonsMessage,
  buildListMessage,
  sendClassicMessage
} from 'princebailey';

const buttons = buildButtonsMessage({
  text: 'Welcome to PRINCE',
  footer: 'PRINCE BAILEYS',
  buttons: [
    { buttonId: '.menu', buttonText: 'Menu' },
    { buttonId: '.owner', buttonText: 'Owner' }
  ]
});

await sendClassicMessage(sock, jid, buttons);
```

Other helpers include carousel/native-flow messages, Rich Menu and A2UI widgets. These rely on WhatsApp-internal formats and are experimental; availability can change without notice.

## 🔐 Authentication and storage

The library provides the authentication helpers available in its Baileys base, including `useMultiFileAuthState` and optional SQLite/cache-backed alternatives where supported.

- Keep session files and database credentials private.
- Never commit WhatsApp credentials, pairing codes, API keys or production session data.
- Use a dedicated test WhatsApp account when validating pairing and reconnect behavior.
- Back up authentication data securely; do not expose it through public web routes.

## 🧪 Testing

Run the repository tests:

```bash
npm test
```

Run tests on a disposable WhatsApp account before deploying changes. A passing unit-test suite does not guarantee that every WhatsApp message format will render or that every connection flow will work with the current WhatsApp servers.

## 🛡️ Responsible use

PRINCE BAILEYS is a protocol library for legitimate messaging automation. It does not provide a way to bypass WhatsApp restrictions, evade account enforcement, access another person's account, or send unsolicited bulk messages. Respect user consent, platform rules and applicable law.

## 🤝 Credits

- **WhiskeySockets/Baileys** — upstream Baileys project and core Multi-Device implementation.
- **libsignal** — Signal Protocol implementation used by the dependency stack.
- **RennZSync** — prior fork work and modifications incorporated into the codebase.
- **zapo-js**, **vansnowi/baileys**, **elaina-baileys** and other upstream contributors — see the relevant source files and original project history for specific contributions.

PRINCE TECH maintains this fork and is responsible only for changes made in this repository. Existing third-party notices and license terms remain applicable.

## 📄 License

The repository's own license is provided in [LICENSE](LICENSE). Dependencies and imported third-party components may have separate licenses, including GPL-licensed components. Review the applicable license files before redistributing binaries or modified packages.
