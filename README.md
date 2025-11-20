# FileManager

A modern, lightweight file manager desktop application built with Electron, React, and TypeScript. Created for learning and fun!

## Features (MVP v1.0)

### Current Features

- **File System Navigation**
  - Browse directories and view file listings
  - Click folders to navigate into them
  - Click files to open them with default applications
  - Visual distinction between files and folders with emoji icons

- **Navigation Controls**
  - Back/Forward navigation buttons with history tracking
  - "Up" button to navigate to parent directory
  - Current path display showing your location

- **Quick Access Sidebar**
  - Home directory
  - Desktop
  - Documents
  - Downloads
  - Pictures
  - Music
  - Videos

- **Drive Access**
  - View all available drives (Windows: C:\, D:\, etc.; Linux/Mac: /)
  - Quick navigation to any drive

- **File Information Display**
  - File/folder name
  - File size (formatted in B, KB, MB, GB, TB)
  - Last modified date and time
  - File extension/type
  - Automatic sorting (folders first, then alphabetically)

- **User Interface**
  - Clean, modern design
  - Hover effects for better interactivity
  - Loading states
  - Error handling with user-friendly messages
  - Responsive table layout
  - Custom scrollbars

## Technology Stack

- **Electron 33.2.1** - Desktop application framework
- **React 19.0.0** - UI library
- **TypeScript 4.5.4** - Type-safe development
- **Webpack** - Module bundling
- **Electron Forge** - Build and packaging

## Security Features

- Context isolation enabled
- Node integration disabled in renderer
- Secure IPC communication via contextBridge
- No direct Node.js access from renderer process

## Project Structure

```
file-manager/
├── src/
│   ├── index.ts           # Main process (Electron)
│   ├── preload.ts         # Preload script (IPC bridge)
│   ├── index.tsx          # React entry point
│   ├── App.tsx            # Main app component
│   ├── types.ts           # TypeScript interfaces
│   ├── index.css          # Global styles
│   └── components/
│       ├── TopMenu.tsx    # Navigation bar component
│       ├── LateralBar.tsx # Sidebar component
│       └── MainView.tsx   # File listing component
├── package.json
├── tsconfig.json
├── forge.config.ts
└── webpack.*.ts
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher recommended)
- npm (comes with Node.js)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd FileManager/file-manager
```

2. Install dependencies:
```bash
npm install
```

### Development

Run the application in development mode:

```bash
npm start
```

This will:
- Start the Electron app
- Enable hot reloading
- Open DevTools automatically (development mode only)

### Building

Create a distributable package:

```bash
npm run package
```

Create installers for your platform:

```bash
npm run make
```

Installers will be created in the `out/make/` directory.

### Linting

Check code quality:

```bash
npm run lint
```

## Platform Support

The application is built with cross-platform support:

- **Windows** - Squirrel installer (.exe)
- **macOS** - ZIP package
- **Linux** - DEB and RPM packages

## Future Roadmap

The original vision includes:

### Phase 2: Tagging System
- Automatic tagging by file type (Documents, Images, Videos, Audio, Code, etc.)
- Custom user-defined tags
- Tag-based filtering and search
- Tag management UI (create, edit, delete)
- Color-coded tags

### Phase 3: Advanced Features
- File operations (copy, move, delete, rename)
- Multi-file selection
- Drag and drop support
- Search functionality
- File preview panel
- Keyboard shortcuts
- Dark mode theme
- Settings/preferences
- Bookmarks/favorites

## Contributing

This is a personal learning project, but suggestions and feedback are welcome!

## Author

**Eduardo**
eduardo.rojas.sanchez@alumnojoyfe.iepgroup.es

## License

MIT License - Feel free to use this project for learning and fun!

## Acknowledgments

- Built with Electron's excellent documentation
- Inspired by traditional file managers (Windows Explorer, Finder, etc.)
- Using emoji icons for simplicity in the MVP

---

**Note:** This is an MVP (Minimum Viable Product) release. The core file browsing functionality is complete, but many planned features are still in development. See the Future Roadmap section for what's coming next!
