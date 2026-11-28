// Hartono HQ — the whole month on one screen.
// Donut, November-vs-October bars, bills, recent spending, goals and one
// insight: everything a household head checks in the morning, computed live.
import {
  CATEGORIES, TRANSACTIONS, BILLS, GOALS, INSIGHTS,
  money, totalIncome, totalSpent, totalBudget, savings, savingsRate,
} from "./data.js";

const view = document.getElementById("view");
let added = []; // expenses keyed in on the dashboard during this visit

function spentNow() {
  return totalSpent("nov") + added.reduce((s, t) => s + t.amount, 0);
}

function catSpentNow(c) {
  return c.nov + added.filter((t) => t.category === c.id).reduce((s, t) => s + t.amount, 0);
}

function savingsNow() {
  return totalIncome() - spentNow();
}

const DONUT_COLORS = ["#047857", "#0f766e", "#2563eb", "#7c3aed", "#db2777", "#ea580c", "#94a3b8"];

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function nav(route) {
  document.querySelectorAll(".nav a").forEach((a) => {
    a.classList.toggle("active", a.dataset.route === route);
  });
}

function kpiCards() {
  const spent = spentNow();
  const oct = totalSpent("oct");
  const under = totalBudget() - spent;
  const delta = spent - oct;
  return `
  <div class="kpis">
    <div class="kpi"><div class="label">Income · Nov</div><div class="value">${money(totalIncome())}</div><div class="sub">Daniel $4,850 + Maya $1,150</div></div>
    <div class="kpi"><div class="label">Spent · Nov</div><div class="value">${money(spent)}</div><div class="sub"><span class="${delta <= 0 ? "up" : "down"}">${delta <= 0 ? "▼" : "▲"} ${money(Math.abs(delta))}</span> vs October</div></div>
    <div class="kpi"><div class="label">Saved · Nov</div><div class="value">${money(savingsNow())}</div><div class="sub">${Math.round((savingsNow() / totalIncome()) * 1000) / 10}% savings rate · target 20%</div></div>
    <div class="kpi"><div class="label">Budget left</div><div class="value">${money(Math.abs(under))} ${under < 0 ? "over" : "under"}</div><div class="sub">of ${money(totalBudget())} planned · 1 over</div></div>
  </div>`;
}

function topCategories(n) {
  return [...CATEGORIES].sort((a, b) => b.nov - a.nov).slice(0, n);
}

// Donut of November spending: top 6 categories + the rest as Other.
function donutSVG() {
  const top = topCategories(6);
  const other = spentNow() - top.reduce((s, c) => s + catSpentNow(c), 0);
  const slices = top.map((c, i) => ({ name: c.name, value: catSpentNow(c), color: DONUT_COLORS[i] }));
  slices.push({ name: "Other", value: other, color: DONUT_COLORS[6] });
  const total = spentNow();
  const R = 70, C = 2 * Math.PI * R;
  let offset = 0;
  const rings = slices.map((s) => {
    const len = (s.value / total) * C;
    const el = `<circle cx="90" cy="90" r="${R}" fill="none" stroke="${s.color}" stroke-width="26"
      stroke-dasharray="${len.toFixed(1)} ${(C - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}"
      transform="rotate(-90 90 90)"/>`;
    offset += len;
    return el;
  }).join("");
  const legend = slices.map((s) => `<div class="li"><span><span class="sw" style="background:${s.color}"></span>${s.name}</span><b>${money(s.value)}</b></div>`).join("");
  return `<div class="donut-flex">
    <svg width="180" height="180" viewBox="0 0 180 180" role="img" aria-label="November spending by category">
      ${rings}
      <text x="90" y="86" text-anchor="middle" style="font-size:22px;font-weight:bold;fill:var(--ink)">${money(total)}</text>
      <text x="90" y="106" text-anchor="middle" style="font-size:12px;fill:var(--ink-soft)">spent in Nov</text>
    </svg>
    <div class="donut-legend">${legend}</div>
  </div>`;
}

// November vs October, top 6 categories, bars drawn to the same scale.
function compareBars() {
  const top = topCategories(6);
  const max = Math.max(...top.map((c) => Math.max(c.nov, c.oct)));
  return top.map((c) => `<div class="bar-pair"><span>${c.name}</span>
    <span class="bars">
      <span class="bar-track"><span class="bar-nov" style="display:block;width:${Math.round((c.nov / max) * 100)}%"></span></span>
      <span class="bar-track"><span class="bar-oct" style="display:block;width:${Math.round((c.oct / max) * 100)}%"></span></span>
    </span></div>`).join("")
    + `<div style="font-size:12px;color:var(--ink-soft);margin-top:8px"><span style="color:var(--emerald)">▬</span> November &nbsp; <span style="color:#b7c8bf">▬</span> October</div>`;
}

function dashboardView() {
  const unpaid = BILLS.filter((b) => b.status !== "paid");
  const billsHTML = unpaid.map((b) => `
    <div class="bill-row"><span><strong>${b.name}</strong> &middot; due ${b.due}</span>
    <span><span class="status ${b.status === "due today" ? "due" : "upcoming"}">${b.status}</span> <strong>${money(b.amount)}</strong></span></div>`).join("")
    + `<div style="font-size:13px;color:var(--ink-soft);padding-top:8px">${BILLS.length - unpaid.length} of ${BILLS.length} bills already paid this month.</div>`;
  const txHTML = [...added, ...TRANSACTIONS].slice(0, 5).map((t) => `
    <div class="mini-tx"><span>${t.date} · ${esc(t.merchant)}</span>
    <span class="${t.category === "income" ? "pos" : "neg"}"><strong>${t.category === "income" ? "+" : "−"}${money(t.amount)}</strong></span></div>`).join("");
  const goalsHTML = GOALS.map((g) => {
    const pct = Math.round((g.saved / g.target) * 100);
    return `<div class="goal-mini"><div class="g-top"><span>${g.name}</span><span><strong>${pct}%</strong> · ${money(g.saved)} / ${money(g.target)}</span></div>
      <div class="track"><span class="fill" style="display:block;width:${pct}%"></span></div></div>`;
  }).join("");
  const topInsight = INSIGHTS[0];
  view.innerHTML = `
    <h2>Good morning, Hartono household</h2>
    <p class="lede">November 27 — ${money(savingsNow())} saved so far, ${money(BILLS.filter((b) => b.status !== "paid").reduce((s, b) => s + b.amount, 0))} in bills still due, one envelope over. Here is the whole month.</p>
    ${kpiCards()}
    <div class="panel" style="margin-bottom:14px"><h3>Quick-add an expense</h3>
      <form class="add-form" id="quick-add">
        <label>Date <input name="date" value="Nov 27" required></label>
        <label>What <input name="merchant" placeholder="e.g. GreenMart" required></label>
        <label>Category
          <select name="category">
            ${CATEGORIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join("")}
          </select>
        </label>
        <label>Amount ($) <input name="amount" type="number" min="0.01" step="0.01" placeholder="0.00" required></label>
        <button type="submit">Add it</button>
      </form>
      <p style="color:var(--ink-soft);font-size:13px;margin:8px 0 0">It lands in Latest spending at once, and the Spent total, the donut and the budget all re-figure around it.</p>
    </div>
    <div class="grid-2">
      <div class="panel"><h3>Where November went <a href="#/budget">All categories →</a></h3>${donutSVG()}</div>
      <div class="panel"><h3>November vs October <a href="#/budget">Budget →</a></h3>${compareBars()}</div>
    </div>
    <div class="grid-3">
      <div class="panel"><h3>Bills still due <a href="#/bills">All bills →</a></h3>${billsHTML}</div>
      <div class="panel"><h3>Latest spending <a href="#/expenses">All expenses →</a></h3>${txHTML}</div>
      <div class="panel"><h3>Savings goals <a href="#/goals">Goals →</a></h3>${goalsHTML}</div>
    </div>
    <div class="panel"><h3>Insight of the month</h3>
      <div class="insight-call"><b>${topInsight.title}.</b> ${topInsight.body}</div>
    </div>`;
  document.getElementById("quick-add").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    added.unshift({
      date: String(f.get("date") || "Nov 27"),
      merchant: String(f.get("merchant") || "").trim(),
      category: String(f.get("category")),
      amount: Math.round(Number(f.get("amount")) * 100) / 100,
    });
    dashboardView();
  });
}

function budgetView() {
  const rows = CATEGORIES.map((c) => {
    const spent = catSpentNow(c);
    const diff = c.budget - spent;
    return `<tr><td>${c.name}</td><td class="num">${money(c.budget)}</td><td class="num">${money(spent)}</td>
      <td class="num ${diff < 0 ? "neg" : "pos"}">${diff < 0 ? "−" : "+"}${money(Math.abs(diff))}</td></tr>`;
  }).join("");
  view.innerHTML = `
    <h2>Budget vs actual</h2>
    <p class="lede">Planned ${money(totalBudget())}, spent ${money(spentNow())} — ${money(totalBudget() - spentNow())} under plan.</p>
    ${kpiCards()}
    <div class="panel"><h3>November by category</h3>
      <table class="plain"><thead><tr><th>Category</th><th class="num">Planned</th><th class="num">Spent</th><th class="num">Left</th></tr></thead>
      <tbody>${rows}</tbody></table></div>`;
}

function expensesView() {
  const rows = [...added, ...TRANSACTIONS].map((t) => `<tr><td>${t.date}</td><td>${esc(t.merchant)}</td>
    <td><span class="pill">${t.category === "income" ? "Income" : esc(t.category)}</span></td>
    <td class="num ${t.category === "income" ? "pos" : "neg"}">${t.category === "income" ? "+" : "−"}${money(t.amount)}</td></tr>`).join("");
  view.innerHTML = `
    <h2>Expenses, newest first</h2>
    <p class="lede">The twelve latest movements. The full month is ${money(spentNow())} across ${CATEGORIES.length} categories.</p>
    ${kpiCards()}
    <div class="panel"><h3>Recent spending</h3>
      <table class="plain"><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead>
      <tbody>${rows}</tbody></table></div>`;
}

function goalsView() {
  const cards = GOALS.map((g) => {
    const pct = Math.round((g.saved / g.target) * 100);
    return `<div class="goal"><div class="g-top"><span>${g.name}</span><span>${pct}%</span></div>
      <div class="g-sub">${money(g.saved)} of ${money(g.target)} &middot; ${g.note}</div>
      <div class="track"><span class="fill" style="display:block;width:${pct}%"></span></div></div>`;
  }).join("");
  view.innerHTML = `
    <h2>Savings goals</h2>
    <p class="lede">Four goals, one household. November&rsquo;s ${money(savingsNow())} saved goes to the emergency fund first.</p>
    ${kpiCards()}
    <div class="goal-grid">${cards}</div>`;
}

function billsView() {
  const rows = BILLS.map((b) => `
    <div class="bill-row"><span><strong>${b.name}</strong> &middot; due ${b.due}</span>
    <span><span class="status ${b.status === "paid" ? "paid" : b.status === "due today" ? "due" : "upcoming"}">${b.status}</span> <strong>${money(b.amount)}</strong></span></div>`).join("");
  const dueSoon = BILLS.filter((b) => b.status !== "paid").reduce((s, b) => s + b.amount, 0);
  view.innerHTML = `
    <h2>Bills</h2>
    <p class="lede">${money(dueSoon)} still to pay before December 5. Nothing is overdue.</p>
    ${kpiCards()}
    <div class="panel"><h3>November &amp; early December</h3>${rows}</div>`;
}

function insightsView() {
  const items = INSIGHTS.map((i) => `<div class="insight"><h4>${i.title}</h4><p>${i.body}</p></div>`).join("");
  view.innerHTML = `
    <h2>Insights</h2>
    <p class="lede">What November&rsquo;s numbers actually say — computed from the records, not guessed.</p>
    ${kpiCards()}
    <div class="panel"><h3>Four things worth knowing</h3>${items}</div>`;
}

const ROUTES = { "": dashboardView, budget: budgetView, expenses: expensesView, goals: goalsView, bills: billsView, insights: insightsView };

function route() {
  const r = (location.hash || "#/").replace(/^#\/?/, "");
  nav(r);
  (ROUTES[r] || dashboardView)();
}

window.addEventListener("hashchange", route);
route();
