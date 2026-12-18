#!/usr/bin/env python3
"""查聖經經文：bv.py <ja|ko|id|ceb> "John 3:16" 或 "John 3:16-18"（英文書名）。印出該語言版本的經文。"""
import json,sys,re,os
B='/home/claude/bible/'
toc=json.load(open(B+'toc.json'))
shard={b['id']:b['shard'] for b in toc}
names={}
for b in toc:
    names[b['en'].lower()]=b['id']
    names[b['id'].lower()]=b['id']
def load(lang,book):
    return json.load(open(B+'bible.%s.%s.json'%(lang,shard[book])))[book]
def verses(lang,book,ch):
    d=load(lang,book)[ch-1]; out={}; last=None
    for para in d:
        i=1 if para and para[0]=='p' else 0
        items=para[i:]
        j=0
        while j+1<len(items):
            if isinstance(items[j],int):
                n=items[j]
                if n==0 and last: out[last]=out[last]+items[j+1]   # 詩文續行（節號 0）併入上一節
                else: out[n]=items[j+1]; last=n
                j+=2
            else: j+=1
    return out
def get(lang,ref):
    m=re.match(r'^(.+?)\s+(\d+):(\d+)(?:-(\d+))?$',ref.strip())
    if not m: return 'ERR bad ref'
    b=names.get(m.group(1).lower()); 
    if not b: return 'ERR unknown book'
    ch=int(m.group(2)); a=int(m.group(3)); z=int(m.group(4) or a)
    v=verses(lang,b,ch)
    return '\n'.join('%d %s'%(n,v.get(n,'(none)')) for n in range(a,z+1))
if __name__=='__main__':
    print(get(sys.argv[1],' '.join(sys.argv[2:])))
