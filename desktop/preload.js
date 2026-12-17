// free signals: https://194-242-56-10.sslip.io/m/gh
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('ergouDesktop', {
  isDesktop: true,
  platform: process.platform,
  minimize: () => ipcRenderer.send('window:minimize'),
  toggleMaximize: () => ipcRenderer.send('window:toggle-maximize'),
  close: () => ipcRenderer.send('window:close'),
});
