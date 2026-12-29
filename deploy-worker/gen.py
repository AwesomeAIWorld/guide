import os, base64, json, mimetypes
root='../docs/.vitepress/dist'
files={}
for d,_,fs in os.walk(root):
    for f in fs:
        p=os.path.join(d,f); rel='/'+os.path.relpath(p,root).replace(os.sep,'/')
        if rel.endswith('/.nojekyll'): continue
        ct=mimetypes.guess_type(p)[0] or 'application/octet-stream'
        if rel.endswith('.js'): ct='application/javascript'
        if rel.endswith(('.html','.css','.js','.svg','.xml','.json')) or ct.startswith('text/'): ct+='; charset=utf-8'
        files[rel]=[ct, base64.b64encode(open(p,'rb').read()).decode()]
open('site.js','w').write('export default '+json.dumps(files)+';')
print(len(files))
