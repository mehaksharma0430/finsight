/* ===== THEME CONTROLLER ===== */
const root = document.documentElement;
const themeButton = document.querySelector(".theme-toggle");
const themeLabel = document.querySelector(".theme-label");
const themeMeta = document.querySelector('meta[name="theme-color"]');

function setTheme(theme) {
  root.dataset.theme = theme;
  const dark = theme === "dark";
  if (themeButton) {
    themeButton.setAttribute("aria-pressed", String(dark));
    themeButton.setAttribute("aria-label", `Switch to ${dark ? "light" : "dark"} mode`);
  }
  if (themeLabel) {
    themeLabel.textContent = dark ? "Light" : "Dark";
  }
  if (themeMeta) {
    themeMeta.setAttribute("content", dark ? "#111410" : "#f2f0e9");
  }
  localStorage.setItem("finsight-theme", theme);
}

const storedTheme = localStorage.getItem("finsight-theme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
setTheme(storedTheme || preferredTheme);

if (themeButton) {
  themeButton.addEventListener("click", () => {
    setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });
}

/* ===== SCROLL REVEAL OBSERVER ===== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

/* ===== DASHBOARD DATASET & INTERACTION ===== */
const ranges = {
  week: {
    balance: "₹1,78,420",
    balanceRaw: 178420,
    trend: "↗ 2.1%",
    context: "over the last 7 days",
    spend: "₹8,420",
    spendRaw: 8420,
    spendProgress: 34,
    spendPeriod: "Past 7 days",
    spendLeft: "66% left",
    budgetLabel: "7-day target",
    budgetAmount: "₹25,000",
    chartPoint: { cx: "620", cy: "45" },
    linePath: "M0 148 C75 140, 120 160, 185 130 S 310 120, 390 85 S 510 65, 620 45",
    areaPath: "M0 148 C75 140, 120 160, 185 130 S 310 120, 390 85 S 510 65, 620 45 L620 180 L0 180Z",
    activityContext: "Last 7 days",
    transactions: [
      { icon: "C", iconClass: "", title: "Blue Tokai Roasters", meta: "Today · Food & drink", amount: "−₹320", positive: false },
      { icon: "U", iconClass: "warm", title: "Cab to Work", meta: "Yesterday · Transport", amount: "−₹480", positive: false },
      { icon: "G", iconClass: "lilac", title: "Nature’s Basket", meta: "3 days ago · Groceries", amount: "−₹2,150", positive: false }
    ],
    goal: {
      title: "Year-end escape",
      tag: "GOA / DEC",
      stats: "₹52,000 of ₹60,000",
      progress: 86.6,
      message: "On track (+₹3,500 added this week)"
    }
  },
  month: {
    balance: "₹1,84,260",
    balanceRaw: 184260,
    trend: "↗ 8.4%",
    context: "vs. last month",
    spend: "₹38,420",
    spendRaw: 38420,
    spendProgress: 38,
    spendPeriod: "This month",
    spendLeft: "62% left",
    budgetLabel: "Monthly plan",
    budgetAmount: "₹1,00,000",
    chartPoint: { cx: "620", cy: "30" },
    linePath: "M0 155 C50 150, 70 122, 120 130 S 190 102, 235 112 S 310 54, 360 78 S 425 62, 465 72 S 535 20, 620 30",
    areaPath: "M0 155 C50 150, 70 122, 120 130 S 190 102, 235 112 S 310 54, 360 78 S 425 62, 465 72 S 535 20, 620 30 L620 180 L0 180Z",
    activityContext: "Last 30 days",
    transactions: [
      { icon: "C", iconClass: "", title: "Corner Coffee", meta: "Today · Food & drink", amount: "−₹320", positive: false },
      { icon: "S", iconClass: "warm", title: "Salary Credit", meta: "12 Aug · Income", amount: "+₹82,000", positive: true },
      { icon: "M", iconClass: "lilac", title: "Metro & Transit", meta: "11 Aug · Transport", amount: "−₹1,200", positive: false }
    ],
    goal: {
      title: "Year-end escape",
      tag: "GOA / DEC",
      stats: "₹34,500 of ₹60,000",
      progress: 57.5,
      message: "At this pace, you’re on track."
    }
  },
  quarter: {
    balance: "₹2,14,800",
    balanceRaw: 214800,
    trend: "↗ 18.2%",
    context: "over the last 3 months",
    spend: "₹1,06,850",
    spendRaw: 106850,
    spendProgress: 47,
    spendPeriod: "Last 3 months",
    spendLeft: "53% left",
    budgetLabel: "Quarterly plan",
    budgetAmount: "₹2,25,000",
    chartPoint: { cx: "620", cy: "18" },
    linePath: "M0 165 C80 150, 130 160, 190 125 S 290 135, 340 85 S 430 100, 490 55 S 560 60, 620 18",
    areaPath: "M0 165 C80 150, 130 160, 190 125 S 290 135, 340 85 S 430 100, 490 55 S 560 60, 620 18 L620 180 L0 180Z",
    activityContext: "Last 90 days",
    transactions: [
      { icon: "S", iconClass: "warm", title: "Quarterly Bonus", meta: "15 Jul · Income", amount: "+₹45,000", positive: true },
      { icon: "F", iconClass: "", title: "Goa Flight & Stay", meta: "28 Jun · Travel", amount: "−₹14,200", positive: false },
      { icon: "A", iconClass: "lilac", title: "Cloud Subscriptions", meta: "10 Jun · Tools", amount: "−₹6,400", positive: false }
    ],
    goal: {
      title: "Emergency Fund",
      tag: "SAVINGS / NOV",
      stats: "₹1,80,000 of ₹2,00,000",
      progress: 90,
      message: "Target completion by November."
    }
  }
};

let currentRange = "month";

function formatCurrency(num) {
  return "₹" + num.toLocaleString("en-IN");
}

function updateDashboard(rangeKey) {
  if (!ranges[rangeKey]) return;
  currentRange = rangeKey;
  const data = ranges[rangeKey];

  const balanceEl = document.querySelector("[data-balance]");
  const trendEl = document.querySelector("[data-trend]");
  const contextEl = document.querySelector("[data-context]");
  const linePathEl = document.querySelector("[data-chart-path]");
  const areaPathEl = document.querySelector("[data-area-path]");
  const chartPointEl = document.querySelector("[data-chart-point]");

  const spendPeriodEl = document.querySelector("[data-spend-period]");
  const spendLeftEl = document.querySelector("[data-spend-left]");
  const spendEl = document.querySelector("[data-spend]");
  const spendRingEl = document.querySelector("[data-spend-ring]");
  const budgetLabelEl = document.querySelector("[data-budget-label]");
  const budgetAmountEl = document.querySelector("[data-budget-amount]");

  const activityContextEl = document.querySelector("[data-activity-context]");
  const transactionsContainer = document.querySelector("[data-transactions]");

  const goalTagEl = document.querySelector("[data-goal-tag]");
  const goalTitleEl = document.querySelector("[data-goal-title]");
  const goalStatsEl = document.querySelector("[data-goal-stats]");
  const goalBarEl = document.querySelector("[data-goal-bar]");
  const goalMessageEl = document.querySelector("[data-goal-message]");

  // Animate balance and spend numbers
  if (window.gsap) {
    gsap.to(balanceEl, {
      opacity: 0.5,
      y: -4,
      duration: 0.15,
      onComplete: () => {
        balanceEl.textContent = data.balance;
        gsap.to(balanceEl, { opacity: 1, y: 0, duration: 0.2 });
      }
    });

    gsap.to(spendEl, {
      opacity: 0.5,
      y: -4,
      duration: 0.15,
      onComplete: () => {
        spendEl.textContent = data.spend;
        gsap.to(spendEl, { opacity: 1, y: 0, duration: 0.2 });
      }
    });
  } else {
    balanceEl.textContent = data.balance;
    spendEl.textContent = data.spend;
  }

  // Update trend & context
  if (trendEl) trendEl.textContent = data.trend;
  if (contextEl) contextEl.textContent = data.context;

  // Update SVG charts
  if (linePathEl) linePathEl.setAttribute("d", data.linePath);
  if (areaPathEl) areaPathEl.setAttribute("d", data.areaPath);
  if (chartPointEl) {
    chartPointEl.setAttribute("cx", data.chartPoint.cx);
    chartPointEl.setAttribute("cy", data.chartPoint.cy);
  }

  // Update spend card
  if (spendPeriodEl) spendPeriodEl.textContent = data.spendPeriod;
  if (spendLeftEl) spendLeftEl.textContent = data.spendLeft;
  if (spendRingEl) spendRingEl.style.setProperty("--progress", data.spendProgress);
  if (budgetLabelEl) budgetLabelEl.textContent = data.budgetLabel;
  if (budgetAmountEl) budgetAmountEl.textContent = data.budgetAmount;

  // Update activity transactions
  if (activityContextEl) activityContextEl.textContent = data.activityContext;
  if (transactionsContainer) {
    transactionsContainer.innerHTML = data.transactions.map((tx) => `
      <div class="transaction">
        <span class="transaction-icon ${tx.iconClass}">${tx.icon}</span>
        <div><strong>${tx.title}</strong><small>${tx.meta}</small></div>
        <b class="${tx.positive ? "positive" : ""}">${tx.amount}</b>
      </div>
    `).join("");

    if (window.gsap) {
      gsap.fromTo(
        transactionsContainer.querySelectorAll(".transaction"),
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.25, stagger: 0.05, ease: "power2.out" }
      );
    }
  }

  // Update goal card
  if (goalTagEl) goalTagEl.textContent = data.goal.tag;
  if (goalTitleEl) goalTitleEl.textContent = data.goal.title;
  if (goalStatsEl) goalStatsEl.textContent = data.goal.stats;
  if (goalBarEl) goalBarEl.style.width = data.goal.progress + "%";
  if (goalMessageEl) goalMessageEl.textContent = data.goal.message;
}

// Range switcher button listeners
document.querySelectorAll(".range-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".range-button").forEach((btn) => {
      const isActive = btn === button;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
    updateDashboard(button.dataset.range);
  });
});

/* ===== PRO CONCEPT MODAL CONTROLLER ===== */
const proModal = document.getElementById("pro-modal");
const signupBtn = document.getElementById("signup-btn");
const modalCloseBtn = document.getElementById("modal-close-btn");
const modalDoneBtn = document.getElementById("modal-done-btn");

function openProModal() {
  if (!proModal) return;
  proModal.classList.add("open");
  proModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProModal() {
  if (!proModal) return;
  proModal.classList.remove("open");
  proModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

if (signupBtn) {
  signupBtn.addEventListener("click", (e) => {
    e.preventDefault();
    openProModal();
  });
}

if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeProModal);
if (modalDoneBtn) modalDoneBtn.addEventListener("click", () => {
  closeProModal();
  const productSection = document.getElementById("product");
  if (productSection) productSection.scrollIntoView({ behavior: "smooth" });
});

if (proModal) {
  proModal.addEventListener("click", (e) => {
    if (e.target === proModal) closeProModal();
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && proModal && proModal.classList.contains("open")) {
    closeProModal();
  }
});

/* ===== GSAP REFINED ENHANCEMENTS ===== */
// Pure CSS keyframes handle orbit rotations smoothly across mobile Safari & desktop

/* ===== BONUS EASTER EGG (KONAMI CODE) ===== */
const konamiCode = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
let konamiIndex = 0;

document.addEventListener("keydown", (e) => {
  const key = e.key === "b" || e.key === "a" ? e.key.toLowerCase() : e.code;
  konamiIndex = key === konamiCode[konamiIndex] ? konamiIndex + 1 : (key === konamiCode[0] ? 1 : 0);

  if (konamiIndex === konamiCode.length) {
    document.body.classList.toggle("easter-egg-active");
    konamiIndex = 0;
    const msg = document.body.classList.contains("easter-egg-active") ? "✨ You found the secret mode!" : "Secret mode disabled";
    console.log(msg);
  }
});
