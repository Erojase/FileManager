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

export interface ElectronAPI {
  readDir: (dirPath: string) => Promise<{ success: boolean; data?: FileItem[]; error?: string }>;
  getDrives: () => Promise<{ success: boolean; data?: string[]; error?: string }>;
  getCommonFolders: () => Promise<{ success: boolean; data?: CommonFolders; error?: string }>;
  openFile: (filePath: string) => Promise<{ success: boolean; error?: string }>;
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}
