const {app,BrowserWindow,ipcMain,dialog,shell}=require('electron');
const path=require('path');
const {autoUpdater}=require('electron-updater');

if(process.platform==='win32')app.setAppUserModelId('com.rupeemetrics.tes');
if(!app.requestSingleInstanceLock())app.quit();
let win;

function create(){
 win=new BrowserWindow({width:1440,height:900,minWidth:1000,minHeight:640,backgroundColor:'#0a0e16',title:'TES - The Edit Studio',
  icon:path.join(__dirname,'app','icon.png'),autoHideMenuBar:true,show:false,
  webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:false,nodeIntegration:false,sandbox:false,spellcheck:true}});
 win.removeMenu();
 win.once('ready-to-show',()=>{win.maximize();win.show();});
 win.loadFile(path.join(__dirname,'app','index.html'));
 // Links open in the normal browser; the app never navigates away from itself.
 win.webContents.setWindowOpenHandler(({url})=>{if(/^https:\/\//.test(url))shell.openExternal(url);return {action:'deny'};});
 win.webContents.on('will-navigate',(e,url)=>{if(!url.startsWith('file:')){e.preventDefault();if(/^https:\/\//.test(url))shell.openExternal(url);}});
 win.webContents.on('before-input-event',(e,i)=>{if(i.type==='keyDown'&&(i.key==='F12'||(i.control&&i.shift&&i.key.toLowerCase()==='i')))win.webContents.toggleDevTools();});
}

app.on('second-instance',()=>{if(win){if(win.isMinimized())win.restore();win.focus();}});
ipcMain.on('docs-path',e=>{e.returnValue=app.getPath('documents');});
ipcMain.handle('save-dialog',async(e,name)=>{const r=await dialog.showSaveDialog(win,{defaultPath:path.join(app.getPath('downloads'),name)});return r.canceled?null:r.filePath;});

app.whenReady().then(()=>{
 create();
 // Checks GitHub Releases for a newer version, downloads it quietly and installs it the next time TES closes.
 if(app.isPackaged&&!process.env.PORTABLE_EXECUTABLE_DIR){
  autoUpdater.on('update-downloaded',info=>{
   dialog.showMessageBox(win,{type:'info',buttons:['Restart now','Later'],defaultId:0,title:'Update ready',
    message:`TES ${info.version} is ready to install.`,detail:'Restart now to update, or it will install the next time you close TES.'})
    .then(r=>{if(r.response===0)autoUpdater.quitAndInstall();});
  });
  autoUpdater.checkForUpdates().catch(()=>{});
 }
});
app.on('window-all-closed',()=>app.quit());
