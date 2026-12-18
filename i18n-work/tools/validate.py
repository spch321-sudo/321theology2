#!/usr/bin/env python3
"""validate.py <lang> <Lxx>：比對 src/<Lxx>.en.json 與 out/<lang>/<Lxx>.json
檢查：JSON 可解析、鍵與清單長度一致、每個字串的 HTML 標籤骨架（含屬性）逐一相同、長度比、殘留英文段落。"""
import json,re,sys
lang,L=sys.argv[1],sys.argv[2]
en=json.load(open('src/%s.en.json'%L))
try: out=json.load(open('out/%s/%s.json'%(lang,L)))
except Exception as e: print('FAIL 無法讀取/解析 JSON:',e); sys.exit(1)
errs=[]; warns=[]
TAG=re.compile(r'<[^>]+>')
def walk(a,b,p):
    if isinstance(a,dict):
        if not isinstance(b,dict): errs.append(p+' 型別不同'); return
        if set(a)!=set(b): errs.append('%s 鍵不同 缺:%s 多:%s'%(p,set(a)-set(b),set(b)-set(a)))
        for k in a:
            if k in b: walk(a[k],b[k],p+'.'+k)
    elif isinstance(a,list):
        if not isinstance(b,list) or len(a)!=len(b): errs.append('%s 清單長度 %d vs %s'%(p,len(a),len(b) if isinstance(b,list) else '非清單')); return
        for i,(x,y) in enumerate(zip(a,b)): walk(x,y,'%s[%d]'%(p,i))
    elif isinstance(a,str):
        if not isinstance(b,str): errs.append(p+' 應為字串'); return
        ta,tb=TAG.findall(a),TAG.findall(b)
        if ta!=tb:
            # 允許 data-ref 以外屬性以外的差異？不允許；找第一個差異
            for i,(x,y) in enumerate(zip(ta,tb)):
                if x!=y: errs.append('%s 標籤第%d個不同: %r vs %r'%(p,i,x,y)); break
            else: errs.append('%s 標籤數 %d vs %d'%(p,len(ta),len(tb)))
        la,lb=len(re.sub(TAG,'',a)),len(re.sub(TAG,'',b))
        if la>=300:
            r=lb/la
            lo,hi=(0.25,1.4)
            if r<lo or r>hi: warns.append('%s 長度比 %.2f (%d→%d)'%(p,r,la,lb))
        if la>=60 and b.strip()==a.strip(): errs.append(p+' 未翻譯（與英文相同）')
        if re.search(r'[\u4e00-\u9fff]',re.sub(TAG,'',b)) and lang!='ja': warns.append(p+' 含漢字')
    else:
        if a!=b: errs.append('%s 值不同 %r vs %r'%(p,a,b))
walk(en,out,L)
print('%s %s: %s  (錯誤 %d、警告 %d)'%(lang,L,'PASS' if not errs else 'FAIL',len(errs),len(warns)))
for e in errs[:15]: print('  ✗',e)
for w in warns[:8]: print('  ! ',w)
sys.exit(1 if errs else 0)
