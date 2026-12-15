<div align="center">

# 👑 PRINCE BAILEYS

**Library ya WhatsApp Multi-Device inayodumishwa na PRINCE TECH**

[![Version](https://img.shields.io/badge/version-10.7.5-7c3aed?style=for-the-badge)](https://github.com/majidishaweji602-a11y/princebailey)
[![Node](https://img.shields.io/badge/Node.js-%3E%3D20-339933?style=for-the-badge)](https://nodejs.org)
[![Base](https://img.shields.io/badge/Base-Baileys%207.0.0--rc14-blue?style=for-the-badge)](https://github.com/WhiskeySockets/Baileys)

**Imejengwa kwa automation halali, uthabiti na utunzaji rahisi wa code.**

</div>

PRINCE BAILEYS ni fork ya library ya Baileys ya WhatsApp Multi-Device. Inahifadhi API ya msingi ya Baileys na kuongeza utilities za multimedia, interactive messages, chaguo za kuhifadhi session na mipangilio inayozingatia matumizi ya RAM.

> **Attribution:** Hii siyo implementation ya awali ya WhatsApp Web. Mradi wa WhiskeySockets/Baileys, RennZSync na wachangiaji wengine wanabaki na haki na leseni zao. Soma sehemu ya [Credits](README.md#credits) na [License](README.md#license) kwenye README ya Kiingereza.

## Mahitaji

- Node.js 20 au mpya zaidi.
- JavaScript ESM.
- Akaunti ya WhatsApp ya majaribio inapendekezwa wakati wa development.
- FFmpeg inaweza kuhitajika kwa baadhi ya kazi za kubadilisha media.

## Usakinishaji

```bash
npm install github:majidishaweji602-a11y/princebailey#prince/upgrade-v10.7.5
```

## Mfano wa kuanza

```js
import makeWASocket, {
  useMultiFileAuthState
} from 'princebailey';

const { state, saveCreds } = await useMultiFileAuthState('./prince-session');

const sock = makeWASocket({
  auth: state,
  syncFullHistory: false,
  enableRecentMessageCache: false
});

sock.ev.on('creds.update', saveCreds);

sock.ev.on('connection.update', ({ connection }) => {
  if (connection === 'open') {
    console.log('👑 PRINCE BAILEYS imeunganishwa');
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
      await sock.sendMessage(jid, {
        text: 'Pong! 👑 PRINCE BAILEYS'
      }, { quoted: msg });
    }
  }
});
```

## Vipengele

- Muunganisho wa WhatsApp Multi-Device kupitia msingi wa Baileys v7.
- QR na pairing-code flows zinazotolewa na implementation ya msingi.
- Utilities za picha, video na audio.
- Interactive messages, buttons, lists na carousel helpers.
- Authentication state ya mafaili na chaguo za SQLite kwenye mazingira yanayoungwa mkono.
- AnchorGuard ya kugundua ujumbe wenye muundo usio wa kawaida na kupunguza hatari ya crash.
- Chaguo za cache na mipangilio inayozingatia RAM.

Baadhi ya interactive message formats ni za ndani za WhatsApp na zinaweza kutofanya kazi kwenye kila client au version. Zijaribu kwenye akaunti ya majaribio kwanza.

## Tests

```bash
npm test
```

Kupita kwa unit tests hakumaanishi kila aina ya ujumbe au pairing itafanya kazi kwenye kila toleo la seva za WhatsApp. Fanya majaribio ya moja kwa moja kwa akaunti maalumu ya test kabla ya production.

## Matumizi salama

Tumia library hii kwa automation halali na yenye ridhaa. Haitoi ruhusa ya kuvunja akaunti, kukwepa enforcement ya WhatsApp, kuingia kwenye akaunti ya mtu mwingine au kutuma ujumbe wa matangazo bila ridhaa. Linda session files, pairing codes na API keys; usiziweke kwenye public repository.

## Leseni na credits

Soma README ya Kiingereza na mafaili ya leseni kwa maelezo kamili ya attribution na leseni za dependencies. Baadhi ya vipengele vya third-party vina leseni tofauti, ikiwemo GPL-licensed components. Usiondoe copyright au notices za wachangiaji wa awali.
