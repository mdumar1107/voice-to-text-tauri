# 🎙️ Voice to Text Desktop Application (Tauri + Vite)

## 📌 Overview

This project is a **cross‑platform desktop Voice‑to‑Text application** built using **Tauri**, **Vite**, and **modern web APIs**. The app converts spoken audio into real‑time text using the browser’s Speech Recognition capabilities, wrapped securely as a lightweight desktop application.

The primary goal of this project was to:

* Build a **fast, minimal, and native-like desktop app**
* Demonstrate **full-stack thinking** using modern tooling
* Follow **industry‑grade project structure and build practices**

This application was successfully built and packaged into a Windows installer using **Tauri’s Rust-based bundler**, ensuring performance, security, and low memory usage.

---

##  Key Features

*  Real-time speech-to-text conversion
*  Lightweight desktop app (no Electron overhead)
*  Secure native wrapper using Rust (Tauri)
*  Cross-platform ready (Windows / macOS / Linux)
*  Production-ready installer generation (NSIS)

---

##  Tech Stack

### Frontend

* **Vite** – Fast build tool for modern web apps
* **HTML5 / CSS3 / JavaScript**
* **Web Speech API** – For speech recognition

### Desktop Wrapper

* **Tauri** – Rust-powered desktop framework
* **Rust** – Secure backend bindings

### Build & Packaging

* **Node.js** – Frontend tooling
* **Cargo** – Rust package manager
* **NSIS** – Windows installer bundling

---

## 📂 Project Structure

```
voice-to-text-tauri/
│
├── src/ # React frontend source
│ ├── assets/ # Static assets (icons, svg)
│ ├── App.jsx # Root React component
│ ├── App.css # Component-level styles
│ ├── main.jsx # React entry point
│ ├── index.css # Global styles
│
├── src-tauri/ # Tauri backend (Rust)
│ ├── src/
│ │ ├── main.rs # Rust application entry point
│ │ ├── lib.rs # Core Tauri logic
│ ├── tauri.conf.json # Tauri app configuration
│ ├── Cargo.toml # Rust dependencies
│ ├── Cargo.lock # Locked Rust dependencies
│ ├── build.rs # Build-time configuration
│
├── public/ # Public static files
├── dist/ # Production frontend build (auto-generated)
├── index.html # HTML entry point for Vite
├── package.json # Frontend dependencies & scripts
├── vite.config.js # Vite configuration
├── README.md # Project documentation
```

---

##  Detailed Code Explanation

### 1️- Frontend – Speech Recognition Logic

The core functionality uses the **Web Speech API**, which allows browsers (and Tauri WebView) to access microphone input and convert speech into text.

```js
const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
recognition.continuous = true;
recognition.lang = 'en-US';
```

* `continuous = true` enables uninterrupted speech recognition
* Language can be changed dynamically

Captured speech results are appended live to the UI:

```js
recognition.onresult = (event) => {
  const transcript = event.results[event.results.length - 1][0].transcript;
  output.value += transcript + " ";
};
```

This ensures **real-time transcription**, similar to professional dictation tools.

---

### 2️- UI Layer

The UI is intentionally minimal to:

* Reduce distractions
* Improve accessibility
* Focus on core functionality

HTML structure:

* Start / Stop recording buttons
* Text area for transcription output

CSS focuses on:

* Clean spacing
* Readability
* Responsive layout

---

### 3️- Tauri Backend (Rust)

Tauri provides a **secure bridge** between the frontend and the native OS.

```rust
fn main() {
  tauri::Builder::default()
    .run(tauri::generate_context!())
    .expect("error while running tauri application");
}
```

Key advantages of using Tauri:

* No exposed Node.js runtime
* Smaller bundle size
* OS‑level security permissions

---

### 4️- Configuration – `tauri.conf.json`

Important configurations include:

* **Bundle Identifier** (must be unique)
* Window size & title
* Build paths linking frontend `dist/`

```json
"identifier": "com.mohammedumar.voiceToText"
```

This identifier ensures:

* Proper OS-level app registration
* Conflict-free installation

---

## 🚀 Build & Run Instructions

### 🔧 Development Mode

```bash
npm install
npm run dev
cargo tauri dev
```

### 📦 Production Build

```bash
npm run build
cargo tauri build
```

Generated installer:

```
src-tauri/target/release/bundle/nsis/
```

---

##  Testing & Validation

* Verified microphone access permissions
* Tested continuous speech input
* Confirmed installer execution on Windows
* Validated build artifacts

---

##  Challenges Faced & Solutions

### ! OneDrive Sync Issues

* Cloud sync locked build files
* Solved by moving project outside OneDrive

### ! Bundle Identifier Errors

* Default identifier not allowed
* Fixed by defining a custom unique identifier

These steps reflect **real-world debugging and deployment experience**.

---

##  Why This Project Matters

This project demonstrates:

* Desktop app development skills
* Frontend + backend integration
* Build & deployment knowledge
* Debugging and environment handling

It closely mirrors **industry-grade application workflows**, making it suitable for professional evaluation.

---

##  Author

**Mohammed Umar**
Aspiring Software Engineer | Full Stack & Desktop App Developer

---

##  License

This project is for educational and demonstration purposes.
