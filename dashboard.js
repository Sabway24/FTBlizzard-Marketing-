const themeToggleBtn = document.getElementById("theme-toggle");
const resetDashboardBtn = document.getElementById("reset-dashboard-btn");
const dateInput = document.getElementById("dashboard-date");
const showAllMonthBtn = document.getElementById("show-all-month-btn");
const monthSelect = document.getElementById("month-select");
const showAllOrdersLink = document.getElementById("show-all-orders-link");

const actionMenu = document.getElementById("order-action-menu");
const editOrderBtn = document.getElementById("edit-order-btn");
const deleteOrderBtn = document.getElementById("delete-order-btn");

const modeButtons = [
  showAllMonthBtn
].filter(Boolean);

const CIRCLE_CIRCUMFERENCE = 226;
const ROI_STAGES = ["Phase 1", "Phase 2", "Phase 3", "Current"];

const INITIAL_DASHBOARD_RECORDS = [
  {
    id: "rec-2026-11",
    date: "2026-11-30",
    periodLabel: "11.2026",
    roiStage: "Current",
    sales: 7940,
    expenses: 3410,
    salesPct: 82,
    expensesPct: 43,
    roiPct: 132.8,
    roiGrowthValue: 15783,
    categories: {
      "Product Design": 17,
      "Video Editing": 12,
      "Illustrator": 7,
      "Brand / Campaign Advertisement": 5,
      "Animation": 2,
      "VTuber Model": 1
    },
    orders: [
      {
        id: "ord-1",
        productName: "Brand Identity Kit",
        productNumber: "PRD-2611",
        category: "Product Design",
        customer: "Aina Zulkifli",
        totalPayment: "RM 2,850",
        startDate: "2026-11-03",
        endDate: "2026-11-12",
        status: "Completed",
        statusClass: "success"
      },
      {
        id: "ord-2",
        productName: "Promo Reel Cut",
        productNumber: "PRD-2612",
        category: "Video Editing",
        customer: "Daniel Tan",
        totalPayment: "RM 2,490",
        startDate: "2026-11-06",
        endDate: "2026-11-14",
        status: "Pending",
        statusClass: "warning"
      },
      {
        id: "ord-3",
        productName: "Campaign Key Visual",
        productNumber: "PRD-2613",
        category: "Brand / Campaign Advertisement",
        customer: "Nurul Huda",
        totalPayment: "RM 2,600",
        startDate: "2026-11-09",
        endDate: "2026-11-18",
        status: "Pending",
        statusClass: "warning"
      }
    ]
  },
  {
    id: "rec-2026-08",
    date: "2026-08-18",
    periodLabel: "08.2026",
    roiStage: "Phase 3",
    sales: 6420,
    expenses: 2980,
    salesPct: 74,
    expensesPct: 46,
    roiPct: 115.4,
    roiGrowthValue: 11200,
    categories: {
      "Product Design": 6,
      "Video Editing": 14,
      "Illustrator": 11,
      "Brand / Campaign Advertisement": 8,
      "Animation": 5,
      "VTuber Model": 3
    },
    orders: [
      {
        id: "ord-4",
        productName: "Packaging Mockup",
        productNumber: "PRD-2608",
        category: "Illustrator",
        customer: "Mei Ling",
        totalPayment: "RM 3,120",
        startDate: "2026-08-05",
        endDate: "2026-08-18",
        status: "Completed",
        statusClass: "success"
      },
      {
        id: "ord-5",
        productName: "Launch Teaser Edit",
        productNumber: "PRD-2609",
        category: "Video Editing",
        customer: "Haziq Rahman",
        totalPayment: "RM 3,300",
        startDate: "2026-08-10",
        endDate: "2026-08-22",
        status: "Pending",
        statusClass: "warning"
      }
    ]
  },
  {
    id: "rec-2026-05",
    date: "2026-05-15",
    periodLabel: "05.2026",
    roiStage: "Phase 2",
    sales: 5890,
    expenses: 3120,
    salesPct: 68,
    expensesPct: 53,
    roiPct: 88.8,
    roiGrowthValue: 6850,
    categories: {
      "Product Design": 5,
      "Video Editing": 4,
      "Illustrator": 15,
      "Brand / Campaign Advertisement": 9,
      "Animation": 7,
      "VTuber Model": 4
    },
    orders: [
      {
        id: "ord-6",
        productName: "2D Intro Bumper",
        productNumber: "PRD-2605",
        category: "Animation",
        customer: "Arif Mansor",
        totalPayment: "RM 2,890",
        startDate: "2026-05-03",
        endDate: "2026-05-15",
        status: "Completed",
        statusClass: "success"
      },
      {
        id: "ord-7",
        productName: "VTuber Rig Pack",
        productNumber: "PRD-2606",
        category: "VTuber Model",
        customer: "Siti Aminah",
        totalPayment: "RM 3,000",
        startDate: "2026-05-08",
        endDate: "2026-05-20",
        status: "Pending",
        statusClass: "warning"
      }
    ]
  },
  {
    id: "rec-2026-02",
    date: "2026-02-20",
    periodLabel: "02.2026",
    roiStage: "Phase 1",
    sales: 4650,
    expenses: 2750,
    salesPct: 59,
    expensesPct: 59,
    roiPct: 69.1,
    roiGrowthValue: 3200,
    categories: {
      "Product Design": 4,
      "Video Editing": 6,
      "Illustrator": 8,
      "Brand / Campaign Advertisement": 13,
      "Animation": 3,
      "VTuber Model": 2
    },
    orders: [
      {
        id: "ord-8",
        productName: "Ad Banner Suite",
        productNumber: "PRD-2602",
        category: "Brand / Campaign Advertisement",
        customer: "Jason Lee",
        totalPayment: "RM 4,650",
        startDate: "2026-02-05",
        endDate: "2026-02-20",
        status: "Completed",
        statusClass: "success"
      }
    ]
  }
];

function cloneRecords(records) {
  return JSON.parse(JSON.stringify(records));
}

let DASHBOARD_RECORDS = cloneRecords(INITIAL_DASHBOARD_RECORDS);
let resizeTimer = null;
// Supported modes: "monthly" | "all_months"
let activeMode = "monthly";
let showAllOrdersMode = true;
let selectedOrderContext = null; // { recordId, orderId }

function isDarkMode() {
  return document.body.classList.contains("dark-mode");
}

function getThemePalette() {
  const dark = isDarkMode();
  return {
    dark,
    textColor: dark ? "#ffffff" : "#363949",
    pieLabelColor: dark ? "#ffffff" : "#1e293b",
    gridColor: dark ? "rgba(255, 255, 255, 0.16)" : "#e5e7eb"
  };
}

function applySavedTheme() {
  const savedTheme = localStorage.getItem("siteTheme") || "light";
  const dark = savedTheme === "dark";
  document.body.classList.toggle("dark-mode", dark);

  if (themeToggleBtn) {
    const lightOpt = themeToggleBtn.querySelector(".light-opt");
    const darkOpt = themeToggleBtn.querySelector(".dark-opt");
    if (lightOpt && darkOpt) {
      lightOpt.classList.toggle("active", !dark);
      darkOpt.classList.toggle("active", dark);
    }
  }
}

applySavedTheme();

function formatRM(value) {
  return `RM ${Number(value || 0).toLocaleString("en-US")}`;
}

function formatDdMmYyyy(isoDate) {
  if (!isoDate || !isoDate.includes("-")) return isoDate || "";
  const [yyyy, mm, dd] = isoDate.split("-");
  return `${dd}.${mm}.${yyyy}`;
}

function initDefaultControls() {
  if (monthSelect && monthSelect.querySelector('option[value="11"]')) {
    monthSelect.value = "11";
  }
  if (dateInput) {
    dateInput.value = "2026-11-30";
  }
  if (showAllOrdersLink) {
    showAllOrdersLink.textContent = showAllOrdersMode ? "Show Less" : "Show All";
  }
}

initDefaultControls();

function getPeriodLabel() {
  const monthVal = monthSelect ? monthSelect.value : "11";

  if (activeMode === "all_months") return "Jan - Dec (2026)";
  return `${monthVal}.2026`;
}

function syncMonthFromDate(isoDate) {
  if (!isoDate || !isoDate.includes("-")) return;
  const [, mm] = isoDate.split("-");
  if (monthSelect && monthSelect.querySelector(`option[value="${mm}"]`)) {
    monthSelect.value = mm;
  }
}

function setActiveMode(mode) {
  activeMode = mode;
  modeButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.mode === mode);
  });
}

function getFilteredRecords() {
  const selectedMonth = monthSelect ? monthSelect.value : "11";

  if (activeMode === "all_months") {
    return DASHBOARD_RECORDS;
  }

  return DASHBOARD_RECORDS.filter((r) => r.date.startsWith(`2026-${selectedMonth}-`));
}

function updateCircleProgress(cardSelector, percent) {
  const circle = document.querySelector(`${cardSelector} .progress svg circle`);
  if (!circle) return;
  const clamped = Number.isFinite(percent) ? Math.max(0, Math.min(100, percent)) : 0;
  const offset = CIRCLE_CIRCUMFERENCE - (CIRCLE_CIRCUMFERENCE * clamped) / 100;
  circle.style.strokeDasharray = `${CIRCLE_CIRCUMFERENCE}`;
  circle.style.strokeDashoffset = `${offset}`;
}

function buildAggregatedSummary(records) {
  const totals = records.reduce(
    (acc, rec) => {
      acc.sales += rec.sales;
      acc.expenses += rec.expenses;
      Object.entries(rec.categories).forEach(([cat, count]) => {
        acc.categories[cat] = (acc.categories[cat] || 0) + count;
      });
      rec.orders.forEach((ord) => {
        acc.orders.push({ ...ord, _recordId: rec.id });
      });
      return acc;
    },
    {
      sales: 0,
      expenses: 0,
      categories: {
        "Product Design": 0,
        "Video Editing": 0,
        "Illustrator": 0,
        "Brand / Campaign Advertisement": 0,
        "Animation": 0,
        "VTuber Model": 0
      },
      orders: []
    }
  );

  const profit = totals.sales - totals.expenses;
  const salesPct = Math.min(100, Math.round((totals.sales / 15000) * 100));
  const expensesPct = Math.min(100, Math.round((totals.expenses / Math.max(1, totals.sales)) * 100));
  const roiPct = totals.expenses > 0
    ? Number(((profit / totals.expenses) * 100).toFixed(1))
    : 0;
  const roiRingPct = Math.round(roiPct);

  return {
    sales: totals.sales,
    expenses: totals.expenses,
    profit,
    salesPct,
    expensesPct,
    roiPct,
    roiRingPct,
    categories: totals.categories,
    orders: totals.orders
  };
}

function renderStatusCell(status, statusClass) {
  const cleanClass = statusClass || (status === "Completed" ? "success" : "warning");
  if (status === "Pending") {
    return `<td class="${cleanClass}"><strong>Pending</strong></td>`;
  }
  return `<td class="${cleanClass}">${status}</td>`;
}

function updateKpisAndOrders() {
  const periodLabel = getPeriodLabel();
  const records = getFilteredRecords();
  const summary = buildAggregatedSummary(records);

  const salesEl = document.getElementById("kpi-sales");
  const expensesEl = document.getElementById("kpi-expenses");
  const profitEl = document.getElementById("kpi-profit");
  const salesPctEl = document.getElementById("kpi-sales-pct");
  const expensesPctEl = document.getElementById("kpi-expenses-pct");
  const roiPctEl = document.getElementById("kpi-roi-pct");
  const salesScopeEl = document.getElementById("kpi-sales-scope");
  const expensesScopeEl = document.getElementById("kpi-expenses-scope");
  const roiLabelEl = document.getElementById("kpi-roi-label");
  const piePillEl = document.getElementById("pie-pill");
  const ordersHeadingEl = document.getElementById("orders-heading");
  const ordersBodyEl = document.getElementById("recent-orders-body");

  if (salesEl) salesEl.textContent = formatRM(summary.sales);
  if (expensesEl) expensesEl.textContent = formatRM(summary.expenses);
  if (profitEl) profitEl.textContent = formatRM(summary.profit);

  if (salesPctEl) salesPctEl.textContent = `${summary.salesPct}%`;
  if (expensesPctEl) expensesPctEl.textContent = `${summary.expensesPct}%`;
  if (roiPctEl) roiPctEl.textContent = `${summary.roiRingPct}%`;

  if (salesScopeEl) salesScopeEl.textContent = periodLabel;
  if (expensesScopeEl) expensesScopeEl.textContent = periodLabel;
  if (roiLabelEl) roiLabelEl.textContent = `ROI: ${summary.roiPct}% (${periodLabel})`;

  if (piePillEl) piePillEl.textContent = `Product Categories (%) — ${periodLabel}`;
  if (ordersHeadingEl) ordersHeadingEl.textContent = `Recent Orders (${periodLabel})`;

  updateCircleProgress(".insight .sales", summary.salesPct);
  updateCircleProgress(".insight .expenses", summary.expensesPct);
  updateCircleProgress(".insight .roi", summary.roiRingPct);

  if (ordersBodyEl) {
    const visibleOrders = showAllOrdersMode ? summary.orders : summary.orders.slice(0, 3);
    if (!visibleOrders.length) {
      ordersBodyEl.innerHTML = `
        <tr>
          <td colspan="9" class="text-muted">No orders for ${periodLabel}</td>
        </tr>
      `;
    } else {
      ordersBodyEl.innerHTML = visibleOrders
        .map(
          (order) => `
          <tr>
            <td>${order.productName}</td>
            <td>${order.productNumber}</td>
            <td>${order.category}</td>
            <td>${order.customer}</td>
            <td>${order.totalPayment}</td>
            <td>${formatDdMmYyyy(order.startDate)}</td>
            <td>${formatDdMmYyyy(order.endDate)}</td>
            ${renderStatusCell(order.status, order.statusClass)}
            <td>
              <button
                type="button"
                class="row-action-btn"
                title="Order actions"
                aria-label="Order actions"
                data-record-id="${order._recordId}"
                data-order-id="${order.id}"
              >
                <span class="material-icons-sharp">more_horiz</span>
              </button>
            </td>
          </tr>
        `
        )
        .join("");
    }
  }

  return summary;
}

google.charts.load("current", { packages: ["corechart"] });
google.charts.setOnLoadCallback(() => {
  updateKpisAndOrders();
  drawAllCharts();
});

function drawAllCharts() {
  if (typeof google === "undefined" || !google.visualization) return;
  const records = getFilteredRecords();
  const summary = buildAggregatedSummary(records);

  drawPieChart(summary.categories);
  drawBarChart(records);
  drawRoiLineChart();
}

function drawPieChart(categories) {
  const container = document.getElementById("piechart");
  if (!container) return;

  const { pieLabelColor } = getThemePalette();

  const data = google.visualization.arrayToDataTable([
    ["Product Category", "Customers"],
    ["Product Design", categories["Product Design"] ?? 0],
    ["Video Editing", categories["Video Editing"] ?? 0],
    ["Illustrator", categories["Illustrator"] ?? 0],
    ["Brand / Campaign Advertisement", categories["Brand / Campaign Advertisement"] ?? 0],
    ["Animation", categories["Animation"] ?? 0],
    ["VTuber Model", categories["VTuber Model"] ?? 0]
  ]);

  const options = {
    backgroundColor: "transparent",
    fontName: "Poppins",
    legend: {
      position: "right",
      alignment: "center",
      textStyle: { color: pieLabelColor, fontSize: 11 }
    },
    pieSliceTextStyle: { color: "#111111", fontSize: 11 },
    colors: ["#7380ec", "#41f1b6", "#ffbb55", "#ff7782", "#9b87f5", "#60a5fa"],
    chartArea: { left: "4%", top: "10%", width: "92%", height: "82%" }
  };

  const chart = new google.visualization.PieChart(container);
  chart.draw(data, options);
}

function drawBarChart(records) {
  const container = document.getElementById("barchart");
  if (!container) return;

  const { textColor, gridColor } = getThemePalette();

  const rows = records.map((r) => [
    r.periodLabel || formatDdMmYyyy(r.date),
    r.sales,
    r.expenses,
    r.sales - r.expenses
  ]);

  const data = google.visualization.arrayToDataTable([
    ["Period", "Sales (RM)", "Expenses (RM)", "Net Profit (RM)"],
    ...rows
  ]);

  const options = {
    title: "Sales, Expenses & Net Profit (RM)",
    isStacked: false,
    backgroundColor: "transparent",
    fontName: "Poppins",
    titleTextStyle: { color: textColor, fontSize: 13, bold: true },
    legend: { position: "top", textStyle: { color: textColor, fontSize: 11 } },
    hAxis: { textStyle: { color: textColor, fontSize: 11 }, baselineColor: gridColor },
    vAxis: { textStyle: { color: textColor, fontSize: 11 }, gridlines: { color: gridColor } },
    colors: ["#3b82f6", "#a78bfa", "#fbbf24"],
    chartArea: { left: "16%", top: "22%", width: "78%", height: "62%" }
  };

  const chart = new google.visualization.ColumnChart(container);
  chart.draw(data, options);
}

// Always ordered chronologically from Phase 1 -> Phase 2 -> Phase 3 -> Current
function drawRoiLineChart() {
  const container = document.getElementById("roilinechart");
  if (!container) return;

  const { textColor, gridColor } = getThemePalette();

  const stageRows = ROI_STAGES.map((stageName) => {
    const matched = DASHBOARD_RECORDS.find((r) => r.roiStage === stageName);
    return [stageName, matched ? matched.roiGrowthValue : 0];
  });

  const data = google.visualization.arrayToDataTable([
    ["Stage", "ROI (RM)"],
    ...stageRows
  ]);

  const options = {
    title: "ROI Growth (RM)",
    curveType: "function",
    pointSize: 6,
    lineWidth: 3,
    backgroundColor: "transparent",
    fontName: "Poppins",
    titleTextStyle: { color: textColor, fontSize: 13, bold: true },
    legend: { position: "top", textStyle: { color: textColor, fontSize: 11 } },
    hAxis: { textStyle: { color: textColor, fontSize: 11 }, baselineColor: gridColor },
    vAxis: {
      minValue: 0,
      textStyle: { color: textColor, fontSize: 11 },
      gridlines: { color: gridColor }
    },
    colors: ["#3b82f6"],
    chartArea: { left: "16%", top: "22%", width: "78%", height: "62%" }
  };

  const chart = new google.visualization.LineChart(container);
  chart.draw(data, options);
}

function refreshDashboard() {
  updateKpisAndOrders();
  drawAllCharts();
}

if (showAllMonthBtn) {
  showAllMonthBtn.addEventListener("click", () => {
    setActiveMode("all_months");
    refreshDashboard();
  });
}

if (monthSelect) {
  monthSelect.addEventListener("change", () => {
    setActiveMode("monthly");
    if (dateInput && dateInput.value) {
      const parts = dateInput.value.split("-");
      parts[0] = "2026";
      parts[1] = monthSelect.value;
      dateInput.value = parts.join("-");
    }
    refreshDashboard();
  });
}

if (dateInput) {
  dateInput.addEventListener("change", () => {
    setActiveMode("monthly");
    syncMonthFromDate(dateInput.value);
    refreshDashboard();
  });
}

if (showAllOrdersLink) {
  showAllOrdersLink.addEventListener("click", (e) => {
    e.preventDefault();
    showAllOrdersMode = !showAllOrdersMode;
    showAllOrdersLink.textContent = showAllOrdersMode ? "Show Less" : "Show All";
    updateKpisAndOrders();
  });
}

if (resetDashboardBtn) {
  resetDashboardBtn.addEventListener("click", () => {
    DASHBOARD_RECORDS = cloneRecords(INITIAL_DASHBOARD_RECORDS);
    showAllOrdersMode = true;
    selectedOrderContext = null;
    if (actionMenu) actionMenu.hidden = true;
    setActiveMode("monthly");
    initDefaultControls();
    refreshDashboard();
  });
}

// Three-dot row action menu: Edit or Delete order
document.addEventListener("click", (e) => {
  const actionBtn = e.target.closest(".row-action-btn");
  if (actionBtn && actionMenu) {
    e.stopPropagation();
    selectedOrderContext = {
      recordId: actionBtn.dataset.recordId,
      orderId: actionBtn.dataset.orderId
    };
    const rect = actionBtn.getBoundingClientRect();
    actionMenu.hidden = false;
    actionMenu.style.top = `${Math.min(window.innerHeight - 105, rect.bottom + 6)}px`;
    actionMenu.style.left = `${Math.max(12, Math.min(window.innerWidth - 165, rect.left - 110))}px`;
    return;
  }

  if (actionMenu && !actionMenu.contains(e.target)) {
    actionMenu.hidden = true;
  }
});

if (editOrderBtn) {
  editOrderBtn.addEventListener("click", () => {
    if (!selectedOrderContext) return;
    const rec = DASHBOARD_RECORDS.find((r) => r.id === selectedOrderContext.recordId);
    const order = rec ? rec.orders.find((o) => o.id === selectedOrderContext.orderId) : null;
    if (actionMenu) actionMenu.hidden = true;
    if (!order) return;

    const updatedName = window.prompt("Product Name:", order.productName);
    if (updatedName === null) return;

    const updatedPayment = window.prompt("Total Payment (e.g. RM 2,500):", order.totalPayment);
    if (updatedPayment === null) return;

    const updatedStatus = window.prompt("Status (Completed / Pending):", order.status);
    if (updatedStatus === null) return;

    order.productName = updatedName.trim() || order.productName;
    order.totalPayment = updatedPayment.trim() || order.totalPayment;
    const normalizedStatus = updatedStatus.trim().toLowerCase() === "completed" ? "Completed" : "Pending";
    order.status = normalizedStatus;
    order.statusClass = normalizedStatus === "Completed" ? "success" : "warning";

    refreshDashboard();
  });
}

if (deleteOrderBtn) {
  deleteOrderBtn.addEventListener("click", () => {
    if (!selectedOrderContext) return;
    const rec = DASHBOARD_RECORDS.find((r) => r.id === selectedOrderContext.recordId);
    if (actionMenu) actionMenu.hidden = true;
    if (!rec) return;

    rec.orders = rec.orders.filter((o) => o.id !== selectedOrderContext.orderId);
    selectedOrderContext = null;
    refreshDashboard();
  });
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    const nextDark = !isDarkMode();
    localStorage.setItem("siteTheme", nextDark ? "dark" : "light");
    applySavedTheme();
    drawAllCharts();
  });
}

window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(drawAllCharts, 150);
});