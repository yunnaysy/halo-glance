const p = require('/tmp/pp/node_modules/puppeteer-core');
const css = `*{box-sizing:border-box}body{margin:0;width:1280px;height:720px;background:#F7F6F3;color:#1C1917;font:20px/1.5 "Instrument Sans",ui-sans-serif,system-ui,sans-serif;position:relative;overflow:hidden}
.bg i{position:absolute;border-radius:50%;filter:blur(70px);opacity:.55}
.bg i:nth-child(1){width:420px;height:420px;left:-100px;top:60px;background:#e5e7eb}
.bg i:nth-child(2){width:380px;height:380px;right:-80px;top:0;background:#dbe3ec}
.bg i:nth-child(3){width:420px;height:420px;left:40%;top:420px;background:#eceff3}
.wrap{position:relative;padding:64px 80px}
.pill{display:inline-block;font-size:14px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:6px 16px;border:1px solid rgba(28,25,23,.12);border-radius:999px;background:rgba(255,255,255,.7)}
h1{font-family:"Instrument Serif",Georgia,serif;font-weight:400;font-size:64px;line-height:1.05;letter-spacing:-.03em;margin:22px 0 18px}
h2{font-family:"Instrument Serif",Georgia,serif;font-weight:400;font-size:42px;letter-spacing:-.02em;margin:18px 0 22px}
p.l{font-size:24px;color:#44403c;max-width:920px;margin:0 0 10px}
.glass{background:rgba(255,255,255,.7);border:1px solid rgba(28,25,23,.1);border-radius:28px;box-shadow:0 18px 40px -24px rgba(28,25,23,.3);padding:26px 30px}
ul{margin:0;padding-left:26px}li{margin:10px 0;font-size:22px;color:#292524}
.cap{position:absolute;left:80px;right:80px;bottom:40px;font-size:20px;color:#57534e}`;
const wrap = (inner, cap) => `<style>${css}</style><link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;600&family=Instrument+Serif&display=swap" rel="stylesheet"><div class=bg><i></i><i></i><i></i></div><div class=wrap>${inner}</div>${cap?`<div class=cap>${cap}</div>`:''}`;
const cards = {
  '01-title': wrap(`<span class=pill>Heads Up · Even Realities · Messaging track</span><h1>Halo Glance</h1><p class=l>Telegram, at a glance.<br>An interactive messaging prototype for Even G2: one sample message, then a canned reply, skip, or queue move — without taking out your phone.</p>`),
  '02-why': wrap(`<span class=pill>The idea</span><h2>Read, then respond</h2><div class=glass><ul><li>Show one message on the 576×288 G2 canvas.</li><li>Confirm a canned reply locally, skip, or move it to the end of the queue.</li><li>Simple priority ordering: high first, then DMs, groups, channels.</li></ul></div>`),
  '03-honest': wrap(`<span class=pill>What this recording is</span><h2>A companion preview</h2><div class=glass><ul><li>This is a screen recording of halo-glance.vercel.app.</li><li>It uses the same state machine as the Even Hub glasses app.</li><li>It is not a recording from physical G2 glasses, and the inbox is sample data, not a live Telegram account.</li></ul></div>`),
  '04-limits': wrap(`<span class=pill>Limits of this first version</span><h2>What is not demonstrated</h2><div class=glass><ul><li>No physical G2 hardware test in this demo.</li><li>The official evenhub-simulator can be run locally against npm run dev.</li><li>Telegram pairing is future work. Confirming a reply does not reach Telegram.</li></ul></div>`),
  '05-end': wrap(`<span class=pill>Links</span><h1>Halo Glance</h1><p class=l><b>Live preview:</b> halo-glance.vercel.app</p><p class=l><b>Code:</b> github.com/yunnaysy/halo-glance (MIT)</p><p class=l style="color:#78716c;font-size:20px;margin-top:26px">Heads Up: Even Realities Hackathon · Messaging &amp; News</p>`),
};
(async () => {
  const b = await p.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--disable-gpu'] });
  const pg = await b.newPage();
  await pg.setViewport({ width: 1280, height: 720 });
  for (const [k, v] of Object.entries(cards)) {
    await pg.setContent(v, { waitUntil: 'domcontentloaded' });
    await new Promise((r) => setTimeout(r, 400));
    await pg.screenshot({ path: `work/card-${k}.png` });
  }
  await b.close();
})();
