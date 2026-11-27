const { record } = require('/tmp/record-frames.cjs');
(async () => {
  const n = await record({
    url: 'https://halo-glance.vercel.app/',
    outDir: 'work/frames',
    fps: 8,
    script: async (pg, cap, sleep) => {
      await cap('Live companion preview at halo-glance.vercel.app — same state machine as the glasses app');
      await sleep(3500);
      await pg.evaluate(() => document.querySelector('#preview')?.scrollIntoView({ behavior: 'instant', block: 'center' }));
      await sleep(800);
      await cap('Demo inbox, not a live Telegram account. First up: a high-priority direct message.');
      await sleep(3500);
      await cap('Reply opens canned lines. This is the write half of the loop.');
      const left = await pg.$('button[data-act="left"]');
      if (left) await left.click();
      await sleep(2800);
      await cap('Cycle options, then Send queues the reply and confirms it.');
      const mid = async () => pg.$('button[data-act="mid"]');
      const right = async () => pg.$('button[data-act="right"]');
      if (await mid()) await (await mid()).click();
      await sleep(900);
      if (await mid()) await (await mid()).click();
      await sleep(1200);
      if (await right()) await (await right()).click();
      await sleep(3200);
      await cap('After the confirmation, Glance advances to the next ranked message.');
      if (await mid()) await (await mid()).click();
      await sleep(2500);
      await cap('Next keeps the message in the queue. Later snoozes it to the end.');
      if (await mid()) await (await mid()).click();
      await sleep(1800);
      if (await right()) await (await right()).click();
      await sleep(2800);
      await pg.evaluate(() => document.querySelector('#build')?.scrollIntoView({ behavior: 'instant', block: 'center' }));
      await cap('The glasses UI is four Even Hub text containers on a 576×288 canvas, not a squeezed website.');
      await sleep(4000);
    },
  });
  console.log('frames', n);
})();
