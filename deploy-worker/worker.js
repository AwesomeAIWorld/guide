import FILES from './site.js';
const cache = new Map();
function body(b64){ if(!cache.has(b64)){ const s=atob(b64); const u=new Uint8Array(s.length); for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i); cache.set(b64,u);} return cache.get(b64); }
function resolve(path){
  if (FILES[path]) return path;
  if (path.endsWith('/') && FILES[path+'index.html']) return path+'index.html';
  if (FILES[path+'.html']) return path+'.html';
  if (FILES[path+'/index.html']) return path+'/index.html';
  return null;
}
export default {
  async fetch(req) {
    const url = new URL(req.url);
    let path = decodeURIComponent(url.pathname);
    if (path.endsWith('.html') && path !== '/404.html') {
      const clean = path.replace(/index\.html$/, '').replace(/\.html$/, '');
      return Response.redirect(url.origin + clean + url.search, 301);
    }
    const hit = resolve(path);
    const key = hit || '/404.html';
    const [ct, b64] = FILES[key];
    const headers = { 'content-type': ct };
    headers['cache-control'] = key.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'public, max-age=300';
    return new Response(req.method === 'HEAD' ? null : body(b64), { status: hit ? 200 : 404, headers });
  }
};
