# Technical Architecture - Fuku

## Technology Stack

### Backend (Rust + Tauri v2)
- **Framework**: Tauri v2 for native desktop application
- **Language**: Rust for performance and safety
- **AI Integration**: Subprocess calls to Crush CLI
- **File Operations**: Native filesystem access via Tauri plugins

### Frontend (React + TypeScript)
- **Framework**: React 18 with TypeScript for type safety
- **Styling**: Tailwind CSS for rapid UI development
- **Build Tool**: Vite for fast development and optimized builds
- **Icons**: Lucide React for consistent iconography

### AI Engine
- **Primary**: Charm's Crush CLI as subprocess
- **Providers**: Configurable support for OpenAI, Ollama, LM Studio, custom endpoints
- **Configuration**: Dynamic Crush config generation

## Architecture Patterns

### Clean Architecture
```
Frontend (React) → API Layer (Tauri Commands) → Business Logic (Rust) → External Services (Crush CLI)
```

### Key Components

1. **CrushService**: Manages AI provider configuration and subprocess calls
2. **FileOperations**: Handles native file system interactions
3. **Commands**: Tauri command handlers for frontend-backend communication
4. **Types**: Shared data structures between Rust and TypeScript

### Data Flow

1. User input → React components
2. API calls → Tauri commands
3. Business logic → Rust services
4. External calls → Crush CLI subprocess
5. Response parsing → Structured data
6. UI updates → React state management

## Security Considerations

- **Subprocess Safety**: Validated input to Crush CLI calls
- **File Access**: Scoped filesystem permissions via Tauri
- **API Keys**: Secure storage of provider credentials
- **Cross-Platform**: Consistent security model across platforms

## Performance Optimizations

- **Async Operations**: Non-blocking AI calls and file operations
- **Efficient Parsing**: Minimal overhead in response processing
- **Resource Management**: Proper cleanup of subprocess handles
- **UI Responsiveness**: Loading states and error handling
