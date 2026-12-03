# fpone-theme-c.py — 「돈의 전문가 상담」 합본 덱에 테마 C(아이보리 · 남색 · 금)와 움직임 고정을 다시 거는 손질 (판 X714)
#
# 사장님 말씀 2026-12-03 「애니메이션 효과등을 고정시키고, 보일수 있도록 … 테마를 다시 정리해 … 발표덱도 모두」.
# app/재무설계/돈의전문가_한세트합본.html 은 사장님 PC 의 build.py 가 뽑아 옮기는 파일입니다(check-fpone 머리말).
# 다시 뽑아 오면 이번 손질이 덮이므로, 같은 바꿈을 그 새 파일에 다시 걸 수 있게 여기 둡니다.
#   python3 scripts/fpone-theme-c.py <새로 뽑은 합본.html> [<내보낼 곳>]
# 바꿀 자리가 원본에서 정확히 그 횟수만큼 안 보이면 멈춥니다(조용히 반쯤 바꾸지 않습니다).
# 색은 app/재무설계/pb-theme.css 의 --pb-* 한 곳만 가리킵니다(5번). 더 좋은 길은 build.py 의 THEME 표를 같은 값으로 바꾸는 것입니다.
import re, sys
SRC = sys.argv[1] if len(sys.argv) > 1 else sys.exit('usage: fpone-theme-c.py <src.html> [<dst.html>]')
DST = sys.argv[2] if len(sys.argv) > 2 else SRC
lines = open(SRC, encoding='utf-8').read().split('\n')
DATA = next(i for i, l in enumerate(lines) if '<script>window.CHR=' in l)  # 그림 데이터 줄 — 그 줄은 CSS 머리만 만집니다
assert lines[DATA].startswith('.ppx .brush{font-size:1.3em}</style></head><body><script>window.CHR=')
# The data line: only touch its CSS head (before <script>)
head_css, data_rest = lines[DATA].split('</style>', 1)
body = '\n'.join(lines[:DATA] + [head_css]) + '\n\u0000DATA\u0000' + '\n'.join(lines[DATA + 1:])

def rep(old, new, cnt=1):
    global body
    n = body.count(old)
    if n != cnt:
        sys.exit('count %d != %d for %r' % (n, cnt, old[:90]))
    body = body.replace(old, new)

# ── 0. 움직임 고정 · 테마 C 파일 걸기 ─────────────────────────────
rep('<!doctype html><html lang="ko" data-theme="light">',
    '<!doctype html><html lang="ko" data-theme="light" class="noanim">')
rep('<style>/* APEX 재무상담 PPT — 네이비 · 골드 프리미엄 */',
    '<link rel="stylesheet" href="pb-theme.css"><style>/* APEX 재무상담 PPT — 테마 C(아이보리 · 남색 · 금) · 색은 pb-theme.css 의 --pb-* 한 곳 */')

# ── 1. 색 토큰 다시 잇기 (:root 두 벌 + 「강하게」 줄) ───────────────
rep('''  --navy:#1f2427;--navy2:#2f3e46;--ink:#161616;--sub:#2c3033;--mute:#6d6964;
  --gold:#2fa3af;--gold2:#8fdbe2;--gold-s:#e2f3f4;
  --bg:#ece9e4;--card:#ffffff;--line:#dcd8d0;--soft:#f3f1ed;
  --blue:#2f3e46;--blue-s:#e8f1f2;--red:#c8463d;--red-s:#fbefed;--green:#2e7d64;--green-s:#eaf4ef;--amber:#c98a2b;--amber-s:#fbf3e4;''',
'''  --navy:var(--pb-navy);--navy2:var(--pb-navy2);--ink:var(--pb-ink);--sub:var(--pb-ink2);--mute:var(--pb-sub);
  --gold:var(--pb-gold);--gold2:var(--pb-gold);--gold-s:var(--pb-goldL);
  --bg:var(--pb-ivory);--card:var(--pb-card);--line:var(--pb-line);--soft:var(--pb-line2);
  --blue:var(--pb-navy);--blue-s:var(--pb-navyL);--red:var(--pb-neg);--red-s:var(--pb-negL);--green:var(--pb-pos);--green-s:var(--pb-posL);--amber:var(--pb-warn);--amber-s:var(--pb-warnL);''')
rep('''  --navy:#1f2427;--navy2:#2f3e46;--ink:#161616;--sub:#2c3033;--mute:#6d6964;
  --gold:#2fa3af;--gold2:#8fdbe2;--gold-s:#e2f3f4;
  --teal:#5bc5cf;--teal-d:#147d88;
  --bg:#ece9e4;--card:#ffffff;--line:#dcd8d0;--soft:#f3f1ed;
  --blue:#2f3e46;--blue-s:#e8f1f2;''',
'''  --navy:var(--pb-navy);--navy2:var(--pb-navy2);--ink:var(--pb-ink);--sub:var(--pb-ink2);--mute:var(--pb-sub);
  --gold:var(--pb-gold);--gold2:var(--pb-gold);--gold-s:var(--pb-goldL);
  --teal:var(--pb-gold);--teal-d:var(--pb-navy2);
  --bg:var(--pb-ivory);--card:var(--pb-card);--line:var(--pb-line);--soft:var(--pb-line2);
  --blue:var(--pb-navy);--blue-s:var(--pb-navyL);''')
rep(":root{--disp:'ApexSym','Pretendard Variable',Pretendard,'Noto Sans KR',sans-serif;--sub:#2c3033;--mute:#6d6964}",
    ":root{--disp:'ApexSym','Pretendard Variable',Pretendard,'Noto Sans KR',sans-serif;--sub:var(--pb-ink2);--mute:var(--pb-sub)}")
body = re.sub(r'\.ppx\{--pri:#5bb8c2;[\s\S]*?--script:#56c1cd;', lambda _m: '''.ppx{--pri:var(--pb-navyF); --pri-d:var(--pb-navy2); --pri-l:var(--pb-gold); --pri-soft:var(--pb-navyL);
  --frame1:var(--pb-gold); --frame2:var(--pb-gold);
  --lav:var(--pb-line); --lav2:var(--pb-navyL); --chip:var(--pb-line2); --chip-d:var(--pb-line);
  --ink:var(--pb-ink); --ink2:var(--pb-ink2); --sub:var(--pb-sub); --sub2:var(--pb-mute); --line:var(--pb-line);
  --warn:var(--pb-neg); --warn-bg:var(--pb-negL); --ok:var(--pb-pos); --ok-bg:var(--pb-posL); --blue:var(--pb-navyF);
  --script:var(--pb-navy2);''', body, count=1)

# ── 2. 청록 장식 → 남색/금, 또는 없앰 ───────────────────────────────
# 오른쪽 위 청록 원 → 없앰
rep('''.sl:not(.cover):not(.sec):after{content:'';position:absolute;right:-120px;top:-150px;width:340px;height:340px;border-radius:50%;
  background:radial-gradient(circle at 40% 60%,rgba(91,197,207,.28),rgba(91,197,207,0) 70%);pointer-events:none}''',
'''/* 테마 C — 오른쪽 위 장식 원은 없애고, 왼쪽에 금 한 줄만 */
.sl:not(.cover):not(.sec):after{content:'';position:absolute;left:0;top:46px;width:5px;height:58px;background:var(--pb-gold);pointer-events:none}''')
# 표지 — 겹친 청록 원 둘 → 남색 옅은 원 하나 + 금 테두리 · 필기체는 금 글자
rep('''.sl.cover:before{display:block;content:'';position:absolute;left:70px;top:150px;width:300px;height:300px;border-radius:50%;
  background:radial-gradient(circle at 35% 35%,rgba(91,197,207,.75),rgba(91,197,207,.35));width:300px;height:300px}''',
'''.sl.cover:before{display:block;content:'';position:absolute;left:70px;top:150px;width:300px;height:300px;border-radius:50%;
  background:var(--pb-navyL);border:2px solid var(--pb-gold)}''')
rep('''font-family:var(--script);font-size:86px;line-height:1;color:#2fa3af;white-space:nowrap}''',
    '''font-family:var(--script);font-size:86px;line-height:1;color:var(--pb-goldT);white-space:nowrap}''')
rep('''.cover .ck:after{content:'';position:absolute;left:250px;top:230px;width:260px;height:260px;border-radius:50%;background:rgba(91,197,207,.30);pointer-events:none}''',
    '''.cover .ck:after{content:none}''')
rep('''.sec .no{font-family:var(--disp);font-weight:800;color:rgba(91,197,207,.35);-webkit-text-stroke:0}''',
    '''.sec .no{font-family:var(--disp);font-weight:800;color:var(--pb-goldL);-webkit-text-stroke:0}''')
# 카드 · 단계 · 결론 띠
rep('''.cd.gold{background:linear-gradient(180deg,#bfe8ec 0%,#e7f5f6 100%)}''',
    '''.cd.gold{background:var(--pb-goldL);box-shadow:inset 0 0 0 1.5px var(--pb-gold)}''')
rep('''.st.on{background:linear-gradient(180deg,#5bc5cf 0%,#a9dfe4 100%);color:#111}
.st.on h3{color:#111}.st.on .sn{color:#0d4f56}.st.on p{color:#1f3a3e}''',
'''.st.on{background:var(--pb-navy);color:#fff}
.st.on h3{color:#fff}.st.on .sn{color:var(--pb-gold)}.st.on p{color:var(--pb-navyL)}''')
rep('''.sl.cal .steps:before{content:'';position:absolute;left:0;right:0;top:15px;height:3px;border-radius:2px;background:linear-gradient(90deg,#5bc5cf,#1f2427)}''',
    '''.sl.cal .steps:before{content:'';position:absolute;left:0;right:0;top:15px;height:3px;border-radius:2px;background:var(--pb-gold)}''')
rep('''.sl.cal .st:before{content:'';position:absolute;top:-30px;left:22px;width:18px;height:18px;border-radius:50%;background:var(--bg);border:4px solid #5bc5cf}''',
    '''.sl.cal .st:before{content:'';position:absolute;top:-30px;left:22px;width:18px;height:18px;border-radius:50%;background:var(--bg);border:4px solid var(--pb-gold)}''')
rep('''.say{background:#1f2427;''', '''.say{background:var(--pb-navy);''')
rep('''.say b{color:#6fe3ee;font-weight:900}''', '''.say b{color:var(--pb-gold);font-weight:900}''')
rep('''.sl:before{content:'';position:absolute;left:0;top:0;bottom:0;width:6px;background:linear-gradient(180deg,var(--gold),var(--navy2))}''',
    '''.sl:before{content:'';position:absolute;left:0;top:0;bottom:0;width:6px;background:var(--pb-navy)}''')
rep('''.tline:before{content:'';position:absolute;left:0;right:0;top:14px;height:2px;background:linear-gradient(90deg,var(--gold),var(--navy2))}''',
    '''.tline:before{content:'';position:absolute;left:0;right:0;top:14px;height:2px;background:var(--pb-gold)}''')
# 눈썹 글(eyebrow) = 금 글자 · 금 점
rep('''.kk{color:var(--teal-d);font-size:15px;''', '''.kk{color:var(--pb-goldT);font-size:15px;''')
rep('''.kk:before{width:22px;height:8px;border-radius:99px;background:var(--teal)}''',
    '''.kk:before{width:22px;height:3px;border-radius:2px;background:var(--pb-gold)}''')
rep('''.cover .ck:before{width:30px;height:10px;border-radius:99px;background:var(--teal)}''',
    '''.cover .ck:before{width:30px;height:3px;border-radius:2px;background:var(--pb-gold)}''')
# 제목은 남색 · 손글씨 강조도 남색 결
rep('''.sl h2{font-weight:900;font-size:42px;color:#0a0a0a;''', '''.sl h2{font-weight:900;font-size:42px;color:var(--pb-navy);''')
rep('''.cover h1{font-family:var(--disp);font-weight:800;font-size:54px;line-height:1.24;letter-spacing:-.045em;color:#111}''',
    '''.cover h1{font-family:var(--disp);font-weight:800;font-size:54px;line-height:1.24;letter-spacing:-.045em;color:var(--pb-navy)}''')
# 금색 글자로 쓰이던 자리 → 금 글자(--pb-goldT)
rep('''.three .s3 .k{font-size:12.5px;font-weight:800;color:var(--gold);letter-spacing:.06em}''',
    '''.three .s3 .k{font-size:14px;font-weight:800;color:var(--pb-goldT);letter-spacing:.06em}''')
rep('''.tline .ti .w{font-family:var(--serif);font-size:20px;font-weight:700;color:var(--gold);margin-bottom:6px}''',
    '''.tline .ti .w{font-family:var(--serif);font-size:20px;font-weight:700;color:var(--pb-goldT);margin-bottom:6px}''')
rep('''.pt .ix{border:0;background:var(--teal);color:#fff;''', '''.pt .ix{border:0;background:var(--pb-navy);color:#fff;''')
rep('''.tip:before{color:var(--teal-d)}''', '''.tip:before{color:var(--pb-goldT)}''')
rep('''.src:before{color:var(--teal-d)}''', '''.src:before{color:var(--pb-goldT)}''')
rep('''.ln.d .w,.ln.d .t{color:var(--teal-d)}''', '''.ln.d .w,.ln.d .t{color:var(--pb-goldT)}''')
rep('''.st .sn{font-family:var(--disp);font-weight:800;font-size:18px;color:var(--teal-d)}''',
    '''.st .sn{font-family:var(--disp);font-weight:800;font-size:18px;color:var(--pb-goldT)}''')
# 큰 한 문장 강조선
rep('''.big em{color:var(--teal-d);border-bottom:4px solid var(--teal)}''', '''.big em{color:var(--pb-navy2);border-bottom:4px solid var(--pb-gold)}''')
# 아래 조작 띠 · 목차 · 대본 서랍 — 무대는 짙은 남색
rep('''#bar{position:fixed;left:0;right:0;bottom:0;height:56px;background:#1b1e20;border-top:1px solid #2a2e31;''',
    '''#bar{position:fixed;left:0;right:0;bottom:0;height:56px;background:var(--pb-navy);border-top:1px solid var(--pb-navy2);''')
rep('''#bar button{background:#2a2e31;color:#e8eef8;''', '''#bar button{background:var(--pb-navy2);color:#fff;''')
rep('''#bar button:hover{background:#3a3f43}''', '''#bar button:hover{background:var(--pb-navyF)}
@media (max-width:700px){#bar{justify-content:flex-start;overflow-x:auto;-webkit-overflow-scrolling:touch}#bar .ttl,#bar .sp{display:none}#bar button{flex:none}}''')
rep('''#bar .ttl{font-weight:700;color:#9aa3a5;''', '''#bar .ttl{font-weight:700;color:var(--pb-navyL);''')
rep('''#bar button.pri{background:var(--teal);color:#111}''', '''#bar button.pri{background:var(--pb-goldL);color:var(--pb-navy)}''')
rep('''#toc .tg{color:var(--teal)}''', '''#toc .tg{color:var(--pb-gold)}''')
rep('''#toc button.cur{background:var(--teal);color:#111}''', '''#toc button.cur{background:var(--pb-goldL);color:var(--pb-navy)}''')
rep('''#toc button{background:#2a2e31;border:0;color:#e8eef8;''', '''#toc button{background:var(--pb-navy2);border:0;color:#fff;''')
rep('''#toc button i{font-style:normal;color:#9aa3a5;''', '''#toc button i{font-style:normal;color:var(--pb-navyL);''')
rep('''#notes{border-top-color:var(--teal)}''', '''#notes{border-top-color:var(--pb-gold)}''')
rep('''html,body{height:100%;background:#151718;''', '''html,body{height:100%;background:var(--pb-navy);''')
# 도표 · 그림 — 청록 두 결 그라데이션 → 한 결
rep('''<stop offset="0" stop-color="#8fdbe2"/><stop offset="1" stop-color="#2fa3af"/>''',
    '''<stop offset="0" stop-color="#b08a4e"/><stop offset="1" stop-color="#b08a4e"/>'''.replace('#b08a4e', 'var(--pb-gold)'))
rep('''linear-gradient(90deg,#2fa3af,#8fdbe2)''', '''var(--pb-gold)''')
rep('''linear-gradient(#8fdbe2,#2fa3af)''', '''var(--pb-navyF)''')
rep('''linear-gradient(90deg,#c9c4bb,#2fa3af)''', '''var(--pb-gold)''')
rep('''.sl h2 .brush{color:#0f7480;font-size:1.45em}''', '''.sl h2 .brush{color:var(--pb-navy2);font-size:1.45em}''')
rep('''.lead b{color:#0f7480}''', '''.lead b{color:var(--pb-navy2)}''')
rep('''.bi{display:flex;align-items:center;gap:14px;margin-top:14px;background:#fff;border:2px dashed #9fd6dc;''',
    '''.bi{display:flex;align-items:center;gap:14px;margin-top:14px;background:#fff;border:1.5px solid var(--pb-gold);''')
rep('''.bi .k{flex:none;background:#e2f3f4;color:#11646d;''', '''.bi .k{flex:none;background:var(--pb-goldL);color:var(--pb-goldT);''')
rep('''.say .sayp{flex:none;width:50px;height:50px;border-radius:50%;object-fit:cover;object-position:center;background:#fff;border:3px solid #5bc5cf;''',
    '''.say .sayp{flex:none;width:50px;height:50px;border-radius:50%;object-fit:cover;object-position:center;background:#fff;border:3px solid var(--pb-gold);''')
rep('''.ln.know .t,#notes .nb .ln.know .t{background:#e2f3f4;border:0;border-left:4px solid #2fa3af;color:#0d3a40;font-weight:600}''',
    '''.ln.know .t,#notes .nb .ln.know .t{background:var(--pb-navyL);border:0;border-left:4px solid var(--pb-navyF);color:var(--pb-navy);font-weight:600}''')

# ── 3. 남은 hex 를 뜻에 맞는 토큰으로 ─────────────────────────────────
M = {}
def m(tok, *hs):
    for h in hs: M[h] = 'var(--pb-%s)' % tok
m('ink', '161616', '111', '111111', '0a0a0a', '1e1e1e', '222', '1a1a1a', '2b2b2b', '333', '0f1e20')
m('ink2', '2c3033', '283c3f', '384e51', '1b2e31', '2f4346', '1f3a3e', '555')
m('sub', '6d6964', '6b6863', '77736d', '5e5a54', '5c7073', '626c78', '6b7280', '8a8680', '7c8486', '7b8192', '7c8a8e')
m('mute', '8a90a0', '9aa0ad', '999')
m('navyL', 'c3c8ca', 'cfd3d4', 'd6dadb', 'cdd6e4', 'e8eef8', 'a9b0b2', '9aa3a5')
m('navy', '1f2427', '2f3e46', '2a2e31', '1b1e20', '151718', '070f22', '0a1428', '1b3260', '112b2e', '1b3436', '0d3a40')
m('navy2', '3a3f43', '4a5c66', '147d88', '11646d', '0f7480', '26737c', '44929b', '0d4f56')
m('navyF', '2fa3af', '5bb8c2', '51bdc9', '56c1cd', '4a86d8', 'ee7f44')
m('gold', '5bc5cf', '85d9e3', '75d3dd', '8bdce5', '6fe3ee', '8fdbe2', 'f1b23a')
m('navyL', 'e2f3f4', 'edfafb', 'eaf8fa', 'f4fcfc', 'e8f1f2', 'eef8f9', 'eef5f6', 'ebf4f5', 'f5fbfb', 'f5f8f8', 'e3eeef',
  'e5edee', 'edf2f3', 'e5eded', 'e8f2f3', 'f6f9fa', 'fafdfd', 'e7f5f6', 'e4f8fa', 'f3f7f7')
m('goldL', 'bfe8ec', 'f3d79c', 'f4ead0', 'efe6c9', 'fff3cf', 'fffdf5')
m('slate', 'b1e7ed')
m('line', 'd4f1f4', 'c5e6ea', 'bfe3e7', 'a9dfe4', 'c5dfe2', 'cfe3e5', 'd3e4e6', '9fd6dc', 'efdcb7',
  'dcd8d0', 'd6d2ca', 'e3e0da', 'e8e5df', 'ebe8e2', 'e3dccb', 'd6cdb8', 'd9d5ce',
  'f1d3cf', 'f1d4d2', 'e9b8b3', 'f1cecc', 'ecc9c7', 'f0cfc9', 'eadfe0', 'cfe5da', 'c9ecdd', 'cfe0c8')
m('unkF', 'c9d3d6', 'c8d4d5', 'cad4d5', 'b8c7c9', 'cfcac1', 'c9c4bb', 'c7c2b9', 'b5b0a7', 'bdb8b0')
m('ivory', 'ece9e4', 'f8f7f4', 'f5f4f1', 'fbfaf7', 'fdfbf6', 'fffdf8')
m('line2', 'f3f1ed', 'eef0f3')
m('neg', 'c8463d', 'c0392b', 'd44a3f', 'ef5f68', 'c85a55', 'e2706b', 'd2615c')
m('negF', 'f3938d')
m('neg', 'a7281c', '7a221b', '7a1f19')
m('negL', 'fbefed', 'fbeceb', 'fdecea', 'fdeceb', 'fff8f7', 'fdf3f2')
m('pos', '2e7d64', '1a7b5a', '2e5d2a')
m('posF', '2fae86', '8db086')
m('posL', 'eaf4ef', 'e7f6f0', 'f1fbf7', 'e6efe1')
m('goldT', 'c98a2b', 'a08a4a', '7a5b00', '5c4500')
m('warnL', 'fbf3e4')

miss = {}
body = re.sub(r'((?:fill|stop-color)=\\?")#(c8463d|c0392b|d44a3f|ef5f68|c85a55|e2706b|d2615c)(?=\\?")', lambda mo: mo.group(1)+'var(--pb-negF)', body, flags=re.I)
def sub_hex(mo):
    h = mo.group(1).lower()
    if h in ('fff', 'ffffff'):
        return mo.group(0)
    if h in M:
        return M[h]
    miss[h] = miss.get(h, 0) + 1
    return mo.group(0)
body = re.sub(r'(?<![&\w])#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![0-9a-zA-Z_-])', sub_hex, body)

# rgba — 청록 그림자 → 남색 그림자, 금 투명 → color-mix
def sub_rgba(mo):
    r, g, b, a = mo.group(1), mo.group(2), mo.group(3), mo.group(4)
    k = (r, g, b)
    if k in (('64', '120', '126'), ('74', '130', '137'), ('20', '125', '136'), ('15', '27', '51'), ('60', '55', '45'), ('7', '13', '26'), ('10', '16', '28')):
        return 'rgba(14,35,64,%s)' % a
    if k == ('216', '189', '138'):
        return 'color-mix(in srgb,var(--pb-gold) %d%%,transparent)' % round(float(a) * 100)
    if k == ('226', '112', '107'):
        return 'var(--pb-negL)'
    if k == ('91', '197', '207'):
        miss['rgba-teal'] = miss.get('rgba-teal', 0) + 1
    return mo.group(0)
body = re.sub(r'rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)', sub_rgba, body)

if miss:
    print('UNMAPPED', miss)

rep('<span style="background:var(--pb-goldT);color:#fff;border-radius:6px;padding:2px 8px;font-size:14px">',
    '<span style="background:var(--pb-goldT);color:#fff;border-radius:6px;padding:2px 8px;font-size:14px;white-space:nowrap;display:inline-block;margin-top:6px">')

# ── 6. 인쇄에는 고객 물음의 답까지 — 아직 안 고른 물음은 덱 대본이 권하는 보기로 채워 뽑고, 뽑은 뒤 되돌린다 ─────
rep("""  slides:SL,toolbar:[['✎ 숫자 바꾸기',function(){CV.form();}]],
  onShow:onShow,""",
"""  slides:SL,toolbar:[['숫자 바꾸기',function(){CV.form();}]],
  onShow:onShow,
  /* 인쇄 · PDF 에서는 클릭해야 열리는 답 칸도 보이게 — 고객이 아직 안 고른 물음만 잠깐 채웠다가 되돌린다(저장하지 않음) */
  printPrep:function(){var age=num(S.age),te=V().te,o10=[age+10,age+20,age+30].filter(function(a){return a<te;})[0],
    d={q1:'y',q11:'both',q8:-30,q9:-30,q10:o10},keep={};
    for(var k in d){keep[k]=S[k];if(S[k]==null&&d[k]!=null)S[k]=d[k];}
    return function(){for(var k in keep)S[k]=keep[k];};},""")
rep("""function printAll(){
  rebuild();
  var p=document.getElementById('print'),h='';
  for(var i=0;i<list.length;i++){
    var s=list[i];
    h+='<div class="pp">'+slideHtml(s,i,list.length)+'</div>';
  }
  p.innerHTML=h;""",
"""function printAll(){
  rebuild();
  var p=document.getElementById('print'),h='',undo=D.printPrep?D.printPrep():null;
  try{
  for(var i=0;i<list.length;i++){
    var s=list[i];
    h+='<div class="pp">'+slideHtml(s,i,list.length)+'</div>';
  }
  }finally{if(undo)undo();}
  p.innerHTML=h;""")
# 아래 띠 · 대본 머리 — 단추의 그림 글자 빼기
rep("""'<div id="notes"><div class="nh">🎙 '""", """'<div id="notes"><div class="nh">'""")
rep("""'<button id="bt">☰ 목차</button><button id="bno">🎙 '""", """'<button id="bt">목차</button><button id="bno">'""")
rep("""'<button id="bf">⛶ 전체화면</button><button id="bpr">🖨 인쇄·PDF</button>""", """'<button id="bf">전체화면</button><button id="bpr">인쇄·PDF</button>""")

# ── 5. 한눈에 — 작은 글씨를 올린다(무대 15px = 1440 화면에서 16px 남짓) · 표 넘침 고침 ─────
rep('.sl [style*="font-size:13px"],.sl [style*="font-size:13.5px"],.sl [style*="font-size:12px"],.sl [style*="font-size:12.5px"]{font-size:14px!important}',
    '.sl [style*="font-size:11px"],.sl [style*="font-size:12px"],.sl [style*="font-size:12.5px"],.sl [style*="font-size:13px"],.sl [style*="font-size:13.5px"],.sl [style*="font-size:14px"],.sl [style*="font-size:14.5px"]{font-size:15px!important}')
rep('.ns{font-size:14px;color:var(--pb-sub)}', '.ns{font-size:15px;color:var(--pb-sub)}')
rep('.src{color:var(--pb-sub);font-size:13.5px}', '.src{color:var(--pb-sub);font-size:14px}')
for a, b in [('.ppx .fcirc .fd{font-size:14px', '.ppx .fcirc .fd{font-size:15px'),
             ('.ppx .disc{font-size:14px', '.ppx .disc{font-size:15px'),
             ('.ppx .dcard .dt{font-size:13.5px', '.ppx .dcard .dt{font-size:15px'),
             ('.ppx .lgi{display:flex;align-items:center;gap:7px;font-size:14px', '.ppx .lgi{display:flex;align-items:center;gap:7px;font-size:15px'),
             ('.ppx.p-edu .dcard .dt{font-size:13.5px', '.ppx.p-edu .dcard .dt{font-size:15px'),
             ('.ppx.p-def .rc .risk{font-size:14px', '.ppx.p-def .rc .risk{font-size:15px'),
             ('.ppx.p-def .rc .age{font-size:12px', '.ppx.p-def .rc .age{font-size:14px'),
             ('.ppx.p-def .rc .keep{font-size:13.5px', '.ppx.p-def .rc .keep{font-size:15px'),
             ('.ppx.p-pp .bar .nm small{display:block;font-size:12px', '.ppx.p-pp .bar .nm small{display:block;font-size:14px'),
             ("top:-8px;font-size:14px;font-weight:800;color:var(--teal-d)", "top:-8px;font-size:15px;font-weight:800;color:var(--teal-d)"),
             ('.paper .srcb{display:inline-flex;gap:8px;align-items:center;font-size:13.5px', '.paper .srcb{display:inline-flex;gap:8px;align-items:center;font-size:15px')]:
    rep(a, b)
body = re.sub(r'font-size=(\\?)"(11|11\.5|12|12\.5|13|13\.5)(\\?)"', lambda mo: 'font-size=%s"14%s"' % (mo.group(1), mo.group(3)), body)
# 표 하나가 본문을 다 채우면 그 안(행)으로 들어가 키우던 탓에 표가 장 밖으로 넘쳤다(숫자의 출처 ①) — 표는 통째로 맞춘다
rep("!/^(svg|img|canvas)$/i.test(k[0].tagName)", "!/^(svg|img|canvas|table)$/i.test(k[0].tagName)")

# ── 4. 두 결 그라데이션 → 한 결 (매핑 뒤) ─────────────────────────────
rep('<linearGradient id="hg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="var(--pb-navyF)"/><stop offset="1" stop-color="var(--pb-gold)"/>',
    '<linearGradient id="hg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="var(--pb-gold)"/><stop offset="1" stop-color="var(--pb-gold)"/>')
rep(r'<linearGradient id=\"yg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"var(--pb-gold)\"/><stop offset=\"1\" stop-color=\"var(--pb-navy2)\"/>',
    r'<linearGradient id=\"yg\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"var(--pb-navy2)\"/><stop offset=\"1\" stop-color=\"var(--pb-navy2)\"/>')
rep('.ppx.p-def .hj.p .ch{background:linear-gradient(160deg,var(--pri-l),var(--pri-d));-webkit-background-clip:text;background-clip:text;color:transparent}',
    '.ppx.p-def .hj.p .ch{color:var(--pri-d)}')

out = body.replace('\n\u0000DATA\u0000', '</style>' + data_rest + '\n', 1)
open(DST, 'w', encoding='utf-8').write(out)
print('ok', len(out))
