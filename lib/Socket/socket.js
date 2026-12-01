
const requestPairingCode = async (phoneNumber, customPairingCode) => {
    if (!ws || ws.readyState !== ws.OPEN) {
        throw new Error('WhatsApp connection is not open. Please connect first.');
    }

    const number = String(phoneNumber || '').replace(/\D/g, '');

    if (!/^[1-9]\d{7,14}$/.test(number)) {
        throw new Error('Invalid phone number. Use international format, e.g. 2557XXXXXXXX');
    }

    const pairingCode = customPairingCode
        ? String(customPairingCode).toUpperCase().trim()
        : bytesToCrockford(randomBytes(5));

    if (customPairingCode && !/^[A-Z0-9]{8}$/.test(pairingCode)) {
        throw new Error('Custom pairing code must be exactly 8 alphanumeric characters');
    }

    authState.creds.pairingCode = pairingCode;
    authState.creds.me = {
        id: jidEncode(number, 's.whatsapp.net'),
        name: '~'
    };

    ev.emit('creds.update', authState.creds);

    try {
        await sendNode({
            tag: 'iq',
            attrs: {
                to: S_WHATSAPP_NET,
                type: 'set',
                id: generateMessageTag(),
                xmlns: 'md'
            },
            content: [{
                tag: 'link_code_companion_reg',
                attrs: {
                    jid: authState.creds.me.id,
                    stage: 'companion_hello',
                    should_show_push_notification: 'true'
                },
                content: [
                    {
                        tag: 'link_code_pairing_wrapped_companion_ephemeral_pub',
                        attrs: {},
                        content: await generatePairingKey()
                    },
                    {
                        tag: 'companion_server_auth_key_pub',
                        attrs: {},
                        content: authState.creds.noiseKey.public
                    },
                    {
                        tag: 'companion_platform_id',
                        attrs: {},
                        content: getCompanionPlatformId(browser)
                    },
                    {
                        tag: 'companion_platform_display',
                        attrs: {},
                        content: `${browser[1]} (${browser[0]})`
                    },
                    {
                        tag: 'link_code_pairing_nonce',
                        attrs: {},
                        content: '0'
                    }
                ]
            }]
        });

        return pairingCode;
    } catch (error) {
        authState.creds.pairingCode = undefined;
        authState.creds.me = undefined;
        ev.emit('creds.update', authState.creds);

        throw new Error(`Pairing code request failed: ${error.message}`);
    }
};
