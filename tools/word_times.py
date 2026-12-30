"""Builds quran/w-<reciter>.json (start of every word, from the voice) and quran/w-all.json (share of the verse each word takes).
Input: quran-align data (github.com/cpfair/quran-align, CC BY 4.0, 24 Nov 2016) unzipped in argv[1]; verse timings of mp3quran.net (cached in argv[2]).
A verse uses the measured times only when our recording has the same length, so a different take is never mixed in; other verses use
the average pace of nine reciters blended with the reciter's own. Encoding: 2 characters per word gap, base 90; verses split by a space.
Reciter files: 20 ms units, first word = verse start. All-reciters file: parts of 8000. A capital-free marker '~' starts a verse that was estimated."""
import json,os,re,sys,urllib.request as U
import concurrent.futures as F
import numpy as np
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));D,C=sys.argv[1:3]
Q=json.load(open(H+'/quran/ar.json'));APP=open(H+'/app.js').read()
T=dict(re.findall(r'(\w+):(\d+)',APP[APP.index('TIMING_ID={'):].split('}')[0]))
M={'afasy':'Alafasy_128kbps','basit':'Abdul_Basit_Murattal_64kbps','basitm':'Abdul_Basit_Mujawwad_128kbps','sudais':'Abdurrahmaan_As-Sudais_192kbps','shatri':'Abu_Bakr_Ash-Shaatree_128kbps','rifai':'Hani_Rifai_192kbps','husary':'Husary_64kbps','minshawi':'Minshawy_Murattal_128kbps','tablawi':'Mohammad_al_Tablaway_128kbps','shuraim':'Saood_ash-Shuraym_128kbps'}
W={(s+1,a+1):len(v.split()) for s,x in enumerate(Q) for a,v in enumerate(x)}
def qa(f):
    s=open(f'{D}/{f}.json').read();s=s[re.search(r'\[\s*\{\s*"',s).start():]
    return {(x['surah'],x['ayah']):x['segments'] for x in json.loads(s) if x.get('segments')}
def starts(g,n):
    a=[None]*(n+1)
    for z in g:
        if z[1]>n:return None
        a[z[0]]=z[2]/1e3
    a[n]=g[-1][3]/1e3
    if a[0] is None or g[-1][1]!=n:return None
    k=[i for i,v in enumerate(a) if v is not None]
    if len(k)<.8*len(a):return None
    r=np.interp(range(n+1),k,[a[i]-a[0] for i in k])
    return r if (np.diff(r)>=-.001).all() and r[-1]>.2 else None
def tm(k,s):
    f=f'{C}/{k}{s}.json'
    if not os.path.exists(f):open(f,'wb').write(U.urlopen(f'https://www.mp3quran.net/api/v3/ayat_timing?surah={s}&read={T[k]}',timeout=60).read())
    return (k,s),{x['ayah']:(x['end_time']-x['start_time'])/1e3 for x in json.load(open(f)) if x['end_time']>x['start_time']}
with F.ThreadPoolExecutor(6) as x:TT=dict(x.map(lambda q:tm(*q),[(k,s) for k in M for s in range(1,115)]))
P={k:{v:x for v,g in qa(f).items() if (x:=starts(g,W[v])) is not None} for k,f in M.items()}
mur=[k for k in M if k!='basitm']
ALL={v:np.mean(o,axis=0) for v in W if len(o:=[P[j][v]/P[j][v][-1] for j in mur if v in P[j]])>=3}
AB=[chr(c) for c in range(33,126) if chr(c) not in '"\\<'][:90];assert len(AB)==90 and '~' not in AB
def enc(x,u):
    q=np.round(np.asarray(x)*u).astype(int);d=np.clip(np.diff(q),0,8099);return ''.join(AB[i//90]+AB[i%90] for i in d)
def write(n,f):
    p=f'{H}/quran/w-{n}.json';json.dump([' '.join(f((s,a)) for a in range(1,len(Q[s-1])+1)) for s in range(1,115)],open(p,'w'),ensure_ascii=False,separators=(',',':'));return os.path.getsize(p)
print('all',len(ALL),write('all',lambda v:enc(ALL[v],8000) if v in ALL else '-'))
for k in M:
    L=lambda v:TT[(k,v[0])].get(v[1])
    df=[L(v)-x[-1] for v,x in P[k].items() if L(v)];m0=float(np.median(df));n=[0,0,0]
    med={}
    for s in range(1,115):
        d=[L(v)-x[-1] for v,x in P[k].items() if v[0]==s and L(v) and x[-1]>4]
        m=float(np.median(d)) if len(d)>=4 else m0;med[s]=m if abs(m-m0)<.6 else m0
    def one(v):
        l=L(v);x=P[k].get(v);c=ALL.get(v)
        if not l:n[2]+=1;return '-'
        m=med[v[0]]
        if x is not None and abs(l-x[-1]-m)<(.8 if x[-1]>5 else .5):n[0]+=1;return enc(x,50)
        n[1]+=1;b=[y for y in (x/x[-1] if x is not None else None,c) if y is not None]
        return '~'+enc(np.mean(b,axis=0)*max(.3,l-max(.1,m)),50) if b else '-'
    z=write(k,one);print(f'{k:9} measured {n[0]} ({n[0]/62.36:.0f}%) estimated {n[1]} none {n[2]}  {z//1024} KB tail {m0:.2f}')
