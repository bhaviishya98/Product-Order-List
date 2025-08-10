# 🛒 Vijayi Angular Assignment — Product Order List

This is an **Angular** application built as part of the **Vijayi WFH Angular Internship Recruitment Process**.  
It allows users to select up to **8 products** with quantities, view their order, and hear it read aloud using the **Web Speech API**.

---

## 📌 Features

- **Product Selection Grid**  
  - Add up to **8** products from a predefined list.
  - Select quantity for each product.
  - Dynamically add/remove rows.

- **Order Summary Grid**  
  - Displays current order in a clean table.
  - Reads the order aloud using browser’s `speechSynthesis` (no API keys required).

- **Responsive UI**  
  - Styled using **Tailwind CSS** for modern, mobile-friendly design.

- **Unit Testing**  
  - Jasmine + Karma test cases for component rendering, logic, and TTS functionality.

---

## 📂 Folder Structure (src/app)

```
src/app
│
├── app.component.ts         # Main root component
├── product-grid/            # Product selection grid
│   ├── product-grid.ts
│   ├── product-grid.html
│   └── product-grid.spec.ts
│
├── order-grid/               # Order summary grid
│   ├── order-grid.ts
│   ├── order-grid.html
│   └── order-grid.spec.ts
│
└── app.config.ts             # Angular app configuration
```

---

## 🛠️ Technologies Used

- **Angular 18+** (Standalone Components)
- **Tailwind CSS** (Utility-first CSS styling)
- **TypeScript**
- **Web Speech API** (Text-to-Speech)
- **Jasmine + Karma** (Unit testing)

---

## 🚀 Getting Started

### 1️⃣ Clone the repository
```bash
git clone https://github.com/bhaviishya98/Product-Order-List.git
cd Product-Order-List
```

### 2️⃣ Install dependencies
```bash
npm install
```

### 3️⃣ Run the development server
```bash
ng serve
```
Open **http://localhost:4200/** in your browser.

---

## 🧪 Running Tests
```bash
ng test
```
- Unit tests cover:
  - Component creation
  - Product adding/removing logic
  - Order table rendering
  - Speech synthesis calls

---

## 🗣️ Speech Feature
This project uses the **Web Speech API**:
- `window.speechSynthesis` → Controls the speech engine.
- `SpeechSynthesisUtterance` → Represents the text to be spoken.
- Works offline and without third-party APIs.
