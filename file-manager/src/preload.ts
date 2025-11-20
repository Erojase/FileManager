// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts

import { contextBridge, ipcRenderer } from 'electron';

export interface FileItem {
  name: string;
  path: string;
  isDirectory: boolean;
  size: number;
  modified: Date;
  extension: string;
}

export interface CommonFolders {
  home: string;
  desktop: string;
  documents: string;
  downloads: string;
  pictures: string;
  music: string;
  videos: string;
}

// Expose protected methods that allow the renderer process to use
// ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  readDir: (dirPath: string) => ipcRenderer.invoke('fs:readDir', dirPath),
  getDrives: () => ipcRenderer.invoke('fs:getDrives'),
  getCommonFolders: () => ipcRenderer.invoke('fs:getCommonFolders'),
  openFile: (filePath: string) => ipcRenderer.invoke('fs:openFile', filePath),
});
