import fs from 'fs';
import path from 'path';

const albums = [
  { name: 'Марийское блюдо кравец', url: 'https://disk.yandex.ru/a/cLJGvzMbAi0xFA', key: 'kravec' },
  { name: 'Марийское блюдо Ӱяча', url: 'https://disk.yandex.ru/a/XeKev9IGR_PHAA', key: 'uyacha' },
  { name: 'Марийское блюдо Коман мелна', url: 'https://disk.yandex.ru/a/ML3r4Ft02FveRg', key: 'koman_melna' },
  { name: 'Марийское блюдо салмамуно', url: 'https://disk.yandex.ru/a/THnTLo5HCOgpZg', key: 'salmamuno' },
  { name: 'Спектакль Ялысе кече (День в деревне)', url: 'https://disk.yandex.ru/a/TB3mr629THJ11Q', key: 'yalise_keche' },
  { name: 'Марийская вышивка', url: 'https://disk.yandex.ru/a/GsQe81qZQTsIRw', key: 'vishivka' },
  { name: 'Мастер-класс Марийские куклы без иголки', url: 'https://disk.yandex.ru/a/IfGq16oyJmnfWQ', key: 'kukly' },
  { name: 'День молодежи 2026', url: 'https://disk.yandex.ru/a/5Y3HHfxFLhmvUg', key: 'den_molodezhi' },
  { name: 'Крупные мероприятия (Лужники, ВДНХ)', url: 'https://disk.yandex.ru/a/nd7bWJB9YUoX7w', key: 'events_luzhniki_vdnh' },
  { name: 'Для газеты иммерсивный театр', url: 'https://disk.yandex.ru/a/gaQ9GIVWdlLb9w', key: 'gazeta_theatre' }
];

async function inspectAndDownload() {
  const catalog = {};

  for (const a of albums) {
    console.log(`\n=== Processing: ${a.name} (${a.key}) ===`);
    try {
      const res = await fetch(a.url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
        }
      });
      const html = await res.text();
      const m = html.match(/<script[^>]*type="application\/json"[^>]*>([\s\S]*?)<\/script>/);
      if (!m) {
        console.log(`No json in ${a.key}`);
        continue;
      }
      const data = JSON.parse(m[1]);
      const resources = data.resources || {};
      const files = Object.values(resources).filter(r => r.type === 'file' && r.meta?.mediatype === 'image');
      console.log(`Found ${files.length} images for ${a.name}`);

      const dir = path.join(process.cwd(), 'public', 'photos', a.key);
      fs.mkdirSync(dir, { recursive: true });

      catalog[a.key] = {
        title: a.name,
        albumUrl: a.url,
        items: []
      };

      // Select up to 4-8 best images per album
      // Sort by beauty or size or natural order
      const sorted = [...files].sort((x, y) => (y.beauty || 0) - (x.beauty || 0));
      const chosen = sorted.slice(0, 6);

      let idx = 1;
      for (const item of chosen) {
        // prefer lPreview or xxxlPreview for web optimization (much faster to download and display than 20MB originals)
        const downloadUrl = item.meta?.xxxlPreview || item.meta?.lPreview || item.meta?.defaultPreview || item.meta?.original;
        if (!downloadUrl) continue;

        const ext = item.meta?.ext || 'jpg';
        const filename = `${a.key}_${idx}.${ext}`;
        const filePath = path.join(dir, filename);
        const webPath = `/photos/${a.key}/${filename}`;

        console.log(`Downloading ${filename} (w: ${item.width}, h: ${item.height}, beauty: ${item.beauty})...`);
        try {
          const imgRes = await fetch(downloadUrl);
          if (imgRes.ok) {
            const buf = Buffer.from(await imgRes.arrayBuffer());
            fs.writeFileSync(filePath, buf);
            console.log(`Saved ${filename} (${Math.round(buf.length / 1024)} KB)`);
            catalog[a.key].items.push({
              id: item.id,
              name: item.name,
              webPath,
              width: item.width,
              height: item.height,
              beauty: item.beauty
            });
            idx++;
          } else {
            console.log(`Failed to download ${filename}: status ${imgRes.status}`);
          }
        } catch (dlErr) {
          console.error(`Error downloading ${filename}:`, dlErr.message);
        }
      }
    } catch (err) {
      console.error(`Failed ${a.key}:`, err.message);
    }
  }

  fs.writeFileSync('src/data-photos.json', JSON.stringify(catalog, null, 2));
  console.log('\n=== Finished! Saved src/data-photos.json ===');
}

inspectAndDownload();
