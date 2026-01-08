# Fuku - AI-Powered File Explorer with Crush

An intelligent file explorer built with Tauri v2, React, and Rust that uses [Charm's Crush](https://github.com/charmbracelet/crush) as the AI engine to help you find, analyze, and manage files using natural language.

> **🏆 Hackathon Project**: Built for the [Dynamous Kiro Hackathon](https://dynamous.ai/kiro-hackathon) (January 5-23, 2026)

## 🚀 Features

- 🔍 **Natural Language File Search**: "Find all TypeScript files related to authentication"
- 🤖 **AI-Powered Safety Analysis**: Understand consequences before deleting files
- 🏠 **Local AI Support**: Works with Ollama, LM Studio for privacy-focused workflows
- ☁️ **Cloud AI Integration**: Supports OpenAI and custom providers
- ⚡ **Global Keyboard Shortcuts**: Quick access from anywhere
- 🚀 **Auto-start with System**: Always available when you need it
- 🖥️ **Cross-Platform**: Native performance on Linux, Windows, macOS

## 🎯 Value Proposition

**Problem**: Developers and power users struggle to efficiently navigate and manage large file structures, especially when trying to understand the relationships and safety implications of file operations.

**Solution**: Fuku combines the power of AI with a modern file explorer interface, allowing users to search for files using natural language and get intelligent analysis about file operations before executing them.

**Target Users**:
- Developers navigating complex codebases
- System administrators managing server files
- Privacy-conscious users preferring local AI
- Power users wanting intelligent file management

## 📋 Prerequisites

### Required
- **Node.js** (v18 or higher)
- **Rust** (latest stable)
- **Crush CLI**: The AI engine powering file operations

### Install Crush CLI

```bash
# Homebrew (macOS/Linux)
brew install charmbracelet/tap/crush

# NPM
npm install -g @charmland/crush

# Or download from: https://github.com/charmbracelet/crush/releases
```

### Local AI Setup (Optional but Recommended)

For privacy-focused workflows, install a local AI provider:

```bash
# Ollama (Recommended)
curl -fsSL https://ollama.ai/install.sh | sh
ollama pull llama3.2

# Or LM Studio
# Download from: https://lmstudio.ai
```

## 🛠️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Zacxxx/fuku
cd fuku
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure AI Provider (First Run)

Launch the application and configure your preferred AI provider:

```bash
npm run dev
```

1. Click the Settings (⚙️) icon
2. Choose a provider preset:
   - **Ollama (Local)**: `http://localhost:11434/v1` with model `llama3.2`
   - **LM Studio (Local)**: `http://localhost:1234/v1`
   - **OpenAI (Cloud)**: Requires API key
3. Save configuration

### 4. Start Using Fuku

- Type natural language queries in the search bar
- Example: "Find all JavaScript files modified in the last week"
- Click on files to analyze their safety for removal
- Use keyboard shortcuts for quick access

## 🏗️ Architecture

### Technology Stack

- **Backend**: Rust + Tauri v2 (native performance, cross-platform)
- **Frontend**: React + TypeScript + Tailwind CSS (modern, responsive UI)
- **AI Engine**: Charm's Crush CLI (subprocess integration)
- **Build System**: Vite (fast development and optimized builds)

### Key Components

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   React UI      │───▶│  Tauri Commands  │───▶│  Rust Backend   │
│                 │    │                  │    │                 │
│ • FileExplorer  │    │ • ai_search_files│    │ • CrushService  │
│ • SettingsModal │    │ • ai_analyze_file│    │ • FileOps       │
│ • TypeScript    │    │ • configure_ai   │    │ • Commands      │
└─────────────────┘    └──────────────────┘    └─────────────────┘
                                                         │
                                                         ▼
                                                ┌─────────────────┐
                                                │   Crush CLI     │
                                                │                 │
                                                │ • AI Providers  │
                                                │ • File Analysis │
                                                │ • NLP Processing│
                                                └─────────────────┘
```

### Data Flow

1. **User Input**: Natural language query in React UI
2. **API Call**: Frontend calls Tauri command
3. **AI Processing**: Rust backend invokes Crush CLI subprocess
4. **Response Parsing**: Extract file paths and analysis from Crush output
5. **UI Update**: Display results in file explorer interface

## 🎮 Usage Examples

### File Search Queries

```
"Find all Python files that contain database connections"
"Show me configuration files modified today"
"List all large files over 100MB"
"Find TypeScript components related to user authentication"
```

### Safety Analysis

```
Right-click any file → "Analyze Safety"
- Understand dependencies
- See potential impact of deletion
- Get recommendations for safe removal
```

### Provider Configuration

```typescript
// Local Ollama Setup
{
  name: "Ollama",
  base_url: "http://localhost:11434/v1",
  model_id: "llama3.2",
  // No API key required
}

// OpenAI Setup
{
  name: "OpenAI",
  base_url: "https://api.openai.com/v1",
  model_id: "gpt-4",
  api_key: "sk-..." // Required
}
```

## 🚧 Development

### Development Server

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Project Structure

```
fuku/
├── .kiro/                  # Kiro CLI configuration
│   ├── steering/          # Project documentation
│   └── prompts/           # Custom development prompts
├── src-tauri/             # Rust backend
│   ├── src/
│   │   ├── main.rs       # Application entry
│   │   ├── ai_service.rs # Crush integration
│   │   ├── commands.rs   # Tauri commands
│   │   └── file_ops.rs   # File operations
│   └── Cargo.toml
├── src/                   # React frontend
│   ├── components/       # UI components
│   ├── services/         # API layer
│   └── types.ts          # Type definitions
└── package.json
```

## 🔧 Troubleshooting

### Common Issues

**1. Crush CLI Not Found**
```bash
# Verify installation
crush --version

# Add to PATH if needed
export PATH="$PATH:/path/to/crush"
```

**2. Local AI Not Responding**
```bash
# Check Ollama status
ollama list
ollama serve

# Check LM Studio
# Ensure server is running on localhost:1234
```

**3. Permission Errors**
```bash
# Linux/macOS: Ensure proper permissions
chmod +x crush

# Windows: Run as administrator if needed
```

**4. Build Errors**
```bash
# Clear cache and reinstall
rm -rf node_modules dist
npm install
npm run dev
```

## 🏆 Hackathon Submission

This project was built for the **Dynamous Kiro Hackathon** with the following goals:

- **Real-World Problem**: Intelligent file management for developers and power users
- **AI Integration**: Leveraging Crush CLI for natural language processing
- **Modern Architecture**: Clean, maintainable code with Rust + React
- **Cross-Platform**: Works on all major operating systems
- **Privacy-First**: Local AI support for sensitive environments

### Key Innovations

1. **Subprocess AI Integration**: Novel approach using Crush CLI as AI engine
2. **Dynamic Configuration**: Runtime AI provider switching
3. **Natural Language File Operations**: Intuitive search and analysis
4. **Privacy-Focused Design**: Local AI prioritization

## 📄 License

MIT License - see LICENSE file for details.

## 🤝 Contributing

This is a hackathon project, but contributions and feedback are welcome!

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 🙏 Acknowledgments

- **Charm Team** for the amazing Crush CLI
- **Tauri Team** for the excellent desktop framework
- **Dynamous** for organizing the hackathon
- **Kiro CLI** for development workflow assistance
