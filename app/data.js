// Hartono Household — fixed November 2026 figures.
// One source of truth for every candidate. All totals are computed from
// these tables in code, never hard-coded, so every view agrees with the others.
// Currency: US dollars. Month in view: November 2026 (Oct 2026 for comparison).

export const HOUSEHOLD = {
  name: "The Hartono Household",
  members: "Daniel & Maya Hartono, with Noah (9) and Lily (6)",
  month: "November 2026",
  prevMonth: "October 2026",
  currency: "USD",
};

export const INCOME = [
  { source: "Daniel — Software Engineer", amount: 4850, day: 1 },
  { source: "Maya — Freelance Design", amount: 1150, day: 15 },
];

// Budget per category: what we planned, what November actually cost,
// and what October cost. November spent sums to $4,535; October $4,582.
export const CATEGORIES = [
  { id: "housing", name: "Housing", budget: 1650, nov: 1650, oct: 1650, note: "Rent, due the 1st" },
  { id: "groceries", name: "Groceries", budget: 700, nov: 724, oct: 688, note: "Weekly shop + market" },
  { id: "utilities", name: "Utilities", budget: 220, nov: 208, oct: 231, note: "Power, water, internet" },
  { id: "transport", name: "Transport", budget: 350, nov: 342, oct: 366, note: "Fuel, bus, parking" },
  { id: "dining", name: "Dining Out", budget: 300, nov: 286, oct: 312, note: "Takeaway + restaurants" },
  { id: "kids", name: "Kids & School", budget: 420, nov: 412, oct: 398, note: "Fees, clubs, supplies" },
  { id: "health", name: "Health", budget: 200, nov: 184, oct: 162, note: "Pharmacy + check-ups" },
  { id: "entertainment", name: "Entertainment", budget: 180, nov: 171, oct: 205, note: "Movies, games, books" },
  { id: "clothing", name: "Clothing", budget: 150, nov: 128, oct: 96, note: "Seasonal + kids' shoes" },
  { id: "subscriptions", name: "Subscriptions", budget: 90, nov: 86, oct: 86, note: "Streaming + apps" },
  { id: "household", name: "Household", budget: 160, nov: 148, oct: 174, note: "Cleaning + repairs" },
  { id: "personal", name: "Personal", budget: 220, nov: 196, oct: 214, note: "Haircuts + pocket money" },
];

// Recent transactions (latest first). A recent list, not the full month.
export const TRANSACTIONS = [
  { date: "Nov 27", merchant: "GreenMart Supermarket", category: "groceries", amount: 86.40 },
  { date: "Nov 26", merchant: "City Fuel Station", category: "transport", amount: 42.00 },
  { date: "Nov 25", merchant: "Noodle House", category: "dining", amount: 38.50 },
  { date: "Nov 24", merchant: "Bright Pharmacy", category: "health", amount: 24.90 },
  { date: "Nov 23", merchant: "Kids' Book Fair", category: "kids", amount: 31.00 },
  { date: "Nov 22", merchant: "StreamFlix", category: "subscriptions", amount: 15.99 },
  { date: "Nov 21", merchant: "GreenMart Supermarket", category: "groceries", amount: 112.75 },
  { date: "Nov 20", merchant: "Cinema City (family)", category: "entertainment", amount: 46.00 },
  { date: "Nov 19", merchant: "City Fuel Station", category: "transport", amount: 58.00 },
  { date: "Nov 18", merchant: "Maya — client payment", category: "income", amount: 1150.00 },
  { date: "Nov 17", merchant: "Hardware Store", category: "household", amount: 27.40 },
  { date: "Nov 16", merchant: "School Lunch Program", category: "kids", amount: 64.00 },
];

// Bills: what is due, when, and whether it is paid.
export const BILLS = [
  { name: "Rent", amount: 1650, due: "Dec 1", status: "upcoming" },
  { name: "Electricity", amount: 118, due: "Nov 28", status: "due today" },
  { name: "Water", amount: 42, due: "Nov 30", status: "upcoming" },
  { name: "Home Insurance", amount: 187, due: "Dec 5", status: "upcoming" },
  { name: "Internet", amount: 65, due: "Nov 25", status: "paid" },
  { name: "Mobile Phones", amount: 96, due: "Nov 22", status: "paid" },
  { name: "Gym", amount: 35, due: "Nov 15", status: "paid" },
  { name: "StreamFlix", amount: 16, due: "Nov 20", status: "paid" },
];

// Savings goals: target vs saved so far.
export const GOALS = [
  { id: "emergency", name: "Emergency Fund", target: 12000, saved: 8160, note: "6 months of essentials" },
  { id: "holiday", name: "Family Holiday", target: 2400, saved: 1080, note: "Beach trip, July 2027" },
  { id: "car", name: "New Car", target: 8000, saved: 1760, note: "Replace the 2012 sedan" },
  { id: "education", name: "Kids' Education", target: 5000, saved: 1550, note: "Noah & Lily's fund" },
];

// Daily outgoings, Nov 1–27. Sums to exactly $4,535 (the November total).
// Every dated transaction in TRANSACTIONS fits inside its day's total.
export const DAILY = [
  1718, 96, 142, 58, 150, 74, 132, 89, 140, 64, 98, 116, 52,
  118, 65, 163, 71, 129, 94, 188, 128, 143, 66, 109, 82, 154, 96,
];

// Insights the site computes from the tables above.
export const INSIGHTS = [
  { title: "Savings rate 24.4%", body: "You kept $1,465 of $6,000 income this month — above your 20% target. That is $105 under the total budget." },
  { title: "Groceries $24 over budget", body: "Three big shops in one week pushed groceries to $724 against a $700 plan. A mid-week top-up shop instead of a second full shop would close the gap." },
  { title: "Dining out down 8% vs October", body: "Two home-cooked weekends saved $26 against October. Keep the Friday takeaway, skip the Sunday one." },
  { title: "Subscriptions: 6 active, $86 a month", body: "Two streaming services were not opened at all this month. Pausing one saves $16 a month — $192 a year." },
];

export function money(n) {
  const cents = n % 1 !== 0;
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 });
}

export function totalIncome() {
  return INCOME.reduce((s, i) => s + i.amount, 0);
}

export function totalSpent(month) {
  return CATEGORIES.reduce((s, c) => s + c[month], 0);
}

export function totalBudget() {
  return CATEGORIES.reduce((s, c) => s + c.budget, 0);
}

export function savings() {
  return totalIncome() - totalSpent("nov");
}

export function savingsRate() {
  return Math.round((savings() / totalIncome()) * 1000) / 10;
}
