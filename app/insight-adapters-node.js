/* 🧭 상품전략기 「🔎 약관 분석」 Node 중계(netlify/functions/yakgwan-node.mjs)용 공시실 어댑터 2곳 — 서울 서버 함수(Deno)에선 안 열리는 곳만 — 사장님 PC APEX_상품인사이트/_스킬/apex-insight/edge 의 bundle.mjs 가 만든다(adapters/*.mjs 를 Node 로 시험한 뒤). 여기서 고치지 말 것. */
const a_db_life = (() => {
const BASE = 'https://www.idblife.com';
const UA = { 'user-agent': 'APEX-insight/1.0' };
const dec = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
async function list(q, gubn1) {
const u = `${BASE}/notice/product/sale?` + new URLSearchParams({ gubn1, page: '1', product_name: q });
const html = await (await fetch(u, { headers: UA })).text();
const out = [];
for (const tr of html.split(/<tr>/).slice(1)) {
const id = tr.match(/prov\/sale\/(\d+)/);
const t = tr.match(/class="als pl10">([\s\S]*?)<\/th>/);
if (!id || !t) continue;
const p = tr.match(/<td>\s*([0-9.]+\s*~[^<]*)<\/td>/);
out.push({ id: id[1], title: dec(t[1]), period: p ? dec(p[1]) : '' });
}
return out;
}
return {
company: 'DB생명',
hosts: ['www.idblife.com'],
async find(q) {
q = String(q || '').trim();
let prods = await list(q, '1');
if (!prods.length) {
const sq = (s) => s.replace(/\s+/g, '');
const words = q.split(/\s+[—–-]\s+/)[0].replace(/\([^)]*\)/g, ' ').split(/\s+/).filter((w) => w.length >= 2);
const longest = [...words].sort((a, b) => b.length - a.length)[0];
if (longest) {
prods = (await list(longest.slice(0, 2), '1')).filter((p) => words.every((w) => sq(p.title).includes(w)));
}
}
if (!prods.length) prods = await list(q, '4');
const mains = [], riders = [], seen = new Set();
for (const pr of prods.slice(0, 3)) {
const html = await (await fetch(`${BASE}/notice/product/prov/sale/${pr.id}`, { headers: UA })).text();
for (const m of html.matchAll(/href="\/notice\/product\/prov\/file\?publishNo=(\d+)&fileGb=(\d+)\s*&fileSeq=(\d+)"\s+title="([^"]*)"/g)) {
const [, publishNo, fileGb, fileSeq, ttl] = m;
const name = dec(ttl).match(/^(.*)_약관 pdf파일이 다운로드됩니다$/);
if (!name || (fileGb !== '3' && fileGb !== '4')) continue;
const ref = { publishNo, fileGb, fileSeq };
const key = name[1].replace(/\s/g, '');
if (fileGb === '3') { mains.push({ title: pr.title, period: pr.period, ref }); seen.add(key); }
else if (!seen.has(key)) riders.push({ title: name[1], period: pr.period, ref });
}
}
return [...mains, ...riders];
},
async pdf(ref) {
const u = `${BASE}/notice/product/prov/file?` + new URLSearchParams({ publishNo: ref.publishNo, fileGb: ref.fileGb, fileSeq: ref.fileSeq });
return fetch(u, { headers: UA });
},
};
})();
const a_aig_fire = (() => {
const BASE = 'https://www.aig.co.kr';
const NRM = (s) => String(s || '').normalize('NFKC').toLowerCase()
.replace(/\(무\)|\(무\/갱\)|무배당/g, '').replace(/[\s·.,_\-–—/()[\]{}<>'"]/g, '');
const unparen = (s) => { let p; do { p = s; s = s.replace(/\([^()]*\)|\[[^\][]*\]/g, ' '); } while (s !== p); return s; };
function terms(q) {
let s = String(q || '').normalize('NFKC').split(/\s+[—–/]\s+|\s+-\s+/)[0].replace(/\(무\)|\(무\/갱\)|무배당/g, ' ');
const opt = [], req = [];
let p;   // 괄호 안(겹괄호는 안쪽부터) → 가산점
do { p = s; s = s.replace(/\(([^()]*)\)|\[([^\][]*)\]/g, (_, a, b) => { opt.push(...(a ?? b).split(/[·,]/)); return ' '; }); } while (s !== p);
for (let w of s.split(/\s+/)) {
const v = w.match(/^(.*[가-힣a-zA-Z])_?(2\d(?:0[1-9]|1[0-2]))$/);   // 판번호 꼬리
if (v) { opt.push(v[2]); w = v[1]; }
if (/^_?2\d(?:0[1-9]|1[0-2])$/.test(w)) { opt.push(w); continue; }
if (NRM(w)) req.push(NRM(w));
}
return { req, opt: opt.map(NRM).filter(Boolean) };
}
function hits(name, t) {
let best = { n: 0, len: 0 };
for (const n of [NRM(name), NRM(unparen(String(name || '')))]) {
let pos = 0, k = 0, len = 0;
for (const w of t.req) { const i = n.indexOf(w, pos); if (i < 0) break; k++; len += w.length; pos = i + w.length; }
if (k > best.n) best = { n: k, len };
}
const full = NRM(name);
return { ...best, opt: t.opt.filter((o) => full.includes(o)).length };
}
function pick(rows, q, nameOf) {
const t = terms(q);
if (!t.req.length) return [];
const sc = rows.map((r, i) => ({ r, i, w: NRM(nameOf(r)).length, ...hits(nameOf(r), t) }));
const top = Math.max(0, ...sc.map((x) => x.n));
return sc.filter((x) => x.n === top && x.n > 0 && x.len >= 4).sort((a, b) => b.opt - a.opt || a.w - b.w || a.i - b.i).map((x) => x.r);
}
const day = (s) => (s ? String(s).slice(0, 10) : '');
return {
company: 'AIG손해보험',
hosts: ['www.aig.co.kr'],
async find(q) {
const r = await fetch(BASE + '/bomservice.do', {
method: 'POST',
headers: { 'content-type': 'application/json; charset=UTF-8' },
body: JSON.stringify({ header: { txCode: 'DPWOS002' }, payload: { useYn: 'Y', pancLrgCfcd: '01', pancMdimCfcd: '', prodCd: '', pdnm: '' } }),
});
if (!r.ok) throw new Error('AIG 목록 ' + r.status);
const j = await r.json();
if (j?.header?.RESULT_CODE !== '0') throw new Error('AIG 목록 ' + (j?.header?.MESSAGE || '실패'));
const rows = (j.payload?.prodDisclosureList || []).filter((x) => x.clauFileId);
return pick(rows, q, (x) => x.pdnm)
.map((x) => ({ title: x.pdnm, period: `${day(x.stDt)}~${day(x.endt)}`, ref: { id: String(x.clauFileId), seq: String(x.clauFileSeqn || '1') } }));
},
async pdf(ref) {
if (!/^\d+$/.test(ref.id || '') || !/^\d+$/.test(ref.seq || '')) throw new Error('AIG 약관 번호가 이상함');
return fetch(`${BASE}/downLoadFiles.do?` + new URLSearchParams({ fileId: ref.id, fileSeq: ref.seq, fileType: '', fileGb: '', viewType: '' }));
},
};
})();
export default { 'db-life': a_db_life, 'aig-fire': a_aig_fire };
