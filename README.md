# 🎒 EmerBag — Emergency Backpack Manager

<p align="center">
  <img src="public/images/logo.png" alt="EmerBag Logo" width="120" />
</p>

<p align="center">
  <strong>Track your emergency backpack contents and expiry dates so nothing is outdated when you need it most.</strong>
</p>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#languages">Languages</a> •
  <a href="#getting-started">Getting Started</a> •
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#deploy">Deploy</a>
</p>

---

## 🧐 Why?

Having an emergency backpack is essential — but **what good is it if the supplies inside are expired?**

EmerBag helps you:
- Know **exactly what's inside** each backpack
- Track **when products expire** with visual alerts
- **Scan barcodes** to add products quickly
- **Stay prepared** — always

Designed for **everyone**, from teens to seniors, with a clean and intuitive mobile-first interface.

---

## ✨ Features

### 📦 Multiple Backpacks
Create as many backpacks as you need (family, car, office, pets...) with custom names, icons, and colors.

### 🚦 Expiry Traffic Light
| Color | Meaning |
|-------|---------|
| 🔴 Red | **Expired** |
| 🟡 Amber | Expires within **30 days** |
| 🟢 Green | **Valid** |
| ⚪ Gray | No expiry date |

### 📷 Barcode Scanner
Scan with your phone camera — automatically looks up the product in [Open Food Facts](https://world.openfoodfacts.org/) (3M+ products). Falls back to manual entry if no camera is available.

### 📂 Import / Export
Export all data as `.emerbag` files. Import on another device without losing data. Share setups with family.

### 🎨 Themes
☀️ Light · 🌙 Dark · 💻 Auto (follows system preference)

### 🌍 Languages {#languages}
🇪🇸 Español · 🇬🇧 English · Català · 🇫🇷 Français · 🇵🇹 Português · 🇩🇪 Deutsch

Auto-detects browser language. Change anytime from the menu.

### 📱 Mobile-First & Offline
- Large touch targets, designed for phones
- Works **offline** — data saved locally on device
- Yellow banner shows when there's no connection

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| [React 19](https://react.dev/) | UI framework |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Vite](https://vite.dev/) | Build tool |
| [Tailwind CSS 4](https://tailwindcss.com/) | Styling |
| [html5-qrcode](https://github.com/mebjas/html5-qrcode) | Barcode scanning |
| [Open Food Facts API](https://world.openfoodfacts.org/) | Product database |
| [Lucide React](https://lucide.dev/) | Icons |
| localStorage | Data persistence |

---

## 🚀 Getting Started

### Use it online

Visit: **`https://capycodigo.github.io/emerbag/`**

### What you can do

- Add and organize multiple emergency backpacks
- Scan barcodes or enter products manually
- Track expiry dates with clear visual alerts
- Export and import your backpack data for easy sharing

---

## 🔒 Privacy



- **All data stored locally** in your browser (localStorage)
- **No server, no accounts, no tracking**
- Only external connection: Open Food Facts API when scanning barcodes
- Works **fully offline** (except barcode product lookup)

---

## 📄 License

MIT — Use, modify, and share freely.

---

<p align="center">
  Made with ❤️ to keep you always prepared
</p>
