const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

function createWindow() {
  // Створюємо вікно браузера з налаштованими параметрами
  const win = new BrowserWindow({
    width: 1100,
    height: 800,
    resizable: false, // Заборона зміни розміру вікна
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true
    },
    backgroundColor: '#2e3440',
    title: 'Electron Build App',
    icon: path.join(__dirname, '../build/icon.png')
  });

  // Вимикаємо стандартне меню
  Menu.setApplicationMenu(null);

  // Завантажуємо HTML файл
  win.loadFile(path.join(__dirname, '../index.html'));

  // Відкриваємо DevTools в режимі розробки (опціонально)
  // win.webContents.openDevTools();

  // Обробка закриття вікна
  win.on('closed', () => {
    console.log('Вікно закрито');
  });
}

// Коли Electron завершив ініціалізацію
app.whenReady().then(() => {
  createWindow();

  // На macOS звичайно заново створюють вікно при кліку на іконку в dock
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Закриття всіх вікон (окрім macOS)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// Обробка помилок
process.on('uncaughtException', (error) => {
  console.error('Необроблена помилка:', error);
});
