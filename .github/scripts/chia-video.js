// Cloudflare Pages không trả từng đoạn của file (Range), nên video không tua được và Safari không phát.
// Chạy trước khi đăng: chia mỗi .mp4 thành mảnh 1 MB trong web/_v/, functions/video/[[path]].js ghép lại theo đoạn trình duyệt xin.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const goc = path.join(__dirname, '../..'), web = path.join(goc, 'web'), ra = path.join(web, '_v'), MANH = 1048576, ds = {};
fs.rmSync(ra, { recursive: true, force: true });
for (const f of fs.readdirSync(path.join(web, 'video'), { recursive: true })) {
  if (!f.endsWith('.mp4')) continue;
  const d = fs.readFileSync(path.join(web, 'video', f)), ma = crypto.createHash('sha256').update(d).digest('hex').slice(0, 16);
  fs.mkdirSync(path.join(ra, ma), { recursive: true });
  for (let i = 0; i * MANH < d.length; i++) fs.writeFileSync(path.join(ra, ma, i + '.bin'), d.subarray(i * MANH, (i + 1) * MANH));
  ds['/video/' + f.split(path.sep).join('/')] = [d.length, ma];
}
fs.writeFileSync(path.join(goc, 'video-ds.js'), `export const MANH = ${MANH};\nexport default ${JSON.stringify(ds)};\n`);
console.log(`Đã chia ${Object.keys(ds).length} video.`);
