const fs = require('fs');

async function run() {
  const v1 = '7704200273719233800';
  const v2 = '7704492453633608966';

  for (const id of [v1, v2]) {
    try {
      const res = await fetch(`https://www.tiktok.com/player/v1/${id}`);
      const text = await res.text();
      fs.writeFileSync(`player_${id}.html`, text);
      const matches = text.match(/https:\/\/[^"'\s<>]+(?:tos-[^"'\s<>]+|cover[^"'\s<>]+|\.webp|\.jpeg|\.jpg)/gi);
      console.log(`ID ${id} matches:`, matches ? matches.slice(0, 3) : 'None');
    } catch (e) {
      console.error(e);
    }
  }
}
run();
