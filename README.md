# 📝 Task Manager Pro

A modern task management application built with vanilla JavaScript and Webpack.

## ✨ Features

- ✅ Add, complete, and delete tasks
- 🎨 Priority levels (Low, Medium, High)
- 🔍 Filter tasks (All, Active, Completed)
- 💾 LocalStorage persistence
- 📱 Responsive design
- 🔥 Hot module replacement

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation
```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/task-manager-webpack.git

# Navigate to project
cd task-manager-webpack

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open automatically at `http://localhost:8080`

## 📦 Build Commands
```bash
npm run dev     # Start development server with hot reload
npm run build   # Build for production
npm run watch   # Watch mode
```

## 🛠️ Built With

- **Webpack 5** - Module bundler
- **Vanilla JavaScript** - No frameworks
- **CSS3** - Styling
- **LocalStorage API** - Data persistence

## 📂 Project Structure
```
task-manager-app/
├── src/
│   ├── index.js              # Entry point
│   ├── template.html         # HTML template
│   ├── modules/
│   │   ├── taskManager.js    # Business logic
│   │   ├── storage.js        # LocalStorage handling
│   │   └── ui.js             # DOM manipulation
│   └── styles/
│       ├── main.css          # Main styles
│       └── components.css    # Component styles
├── webpack.config.js         # Webpack configuration
└── package.json              # Dependencies & scripts
```

## 🎓 Learning Outcomes

This project demonstrates:
- ES6 Modules and imports/exports
- Webpack configuration and bundling
- CSS and HTML loading with webpack
- Class-based JavaScript architecture
- LocalStorage for data persistence
- Event delegation
- Separation of concerns

## 📝 License

MIT

## 👨‍💻 Author

Kingsley Ivom - [GitHub] (https://github.com/legacy-king/task-manager-webpack.git)