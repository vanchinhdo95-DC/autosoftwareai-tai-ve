// Dừng việc đăng nếu products.js sai hoặc thiếu ảnh, video.
const fs = require('fs'), path = require('path'), web = path.join(__dirname, '../../web');
global.window = {};
require(path.join(web, 'products.js'));
const loi = [], P = window.PRODUCTS, can = ['index.html'], id = new Set();
if (!Array.isArray(P) || !P.length) loi.push('products.js không có phần mềm nào');
for (const p of P || []) {
  if (!/^[a-z0-9-]+$/.test(p.id) || id.has(p.id)) loi.push(`id sai hoặc trùng: ${p.id}`);
  id.add(p.id);
  if (!p.name || !Array.isArray(p.images) || !Array.isArray(p.features)) loi.push(`${p.id}: thiếu name, images hoặc features`);
  if (!['navy', 'green', 'peach'].includes(p.color)) loi.push(`${p.id}: color phải là navy, green hoặc peach`);
  if (p.download && !p.download.startsWith(`https://github.com/vanchinhdo95-DC/${p.repo}/releases/download/v${p.version}/CaiDat-`)) loi.push(`${p.id}: download không khớp repo và version`);
  if (p.logo) can.push(p.logo);
  for (const [f] of p.images || []) can.push(f);
  if (p.video) can.push(p.video, p.video.replace(/mp4$/, 'jpg'));
}
require(path.join(web, 'huong-dan.js'));
for (const [k, g] of Object.entries(window.GUIDES)) {
  if (!id.has(k)) loi.push(`huong-dan.js: không có phần mềm ${k}`);
  for (const t of g.taiVe || []) can.push(t.file);
  for (const b of [g.toan, ...g.bai]) can.push(b.file, b.file.replace(/mp4$/, 'jpg'));
  g.bai.forEach((b, i) => { if (!b.ten || !b.noiDung || !b.buoc.length || !(b.giay > 0)) loi.push(`${k}: bài ${i + 1} thiếu tiêu đề, nội dung hoặc thời lượng`); });
}
for (const f of can) if (!fs.existsSync(path.join(web, f))) loi.push(`thiếu file ${f}`);
for (const f of fs.readdirSync(web, { recursive: true })) {
  const s = fs.statSync(path.join(web, f));
  if (s.isFile() && s.size > 25 * 1024 * 1024) loi.push(`${f} lớn hơn 25 MB, Cloudflare không nhận`);
  if (/\.(html|js)$/.test(f) && /dùng thử/i.test(fs.readFileSync(path.join(web, f), 'utf8'))) loi.push(`${f} còn chữ "dùng thử"`);
}
if (loi.length) { console.error(loi.join('\n')); process.exit(1); }
console.log(`Ổn: ${P.length} phần mềm, ${can.length} file cần có đều đủ.`);
