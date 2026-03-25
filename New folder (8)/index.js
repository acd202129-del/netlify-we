// ================================================================
//  ⚡ Discord Bot + Premium Dashboard — index.js
// ================================================================
const path    = require('path');
const fs      = require('fs');
const chalk   = require('chalk');

// ── Bulletproof config load using __dirname ───────────────────
const CONFIG_PATH = path.join(__dirname, 'config', 'config.json');

if (!fs.existsSync(CONFIG_PATH)) {
  console.error(chalk.red('\n❌ config/config.json not found!'));
  console.error(chalk.yellow('   Make sure the config folder is inside: ' + __dirname));
  process.exit(1);
}

const config = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));

const { Client, GatewayIntentBits, Partials, Collection } = require('discord.js');
const express  = require('express');
const session  = require('express-session');

// ── Discord Client ────────────────────────────────────────────
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildModeration,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildInvites,
    GatewayIntentBits.GuildEmojisAndStickers,
    GatewayIntentBits.GuildPresences,
  ],
  partials: [Partials.Message, Partials.Channel, Partials.GuildMember, Partials.User],
});

client.commands  = new Collection();
client.cooldowns = new Collection();
client.config    = config;

// ── Load Handlers ─────────────────────────────────────────────
const handlersDir = path.join(__dirname, 'bot', 'handlers');
['commandHandler', 'eventHandler'].forEach(h => {
  require(path.join(handlersDir, h))(client);
});

// ── Express App ───────────────────────────────────────────────
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'website', 'views'));
app.use(express.static(path.join(__dirname, 'website', 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: config.website.secret || 'change-me-abc123',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 86400000 },
}));

// Inject client + config + view helpers into every request
app.use((req, res, next) => {
  req.client = client;
  req.config = config;

  res.locals.eventMeta = (event = '') => {
    const map = {
      JOIN:'✅,#22c55e', LEAVE:'👋,#ef4444', BAN:'🔨,#ef4444',
      UNBAN:'🔓,#22c55e', KICK:'👢,#f97316', TIMEOUT:'⏱️,#a855f7',
      WARN:'⚠️,#eab308', DELETE:'🗑️,#f97316', EDIT:'✏️,#3b82f6',
      BULK_DELETE:'🗑️,#f97316', VOICE_JOIN:'🔊,#22c55e',
      VOICE_LEAVE:'🔇,#ef4444', VOICE_MOVE:'↔️,#3b82f6',
      OPEN:'🎫,#22c55e', CLOSE:'🔒,#ef4444',
      CHANNEL_CREATE:'📢,#22c55e', CHANNEL_DELETE:'📢,#ef4444',
      ROLE_CREATE:'🏷️,#a855f7', ROLE_DELETE:'🏷️,#ef4444',
      BOOST:'🚀,#f472b6', NICKNAME:'✏️,#3b82f6',
      ROLE_ADD:'➕,#22c55e', ROLE_REMOVE:'➖,#ef4444',
      INVITE_CREATE:'📨,#22c55e', INVITE_DELETE:'📨,#ef4444',
      EMOJI_CREATE:'😀,#22c55e', EMOJI_DELETE:'😶,#ef4444',
    };
    const parts = (map[event.toUpperCase()] || '📋,#6b7280').split(',');
    return { icon: parts[0], color: parts[1] };
  };

  res.locals.timeAgo = (ts) => {
    const diff = Date.now() - new Date(ts).getTime();
    if (diff < 60000)    return 'just now';
    if (diff < 3600000)  return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return `${Math.floor(diff / 86400000)}d ago`;
  };

  next();
});

// ── Website Routes ────────────────────────────────────────────
app.use('/', require(path.join(__dirname, 'website', 'routes')));

// ── 404 handler ───────────────────────────────────────────────
app.use((req, res) => res.status(404).redirect('/'));

// ── Start ─────────────────────────────────────────────────────
const PORT = config.website.port || 3000;

client.login(config.bot.token)
  .then(() => console.log(chalk.green.bold(`\n  ⚡ Bot online as ${client.user?.tag}`)))
  .catch(err => {
    console.error(chalk.red('\n  ❌ Bot login failed:'), err.message);
    console.error(chalk.yellow('  → Check your bot token in config/config.json\n'));
  });

app.listen(PORT, () => {
  console.log(chalk.cyan.bold(`  🌐 Dashboard → http://localhost:${PORT}`));
  console.log(chalk.gray(`  📁 Project root: ${__dirname}\n`));
});

module.exports = { client };
