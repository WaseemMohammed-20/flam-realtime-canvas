# 🎨 Real-Time Drawing Canvas

An interactive whiteboard application built with **React**, **TypeScript**, **Vite**, and **HTML5 Canvas**. The application provides a smooth drawing experience with multiple drawing tools, editing capabilities, and an intuitive user interface.

## 🚀 Live Demo

🔗 [https://your-vercel-link.vercel.app](https://vercel.com/waseemmohammed969-1962s-projects/flam-realtime-canvas/AaDDhLy7DmCM5Q4Yumz8JaotGhsy)

## 📂 GitHub Repository

🔗[ https://github.com/your-username/flam-realtime-canvas](https://flam-realtime-canvas.vercel.app/)

---

## ✨ Features

- ✏️ Pencil Tool
- ⬜ Rectangle Tool
- ⚪ Circle Tool
- 📏 Line Tool
- ➡️ Arrow Tool
- 🎯 Shape Selection
- ✋ Move Shapes
- 📐 Resize Shapes
- 🗑️ Delete Shapes
- ↩️ Undo & Redo
- 🎨 Color Picker
- 🖌️ Stroke Width Control
- 🔍 Zoom
- ✋ Pan Canvas
- 🌍 Infinite Canvas
- 📤 Export Canvas (PNG/PDF)

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React | UI Development |
| TypeScript | Type Safety |
| Vite | Build Tool |
| HTML5 Canvas | Drawing Engine |
| Zustand | State Management |
| CSS | Styling |

---

## 📁 Project Structure

## 📁 Project Structure

```text
realtime-drawing-canvas/
│
├── public/
│   ├── favicon.ico
│   ├── screenshots/
│   │   ├── home.png
│   │   ├── drawing.png
│   │   └── export.png
│   └── assets/
│
├── src/
│   │
│   ├── assets/
│   │   ├── icons/
│   │   ├── images/
│   │   └── logo.svg
│   │
│   ├── components/
│   │   ├── canvas/
│   │   │   ├── Canvas.tsx
│   │   │   ├── CanvasRenderer.ts
│   │   │   ├── CanvasToolbar.tsx
│   │   │   └── CanvasUtils.ts
│   │   │
│   │   ├── toolbar/
│   │   │   ├── Toolbar.tsx
│   │   │   ├── ColorPicker.tsx
│   │   │   ├── StrokeSelector.tsx
│   │   │   └── ToolButton.tsx
│   │   │
│   │   ├── sidebar/
│   │   │   └── Sidebar.tsx
│   │   │
│   │   └── common/
│   │       ├── Button.tsx
│   │       ├── Modal.tsx
│   │       └── Loader.tsx
│   │
│   ├── store/
│   │   └── canvasStore.ts
│   │
│   ├── hooks/
│   │   ├── useCanvas.ts
│   │   ├── useHistory.ts
│   │   └── useKeyboard.ts
│   │
│   ├── types/
│   │   └── canvas.ts
│   │
│   ├── utils/
│   │   ├── generateId.ts
│   │   ├── geometry.ts
│   │   ├── hitTest.ts
│   │   ├── exportCanvas.ts
│   │   └── constants.ts
│   │
│   ├── styles/
│   │   └── globals.css
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
│
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
├── README.md
└── LICENSE
```

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/your-username/flam-realtime-canvas.git
```

Go to the project folder:

```bash
cd flam-realtime-canvas
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

---

## 📦 Build for Production

```bash
npm run build
```

---

## 📸 Screenshots

### Home

<img width="1918" height="966" alt="image" src="https://github.com/user-attachments/assets/471fe684-0eff-4f81-a756-09075f38277c" />


## 🎯 Future Improvements

- Real-time collaboration
- Text Tool
- Keyboard shortcuts
- Auto Save
- Save & Load Whiteboards
- Mobile Support

---


This project is developed for learning and portfolio purposes.

```
