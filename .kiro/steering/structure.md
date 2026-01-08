# Project Structure - Fuku

## Directory Organization

```
fuku/
├── .kiro/                      # Kiro CLI configuration
│   ├── steering/               # Project steering documents
│   │   ├── product.md         # Product requirements and vision
│   │   ├── tech.md            # Technical architecture
│   │   └── structure.md       # This file - project organization
│   └── prompts/               # Custom Kiro prompts
├── src-tauri/                 # Rust backend
│   ├── src/
│   │   ├── main.rs           # Application entry point
│   │   ├── commands.rs       # Tauri command handlers
│   │   ├── ai_service.rs     # Crush CLI integration
│   │   ├── file_ops.rs       # File system operations
│   │   └── types.rs          # Shared data structures
│   ├── Cargo.toml            # Rust dependencies
│   ├── tauri.conf.json       # Tauri configuration
│   └── build.rs              # Build script
├── src/                       # React frontend
│   ├── components/           # UI components
│   │   ├── FileExplorer.tsx  # Main file browser interface
│   │   └── SettingsModal.tsx # Configuration UI
│   ├── services/             # API client layer
│   │   └── fileService.ts    # Tauri API wrapper
│   ├── types.ts              # TypeScript type definitions
│   ├── App.tsx               # Root application component
│   ├── main.tsx              # React entry point
│   └── index.css             # Global styles
├── public/                    # Static assets
├── dist/                      # Build output (generated)
├── package.json              # Node.js dependencies
├── vite.config.ts            # Vite configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript configuration
├── README.md                 # Project documentation
└── DEVLOG.md                 # Development log
```

## Code Organization Principles

### Backend (Rust)
- **Separation of Concerns**: Each module has a single responsibility
- **Type Safety**: Comprehensive type definitions in `types.rs`
- **Error Handling**: Consistent Result<T, String> pattern
- **Async/Await**: Non-blocking operations throughout

### Frontend (React)
- **Component-Based**: Reusable UI components
- **Type Safety**: Full TypeScript coverage
- **Service Layer**: Clean API abstraction
- **State Management**: React hooks for local state

### Configuration
- **Environment-Specific**: Development vs production builds
- **Cross-Platform**: Consistent behavior across OS
- **Extensible**: Easy to add new features and providers

## Development Workflow

1. **Backend Changes**: Modify Rust code in `src-tauri/src/`
2. **Frontend Changes**: Update React components in `src/`
3. **API Changes**: Update both Tauri commands and TypeScript service layer
4. **Testing**: Manual testing via `npm run dev`
5. **Building**: Production builds via `npm run build`

## Key Files

- **`src-tauri/src/main.rs`**: Application bootstrap and plugin configuration
- **`src-tauri/src/ai_service.rs`**: Core AI integration logic
- **`src/components/FileExplorer.tsx`**: Primary user interface
- **`src/services/fileService.ts`**: Frontend-backend communication
- **`tauri.conf.json`**: Application configuration and permissions
