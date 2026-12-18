#!/usr/bin/env python3
"""由第一冊已完成的譯文，抽出重複出現的短標籤（標題、固定小標、固定句）→ TERMS_<lang>.txt，讓第二冊用語一致。"""
import json,re,sys,collections
V1='/home/claude/321theology/'
s=open(V1+'index.html',encoding='utf8').read()
i=s.index('const ENC = ')+len('const ENC = ')
ENC1,_=json.JSONDecoder().raw_decode(s[i:]); ENC1=ENC1['lessons']
TAG=re.compile(r'(<[^>]+>)')
def segs(x): return [t for t in TAG.split(x) if t and not t.startswith('<')]
def pairs(a,b,out):
    if isinstance(a,dict):
        for k in a:
            if k in b: pairs(a[k],b[k],out)
    elif isinstance(a,list):
        for x,y in zip(a,b): pairs(x,y,out)
    elif isinstance(a,str) and isinstance(b,str):
        sa,sb=segs(a),segs(b)
        if len(sa)==len(sb):
            for x,y in zip(sa,sb):
                x=x.strip();y=y.strip()
                if 2<=len(x)<=90: out.append((x,y))
for lang in sys.argv[1:]:
    out=[]
    for L,en in ENC1.items():
        try: loc=json.load(open(V1+'i18n/%s/%s.json'%(lang,L)))
        except: continue
        pairs(en,loc,out)
    c=collections.defaultdict(collections.Counter)
    for x,y in out: c[x][y]+=1
    rows=[]
    for x,cc in c.items():
        n=sum(cc.values())
        if n>=4:
            y,k=cc.most_common(1)[0]
            if k>=3 and x!=y: rows.append((n,x,y))
    rows.sort(reverse=True)
    with open('TERMS_%s.txt'%lang,'w',encoding='utf8') as f:
        f.write('# 第一冊已定案的固定標籤與用語（英文 → %s）。第二冊遇到相同英文一律用相同譯法。\n'%lang)
        for n,x,y in rows[:400]: f.write('%s\t=>\t%s\n'%(x,y))
    print(lang,len(rows))
