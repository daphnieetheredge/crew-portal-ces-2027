/* Crew Portal service worker — management-only push (Richard approved 2026-12-24).
   Crew/leads never subscribe; subscription UI is behind the management PIN.
   Backend sends web-push with VAPID keys; payload JSON: {title, body, url, tag} */
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('push',e=>{
  let d={title:'Crew Portal — CES 2027',body:'New management alert. Tap to open.',url:'./index.html?view=mgmt',tag:'crew-portal'};
  try{const j=e.data?e.data.json():null;if(j)d=Object.assign(d,j)}catch(err){try{d.body=e.data.text()||d.body}catch(_){}}
  e.waitUntil(self.registration.showNotification(d.title,{body:d.body,tag:d.tag,icon:'icon-192.png',badge:'icon-192.png',
    data:{url:d.url||'./index.html?view=mgmt'},renotify:true}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const url=(e.notification.data&&e.notification.data.url)||'./index.html?view=mgmt';
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
    for(const c of list){if('focus' in c){c.navigate(url);return c.focus()}}
    return clients.openWindow(url);
  }));
});
/* Backend may rotate the subscription; page re-subscribes on next management visit. */
self.addEventListener('pushsubscriptionchange',e=>{
  e.waitUntil(self.registration.pushManager.getSubscription().then(()=>{}));
});
