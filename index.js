const fs = require('fs');

const { Client, Intents } = require('discord.js-selfbot-v13');

const bots = JSON.parse(fs.readFileSync('./token.json', 'utf8'));

bots.forEach((config, index) => {

    if (!config.token || !config.channelId) return;

    const bot = new Client({

        intents: [

            Intents.FLAGS.GUILDS,

            Intents.FLAGS.GUILD_MESSAGES,

            Intents.FLAGS.GUILD_VOICE_STATES,

        ],

    });

    bot.once('ready', async () => {

        console.log(`[BOT ${index + 1}] Logged in as ${bot.user.tag}`);

        try {

            const channel = await bot.channels.fetch(config.channelId);

            if (!channel || channel.type !== 'GUILD_VOICE') {

                console.error(`[BOT ${index + 1}] Invalid or missing voice channel`);

                return;

            }

            const connection = await bot.voice.joinChannel(channel, {

                selfMute: config.mute,

                selfDeaf: config.deaf,

                selfVideo: false

            });

            console.log(`[BOT ${index + 1}] Joined voice channel`);

            if (config.stream && typeof connection.createStreamConnection === 'function') {

                await connection.createStreamConnection().catch(() => {

                    console.warn(`[BOT ${index + 1}] Failed to create stream connection`);

                });

                console.log(`[BOT ${index + 1}] Stream connection created`);

            }

        } catch (error) {

            console.error(`[BOT ${index + 1}] Failed to join channel: ${error.message}`);

        }

    });

    bot.login(config.token).catch((error) => {

        console.error(`[BOT ${index + 1}] Wa wld Lkhachba rah ma khdmach hda: ${error.message}`);

    });

});