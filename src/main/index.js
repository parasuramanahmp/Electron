import { app, shell, BrowserWindow, ipcMain } from 'electron'
import { join } from 'path'
import { is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset'
import dotenv from 'dotenv';
dotenv.config();

function createWindow() {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 900,
    height: 670,
    show: false,
    autoHideMenuBar: true,
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      contextIsolation: true, //safely expose APIs
      sandbox: false
    }
  })
  console.log("created window")

  mainWindow.maximize()

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
    console.log("show created window")
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    console.log(details)
    shell.openExternal(details.url)
    return { action: 'deny' }
  })
  mainWindow.webContents.openDevTools()

  // HMR for renderer base on electron-vite cli.
  // Load the remote URL for development or the local html file for production.
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }

  //Event subscription ->used to download progress, auto-update,background tasks   
  setInterval(() => {
    mainWindow.webContents.send('progress-update', {
      percent: Math.floor(Math.random() * 100)
    });
  }, 3000);

  // One-Time Event - > used initial condifg loaded , auth success, first time setup 
  mainWindow.webContents.once('did-finish-load', () => {
    mainWindow.webContents.send('app-ready', {
      status: 'ready'
    });
  });
}



//renderer -> IPC -> Main // IPC – One-Way Message
ipcMain.on("say-hello", (event, message) => {
  console.log(event)
})

//IPC with Response (Request → Reply)

ipcMain.handle("get-app-name", (event, message) => {
  return "Electron App With React"
})






// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {

  createWindow()

  app.on('activate', function () {
    console.log("app is actived")
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit() //for MacOS
  }
})

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and require them here.


