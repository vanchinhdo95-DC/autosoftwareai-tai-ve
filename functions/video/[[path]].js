// Trả từng đoạn video để tua được và phát được trên iPhone. Mảnh do .github/scripts/chia-video.js tạo lúc đăng.
import DS, { MANH } from '../../video-ds.js';
export async function onRequestGet({ request, env, next }) {
  const u = new URL(request.url), v = DS[u.pathname], m = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('range') || '');
  if (!v || !m || (!m[1] && !m[2])) return next();
  const [dai, ma] = v, etag = `"${ma}"`, ir = request.headers.get('if-range');
  if (ir && ir !== etag) return next();
  const a = m[1] ? +m[1] : Math.max(0, dai - +m[2]);
  if (a >= dai || (m[1] && m[2] && +m[2] < a)) return new Response(null, { status: 416, headers: { 'content-range': `bytes */${dai}` } });
  // Mỗi lần trả tới hết một mảnh; trình duyệt tự xin đoạn tiếp theo.
  const i = Math.floor(a / MANH), b = Math.min(m[1] && m[2] ? +m[2] : dai - 1, (i + 1) * MANH - 1, dai - 1);
  const r = await env.ASSETS.fetch(new URL(`/_v/${ma}/${i}.bin`, u));
  if (!r.ok) return next();
  const d = (await r.arrayBuffer()).slice(a - i * MANH, b + 1 - i * MANH);
  return new Response(d, { status: 206, headers: { 'content-type': 'video/mp4', 'content-range': `bytes ${a}-${b}/${dai}`, 'content-length': String(d.byteLength), 'accept-ranges': 'bytes', etag, 'cache-control': 'public, max-age=3600' } });
}
