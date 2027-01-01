# renders covers + icons, writes sw.js
import json,hashlib,glob,os
from playwright.sync_api import sync_playwright
R=__import__('os').path.dirname(__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files'])
    pg=b.new_page(viewport={'width':450,'height':600})
    pg.add_init_script("localStorage.clear()")
    pg.goto('file://'+R+'/index.html'); pg.wait_for_timeout(400)
    pg.add_style_tag(content='#cv{position:fixed;inset:0;z-index:999}#cv svg{width:100%;height:100%}')
    pg.evaluate("()=>{const d=document.createElement('div');d.id='cv';document.body.appendChild(d)}")
    for f in ['Grandstander','Luckiest Guy','Berkshire Swash','Creepster','Passion One','Young Serif']: pg.evaluate("f=>document.fonts.load('800 40px \"'+f+'\"')",f)
    ids=pg.evaluate('BOOKS.map(b=>b.id)')
    for i,x in enumerate(ids):
        pg.evaluate("i=>{document.getElementById('cv').innerHTML=Art.cover(BOOKS[i])}",i)
        pg.screenshot(path=f'{R}/covers/{x}.jpg',type='jpeg',quality=84)
    for s in (180,192,512):
        pg.set_viewport_size({'width':s,'height':s})
        pg.evaluate("""()=>{const o=Art.portrait({th:'octo',col:'#F27EA9',glasses:1},'joy');const bk=Art.G(95,166,1.9,Art.prop('openbook'));
        document.getElementById('cv').innerHTML='<svg viewBox="0 0 190 190"><rect width="190" height="190" fill="#FFC21F"/><g transform="translate(14 -6) scale(.85)">'+o.replace('<svg','<svg width="190" height="190"')+'</g>'+bk+'</svg>'}""")
        pg.screenshot(path=f'{R}/icons/icon-{s}.png')
    b.close()
import re
h=hashlib.md5()
code=['look.css']+[os.path.relpath(f,R) for d in ('js','books') for f in sorted(glob.glob(R+'/'+d+'/*'))]
for f in code: h.update(open(R+'/'+f,'rb').read())
v=h.hexdigest()[:10]
# every code file gets a ?v= stamp so an iPad never mixes old and new versions
x=open(R+'/index.html').read()
x=re.sub(r'(href="look\.css|src="(?:js|books)/[\w-]+\.js)(\?v=\w+)?"',lambda m:m.group(1)+'?v='+v+'"',x)
open(R+'/index.html','w').write(x)
files=['./','index.html','manifest.json']+[f+'?v='+v for f in code]+[os.path.relpath(f,R) for d in ('fonts','covers','icons') for f in sorted(glob.glob(R+'/'+d+'/*'))]
open(R+'/sw.js','w').write("""/* Keeps the whole library on the device so it works with no internet. */
var V='croydon-%s',FILES=%s;
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return Promise.all(FILES.map(function(f){return c.add(new Request(f,{cache:'reload'}));}));}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf('croydon-')===0&&x!==V;}).map(function(x){return caches.delete(x);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).catch(function(){return caches.match('index.html');}));return;}
 e.respondWith(caches.open(V).then(function(c){return c.match(e.request);}).then(function(r){return r||fetch(e.request);}));});
"""%(v,json.dumps(files)))
print(len(ids),sum(os.path.getsize(f) for f in glob.glob(R+'/covers/*'))//1024,'KB covers')
