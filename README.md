# HikePay

**HikePay** is an offline-first Progressive Web App for calculating salary hike, monthly in-hand salary, and new CTC during salary negotiations.

The app helps employees compare their current compensation with a new offer by entering either a **new base salary** or a **hike percentage**.

---

## Features

- Calculate current yearly CTC
- Enter current base salary, variable/bonus, and RSU/ESOP
- Calculate hike using two modes:
  - Enter new base salary and get hike percentage
  - Enter hike percentage and get new base salary
- Calculate estimated monthly in-hand salary
- Calculate new yearly CTC
- Calculate overall CTC hike percentage
- Save calculation history locally
- Load previous calculations
- Delete saved calculations
- Works offline as a PWA
- Installable on Android and iOS
- No backend required
- No user data is uploaded anywhere

---

## App Formula

### Current CTC

```txt
Current CTC = Current Base Salary + Current Variable/Bonus + Current RSU/ESOP
```

### New Base Salary from Hike %

```txt
New Base Salary = Current Base Salary × (1 + Hike Percentage / 100)
```

### Hike % from New Base Salary

```txt
Hike Percentage = ((New Base Salary - Current Base Salary) / Current Base Salary) × 100
```

### Monthly In-hand Salary

```txt
Monthly In-hand = (New Base Salary × 65.8%) / 12
```

### New CTC

```txt
New CTC = New Base Salary + New Variable/Bonus + New RSU/ESOP
```

### Overall CTC Hike %

```txt
Overall CTC Hike % = ((New CTC - Current CTC) / Current CTC) × 100
```

---

## Tech Stack

- React
- TypeScript
- Vite
- Vite PWA Plugin
- CSS
- localStorage
- Service Worker
- Web App Manifest

---

## Project Structure

```txt
salary-hike-calculator-pwa/
  index.html
  package.json
  tsconfig.json
  tsconfig.node.json
  vite.config.ts

  public/
    icons/
      icon.svg

  src/
    App.tsx
    main.tsx
    styles.css
    vite-env.d.ts

    constants/
      salary.ts

    types/
      salary.ts

    utils/
      salaryCalculator.ts
      formatters.ts

    hooks/
      useLocalStorage.ts

    components/
      Header.tsx
      InputField.tsx
      ResultCard.tsx
      SalaryForm.tsx
      SavedHistory.tsx
```

---

## Getting Started

### 1. Clone the project

```bash
git clone <your-repository-url>
cd salary-hike-calculator-pwa
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start development server

```bash
npm run dev
```

The app will usually run at:

```txt
http://localhost:5173
```

---

## Build for Production

```bash
npm run build
```

The production-ready files will be generated inside the `dist/` folder.

---

## Preview Production Build

```bash
npm run preview
```

---

## PWA Support

HikePay supports offline usage through:

- Web App Manifest
- Service Worker
- Cached static assets
- Local storage for saved calculations

Once the app is opened for the first time, it can work offline after installation or caching.

---

## Install on Android

1. Open the app in Chrome.
2. Tap the browser menu.
3. Select **Add to Home screen** or **Install app**.
4. Open the app like a normal Android app.

---

## Install on iPhone / iPad

1. Open the app in Safari.
2. Tap the **Share** button.
3. Tap **Add to Home Screen**.
4. Open the app from the Home Screen.

---

## Data Privacy

HikePay does not use any backend server.

All saved calculations are stored locally in the browser using `localStorage`.

```txt
Your salary data stays on your device.
No data is uploaded or shared.
```

---

## Example Calculation

### Input

```txt
Current Base Salary: ₹40,00,000
Current Variable: ₹5,00,000
Current RSU/ESOP: ₹10,00,000

New Base Salary: ₹52,00,000
New Variable: ₹6,00,000
New RSU/ESOP: ₹12,00,000
```

### Output

```txt
Current CTC: ₹55,00,000
New Base Salary: ₹52,00,000
Base Hike: 30%
Monthly In-hand: ₹2,85,133
New CTC: ₹70,00,000
Overall CTC Hike: 27.27%
```

---

## Important Note

The monthly in-hand salary is calculated using a fixed estimate:

```txt
65.8% of base salary / 12
```

This is useful for quick salary negotiation estimates, but it is not an exact tax calculation.

Actual in-hand salary may vary based on:

- Tax regime
- PF deduction
- Professional tax
- Insurance deductions
- Gratuity
- Employer benefits
- Bonus payout structure
- RSU vesting schedule

---

## Future Enhancements

- Compare two offers side by side
- Export calculation as PDF
- Share offer summary
- Add advanced Indian tax calculator
- Add PF and gratuity breakup
- Add RSU vesting schedule calculator
- Add monthly expense and savings calculator
- Add dark mode
- Add multi-currency support
- Add offer comparison chart

---

## License

This project is open for personal and educational use.
