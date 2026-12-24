/* Il gioco sta nella cache 'aranceri' e si apre anche senza internet.
   La versione nuova la scarica il gioco stesso (funzione aggiorna), quando il giocatore tocca il pulsante.
   Emergenza: aprire il sito con ?nuova in fondo all'indirizzo riscarica tutto. */
const C='aranceri',FISSI=['manifest.webmanifest','icona-192.png','icona-512.png','icona-180.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);
  if(!await c.match('index.html'))await c.add('index.html');
  await c.addAll(FISSI);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.origin!=location.origin||u.pathname.endsWith('.apk'))return;
  if(r.mode=='navigate')return e.respondWith((async()=>{const c=await caches.open(C);
    if(u.searchParams.has('nuova')){try{const n=await fetch('index.html?t='+Date.now(),{cache:'no-store'});if(n.ok){await c.put('index.html',n.clone());return n}}catch(x){}}
    return await c.match('index.html')||fetch(r)})());
  if(u.search||u.pathname.endsWith('versione.json'))return;
  e.respondWith(caches.open(C).then(c=>c.match(r)).then(m=>m||fetch(r)))});
