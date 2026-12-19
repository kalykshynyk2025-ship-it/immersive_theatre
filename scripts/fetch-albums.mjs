import fs from 'fs';

const albums = [
  { name: 'Марийское блюдо кравец', url: 'https://disk.yandex.ru/a/cLJGvzMbAi0xFA', key: 'kravec' },
  { name: 'Марийское блюдо Ӱяча', url: 'https://disk.yandex.ru/a/XeKev9IGR_PHAA', key: 'uyacha' },
  { name: 'Марийское блюдо Коман мелна', url: 'https://disk.yandex.ru/a/ML3r4Ft02FveRg', key: 'koman_melna' },
  { name: 'Марийское блюдо салмамуно', url: 'https://disk.yandex.ru/a/THnTLo5HCOgpZg', key: 'salmamuno' },
  { name: 'Спектакль Ялысе кече (День в деревне)', url: 'https://disk.yandex.ru/a/TB3mr629THJ11Q', key: 'yalise_keche' },
  { name: 'Марийская вышивка', url: 'https://disk.yandex.ru/a/GsQe81qZQTsIRw', key: 'vishivka' },
  { name: 'Мастер-класс Марийские куклы без иголки', url: 'https://disk.yandex.ru/a/IfGq16oyJmnfWQ', key: 'kukly' },
  { name: 'Альбом 8', url: 'https://disk.yandex.ru/a/5Y3HHfxFLhmvUg', key: 'album8' },
  { name: 'Альбом 9', url: 'https://disk.yandex.ru/a/nd7bWJB9YUoX7w', key: 'album9' },
  { name: 'Альбом 10', url: 'https://disk.yandex.ru/a/gaQ9GIVWdlLb9w', key: 'album10' }
];

async function run() {
  for (const a of albums) {
    try {
      console.log(`Fetching ${a.name} (${a.url})...`);
      const res = await fetch(a.url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
        }
      });
      const html = await res.text();
      console.log(`Status: ${res.status}, length: ${html.length}`);
      
      // Look for title or album name in html
      const titleMatch = html.match(/<title>([^<]+)<\/title>/);
      console.log(`Title: ${titleMatch ? titleMatch[1] : 'none'}`);

      // Search for JSON scripts
      const prefetchMatch = html.match(/<script id="store-prefetch"[^>]*>([\s\S]*?)<\/script>/);
      if (prefetchMatch) {
        try {
          const json = JSON.parse(prefetchMatch[1]);
          console.log('Prefetch keys:', Object.keys(json));
          fs.writeFileSync(`scripts/${a.key}.json`, JSON.stringify(json, null, 2));
        } catch (e) {
          console.log('Failed to parse store-prefetch');
        }
      } else {
        // search for other script tags with json data
        const matches = html.match(/<script[^>]*type="application\/json"[^>]*>([\s\S]*?)<\/script>/g);
        console.log(`JSON scripts: ${matches ? matches.length : 0}`);
        
        // Let us look for downloader or image urls
        const imgUrls = [...html.matchAll(/"(https:\/\/[^"]+downloader\.disk\.yandex\.ru[^"]+)"/g)].map(m => m[1]);
        const avatarUrls = [...html.matchAll(/"(https:\/\/[^"]+avatars\.mds\.yandex\.net[^"]+)"/g)].map(m => m[1]);
        console.log(`Found direct urls: downloader=${imgUrls.length}, avatars=${avatarUrls.length}`);
        if (avatarUrls.length > 0) {
          console.log('Sample avatar URL:', avatarUrls[0]);
        }
      }
    } catch (err) {
      console.error(`Error on ${a.name}:`, err.message);
    }
  }
}

run();
