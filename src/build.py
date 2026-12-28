import re,json,shutil,os
here=os.path.dirname(os.path.abspath(__file__))+'/'
src=here
t=open(src+'template.html').read()
def rep(a,b,cnt=1):
    global t; assert a in t,a[:80]; t=t.replace(a,b,cnt)
# --- head: PWA meta
rep('<meta name="viewport" content="width=device-width,initial-scale=1">','''<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="OC Guide">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="theme-color" content="#1e4d3c">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="icon" href="icon-192.png">
<link rel="manifest" href="manifest.json">''')
t=re.sub(r'<meta name="claude:search"[^>]*>\n?','',t)
# --- light-dark -> explicit + media query
light={};dark={}
def ld(m):
    name=m.group(1);a,b=m.group(2),m.group(3);light[name]=a;dark[name]=b;return ''
t=re.sub(r'--([a-z0-9]+):light-dark\((#[0-9a-f]+),(#[0-9a-f]+)\);',ld,t)
rep('.who{','.code{font-size:16px;letter-spacing:1px}.addbox{border:1.5px solid var(--ink);padding:12px 14px;margin:12px 0 16px}.addbox h2{margin:0 0 6px;font-size:18px}.addbox textarea.nm{width:100%;min-height:72px;box-sizing:border-box}.addbox .nm{width:100%;box-sizing:border-box;margin:2px 0 10px}.addbox .row2{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.addbox img{max-width:140px;max-height:180px;display:block;margin:6px 0;border:1px solid var(--ink)}.prof{margin:8px 0 4px}.prof:empty{display:none}.nm{font:16px var(--sans);padding:8px 10px;border:1.5px solid var(--ink);background:var(--fill);color:var(--ink);min-height:44px;width:min(100%,260px)}\n.who{')
rep('.wl.bad{color:light-dark(#9a3b1f,#f0a080)}','.wl.bad{color:var(--bad)}')
light['bad']='#9a3b1f';dark['bad']='#f0a080'
assert 'light-dark' not in t, re.findall(r'.{40}light-dark.{40}',t)
vars_l=';'.join(f'--{k}:{v}' for k,v in light.items());vars_d=';'.join(f'--{k}:{v}' for k,v in dark.items())
rep(':root{color-scheme:light dark;',':root{color-scheme:light dark;'+vars_l+';')
rep(':root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}','@media(prefers-color-scheme:dark){:root{'+vars_d+'}}')
rep('body{margin:0;','body{margin:0;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);')
# --- drop claude-only bits
t=re.sub(r"addEventListener\('claude:export'.*?\n",'',t)
i=t.index('(async()=>{try{\n  const [d,u]');j=t.rindex('\n}\n</script>')
t=t[:i]+'/*SUPA*/'+t[j:]
for fn in ['function photoSrc(','function setEmoji(','function emojiPicker(','async function setMine(','async function shrink(','async function addPhoto(','async function loadNames(']:
    rep(fn,fn.replace('function ','function _old_'))
rep("else if(p&&assets)assets.delete(p).catch(()=>{});","")
rep('Ratings and photos are shared: friends with the link see them with your name.','Ratings and photos are shared: anyone with the link sees them with your name and emoji. Your Tried list, week plan and posting identity live on this phone, so clearing Safari data resets them.')
rep('function render(){','function _render0(){')
rep('<div id="list"></div>','<div id="prof" class="prof"></div><div id="list"></div>')
rep("${t?rateBlock(s):''}","${t||(mine()[s.id]&&(mine()[s.id].r||mine()[s.id].p))?rateBlock(s):''}")
rep('<button class="chip" id="tabMap" aria-pressed="false">Map</button>','<button class="chip" id="tabMap" aria-pressed="false">Map</button>\n  <button class="chip" id="tabAdd" aria-expanded="false">+ Add a spot</button>')
rep('<section id="listbox">','<section id="addbox" class="addbox" hidden></section>\n <section id="listbox">')
supa=open(here+'supa.js').read()
t=t.replace('/*SUPA*/',supa)
t=t.replace('/*DATA*/',open(src+'data.js').read()).replace('/*WHERE*/{}',open(src+'where.json').read().strip())
cfg=json.load(open(here+'config.json'))
t=t.replace("const SUPA_URL='';","const SUPA_URL="+json.dumps(cfg.get('url',''))+";").replace("const SUPA_KEY='';","const SUPA_KEY="+json.dumps(cfg.get('key',''))+";")
open(here+'../index.html','w').write(t)
