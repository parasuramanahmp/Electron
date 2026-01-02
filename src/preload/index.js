import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

// Custom APIs for renderer
const api = {
  sayHello: (messge) => ipcRenderer.send("say-hello", messge),
  getAppName: () => ipcRenderer.invoke("get-app-name"),
  onProgressUpdate: (callback) => {
    if (typeof callback !== 'function') return;

    const listener = (_event, data) => callback(data);
    ipcRenderer.on('progress-update', listener);

    // unsubscribe function
    return () => {
      ipcRenderer.removeListener('progress-update', listener);
    };
  },
  onceAppReady: (callback) => {
    if (typeof callback !== 'function') return;

    ipcRenderer.once('app-ready', (_event, data) => {
      callback(data);
    });
  }

}

const env = {
  API_END_POINT: process.env.REACT_APP_API_END_POINT,
}

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api) // these API only available only window object
    contextBridge.exposeInMainWorld('env', env)
  } catch (error) {
    console.error(error)
  }
} else {
  window.electron = electronAPI
  window.api = api
  window.env = env
}
