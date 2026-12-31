// Only the private, stored ZIP edition described by packIndex can be opened.
// Independent page buffers keep memory usage bounded during import.
function database(){
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open('microrecall-images',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('pages')
  req.onsuccess=()=>resolve(req.result)
  req.onerror=()=>reject(req.error)
 })
}
const db=database()
async function pageStore(n,bytes){
 const conn=await db
 return new Promise((resolve,reject)=>{
  const tx=conn.transaction('pages',bytes?'readwrite':'readonly'),os=tx.objectStore('pages')
  const req=bytes?os.put(bytes,n):os.get(n)
  tx.oncomplete=()=>resolve(req.result)
  tx.onabort=tx.onerror=()=>reject(tx.error)
 })
}
const offlineNotes=window.offlineNotes={
 ready:false,
 prompt(n){
  pop(title('Read offline')+'<div class="pad"><h3>Import your private scan pack</h3><p class="mt">Choose the original MicroRecall 410-page ZIP from Downloads. Leave it zipped. Keep this screen open during import. Lessons and quizzes work without the scans.</p><p class="source" id="status">Allow about 100 MB of free storage.</p><input id="zip" type="file" aria-label="Scan ZIP" accept=".zip,application/zip,application/x-zip-compressed"></div>')
  const input=$('#zip'),status=$('#status')
  input.onchange=async()=>{
   const f=input.files[0];if(!f)return
   input.disabled=true
   try{
    if(f.size!==packSize)throw new Error('pack')
    for(const [j,[at,len,hash]] of packIndex.entries()){
     const raw=await f.slice(at,at+len).arrayBuffer()
     const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',raw)),v=>v.toString(16).padStart(2,'0')).join('')
     if(digest!==hash)throw new Error('pack')
     await pageStore(j+1,raw)
     if(j%5===0)status.textContent='Saving page '+(j+1)+' of 410…'
    }
    await pageStore('complete','410v1')
    offlineNotes.ready=true
    if(status.isConnected){modal.close();reader(n)}else say('410 pages ready')
   }catch(e){
    input.value='';input.disabled=false
    status.textContent=e.message==='pack'?'This ZIP does not match. Choose the unmodified 410-page pack.':'Cannot store pages. Check storage and file access, then retry.'
   }
  }
 }
}
pageStore('complete').then(v=>{offlineNotes.ready=v==='410v1'}).catch(()=>{})
const liveImages=new Map()
new MutationObserver(()=>{
 for(const [el,url] of liveImages)if(!el.isConnected||!el.closest('main')&&!modal.open){URL.revokeObjectURL(url);liveImages.delete(el)}
 for(const img of document.querySelectorAll('img[data-page]')){
  const n=Number(img.dataset.page);img.removeAttribute('data-page')
  pageStore(n).then(raw=>{
   if(!img.isConnected)return
   if(!raw)throw new Error()
   const url=URL.createObjectURL(new Blob([raw],{type:'image/jpeg'}))
   liveImages.set(img,url);img.src=url
  }).catch(()=>{offlineNotes.ready=false;img.alt='Reopen My notes to restore your scan pack.'})
 }
}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open']})
const api=window.Capacitor
if(api&&api.isNativePlatform()){
 const plugin=name=>api.registerPlugin?api.registerPlugin(name):api.Plugins[name]
 const App=plugin('App'),Files=plugin('Filesystem'),Share=plugin('Share')
 App.addListener('backButton',()=>{
  if(modal.open)modal.close()
  else if(main.querySelector('.studytext'))mapOrigin?mapBack():fromTopic?lesson(fromTopic):listGaps()
  else if(main.querySelector('.gapPanel'))App.minimizeApp()
  else home()
 })
 window.nativeBackup=async data=>{
  try{
   const saved=await Files.writeFile({path:'MicroRecall-progress.json',data,directory:'CACHE',encoding:'utf8'})
   await Share.share({title:'Save your MicroRecall progress',url:saved.uri})
  }catch{say('Backup was not shared. Try again.')}
 }
}
