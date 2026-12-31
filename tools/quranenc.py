"""Builds quran/tr-<lang>-<version>.json (+ fn- footnotes) from QuranEnc.com and refreshes the static verse pages.
usage: python3 tools/quranenc.py <folder with <key>/<sura>.json from the API> <list.json>
Terms: https://quranenc.com/en/home/about — text unchanged, source and version shown, keep to the latest version."""
import json,re,sys,os,glob,html
SRC,LIST=sys.argv[1:3];R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
K=dict(bn='bengali_rwwad',en='english_saheeh',ur='urdu_junagarhi',id='indonesian_affairs',fa='persian_ih',tr='turkish_shahin',es='spanish_garcia',de='german_bubenheim',pt='portuguese_nasr',hi='hindi_omari',ru='russian_rwwad',zh='chinese_makin')
V={t['key']:t['version'] for t in json.load(open(LIST))['translations']};V.setdefault('russian_rwwad','1.0.1') # not in the API list, version from the site
FN=dict(bn='টীকা',en='Footnotes',ur='حواشی',id='Catatan kaki',es='Notas al pie',pt='Notas de rodapé',hi='पाद-टिप्पणियाँ',ru='Сноски')
NAME={'bn':(('মুহিউদ্দীন খান','রুওয়াদ অনুবাদ কেন্দ্র'),),'ru':(('Эльмира Кулиева','центра «Руввад ат-таржама»'),('Кулиева','центра «Руввад ат-таржама»'),('Эльмир Кулиев','Центр «Руввад ат-таржама»'))}
def clean(t,a):
    t=re.sub(r'\s*\n\s*',' ',t).strip();t=re.sub(r'^%d\.\s*'%a,'',t);t=re.sub(r'\s+\.$',lambda m:'' if m.string[m.start()-1] in '.。!?»”' else '.',t)
    n=len(t)//2;m=re.match(r'^(.{12,}?)\s*\.?\s*\1$',t) # one verse is doubled at the source (zh 22:41)
    return m[1] if m else t
mk=re.compile(r'\s?\[[\d০-৯]+\]')
for l,k in K.items():
    v=V[k];tr=[];fn={}
    for s in range(1,115):
        d=json.load(open(f'{SRC}/{k}/{s}.json'))['result'];assert [int(x['aya']) for x in d]==list(range(1,len(d)+1)),(k,s)
        tr.append([clean(x['translation'],i+1) for i,x in enumerate(d)])
        for x in d:
            n=(x.get('footnotes') or '').strip()
            if n:fn[f"{s}:{x['aya']}"]=re.sub(r'\n{2,}','\n',n)
    ar=json.load(open(R+'quran/ar.json'));assert [len(x) for x in tr]==[len(x) for x in ar] and all(t for x in tr for t in x)
    dup=[(s+1,a+1) for s,x in enumerate(tr) for a,t in enumerate(x) if '\n' in t]
    old=sorted(glob.glob(R+f'quran/tr-{l}.json')+glob.glob(R+f'quran/tr-{l}-*.json'))
    prev=json.load(open(old[0]));name=f'tr-{l}-{v}.json'
    for f in old:os.remove(f)
    for f in glob.glob(R+f'quran/fn-{l}-*.json'):os.remove(f)
    json.dump(tr,open(R+'quran/'+name,'w'),ensure_ascii=False,separators=(',',':'))
    if fn:json.dump(fn,open(R+f'quran/fn-{l}-{v}.json','w'),ensure_ascii=False,separators=(',',':'))
    # static pages
    pages=glob.glob(R+f'{l}/surah/[0-9]*/index.html')+[R+f'{l}/{p}/index.html' for p in('ayat-al-kursi','last-verses-of-al-baqarah','al-muawwidhat')];done=0
    for p in pages:
        t=open(p).read();m=re.search(r'/surah/(\d+)-',p);sura=int(m[1]) if m else None;notes=[]
        def rep(m):
            global done
            i=m[1].split('-');s,a=(int(i[0]),int(i[1])) if len(i)>1 else (sura,int(i[0]))
            done+=1;n=fn.get(f'{s}:{a}');x=html.escape(tr[s-1][a-1],quote=False)
            note=f'<details class="fn"><summary>{FN[l]}</summary><p dir="auto" style="white-space:pre-line">{html.escape(n,quote=False)}</p></details>' if n else ''
            return m[0][:m.start(2)-m.start()]+x+'</p>'+note
        t=re.sub(r'<div class="v" id="([\d-]+)">(?:(?!<div class="v").)*?<p class="tr"[^>]*><b>[^<]*</b> (.*?)</p>(?:<details class="fn">.*?</details>)?',rep,t,flags=re.S)
        t=re.sub(r'(<p class="tafh">)(.*?)(?: · <a href="https://quranenc[^<]*</a>)?(</p>)',lambda m:m[1]+m[2]+f' · <a href="https://quranenc.com/{"en" if l not in("bn","ur","id","tr","es","de","pt","ru","zh","hi","fa") else l}/browse/{k}">QuranEnc.com {v}</a>'+m[3],t)
        for a,b in NAME.get(l,()):t=t.replace(a,b)
        open(p,'w').write(t)
    if l in NAME:
        for p in glob.glob(R+f'{l}/**/index.html',recursive=True):
            t=open(p).read();u=t
            for a,b in NAME[l]:u=u.replace(a,b)
            if u!=t:open(p,'w').write(u)
    print(l,v,len(fn),'notes; verses on pages',done)
