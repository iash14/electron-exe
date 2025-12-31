const { contextBridge } = require('electron');

// Експортуємо безпечні API для рендер-процесу
contextBridge.exposeInMainWorld('electronAPI', {
  platform: process.platform,
  version: process.versions.electron,
  node: process.versions.node,
  chrome: process.versions.chrome
});

// Коли DOM завантажено
window.addEventListener('DOMContentLoaded', () => {
  console.log('Preload script виконано успішно');
  console.log('Electron версія:', process.versions.electron);
  console.log('Node версія:', process.versions.node);
  console.log('Chrome версія:', process.versions.chrome);
});
