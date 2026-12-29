var Discord = require('discord.io');
var logger = require('winston');
var auth = require('./auth.json');
var express = require('express');
var WebSocket = require('ws');
var app = express();
var port = 40493;

// Configure logger settings
logger.remove(logger.transports.Console);
logger.add(logger.transports.Console, {
    colorize: true
});

logger.level = 'debug';

// discord.io 2.5.3 expects the ws 1.x message event, whose second argument says
// whether the data is binary (compressed). Newer ws dropped it, so add it back.
var emit = WebSocket.prototype.emit;
WebSocket.prototype.emit = function (event, data) {
    if (event === 'message') {
        return emit.call(this, event, data, { binary: typeof data !== 'string' });
    }
    return emit.apply(this, arguments);
};

// Initialize Discord Bot
var bot = new Discord.Client({
   token: auth.token,
   autorun: true
});

bot.on('ready', function (evt) {
    logger.info('Connected');
    logger.info('Logged in as: ');
    logger.info(bot.username + ' - (' + bot.id + ')');
});

bot.on('message', function (user, userID, channelID, message, evt) {
    // Our bot needs to know if it will execute a command
    // It will listen for messages that will start with `!`
    if (message.substring(0, 1) == '!') {
        var args = message.substring(1).split(' ');
        var cmd = args[0];
       
        args = args.splice(1);
        switch(cmd) {
            // !ping
            case 'ping':
                bot.sendMessage({
                    to: channelID,
                    message: 'Pong!'
                });
            break;
            // Just add any case commands if you want to..
         }
     }
});

app.listen(port);