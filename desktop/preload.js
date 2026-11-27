// Gives the TES page the same desktop powers it gets when installed from Claude: files, folders, printing, downloads.
const fs=require('fs'),fsp=fs.promises,os=require('os'),path=require('path'),cp=require('child_process');
const {ipcRenderer,shell}=require('electron');
const DOCS=ipcRenderer.sendSync('docs-path');
const X=p=>{p=String(p);if(p==='~/Documents'||p.startsWith('~/Documents/'))return path.join(DOCS,p.slice(12));if(p.startsWith('~/'))return path.join(os.homedir(),p.slice(2));return p;};
const fail=e=>{throw new Error((e&&e.code||'EIO')+': '+(e&&e.message||e));};
const desktop={
 install:{state:async()=>'installed',request:async()=>'installed'},
 permissions:{state:async n=>n?'granted':{'full-access':'granted'},request:async()=>({'full-access':'granted'}),manage:async()=>{}},
 window:{print:async()=>{window.print();return true;},setOptions:async()=>({applied:'now',reloading:false,options:{}})},
 app:{dock:{setIcon:async()=>({written:false}),setBadge:async()=>false}},
 Menu:{popup:async()=>{},setApplicationMenu:async()=>{}},
 fs:{
  readFile:async(p,enc)=>{try{const b=await fsp.readFile(X(p));return enc==='utf8'?b.toString('utf8'):enc==='base64'?b.toString('base64'):new Uint8Array(b);}catch(e){fail(e);}},
  writeFile:async(p,d,enc)=>{try{await fsp.writeFile(X(p),typeof d==='string'?Buffer.from(d,enc||'utf8'):Buffer.from(d));}catch(e){fail(e);}},
  mkdir:async(p,o)=>{try{await fsp.mkdir(X(p),o);}catch(e){if(e.code!=='EEXIST')fail(e);}},
  readdir:async p=>{try{return (await fsp.readdir(X(p),{withFileTypes:true})).map(d=>({name:d.name,isFile:d.isFile(),isDirectory:d.isDirectory(),isSymbolicLink:d.isSymbolicLink()}));}catch(e){fail(e);}},
  stat:async p=>{try{const s=await fsp.stat(X(p));return {size:s.size,mtimeMs:s.mtimeMs,ctimeMs:s.ctimeMs,birthtimeMs:s.birthtimeMs,isFile:s.isFile(),isDirectory:s.isDirectory(),isSymbolicLink:false};}catch(e){fail(e);}},
  exists:async p=>fs.existsSync(X(p)),
  rm:async(p,o)=>{try{await fsp.rm(X(p),o);}catch(e){if(!(o&&o.force))fail(e);}}
 },
 os:{platform:async()=>process.platform,arch:async()=>process.arch,tmpdir:async()=>os.tmpdir(),homedir:async()=>os.homedir()},
 shell:{showItemInFolder:async p=>shell.showItemInFolder(X(p)),openPath:async p=>{await shell.openPath(X(p));},trashItem:async p=>shell.trashItem(X(p))},
 childProcess:{spawn:(cmd,args)=>{const c=cp.spawn(cmd,args||[],{windowsHide:true});c.stdout.setEncoding('utf8');c.stderr.setEncoding('utf8');
  return {stdout:{on:(e,f)=>c.stdout.on(e,f)},stderr:{on:(e,f)=>c.stderr.on(e,f)},on:(e,f)=>c.on(e,f),kill:async()=>c.kill(),pid:Promise.resolve(c.pid)};}}
};
const downloads={save:async({filename,data})=>{const p=await ipcRenderer.invoke('save-dialog',filename);if(!p)throw {code:'declined',message:'cancelled'};
 const buf=typeof data==='string'?Buffer.from(data,'utf8'):data instanceof Blob?Buffer.from(await data.arrayBuffer()):Buffer.from(data);await fsp.writeFile(p,buf);return {status:'saved'};}};
// Icon sets and other app files, read from disk (fetch cannot read local files).
window.__readAsset=p=>fsp.readFile(path.join(__dirname,'app',String(p).replace(/\.\.+/g,'')),'utf8');
window.__readAssetB64=p=>fsp.readFile(path.join(__dirname,'app',String(p).replace(/\.\.+/g,''))).then(b=>b.toString('base64'));
window.claude={use:async n=>n==='desktop'?desktop:n==='downloads'?downloads:null};
