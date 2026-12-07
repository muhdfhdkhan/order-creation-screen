# Campus Bites — Assignment 1 (React Native / Expo)

Solution for **Assignment 1: Campus Cafe Menu and Data** (CSI-513 Mobile Application Development).

| Part | Files |
|---|---|
| Part A — menu app (Q1–Q3) | `app/index.js`, `components/MenuCard.js` |
| Part B — database decisions (Q4–Q5) | [`Part_B_Answers.md`](Part_B_Answers.md) |
| Output screenshots | `screenshots/` |
| Printable hard-copy PDF | [`submission/Campus_Bites_Assignment_1.pdf`](submission/Campus_Bites_Assignment_1.pdf) |

## Run the app

Requirements: Node.js LTS and Expo Go (or an Android emulator).

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `a` for an Android emulator. Press `w` to run the web version.

> The screenshots in this repository were captured from the web build at a 390 × 844 phone viewport. The same screen runs unchanged in Expo Go.

## Project structure

```text
campus_bites_solution/
├── app/
│   ├── _layout.js          # Expo Router root layout (SafeAreaProvider + Stack)
│   └── index.js            # Q1 + Q3: menu list, empty state, order total
├── components/
│   └── MenuCard.js         # Q2: reusable card (name, price, details, onPress)
├── screenshots/
│   ├── 01-q1-menu-list.png
│   ├── 02-q1-empty-list.png
│   ├── 03-q2-menu-cards.png
│   ├── 04-q3-order.png
│   └── 05-q3-cleared.png
├── submission/
│   ├── Campus_Bites_Assignment_1.pdf    # ready to print
│   └── Campus_Bites_Assignment_1.html   # editable source
├── Part_B_Answers.md       # Q4 + Q5 answers
├── app.json
├── package.json
└── README.md
```

## How Part A meets the brief

### Q1 — Menu list (2 marks)
- Cafe name **Campus Bites** and five items, each with `id`, `name` and `price`.
- `FlatList` renders the menu; the count above it uses `menuItems.length` and reads **“5 items on the menu”**.
- When the array is empty, `ListEmptyComponent` shows **“No items found”** and the count becomes **“0 items on the menu”**.
- **Test empty list** clears the array; **Restore menu** brings it back, so the empty state can be demonstrated.

### Q2 — Menu card (2 marks)
- `components/MenuCard.js` receives `name`, `price`, `details` and `onPress`.
- Every row of the `FlatList` is a `MenuCard`.
- The card has a border (`borderWidth: 1`) and padding (`padding: 14`).
- Price is shown as **“Rs. 180”**.
- Three items pass `details`; French Fries and Cold Drink do not, so their cards show **“No details yet”**.

### Q3 — Order total (1 mark)
- Tapping a card calls the screen's `handleAddToOrder(item)`.
- The screen keeps `orderCount` and `orderTotal` in `useState`.
- Below the list it shows **“Items: 2”** and **“Total: Rs. 280”**, updated on every tap.
- **Clear Order** calls `handleClear()` and returns both values to zero.
- All button handlers begin with `handle`: `handleAddToOrder`, `handleClear`, `handleShowEmptyMenu`, `handleRestoreMenu`.

## Test checklist

1. Open the app: five cards appear and the header says **“5 items on the menu”**.
2. Tap **Test empty list**: the header says **“0 items on the menu”** and the screen says **“No items found”**.
3. Tap **Restore menu**: all five items return.
4. Q2: cards are bordered and padded; Chicken Burger shows its details, French Fries shows **“No details yet”**; every price starts with **“Rs.”**.
5. Q3: tap **Chicken Burger** (Rs. 180) and **French Fries** (Rs. 100) → **“Items: 2”** and **“Total: Rs. 280”**.
6. Tap **Clear Order** → **“Items: 0”** and **“Total: Rs. 0”**.

## Screenshots

### Q1 — Menu list
![Q1 menu list](screenshots/01-q1-menu-list.png)

### Q1 — Empty list test
![Q1 empty list](screenshots/02-q1-empty-list.png)

### Q2 — Menu cards (details and the “No details yet” fallback)
![Q2 menu cards](screenshots/03-q2-menu-cards.png)

### Q3 — Two items added to the order
![Q3 order total](screenshots/04-q3-order.png)

### Q3 — After Clear Order
![Q3 cleared order](screenshots/05-q3-cleared.png)

## Printable submission (hard copy)

[`submission/Campus_Bites_Assignment_1.pdf`](submission/Campus_Bites_Assignment_1.pdf) contains the complete hard-copy submission: cover page, all five app screenshots, the Part B tables and offline answer, and the commit history. It is A4 and ready to print.

The cover is personalized for **Muhammad Fahad Khan — 241950 — BSCS 5th Morning A**. To change any detail, open [`submission/Campus_Bites_Assignment_1.html`](submission/Campus_Bites_Assignment_1.html), edit it, then print it to PDF from a browser (A4, no headers/footers).

## Part B summary

Full table, reasons and the offline analysis are in [`Part_B_Answers.md`](Part_B_Answers.md).

- Local: **AsyncStorage** (key-value) and **SQLite** (relational).
- Cloud: **Supabase** (PostgreSQL) and **Firebase Firestore** (document NoSQL).
- Menu and confirmed orders → Supabase; favourites and session → AsyncStorage; cart → SQLite.
- During a one-hour outage, favourites, cart and the stored session keep working; a fresh menu and new confirmed orders stop.
- The improvement changes the menu to a **SQLite cache + Supabase sync**, so the menu also works offline.

## Git history (one commit per question)

```text
b4ac0ac chore: scaffold Expo Router project
307a9b5 feat(Q1): show cafe name and five items in a FlatList
058e86b feat(Q2): render every menu row with a reusable MenuCard
eee69f2 feat(Q3): track order count and total, and add Clear Order
5508832 docs(part-b): compare four databases and justify the cafe choices
```

## Submission checklist

- [x] Part A app with Q1, Q2 and Q3 working
- [x] Part B table, choices and offline answer
- [x] Screenshots for Q1 (list and empty), Q2 and Q3 (order and cleared)
- [x] One git commit per question
- [x] Push this folder to your own GitHub repository
- [x] Add the repository link below and attach it to the hard copy
- [x] Printable PDF generated
- [x] Cover personalized: Muhammad Fahad Khan, 241950, BSCS 5th Morning A
- [ ] Print the PDF and attach it to the hard copy

Repository: `https://github.com/muhdfhdkhan/order-creation-screen`
