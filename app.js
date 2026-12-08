import { escapeHtml, validateCampaignCsv } from "./lib/importer.js";
import { addImportRecord, createImportRecord, exportImportHistoryCsv, fingerprintBytes, hasSuccessfulFingerprint, readImportHistory, writeImportHistory } from "./lib/import-history.js";
import { discrepancyStatus, resolveSpend } from "./lib/source-comparison.js";
import { applyCampaignSettings } from "./lib/campaign-settings.js";
import { budgetRevisionHistory, createBudgetRevision, exportBudgetRevisionsCsv, latestBudgetRevision } from "./lib/budget-revisions.js";
import { DEFAULT_ALERT_RULES, evaluateCampaignAlerts, validateAlertRules } from "./lib/alert-engine.js";
import { createCampaign } from "./lib/campaign-creation.js";
import { readColumnPreferences } from "./lib/column-preferences.js";
import { DOCUMENT_KINDS, listClientDocuments, removeClientDocument } from "./lib/client-documents.js";
import { makeUpload } from "./lib/uploads.js";
import { readReportFile, rowsToCsv } from "./lib/workbook-import.js";
import { evaluateDataHealth } from "./lib/data-health.js";
import { calculatePortfolioPacing, calculateSpendPacing, campaignFlightStatus, effectivePacing } from "./lib/spend-pacing.js";
import { calculateAvailableKpis, calculateKpi } from "./lib/metric-calculations.js";
import { dashboardFlightStatus, filterCampaigns, ranThisMonth } from "./lib/campaign-filters.js";
import { acknowledgeAlert, readAcknowledgedAlerts, removeAcknowledgment, unacknowledgedAlerts, writeAcknowledgedAlerts } from "./lib/alert-acknowledgments.js";
import { exportCampaignsCsv } from "./lib/dashboard-export.js";
import { campaignSnapshotHistory, compareLatestSnapshots, exportPerformanceSnapshotsCsv, periodMetrics, periodSpend } from "./lib/performance-snapshots.js";
import { sortCampaigns } from "./lib/campaign-sort.js";
import { filterCampaignsByAttention } from "./lib/campaign-attention.js";
import { DEFAULT_DASHBOARD_VIEW, readDashboardView, writeDashboardView } from "./lib/dashboard-view.js";
import { aggregateKpiView } from "./lib/kpi-view.js";
import { exportAlertsCsv } from "./lib/alert-export.js";
import { exportValidationIssuesCsv } from "./lib/validation-export.js";
import { isCampaignArchived, setCampaignArchived } from "./lib/campaign-archive.js";
import { createWorkspaceBackup, restoreWorkspaceBackup, validateWorkspaceBackup } from "./lib/workspace-backup.js";
import { loadFolderHandle, readProcessedFiles, readTodoFolder, saveFolderHandle, TODO_FILES_KEY } from "./lib/todo-folder.js";
import { isZipName, unzipReports } from "./lib/zip.js";
import { dailyTotalRows, reportWorkbook } from "./lib/report-export.js";
import { bestDays, bucketLabel, buildReport, pacingSeries, pivotReport, REPORT_GRAINS, REPORT_RANGES, resolveReportRange } from "./lib/report-builder.js";
import { buildBillingCsv, buildChatGptPrompt, buildGuide, buildLinesCsv, buildSnapshotMarkdown, SNAPSHOT_FILES, SNAPSHOT_FOLDER } from "./lib/dashboard-snapshot.js";
import { addTrailEntry, clientFileHistory, filterTrail, groupTrailByDay, readUploadTrail, seedUploadTrail, TRAIL_KIND_OPTIONS, TRAIL_KINDS, trailDuplicate, trailFailed, writeUploadTrail } from "./lib/upload-trail.js";
import { findNewReports, withTimeout, noteReport, openReportAt, readReportInbox, readReportLedger, readReportSettings, REPORT_INBOX_KEY, REPORT_LEDGER_KEY, REPORT_SETTINGS_KEY } from "./lib/report-folder.js";
import { accountOwner, hubOwners, parseLists, readTeam, teamLists, writeTeam } from "./lib/team.js";
import { applyBrief, AUTOMATION_KEY, BRIEF_KEY, INTERNAL, isOpen, mergeTodos, morningScanPrompt, readAutomationSettings, parseTodoFile, pruneTodos, readBrief, readTodos, setTodoDone, sortTodos, todoTemplate, writeTodos } from "./lib/client-todos.js";
import { previewCampaignImport } from "./lib/import-preview.js";
import { applyImportRollback, clearImportRollback, createImportRollback, createRemovalUndo, readImportRollback, readUndoStack, undoLabel, writeImportRollback } from "./lib/import-rollback.js";
import { removeDailySource, removeGroupRecords, removeLineItem, removeRecordAt, removeSnapshot } from "./lib/campaign-removal.js";
import { buildMappingReview, exportMappingReviewCsv } from "./lib/mapping-review.js";
import { filterImportAudit, summarizeImportAudit } from "./lib/import-audit.js";
import { readSavedViews, removeNamedView, saveNamedView, writeSavedViews } from "./lib/saved-views.js";
import { resetWorkspaceStorage } from "./lib/workspace-reset.js";
import { purgeDemoCampaigns } from "./lib/demo-purge.js";
import { applyDailyDelivery, exportDailyDeliveryCsv } from "./lib/daily-delivery-import.js";
import { buildClientRollup } from "./lib/client-rollup.js";
import { readIoPdf } from "./lib/io-reader.js";
import { activeRowsWithPooled, budgetUnits, impressionPacing, readCampaignTotals, removeCampaignTotals, removeOrderFromTotals, setCampaignTotals, setTotalsEdits, setTotalsFlight, unitsBudget, unitsPacing, writeCampaignTotals } from "./lib/campaign-totals.js";
import { campaignPlacements, matchLinesToPlacements } from "./lib/line-flights.js";
import { buildClientIoSummary } from "./lib/client-io.js";
import { applyIoPlan, ioLines, recordLineLabel } from "./lib/io-plan.js";
import { applyCampaignStatus, CAMPAIGN_ORDER_KEY, CAMPAIGN_STATUS_KEY, ioLineStatusKey, recordStatusKey, moveCampaign, orderGroups, readCampaignOrder, readCampaignStatus, setCampaignStatus } from "./lib/campaign-order.js";
import { filterUploads, groupUploads, listAllUploads, summarizeUploads, UPLOAD_KIND_OPTIONS } from "./lib/data-sources.js";
import { buildPacingDetail, DEFAULT_PACING_RANGE, PACING_RANGES } from "./lib/pacing-detail.js";
import { auditLine } from "./lib/line-audit.js";
import { campaignGroupName, groupKey, isPlaceholder } from "./lib/campaign-groups.js";
import { applyDeliveredValue } from "./lib/delivered-value.js";
import { BRIEF_LOG_KEY, campaignStatusRow, logItems, readJson, readStatusDoc, STATUS_DRAFTS_KEY, statusDue, statusPrompt, statusRowTsv, statusWeeks, weekKey } from "./lib/status-doc.js";
import { applyBulkEdits, lineKey, validateBulkEdits } from "./lib/bulk-edit.js";
import { findCampaignForIo } from "./lib/io-match.js";
import { pacingBand } from "./lib/client-rollup.js";
import { applyAssignments, assignmentKey, initialChoices, KEEP, lineLabel, readAssignments, rememberAssignments, removeFilledShells, SKIP, suggestCampaigns } from "./lib/import-assignment.js";
import { applySetupEdits, setupFieldsFromRow, validateSetupEdits } from "./lib/new-campaign-setup.js";
import { computeMetrics, formatMetric, MAX_ROW_METRICS, METRIC_CATALOG, metricLabel } from "./lib/metric-catalog.js";
import { groupCampaigns } from "./lib/campaign-groups.js";
import { metricsForCampaign, readMetricPrefs, reorderMetrics, resetCampaignMetrics, setCampaignMetrics, writeMetricPrefs } from "./lib/campaign-metric-prefs.js";
import { importClients, markImportsReviewed, pendingImportReviews, readReviewedImports } from "./lib/report-review.js";
import { readOnboarding, setupProgress, writeOnboarding } from "./lib/onboarding.js";
import { deleteRawRows, readRawRows, saveRawRows } from "./lib/raw-delivery-store.js";
import { clearDeliveryStores, LOCAL_STORAGE_LIMIT, lineKey as deliveryKey, localStorageUsed, readLineDeliveries, storageLevel, writeLineDeliveries } from "./lib/line-delivery-store.js";
import { applyDcmTopUps, applyDelivery, isAddedValue, DELIVERY_SOURCES, deliveryComparison, LEAVE_OUT, SKIP_ALWAYS, placementChoiceKey, rawRowsForPlan, planDelivery, readThirdPartyLinks, rememberPlacementLinks, rememberThirdPartyLinks } from "./lib/third-party-delivery.js";
import writeExcelFile from "write-excel-file/universal";
import readXlsxFile, { readSheetNames } from "read-excel-file";
import { attachLineDays, billedBefore, reviewBillingRow, unreviewBillingRow, billingFileMonth, billingFileName, billingMonth, billingSheets, computeClientBilling, importedHistory, repairImportedHistory, latestProjection, monthLabel, monthName, projectionDue, setProjection, parseBillingSheet, previousMonth, RATE_TYPES, readBilling, SOURCES as BILLING_SOURCES, writeBilling } from "./lib/billing.js";
import { kpiWatch } from "./lib/kpi-watch.js";
import { cleanDomain, findOpportunityId, isOpportunityId, opportunityUrl, readSalesforce, writeSalesforce } from "./lib/salesforce.js";
import { WINDOWS as REPORT_WINDOWS, buildAdapterPrompt, buildReportingPack, buildSchedulePrompt, buildSkillPrompt, CADENCES, DEFAULT_PROMPT_ANSWERS, defaultSkillName, PROMPT_BREAKDOWNS, PROMPT_INCLUDES, PROMPT_OUTPUTS, isPackDue, lastDueDate, PACK_FOLDER, packFileNames, readReporting, weekdayName, writeReporting } from "./lib/reporting-pack.js";
import { characterSvg, clientCharacters, moveClient, orderClients, readClientOrder, writeClientOrder } from "./lib/client-marks.js";
import { readSkySettings, SKY_KEY, SKY_LABEL, skyScene, skyTime, skyWeather, sunTimes, weatherUrl } from "./lib/sky.js";

// Each line's DCM and DSP days load from IndexedDB just after the page opens; until then the saved top-ups stand as they are.
let campaigns = loadCampaigns();
let deliveryLoaded = false;
const writtenDeliveries = new Map();
let storageFullShown = false;
let storageWarned = false;
let importHistory = readImportHistory(localStorage);
let selectedSource = "billing";
let clientScope = new URLSearchParams(location.search).get("client");
let sourcesView = new URLSearchParams(location.search).get("view") === "sources";
if (sourcesView) clientScope = null;
let alertsView = new URLSearchParams(location.search).get("view") === "alerts";
if (alertsView) clientScope = null;
// Full pages reached from the sidebar: the daily brief and the automation setup guide.
const PAGE_VIEWS = ["brief", "automation", "review", "billing", "status", "settings"];
// The "new campaign" choice shared by the IO and report dialogs.
const NEW_CAMPAIGN = "__new";
let pageView = PAGE_VIEWS.includes(new URLSearchParams(location.search).get("view")) ? new URLSearchParams(location.search).get("view") : null;
if (pageView) clientScope = null;
let alertRules = loadAlertRules();
let visibleColumns = readColumnPreferences(localStorage);
let acknowledgedAlertIds = readAcknowledgedAlerts(localStorage);
let activeAlertId = null;
let dashboardView = readDashboardView(localStorage);
let currentVisibleAlerts = [];
let currentValidationIssues = [];
let pendingWorkspaceBackup = null;
let pendingValidatedImport = null;
let selectedFile = null;
let savedViews = readSavedViews(localStorage);

/** Saves campaigns, first bringing each line's DCM top-up in line with its latest report. */
function saveCampaigns() {
  if (!deliveryLoaded) {
    // Before the days have loaded, save as-is so nothing stored inline is dropped.
    trySaveLocal(JSON.stringify(campaigns));
    return;
  }
  campaigns = applyDcmTopUps(campaigns);
  writeLineDeliveries(indexedDB, campaigns, writtenDeliveries).catch(error => storageProblem(error));
  trySaveLocal(JSON.stringify(campaigns, (key, value) => key === "thirdPartyDelivery" ? undefined : value));
  scheduleSnapshot();
}

/** Saves the campaigns, and says so plainly when the browser is out of room instead of failing silently. */
function trySaveLocal(text) {
  try {
    localStorage.setItem("northstar-campaigns", text);
    return true;
  } catch (error) {
    storageProblem(error);
    return false;
  }
}
function storageProblem(error) {
  if (storageFullShown) return;
  storageFullShown = true;
  // Say it again on a later save if it still fails, but not on every save in a burst.
  setTimeout(() => { storageFullShown = false; }, 60_000);
  const full = /quota/i.test(`${error?.name} ${error?.message}`);
  // Shown just after any "saved" message the same action raises, and held longer, so it isn't covered.
  setTimeout(() => {
    document.querySelector("#toast-title").textContent = full ? "Storage is full" : "Couldn’t save";
    document.querySelector("#toast-message").textContent = full ? "This change shows now but wasn’t saved. Download a backup in Settings, then remove old campaigns." : "This change shows now but may not be saved. Download a backup in Settings.";
    const toast = document.querySelector("#toast");
    toast.classList.add("show", "toast-error");
    setTimeout(() => toast.classList.remove("show", "toast-error"), 9000);
  }, 900);
  updateStorageWarning();
}

function loadCampaigns() {
  try {
    purgeDemoCampaigns(localStorage);
    const stored = JSON.parse(localStorage.getItem("northstar-campaigns"));
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

function loadAlertRules() {
  try {
    const rules = { ...DEFAULT_ALERT_RULES, ...(JSON.parse(localStorage.getItem("northstar-alert-rules")) || {}) };
    return validateAlertRules(rules).valid ? rules : { ...DEFAULT_ALERT_RULES };
  } catch {
    return { ...DEFAULT_ALERT_RULES };
  }
}

// Under $1,000 shows whole dollars ($300), so small amounts never read as "$0.3K".
const formatMoney = value => Math.abs(value) >= 1_000_000 ? `$${(value / 1_000_000).toFixed(2)}M` : Math.abs(value) >= 1000 ? `$${(value / 1000).toFixed(1)}K` : `$${Math.round(value).toLocaleString("en-US")}`;
const formatExactMoney = value => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 }).format(value);
const hasBudget = campaign => Number.isFinite(campaign.budget) && campaign.budget > 0;
// Pacing numbers take their colour from the same thresholds the alerts use: red over, amber under, green on track.
const paceClass = pacing => Number.isFinite(pacing) ? `pace-${pacingBand(pacing, alertRules)}` : "";
const formatCount = value => new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(value);

function renderCampaigns(filter = "all", statusFilter = document.querySelector("#status-filter")?.value || "all", ownerFilter = document.querySelector("#owner-filter")?.value || "all", channelFilter = document.querySelector("#channel-filter")?.value || "all", query = document.querySelector("#campaign-search")?.value || "") {
  // The insertion order decides each line's dates and IO line; keep the stored lines in step with it.
  // CPM and CPV lines pace on delivered value (what billing counts); their reported spend stays as media spend.
  const planned = applyDeliveredValue(applyCampaignStatus(applyIoPlan(campaigns, campaignTotals), campaignStatus), { totals: campaignTotals, billing });
  if (planned !== campaigns) { campaigns = planned; saveCampaigns(); }
  // The client account view ignores the saved client filter and always shows that client only.
  if (clientScope && !campaigns.some(campaign => campaign.client === clientScope)) { clientScope = null; history.replaceState({}, "", location.pathname); }
  filter = clientScope ?? filter;
  const matchingRows = filterCampaigns(campaigns, { client: filter, status: statusFilter, owner: ownerFilter, channel: channelFilter, query });
  const activeAlerts = unacknowledgedAlerts(evaluateAlerts(matchingRows), acknowledgedAlertIds);
  const filteredRows = filterCampaignsByAttention(matchingRows, activeAlerts, document.querySelector("#attention-filter")?.value);
  const rows = sortCampaigns(filteredRows, { mode: document.querySelector("#campaign-sort")?.value, spendView: selectedSource });
  const period = currentPeriod();
  // Spend, budget and pacing cover campaigns live or run this month; one that ended mid-month stays until it's over.
  const activeRows = activeRowsWithPooled(rows, campaignTotals, campaign => ranThisMonth(campaign));
  // The KPI watcher card: live lines whose primary KPI misses its goal by more than the KPI tolerance.
  // Finished flights stay in activeRows for pooled pacing, but only live lines are watched.
  const watch = kpiWatch(activeRows.filter(record => !isPlaceholder(record) && dashboardFlightStatus(record) === "live"), { tolerance: alertRules.kpiTolerance });
  lastKpiWatch = watch;
  const kpiValue = document.querySelector("#portfolio-kpi-value");
  kpiValue.classList.toggle("pace-over", watch.off.length > 0);
  kpiValue.classList.toggle("pace-on-track", watch.watched > 0 && watch.off.length === 0);
  kpiValue.textContent = watch.watched ? String(watch.off.length) : "—";
  const worst = watch.off[0];
  document.querySelector("#kpi-card-title").textContent = clientScope ? "Main KPI" : "KPI watcher";
  if (clientScope) renderClientKpi(activeRows.filter(record => !isPlaceholder(record) && dashboardFlightStatus(record) === "live"));
  else document.querySelector("#kpi-watch-detail").innerHTML = !watch.watched
    ? `<span>No live lines have a KPI goal yet</span>`
    : `<span><b class="${watch.off.length ? "warning-text" : "positive"}">${watch.off.length ? "off goal" : "all on goal"}</b> of ${watch.watched} line${watch.watched === 1 ? "" : "s"} with a goal${watch.near.length ? ` · ${watch.near.length} close` : ""}</span>${worst ? `<small class="kpi-watch-worst">Furthest: ${escapeHtml(recordLineLabel(worst.record) || worst.record.name)} · ${escapeHtml(worst.metric)} ${escapeHtml(worst.formatted)} vs ${escapeHtml(worst.goalText)}</small>` : ""}`;
  // The report builder covers every campaign in view, finished ones too, so past dates can be pulled.
  renderReport(rows.filter(record => !isPlaceholder(record)));
  lastPacingRows = activeRows;
  const activeUnits = budgetUnits(activeRows, campaignTotals);
  const budget = unitsBudget(activeUnits);
  const comparablePeriodRows = period === "current" ? activeRows : activeRows.filter(item => periodSpend(item, period) !== null);
  const spend = period === "current" ? activeRows.reduce((sum, item) => sum + resolveSpend(item, selectedSource), 0) : comparablePeriodRows.reduce((sum, item) => sum + periodSpend(item, period), 0);
  document.querySelector("#budget-value").textContent = formatMoney(budget);
  const liveCampaignCount = new Set(activeRows.map(row => `${row.client}::${campaignGroupName(row)}`)).size;
  document.querySelector("#budget-detail").textContent = liveCampaignCount ? `across ${liveCampaignCount} campaign${liveCampaignCount === 1 ? "" : "s"} running this month` : "No live campaigns yet";
  // A period no report reaches (data through Oct 12, "last 7 days" ending Oct 22) has no spend to show, not $0.
  document.querySelector("#spend-value").textContent = period !== "current" && !comparablePeriodRows.length ? "—" : formatMoney(spend);
  document.querySelector("#spend-metric-label").textContent = period === "current" ? "Spend to date" : `Spend · ${periodText(period)}`;
  const utilization = spend / budget * 100 || 0;
  document.querySelector("#spend-progress").style.width = period === "current" ? `${Math.min(utilization, 100)}%` : "0%";
  document.querySelector("#utilization-value").textContent = period === "current" ? `${utilization.toFixed(1)}% utilized` : comparablePeriodRows.length ? `${comparablePeriodRows.length} campaign${comparablePeriodRows.length === 1 ? "" : "s"} with data` : "No reports cover this period";
  document.querySelector("#remaining-value").textContent = period === "current" ? `${formatMoney(Math.max(budget - spend, 0))} remaining` : "";
  const portfolio = { pacing: unitsPacing(activeUnits) };
  const portfolioValue = document.querySelector("#portfolio-pacing-value");
  const portfolioStatus = document.querySelector("#portfolio-pacing-status");
  portfolioValue.textContent = portfolio.pacing === null ? "—" : `${portfolio.pacing.toFixed(0)}%`;
  portfolioValue.classList.remove("pace-over", "pace-under", "pace-on-track");
  if (paceClass(portfolio.pacing)) portfolioValue.classList.add(paceClass(portfolio.pacing));
  portfolioStatus.textContent = portfolio.pacing === null ? "No pacing data" : portfolio.pacing > alertRules.overPacing ? "Above plan" : portfolio.pacing < alertRules.underPacing ? "Below plan" : "On track";
  portfolioStatus.className = `status-pill ${portfolio.pacing !== null && (portfolio.pacing > alertRules.overPacing || portfolio.pacing < alertRules.underPacing) ? "warning" : "good"}`;
  document.querySelector("#portfolio-pacing-target").textContent = `Target: ${alertRules.underPacing}–${alertRules.overPacing}%`;
  renderAlerts(rows);
  updateMoreFiltersCount();
  const portfolioRows = filterCampaigns(campaigns, { client: "all", status: statusFilter, owner: ownerFilter, channel: channelFilter, query });
  renderClientRollup(portfolioRows, unacknowledgedAlerts(evaluateAlerts(portfolioRows), acknowledgedAlertIds), filter);
  renderCampaignList(matchingRows, activeAlerts);
  applyClientScopeChrome();
  renderClientNav();
  renderClientIo();
  renderClientDocuments();
  renderClientTodos();
  renderClientBilling();
  renderClientReporting();
  updateBillingReminder();
  renderMorningBrief();
  applySourcesView();
  applyAlertsView();
  applyPageView();
  renderWelcome();
}

function renderClientRollup(rows, activeAlerts, selectedClient) {
  const period = currentPeriod();
  const kpiView = document.querySelector("#kpi-view")?.value || "primary";
  const rollup = buildClientRollup(rows, { spendView: selectedSource, period, kpiView, alerts: activeAlerts, rules: alertRules, totals: campaignTotals });
  const grid = document.querySelector("#client-grid");
  document.querySelector("#client-rollup-context").textContent = rollup.length ? `${rollup.length} client${rollup.length === 1 ? "" : "s"} with campaigns running this month · select one to open its account` : "No clients have live campaigns for the current filters";
  const bandLabel = { over: "Above plan", under: "Below plan", "on-track": "On track", unknown: "No pacing" };
  const kpiText = kpis => kpis.map(kpi => `${escapeHtml(kpi.metric)} <strong>${escapeHtml(kpi.formatted)}</strong>`).join(" · ");
  grid.innerHTML = rollup.map(client => {
    const kpis = client.kpiMix.length ? client.kpiMix : client.kpi.formatted !== "—" ? [client.kpi] : [];
    const open = sortTodos(todos.filter(item => item.client === client.client && isOpen(item)));
    const urgent = open.filter(item => item.tag === "urgent").length;
    const meta = [`${client.liveCount} campaign${client.liveCount === 1 ? "" : "s"}`, `${client.lineCount} line${client.lineCount === 1 ? "" : "s"}`, client.latestDataAsOf ? `data through ${shortDate(client.latestDataAsOf)}` : ""].filter(Boolean).join(" · ");
    // The card answers "is this client okay?" at a glance. Campaigns, every alert, and every to-do live one click away.
    const top = client.alerts.find(alert => alert.severity === "critical") || client.alerts[0];
    const topLine = top ? `<p class="client-top-issue ${top.severity}"><span class="client-alert-dot"></span><span><b>${escapeHtml(ALERT_TYPES[top.type]?.label || top.title)}</b> · ${escapeHtml(recordLineLabel(top.campaign) || campaignGroupName(top.campaign))}</span></p>` : "";
    const signals = [
      client.alerts.length ? `<span class="client-signal ${client.alerts.some(alert => alert.severity === "critical") ? "critical" : "warning"}">${client.alerts.length} alert${client.alerts.length === 1 ? "" : "s"}</span>` : '<span class="client-signal clear">No alerts</span>',
      open.length ? `<span class="client-signal">${open.length} to-do${open.length === 1 ? "" : "s"}${urgent ? ` · <b>${urgent} urgent</b>` : ""}</span>` : ""
    ].join("");
    return `<button type="button" class="client-card" data-client="${escapeHtml(client.client)}" aria-pressed="${client.client === selectedClient}">
    <span class="client-card-top"><span class="client-card-head"><span class="client-name">${escapeHtml(client.client)}</span><span class="status-pill ${client.pacingBand === "on-track" ? "good" : client.pacingBand === "unknown" ? "" : "warning"}">${bandLabel[client.pacingBand]}${client.pacing === null ? "" : ` · ${client.pacing.toFixed(0)}%`}</span></span>
    <span class="client-meta">${escapeHtml(meta)}</span></span>
    <span class="client-spend"><strong>${period !== "current" && client.spendCoverage === 0 ? "—" : formatMoney(client.spend)}</strong><span>${period === "current" ? (client.budget > 0 ? `of ${formatMoney(client.budget)}` : client.addedValueOnly ? "added value" : "budget needed") : escapeHtml(periodText(period))}</span></span>
    <span class="progress-track"${client.utilization === null ? " hidden" : ""}><span style="width:${Math.min(client.utilization ?? 0, 100)}%"></span></span>
    <span class="client-kpi-row">${kpis.length ? kpiText(kpis) : "No KPI data yet"}</span>
    <span class="client-card-foot">${topLine}<span class="client-signals">${signals}</span></span>
  </button>`;
  }).join("");
}

// Opening a client: the card grows into the page header and its name becomes the page title.
document.querySelector("#client-grid").addEventListener("click", event => {
  const card = event.target.closest(".client-card");
  if (!card) return;
  const open = () => setClientScope(card.dataset.client);
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) { open(); return; }
  const header = document.querySelector(".topbar");
  const heading = document.querySelector("#greeting");
  card.style.viewTransitionName = "client-open";
  card.querySelector(".client-name").style.viewTransitionName = "client-title";
  const transition = document.startViewTransition(() => {
    card.style.viewTransitionName = "";
    open();
    header.style.viewTransitionName = "client-open";
    heading.style.viewTransitionName = "client-title";
  });
  transition.finished.finally(() => { header.style.viewTransitionName = ""; heading.style.viewTransitionName = ""; });
});

// --- Client account view: ?client=Name shows only that client's campaigns, independent of the saved filters ---
// Every page starts with its cards in their default state: collapsed on the overview, current campaigns open on a client tab.
function resetExpandedCampaigns() {
  expandedCampaigns.clear();
  autoExpandedClient = null;
}

function setClientScope(name, { replace = false } = {}) {
  if (name && !onboarding.openedClient) onboarding = writeOnboarding(localStorage, { ...onboarding, openedClient: name });
  if ((name || null) !== clientScope) resetExpandedCampaigns();
  clientScope = name || null;
  sourcesView = false;
  alertsView = false;
  pageView = null;
  const url = clientScope ? `?client=${encodeURIComponent(clientScope)}` : location.pathname;
  if (replace) history.replaceState({ client: clientScope }, "", url); else history.pushState({ client: clientScope }, "", url);
  renderCampaigns();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function applyClientScopeChrome() {
  const scoped = Boolean(clientScope);
  document.body.classList.toggle("client-view", scoped);
  document.querySelector("#clients").hidden = scoped;
  document.querySelector("#client-filter").closest(".filter-group").hidden = scoped;
  document.querySelector("#client-back").hidden = !scoped;
  const eyebrow = { set textContent(_value) {} };
  const heading = document.querySelector("#greeting");
  const subtitle = document.querySelector("#page-subtitle");
  if (!scoped) {
    document.querySelector("#client-data-through").hidden = true;
    eyebrow.textContent = "PERFORMANCE CENTER";
    subtitle.textContent = "Here’s how your campaigns are tracking today.";
    renderProfile();
    document.title = "Zeta | Campaign overview";
    return;
  }
  const rows = campaigns.filter(campaign => campaign.client === clientScope && !isCampaignArchived(campaign));
  const groups = groupCampaigns(rows);
  // How current this client's numbers are: the newest report date, and the oldest when campaigns differ.
  const throughDates = groups.filter(group => group.status !== "completed").map(group => group.records.map(record => record.dataAsOf).filter(Boolean).sort().at(-1)).filter(Boolean).sort();
  const through = document.querySelector("#client-data-through");
  through.hidden = !throughDates.length;
  // When DCM carries a line past its last report, say so and name the report date it builds on.
  const toppedUp = rows.filter(record => record.dcmTopUp);
  const reportThrough = toppedUp.map(record => record.dcmTopUp.reportAsOf).sort().at(-1);
  const topUpSources = [...new Set(toppedUp.map(record => SHORT_SOURCE[record.dcmTopUp.source] || "DCM"))].join(" and ");
  const dcmNote = toppedUp.length ? ` · <span class="dcm-through">${escapeHtml(topUpSources)} after the ${escapeHtml(shortDate(reportThrough))} report</span>` : "";
  through.innerHTML = throughDates.length ? `<span class="data-through-dot"></span>Data through <strong>${escapeHtml(longDate(throughDates.at(-1)))}</strong>${dcmNote}${throughDates[0] !== throughDates.at(-1) ? ` · oldest campaign through ${escapeHtml(longDate(throughDates[0]))}` : ""}` : "";
  const live = groups.filter(group => group.status === "live").length;
  eyebrow.textContent = "CLIENT ACCOUNT";
  heading.textContent = clientScope;
  subtitle.textContent = `${groups.length} campaign${groups.length === 1 ? "" : "s"} · ${live} live · only ${clientScope} data is shown below.`;
  document.title = `Zeta | ${clientScope}`;
}

function renderClientNav() {
  const clients = orderClients([...new Set(campaigns.filter(campaign => !isCampaignArchived(campaign)).map(campaign => campaign.client))], readClientOrder(localStorage));
  const characters = clientCharacters(clients);
  document.querySelector("#client-nav-label").hidden = clients.length === 0;
  document.querySelector("#client-nav").innerHTML = clients.map(client => `<a class="nav-item client-nav-item${client === clientScope ? " active" : ""}" href="?client=${encodeURIComponent(client)}" data-client-link="${escapeHtml(client)}" draggable="false" title="Drag to reorder, or use Alt and the arrow keys"${client === clientScope ? ' aria-current="page"' : ""}><span class="client-nav-mark">${characterSvg(characters.get(client))}</span><span class="client-nav-name">${escapeHtml(client)}</span></a>`).join("");
  const overview = document.querySelector("#nav-overview");
  overview.classList.toggle("active", !clientScope && !sourcesView && !alertsView && !pageView);
  if (clientScope || sourcesView || alertsView || pageView) overview.removeAttribute("aria-current"); else overview.setAttribute("aria-current", "page");
  for (const page of PAGE_VIEWS) {
    const link = document.querySelector(`#nav-${page}`);
    link.classList.toggle("active", pageView === page);
    if (pageView === page) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current");
  }
  const sourcesLink = document.querySelector("#nav-sources");
  sourcesLink.classList.toggle("active", sourcesView);
  if (sourcesView) sourcesLink.setAttribute("aria-current", "page"); else sourcesLink.removeAttribute("aria-current");
}

document.querySelector(".sidebar").addEventListener("click", event => {
  const link = event.target.closest("[data-client-link]");
  if (link) { event.preventDefault(); setClientScope(link.dataset.clientLink); document.querySelector(".sidebar").classList.remove("open"); return; }
  if (event.target.closest("#nav-sources")) { event.preventDefault(); setSourcesView(true); document.querySelector(".sidebar").classList.remove("open"); return; }
  if (event.target.closest("#nav-alerts")) { event.preventDefault(); setAlertsView(true); document.querySelector(".sidebar").classList.remove("open"); return; }
  const page = event.target.closest("[data-page-view]");
  if (page) { event.preventDefault(); setPageView(page.dataset.pageView); document.querySelector(".sidebar").classList.remove("open"); return; }
  if (event.target.closest("#nav-overview") && (clientScope || sourcesView || alertsView || pageView)) { event.preventDefault(); alertsView = false; setClientScope(null); }
});
// Reordering clients: drag one up or down the sidebar (press and hold on touch), or press Alt with an arrow key.
function saveClientMove(client, toIndex) {
  const current = [...document.querySelectorAll("#client-nav [data-client-link]")].map(link => link.dataset.clientLink);
  writeClientOrder(localStorage, moveClient(current, client, toIndex));
  renderClientNav();
}
let clientDrag = null;
let suppressClientClick = false;
const clientNav = document.querySelector("#client-nav");
clientNav.addEventListener("pointerdown", event => {
  const item = event.target.closest(".client-nav-item");
  if (!item || event.button !== 0) return;
  const items = [...clientNav.querySelectorAll(".client-nav-item")];
  clientDrag = { item, items, index: items.indexOf(item), startY: event.clientY, pointerId: event.pointerId, active: false, target: items.indexOf(item), tops: items.map(entry => entry.getBoundingClientRect().top) };
  clientDrag.step = items.length > 1 ? clientDrag.tops[1] - clientDrag.tops[0] : item.offsetHeight;
  // On touch, a short hold starts the drag so a swipe still scrolls the sidebar.
  if (event.pointerType === "touch") clientDrag.holdTimer = setTimeout(() => { if (clientDrag) startClientDrag(); }, 350);
});
function startClientDrag() {
  clientDrag.active = true;
  clientDrag.item.setPointerCapture?.(clientDrag.pointerId);
  clientDrag.item.classList.add("dragging");
  clientNav.classList.add("reordering");
}
clientNav.addEventListener("pointermove", event => {
  if (!clientDrag || event.pointerId !== clientDrag.pointerId) return;
  const dy = event.clientY - clientDrag.startY;
  if (!clientDrag.active) {
    if (Math.abs(dy) < 6) return;
    if (clientDrag.holdTimer) { clearTimeout(clientDrag.holdTimer); clientDrag = null; return; }
    startClientDrag();
  }
  event.preventDefault();
  const { items, index, step } = clientDrag;
  const target = Math.max(0, Math.min(items.length - 1, index + Math.round(dy / step)));
  clientDrag.target = target;
  clientDrag.item.style.transform = `translateY(${Math.max(-index * step, Math.min((items.length - 1 - index) * step, dy))}px)`;
  items.forEach((entry, position) => {
    if (entry === clientDrag.item) return;
    const shift = position > index && position <= target ? -step : position < index && position >= target ? step : 0;
    entry.style.transform = shift ? `translateY(${shift}px)` : "";
  });
});
function endClientDrag(event) {
  if (!clientDrag || event.pointerId !== clientDrag.pointerId) return;
  clearTimeout(clientDrag.holdTimer);
  const { active, item, target, index } = clientDrag;
  clientDrag = null;
  if (!active) return;
  suppressClientClick = true;
  setTimeout(() => { suppressClientClick = false; }, 0);
  clientNav.classList.remove("reordering");
  if (target === index) {
    item.classList.remove("dragging");
    item.style.transform = "";
    return;
  }
  saveClientMove(item.dataset.clientLink, target);
}
clientNav.addEventListener("pointerup", endClientDrag);
clientNav.addEventListener("pointercancel", endClientDrag);
clientNav.addEventListener("click", event => {
  if (!suppressClientClick) return;
  event.preventDefault();
  event.stopPropagation();
}, true);
clientNav.addEventListener("keydown", event => {
  const link = event.target.closest("[data-client-link]");
  if (!link || !event.altKey || !["ArrowUp", "ArrowDown"].includes(event.key)) return;
  event.preventDefault();
  const links = [...clientNav.querySelectorAll("[data-client-link]")];
  const client = link.dataset.clientLink;
  saveClientMove(client, links.indexOf(link) + (event.key === "ArrowUp" ? -1 : 1));
  [...clientNav.querySelectorAll("[data-client-link]")].find(entry => entry.dataset.clientLink === client)?.focus();
});
document.querySelector("#client-back").addEventListener("click", event => { event.preventDefault(); setClientScope(null); });
window.addEventListener("popstate", () => {
  sourcesView = new URLSearchParams(location.search).get("view") === "sources";
  alertsView = new URLSearchParams(location.search).get("view") === "alerts";
  pageView = PAGE_VIEWS.includes(new URLSearchParams(location.search).get("view")) ? new URLSearchParams(location.search).get("view") : null;
  resetExpandedCampaigns();
  clientScope = sourcesView || alertsView || pageView ? null : new URLSearchParams(location.search).get("client");
  renderCampaigns();
});



function renderProfile() {
  let name = "";
  try { name = localStorage.getItem("northstar-profile-name") || ""; } catch { name = ""; }
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  document.querySelector("#greeting").textContent = name ? `${greeting}, ${name.split(/\s+/)[0]}` : greeting;
  document.querySelector("#profile-name").textContent = name || "Your name";
  document.querySelector("#profile-avatar").textContent = name ? name.split(/\s+/).map(part => part[0]).join("").slice(0, 2).toUpperCase() : "?";
}

document.querySelector("#edit-profile").addEventListener("click", () => setPageView("settings"));
renderProfile();

// --- Campaign list: one expandable row per campaign with per-campaign metrics ---
let metricPrefs = readMetricPrefs(localStorage);
let auditMode = false;
try { auditMode = localStorage.getItem("northstar-audit-mode") === "on"; } catch { auditMode = false; }
let campaignTotals = readCampaignTotals(localStorage);
let onboarding = readOnboarding(localStorage);
let reviewedImports = readReviewedImports(localStorage);
let lastKpiWatch = null;
// The client the ChatGPT prompt builder is writing for; "" is the shared all-clients skill.
let promptTarget = "";
let billing = readBilling(localStorage);
// A billing file read before the month fix may sit under the wrong month (Rent-A-Center's September file on October).
{
  const repaired = Object.fromEntries(Object.entries(billing).map(([client, config]) => [client, repairImportedHistory(config)]));
  if (Object.keys(repaired).some(client => repaired[client] !== billing[client])) billing = writeBilling(localStorage, repaired);
}
let salesforce = readSalesforce(localStorage);
let reporting = readReporting(localStorage);
let thirdPartyLinks = readThirdPartyLinks(localStorage);
const SKIP_DELIVERY = "__skip";
const SHORT_SOURCE = { CM360: "DCM", DSP: "DSP" };
const deliveryLabel = () => SHORT_SOURCE[pendingValidatedImport?.parsed?.source] || "DCM";
const CHECK_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
// Campaigns marked paused or completed by hand, and the order you put campaigns in (both views share it).
let campaignStatus = readCampaignStatus(localStorage);
let campaignOrder = readCampaignOrder(localStorage);
let todos = pruneTodos(readTodos(localStorage));
let brief = readBrief(localStorage);
// Everything the briefs said and what you checked off, kept a few weeks for the Monday status doc.
let briefLog = readJson(localStorage, BRIEF_LOG_KEY, []);
let statusDrafts = readJson(localStorage, STATUS_DRAFTS_KEY, {});
// What carries over week to week for each campaign: reporting cadence, report name, and last week's doc text.
const STATUS_CARRY_KEY = "northstar-status-carry";
let statusCarry = readJson(localStorage, STATUS_CARRY_KEY, {});
if (!briefLog.length && todos.length) briefLog = todos.reduce((log, item) => logItems(log, [item], item.briefDate || item.addedOn || new Date().toISOString().slice(0, 10)), []);
function saveBriefLog() { try { localStorage.setItem(BRIEF_LOG_KEY, JSON.stringify(briefLog)); } catch { /* the log rebuilds from the next brief */ } }
const evaluateAlerts = rows => evaluateCampaignAlerts(rows, alertRules, new Date(), { totals: campaignTotals });
const expandedCampaigns = new Set();
let autoExpandedClient = null;
let lastCampaignGroups = [];
let metricPickerTarget = null;

function lineStatusLabel(status) {
  return { live: "Live", scheduled: "Scheduled", paused: "Paused", completed: "Completed", canceled: "Canceled", archived: "Archived" }[status] || "";
}
// A canceled campaign is completed for every total and alert, but its lines say so.
const shownStatus = (status, key) => status === "completed" && campaignStatus[key] === "canceled" ? "canceled" : status;

// Short labels for campaign and line rows: dates and counts sit in small pills, and the full story is a click away.
function dateSpan(start, end) {
  if (!start || !end) return "";
  const day = (value, year) => new Date(`${value}T00:00:00Z`).toLocaleDateString([], { month: "short", day: "numeric", ...(year ? { year: "numeric" } : {}), timeZone: "UTC" });
  const crossesYear = start.slice(0, 4) !== end.slice(0, 4);
  return `${day(start, crossesYear)} – ${day(end, crossesYear)}`;
}
const metaPill = (text, { cls = "", title = "" } = {}) => text ? `<span class="meta-pill${cls ? ` ${cls}` : ""}"${title ? ` title="${escapeHtml(title)}"` : ""}>${escapeHtml(text)}</span>` : "";
const datePill = (start, end, title = "") => start && end ? metaPill(dateSpan(start, end), { cls: "date", title: title || `${start} to ${end}` }) : "";
// The IO lines on screen, so a click can open one with everything behind it.
const shownIoLines = new Map();

function renderCampaignList(rows, activeAlerts) {
  const period = currentPeriod();
  // Your order applies in portfolio order; completed campaigns always sit at the bottom.
  const manualOrder = (document.querySelector("#campaign-sort")?.value || "portfolio") === "portfolio";
  const groups = orderGroups(groupCampaigns(rows), campaignOrder, { manual: manualOrder });
  lastCampaignGroups = groups;
  // Opening a client tab shows its current campaigns' line items right away. Once opened, your own collapsing sticks.
  if (clientScope && autoExpandedClient !== clientScope) {
    groups.filter(group => group.status !== "completed").forEach(group => expandedCampaigns.add(group.key));
    autoExpandedClient = clientScope;
  }
  const container = document.querySelector("#campaign-list-rows");
  const lineCount = groups.reduce((sum, group) => sum + group.lines.length, 0);
  document.querySelector("#campaign-list-context").textContent = groups.length ? `${groups.length} campaign${groups.length === 1 ? "" : "s"} · ${lineCount} line${lineCount === 1 ? "" : "s"} · select a row for line-item performance` : "No campaigns match the current filters";
  document.querySelector("#toggle-all-campaigns").hidden = groups.length === 0;
  syncAuditButton();
  document.querySelector("#toggle-all-campaigns").textContent = groups.length && groups.every(group => expandedCampaigns.has(group.key)) ? "Collapse all" : "Expand all";
  const options = { spendView: selectedSource, period };
  shownIoLines.clear();
  container.innerHTML = groups.map(group => {
    const keys = metricsForCampaign(metricPrefs, group.key);
    const open = expandedCampaigns.has(group.key);
    const totals = computeMetrics(group.records, { ...options, totals: campaignTotals[group.key] || null });
    const groupAlerts = activeAlerts.filter(alert => group.records.includes(alert.campaign));
    const critical = groupAlerts.some(alert => alert.severity === "critical");
    const cells = keys.map(key => `<span class="metric-cell" draggable="true" data-metric="${key}" title="Drag to reorder"><small>${escapeHtml(metricLabel(key))}</small><strong class="${key === "pacing" ? paceClass(totals.pacing) : ""}">${escapeHtml(formatMetric(key, totals[key]))}</strong></span>`).join("");
    const labels = keys.map(key => `<span>${escapeHtml(metricLabel(key))}</span>`).join("");
    // Report lines named "Flight N" take their dates from the matching placement of the campaign's insertion orders.
    const placementMatches = matchLinesToPlacements(group.lines, campaignPlacements(campaignTotals[group.key]));
    const auditOptions = line => ({ placement: placementMatches.get(line) || null, order: placementMatches.get(line)?.order || null });
    // A campaign with an IO shows its IO lines, each with the report lines matched to it; report lines the IO does not
    // plan are listed after them so nothing is hidden.
    const entry = campaignTotals[group.key] || null;
    const planLines = entry ? ioLines(entry).map(line => ({ ...line, records: group.records.filter(record => record.ioLineStatus === "matched" && record.ioLine === line.key) })) : [];
    const shownLines = entry ? group.lines.filter(line => line.kind !== "record" || line.record.ioLineStatus !== "matched") .filter(line => line.kind === "record" ? !isPlaceholder(line.record) : true) : group.lines;
    const ioLineRows = planLines.map(line => {
      const lineMetrics = line.records.length ? computeMetrics(line.records, { ...options, totals: { budget: line.budget, startDate: line.startDate, endDate: line.endDate } }) : { budget: line.budget };
      const ioKey = `${group.key}|${line.key}`;
      // The IO line's own status, else its campaign's, else its dates.
      const statusKey = campaignStatus[ioLineStatusKey(group.key, line.key)] ? ioLineStatusKey(group.key, line.key) : group.key;
      const lineStatus = campaignStatus[statusKey] === "canceled" ? "completed" : ["paused", "completed"].includes(campaignStatus[statusKey]) ? campaignStatus[statusKey] : dashboardFlightStatus({ startDate: line.startDate, endDate: line.endDate });
      shownIoLines.set(ioKey, { group, line, metrics: lineMetrics, status: lineStatus });
      const pills = [datePill(line.startDate, line.endDate), line.placements.length > 1 ? metaPill(`${line.placements.length} flights`, { title: `${line.placements.length} IO flights combined` }) : "", line.records.length ? "" : metaPill("No report yet", { cls: "muted" })].join("");
      return { done: lineStatus === "completed", html: `<div class="campaign-line io-line clickable${lineStatus === "completed" ? " line-done" : ""}" data-io-line="${escapeHtml(ioKey)}"><span class="line-check"></span><span class="campaign-line-status">${lineStatusButton(lineStatus, ioLineStatusKey(group.key, line.key), statusKey, line.name)}</span><span class="campaign-title"><strong>${escapeHtml(line.name)}</strong><span class="meta-pills">${pills}</span></span>${keys.map(key => `<span class="metric-cell"><strong class="${key === "pacing" ? paceClass(lineMetrics.pacing) : ""}">${escapeHtml(formatMetric(key, lineMetrics[key]))}</strong></span>`).join("")}<span class="campaign-line-actions"><button class="campaign-line-open" type="button" data-open-io-line="${escapeHtml(ioKey)}" aria-label="Details for ${escapeHtml(line.name)}">Details</button></span></div>` };
    });
    const reportLineRows = shownLines.map(line => {
      // A planned flight with no imported delivery has a budget only; showing zero spend or pacing would mislead.
      const lineMetrics = line.kind === "flight" ? { budget: line.budget } : computeMetrics(line.kind === "record" ? line.record : line, { ...options, period: line.kind === "record" ? period : "current" });
      const index = campaigns.indexOf(line.record);
      const placement = placementMatches.get(line) || null;
      const shownStart = line.startDate || placement?.startDate || null;
      const shownEnd = line.endDate || placement?.endDate || null;
      const fromIo = !line.startDate && Boolean(placement);
      const dates = datePill(shownStart, shownEnd, shownStart && shownEnd ? `${shownStart} to ${shownEnd}${fromIo ? ", dates from the IO" : ""}` : "");
      const lineStatus = line.kind === "record" ? dashboardFlightStatus({ ...line.record, startDate: shownStart || line.record.startDate, endDate: shownEnd || line.record.endDate }) : null;
      const planNote = entry && line.kind === "record" ? (line.record.ioLineStatus === "outside" ? "outside the IO flight" : "not on the IO") : "";
      const meta = [planNote ? metaPill(planNote === "not on the IO" ? "Not on IO" : "Outside IO dates", { cls: "warning", title: planNote === "not on the IO" ? "This report line isn't on the insertion order" : "This line delivered outside the IO flight dates" }) : "", dates, line.rate ? metaPill(`${line.rateType || "CPM"} $${Number(line.rate).toFixed(2)}`) : ""].join("");
      const lineSelectKey = stableLineKey(line);
      const lineChecked = selectionFor(group.key).has(lineSelectKey);
      const done = lineStatus === "completed";
      return { done, html: `<div class="campaign-line${lineChecked ? " selected" : ""}${done ? " line-done" : ""}"><label class="line-check"><input type="checkbox" data-select-line="${escapeHtml(lineSelectKey)}" data-group="${escapeHtml(group.key)}" aria-label="Select ${escapeHtml(line.name || "line")}"${lineChecked ? " checked" : ""} /></label><span class="campaign-line-status">${line.kind === "record" ? lineStatusButton(lineStatus, recordStatusKey(line.record), campaignStatus[recordStatusKey(line.record)] ? recordStatusKey(line.record) : line.record.ioLine && campaignStatus[ioLineStatusKey(group.key, line.record.ioLine)] ? ioLineStatusKey(group.key, line.record.ioLine) : group.key, line.name || "Line") : ""}</span><span class="campaign-title"><strong>${escapeHtml(line.name || "Line item")}</strong>${meta ? `<span class="meta-pills">${meta}</span>` : ""}</span>${keys.map(key => `<span class="metric-cell"><strong class="${key === "pacing" ? paceClass(lineMetrics.pacing) : ""}">${escapeHtml(formatMetric(key, lineMetrics[key]))}</strong></span>`).join("")}<span class="campaign-line-actions"><button class="campaign-line-open" type="button" data-open-campaign="${index}">Details</button><button class="campaign-line-remove" type="button" data-remove-line="${index}" data-line-kind="${line.kind === "record" ? "record" : "item"}" data-line-id="${escapeHtml(String(line.id ?? ""))}" data-line-name="${escapeHtml(line.name || "this line")}" aria-label="Remove ${escapeHtml(line.name || "line")}" title="Remove">✕</button></span></div>${auditMode ? renderLineAudit(auditLine(line, auditOptions(line))) : ""}` };
    });
    // Completed lines sit at the bottom of the campaign as compact rows, so live lines stay up front.
    const allRows = [...ioLineRows, ...reportLineRows];
    const lineRows = [...allRows.filter(row => !row.done), ...allRows.filter(row => row.done)].map(row => row.html).join("");
    const auditSummary = !auditMode ? "" : (() => {
      const gaps = group.lines.filter(line => auditLine(line, auditOptions(line)).missing.some(label => ["Spend", "Budget", "Impressions", "Clicks", "CTR"].includes(label))).length;
      return gaps ? ` · ${gaps} line${gaps === 1 ? "" : "s"} missing data` : " · all lines complete";
    })();
    const lineTotal = entry ? planLines.length + shownLines.length : group.lines.length;
    return `<article class="campaign-card${open ? " open" : ""}" data-group-key="${escapeHtml(group.key)}" style="--metric-count:${keys.length}">
      <div class="campaign-card-head" data-toggle-campaign="${escapeHtml(group.key)}">
        <button class="campaign-toggle" type="button" aria-expanded="${open}" aria-label="${open ? "Collapse" : "Expand"} ${escapeHtml(group.name)}">›</button>
        <button class="status-dot-label status-button ${shownStatus(group.status, group.key)}${campaignStatus[group.key] ? " manual" : ""}" type="button" data-status-menu="${escapeHtml(group.key)}" aria-haspopup="menu" aria-expanded="false" title="${campaignStatus[group.key] === "canceled" ? "Canceled by the client. " : ""}${campaignStatus[group.key] ? "Set by you. Click to change." : "Set by the flight dates. Click to change."}">${lineStatusLabel(shownStatus(group.status, group.key))}</button>
        <span class="campaign-title"><strong>${escapeHtml(group.name)}</strong><span class="meta-pills">${clientScope ? "" : `<span class="meta-client">${escapeHtml(group.client)}</span>`}${datePill(group.startDate, group.endDate)}${metaPill(`${lineTotal} line${lineTotal === 1 ? "" : "s"}`)}${entry ? metaPill(entry.orders.length > 1 ? `${entry.orders.length} IOs` : "IO", { cls: "io", title: `Budget and dates from ${entry.orders.length > 1 ? `${entry.orders.length} insertion orders` : "the insertion order"}` }) : ""}${auditSummary ? metaPill(auditSummary.replace(/^ · /, ""), { cls: auditSummary.includes("missing") ? "warning" : "" }) : ""}</span></span>
        ${cells}
        <span class="campaign-card-actions">${manualOrder && group.status !== "completed" ? `<span class="campaign-move"><button class="campaign-icon-button" type="button" data-move-campaign="${escapeHtml(group.key)}" data-move="up" aria-label="Move ${escapeHtml(group.name)} up" title="Move up">↑</button><button class="campaign-icon-button" type="button" data-move-campaign="${escapeHtml(group.key)}" data-move="down" aria-label="Move ${escapeHtml(group.name)} down" title="Move down">↓</button></span>` : ""}${groupAlerts.length ? `<span class="campaign-alert-badge${critical ? " critical" : ""}" title="${groupAlerts.length} open alert${groupAlerts.length === 1 ? "" : "s"}">${groupAlerts.length}</span>` : ""}<button class="campaign-icon-button" type="button" data-edit-metrics="${escapeHtml(group.key)}" aria-label="Choose metrics for ${escapeHtml(group.name)}" title="Choose metrics">⚙</button></span>
      </div>
      ${open ? `<div class="campaign-lines">${selectionFor(group.key).size ? `<div class="campaign-lines-bulk"><strong>${resolveSelection(group.key).length} selected</strong><button type="button" data-bulk-edit="${escapeHtml(group.key)}">Edit selected…</button><button type="button" class="danger" data-bulk-remove="${escapeHtml(group.key)}">Remove selected</button><button type="button" data-bulk-clear="${escapeHtml(group.key)}">Clear</button></div>` : ""}<div class="campaign-lines-labels"><label class="line-check"><input type="checkbox" data-select-all-lines="${escapeHtml(group.key)}" aria-label="Select all lines"${shownLines.length && shownLines.every(line => selectionFor(group.key).has(stableLineKey(line))) ? " checked" : ""} /></label><span></span><span>Line item</span>${labels}<span></span></div>${lineRows}<div class="campaign-lines-footer"><label class="campaign-status-control">Status <select data-campaign-status="${escapeHtml(group.key)}" aria-label="Status of ${escapeHtml(group.name)}"><option value="auto"${campaignStatus[group.key] ? "" : " selected"}>By flight dates</option><option value="paused"${campaignStatus[group.key] === "paused" ? " selected" : ""}>Paused</option><option value="completed"${campaignStatus[group.key] === "completed" ? " selected" : ""}>Completed</option><option value="canceled"${campaignStatus[group.key] === "canceled" ? " selected" : ""}>Client canceled</option></select></label>${manualOrder && group.status !== "completed" ? `<button class="text-button" type="button" data-move-campaign="${escapeHtml(group.key)}" data-move="top">Move to top</button><button class="text-button" type="button" data-move-campaign="${escapeHtml(group.key)}" data-move="bottom">Move to bottom</button>` : ""}${salesforceLink(group.key, "Open in Salesforce ↗")}<button class="text-button" type="button" data-edit-campaign="${escapeHtml(group.key)}">Edit campaign…</button><button class="campaign-remove" type="button" data-remove-campaign="${escapeHtml(group.key)}">Remove campaign…</button></div></div>` : ""}
    </article>`;
  }).join("");
}

// --- One IO line in full: its flights from the insertion order and the report lines matched to it ---
function openIoLineDetail(ioKey) {
  const shown = shownIoLines.get(ioKey);
  if (!shown) return;
  const { group, line, metrics, status } = shown;
  metricDetailKind = null;
  const daysLeft = status === "live" ? Math.max(0, Math.round((Date.parse(`${line.endDate}T00:00:00Z`) - Date.parse(`${todayLocal()}T00:00:00Z`)) / 86_400_000)) : null;
  document.querySelector("#metric-dialog-eyebrow").textContent = `${group.client} · ${group.name}`;
  document.querySelector("#metric-dialog-title").textContent = line.name;
  document.querySelector("#metric-dialog-controls").innerHTML = "";
  document.querySelector("#metric-dialog-controls").hidden = true;
  document.querySelector("#metric-stats").innerHTML = [
    metricStat("IO budget", formatExactMoney(line.budget), line.placements.length > 1 ? `${line.placements.length} flights combined` : "one flight"),
    metricStat("Spend", Number.isFinite(metrics.spend) ? formatExactMoney(metrics.spend) : "—", Number.isFinite(metrics.spend) && line.budget ? `${shareText(metrics.spend, line.budget)} of the budget` : "no report data yet"),
    metricStat("Pacing", Number.isFinite(metrics.pacing) ? `${Math.round(metrics.pacing)}%` : "—", lineStatusLabel(status), Number.isFinite(metrics.pacing) ? paceClass(metrics.pacing) : ""),
    metricStat("Flight", dateSpan(line.startDate, line.endDate), daysLeft === null ? lineStatusLabel(status) : daysLeft === 0 ? "Ends today" : `${daysLeft} day${daysLeft === 1 ? "" : "s"} left`)
  ].join("");
  document.querySelector("#metric-table-title").textContent = "Flights on the insertion order";
  document.querySelector("#metric-table-note").textContent = "Oldest first";
  document.querySelector("#metric-table").innerHTML = metricTable(["Flight", "IO", "Dates", "Budget", "Status"], line.placements.map(placement => {
    const placementStatus = dashboardFlightStatus({ startDate: placement.startDate, endDate: placement.endDate });
    return `<tr><td><strong>${escapeHtml(placement.name || placement.id)}</strong>${placement.id && placement.name ? `<small>${escapeHtml(placement.id)}</small>` : ""}</td><td>${escapeHtml(placement.order || "—")}</td><td>${escapeHtml(dateSpan(placement.startDate, placement.endDate))}</td><td>${escapeHtml(formatExactMoney(Number(placement.budget) || 0))}</td><td><span class="status-dot-label ${placementStatus}">${lineStatusLabel(placementStatus)}</span></td></tr>`;
  }), "This line has no flights on the IO.");
  setMetricExtra("Report lines matched to it", line.records.length ? "Select one for its full detail" : "", line.records.length ? metricTable(["Report line", "Spend", "Impressions", "KPI", "Data through", ""], line.records.map(record => `<tr><td><strong>${escapeHtml(recordLineLabel(record))}</strong></td><td>${escapeHtml(formatExactMoney(resolveSpend(record, selectedSource) || 0))}</td><td>${escapeHtml(formatCount(Number(record.impressions) || 0))}</td><td>${escapeHtml(record.value ? `${record.value} ${record.kpi || ""}`.trim() : "—")}</td><td>${escapeHtml(record.dataAsOf ? shortDate(record.dataAsOf) : "—")}</td><td><button class="text-button" type="button" data-kpi-open="${campaigns.indexOf(record)}">Details</button></td></tr>`)) : '<p class="history-empty">No report has been matched to this line yet. Import the latest report and it matches on its own.</p>');
  metricDialog.showModal();
}
document.querySelector("#campaign-list-rows").addEventListener("click", event => {
  const row = event.target.closest("[data-io-line], [data-open-io-line]");
  if (!row || (event.target.closest("button, a, input, select, label") && !event.target.closest("[data-open-io-line]"))) return;
  event.stopPropagation();
  openIoLineDetail(row.dataset.ioLine || row.dataset.openIoLine);
});

// --- Audit view: what each line carries and where it came from ---
const AUDIT_MONEY = new Set(["Spend", "1st-party spend", "3rd-party spend", "Budget", "Revenue"]);
function renderLineAudit(audit) {
  const display = item => item.state === "missing" ? "missing" : item.value === null || item.value === undefined ? "—" : typeof item.value === "number" ? (AUDIT_MONEY.has(item.label) ? formatExactMoney(item.value) : formatCount(item.value)) : item.value;
  return `<div class="campaign-line-audit"><p class="audit-source">${escapeHtml(audit.source)}${audit.dataThrough ? ` · data through ${escapeHtml(audit.dataThrough)}` : ""}${audit.system ? ` · ${escapeHtml(audit.system)}` : ""}</p><div class="audit-chips">${audit.chips.map(item => `<span class="audit-chip ${item.state}"><small>${escapeHtml(item.label)}</small>${escapeHtml(display(item))}</span>`).join("")}</div>${audit.notes.length ? `<ul class="audit-notes">${audit.notes.map(note => `<li>${escapeHtml(note)}</li>`).join("")}</ul>` : ""}</div>`;
}

function syncAuditButton() {
  const button = document.querySelector("#toggle-audit");
  button.setAttribute("aria-pressed", String(auditMode));
  button.textContent = auditMode ? "Hide audit" : "Audit data";
  button.classList.toggle("active", auditMode);
}
document.querySelector("#toggle-audit").addEventListener("click", () => {
  auditMode = !auditMode;
  try { localStorage.setItem("northstar-audit-mode", auditMode ? "on" : "off"); } catch { /* the toggle still works for this session */ }
  if (auditMode) lastCampaignGroups.forEach(group => expandedCampaigns.add(group.key));
  renderCampaigns(document.querySelector("#client-filter").value);
});

// --- Multi-select on campaign lines: bulk edit and bulk remove ---
// Selections are stored by stable identity (not list position) so an import or removal can never point them at another line.
const selectedLines = new Map();
const recordIdentity = record => [record.client, record.name, record.campaignId, record.source].map(value => String(value ?? "").trim().toLowerCase()).join("::");
const stableLineKey = line => line.kind === "record" ? `r|${recordIdentity(line.record)}` : `i|${recordIdentity(line.record)}|${line.id ?? ""}`;
const selectionFor = key => selectedLines.get(key) || new Set();

/** Selected lines of one campaign, resolved to current positions; anything that no longer exists is dropped. */
function resolveSelection(groupKeyValue) {
  const wanted = selectionFor(groupKeyValue);
  const group = lastCampaignGroups.find(item => item.key === groupKeyValue);
  if (!group) return [];
  return group.lines.filter(line => wanted.has(stableLineKey(line))).map(line => ({ line, index: campaigns.indexOf(line.record), key: lineKey(campaigns.indexOf(line.record), line.kind, line.id) })).filter(entry => entry.index >= 0);
}

function setLineSelected(groupKeyValue, key, selected) {
  const set = new Set(selectionFor(groupKeyValue));
  if (selected) set.add(key); else set.delete(key);
  if (set.size) selectedLines.set(groupKeyValue, set); else selectedLines.delete(groupKeyValue);
}

document.querySelector("#campaign-list-rows").addEventListener("change", event => {
  const box = event.target.closest("[data-select-line]");
  const all = event.target.closest("[data-select-all-lines]");
  if (box) setLineSelected(box.dataset.group, box.dataset.selectLine, box.checked);
  else if (all) {
    const group = lastCampaignGroups.find(item => item.key === all.dataset.selectAllLines);
    group?.lines.forEach(line => setLineSelected(group.key, stableLineKey(line), all.checked));
  } else return;
  renderCampaigns(document.querySelector("#client-filter").value);
});

document.querySelector("#campaign-list-rows").addEventListener("click", event => {
  const clear = event.target.closest("[data-bulk-clear]");
  if (clear) { selectedLines.delete(clear.dataset.bulkClear); renderCampaigns(document.querySelector("#client-filter").value); return; }
  const remove = event.target.closest("[data-bulk-remove]");
  if (remove) { bulkRemove(remove.dataset.bulkRemove); return; }
  const edit = event.target.closest("[data-bulk-edit]");
  if (edit) openBulkEdit(edit.dataset.bulkEdit);
});

const describeSelection = entries => {
  const lines = entries.filter(entry => entry.line.kind === "record").length;
  const items = entries.length - lines;
  return [lines ? `${lines} line${lines === 1 ? "" : "s"}` : "", items ? `${items} line item${items === 1 ? "" : "s"}` : ""].filter(Boolean).join(" and ");
};

function bulkRemove(groupKeyValue) {
  const entries = resolveSelection(groupKeyValue);
  if (!entries.length) return;
  const summary = describeSelection(entries);
  applyRemoval(`removing ${summary}`, `Remove ${summary} and their imported data from this campaign?`, () => {
    const itemsByIndex = new Map();
    const recordIndexes = [];
    for (const { line, index } of entries) {
      if (line.kind === "record") recordIndexes.push(index);
      else itemsByIndex.set(index, [...(itemsByIndex.get(index) || []), line.id]);
    }
    for (const [index, ids] of itemsByIndex) campaigns[index] = ids.reduce((record, id) => removeLineItem(record, id), campaigns[index]);
    const groups = new Set(recordIndexes.map(index => groupKey(campaigns[index])));
    [...recordIndexes].sort((a, b) => b - a).forEach(index => { campaigns = removeRecordAt(campaigns, index); });
    groups.forEach(dropOrphanTotals);
    selectedLines.delete(groupKeyValue);
  });
}

const bulkEditDialog = document.querySelector("#bulk-edit-dialog");
let bulkEditGroup = null;

let bulkEditCampaign = null;

let campaignEditPrefill = {};
function setBulkEditMode(campaignMode) {
  document.querySelector("#bulk-edit-eyebrow").textContent = campaignMode ? "Campaign details" : "Bulk edit";
  document.querySelector("#bulk-channel-label").hidden = campaignMode;
  document.querySelector("#bulk-sfid-label").hidden = !campaignMode;
}

/** Edits the details every line of a campaign shares: owner, primary KPI and target, billing source, report cadence. */
function openCampaignEdit(key) {
  const records = campaigns.filter(record => groupKey(record) === key && !isCampaignArchived(record));
  if (!records.length) return;
  bulkEditCampaign = key;
  bulkEditGroup = null;
  document.querySelector("#bulk-edit-form").reset();
  setBulkEditMode(true);
  // Show what the lines already share; a field the lines disagree on starts blank and is left alone unless filled in.
  const shared = read => { const values = [...new Set(records.filter(record => !isPlaceholder(record) || records.length === 1).map(read).map(value => String(value ?? "").trim()))]; return values.length === 1 ? values[0] : ""; };
  document.querySelector("#bulk-owner").value = shared(record => record.owner);
  document.querySelector("#bulk-kpi").value = shared(record => record.kpi);
  document.querySelector("#bulk-target").value = shared(record => String(record.target ?? "").replace(/^target\s*/i, "").replace(/^not provided$/i, ""));
  document.querySelector("#bulk-billing").value = shared(record => record.billingSource) || "";
  if (!document.querySelector("#bulk-billing").value) document.querySelector("#bulk-billing").value = "";
  document.querySelector("#bulk-cadence").value = shared(record => record.reportCadence || "none") || "";
  document.querySelector("#bulk-sfid").value = salesforce.ids[key] || "";
  // What the form starts with, so leaving a field as it was isn't counted as a change.
  campaignEditPrefill = { owner: document.querySelector("#bulk-owner").value, kpi: document.querySelector("#bulk-kpi").value, target: document.querySelector("#bulk-target").value, billingSource: document.querySelector("#bulk-billing").value, reportCadence: document.querySelector("#bulk-cadence").value };
  const name = campaignGroupName(records[0]);
  document.querySelector("#bulk-edit-title").textContent = `Edit ${name}`;
  document.querySelector("#bulk-edit-summary").textContent = `Changes apply to all ${records.length} line${records.length === 1 ? "" : "s"} of this campaign. Blank fields keep their current values.`;
  document.querySelector("#bulk-edit-lines").hidden = false;
  document.querySelector("#bulk-edit-items").hidden = true;
  document.querySelector("#bulk-edit-error").hidden = true;
  bulkEditDialog.showModal();
}

function openBulkEdit(groupKeyValue) {
  const entries = resolveSelection(groupKeyValue);
  if (!entries.length) return;
  bulkEditGroup = groupKeyValue;
  bulkEditCampaign = null;
  setBulkEditMode(false);
  document.querySelector("#bulk-edit-title").textContent = "Edit selected lines";
  const hasRecords = entries.some(entry => entry.line.kind === "record");
  const hasItems = entries.some(entry => entry.line.kind !== "record");
  document.querySelector("#bulk-edit-form").reset();
  document.querySelector("#bulk-edit-summary").textContent = `Editing ${describeSelection(entries)}. Leave a field blank to keep its current value.`;
  document.querySelector("#bulk-edit-lines").hidden = !hasRecords;
  document.querySelector("#bulk-edit-items").hidden = !hasItems;
  document.querySelector("#bulk-edit-error").hidden = true;
  bulkEditDialog.showModal();
}

document.querySelectorAll(".close-bulk-edit").forEach(button => button.addEventListener("click", () => bulkEditDialog.close()));
document.querySelector("#bulk-edit-form").addEventListener("submit", event => {
  event.preventDefault();
  const value = id => document.querySelector(id).value.trim();
  const edits = { owner: value("#bulk-owner"), channel: value("#bulk-channel"), kpi: value("#bulk-kpi"), target: value("#bulk-target"), billingSource: value("#bulk-billing"), reportCadence: value("#bulk-cadence"), startDate: value("#bulk-start"), endDate: value("#bulk-end"), budget: value("#bulk-budget") };
  if (bulkEditCampaign) for (const [field, start] of Object.entries(campaignEditPrefill)) if (edits[field] === start.trim()) edits[field] = "";
  const errors = validateBulkEdits(edits);
  const error = document.querySelector("#bulk-edit-error");
  // A campaign's Salesforce opportunity is kept with the campaign, not on its lines.
  const sfid = bulkEditCampaign ? value("#bulk-sfid") : "";
  const sfidChanged = Boolean(bulkEditCampaign) && sfid !== (salesforce.ids[bulkEditCampaign] || "");
  if (sfid && !isOpportunityId(sfid)) errors.push("A Salesforce opportunity ID starts with 006 and is 15 or 18 characters.");
  if (Object.values(edits).every(field => field === "") && !sfidChanged) errors.push("Fill in at least one field to change.");
  if (errors.length) { error.textContent = errors.join(" "); error.hidden = false; return; }
  if (sfidChanged) setOpportunity(bulkEditCampaign, sfid);
  if (bulkEditCampaign && Object.values(edits).every(field => field === "")) {
    bulkEditDialog.close();
    renderCampaigns(document.querySelector("#client-filter").value);
    showToast("Salesforce link saved", sfid ? `Opens opportunity ${sfid}.` : "The Salesforce link was removed.");
    return;
  }
  if (bulkEditCampaign) {
    const keys = campaigns.map((record, index) => groupKey(record) === bulkEditCampaign && !isCampaignArchived(record) ? lineKey(index, "record") : null).filter(Boolean);
    const name = lastCampaignGroups.find(group => group.key === bulkEditCampaign)?.name || "the campaign";
    writeImportRollback(localStorage, createRemovalUndo({ campaigns, importHistory, campaignTotals, label: `editing ${name}` }));
    campaigns = applyBulkEdits(campaigns, keys, edits).campaigns;
    saveCampaigns();
    bulkEditDialog.close();
    refreshAfterDataChange();
    showToast("Campaign updated", `${name} updated across ${keys.length} line${keys.length === 1 ? "" : "s"}. Use Undo to revert.`);
    return;
  }
  const entries = resolveSelection(bulkEditGroup);
  if (!entries.length) { bulkEditDialog.close(); return; }
  writeImportRollback(localStorage, createRemovalUndo({ campaigns, importHistory, campaignTotals, label: `editing ${describeSelection(entries)}` }));
  campaigns = applyBulkEdits(campaigns, entries.map(entry => entry.key), edits).campaigns;
  saveCampaigns();
  bulkEditDialog.close();
  refreshAfterDataChange();
  showToast("Lines updated", `${describeSelection(entries)} updated. Use Undo to revert.`);
});

// Drag a metric on a campaign row to reorder that campaign's metrics.
let draggedMetric = null;
const campaignListRows = document.querySelector("#campaign-list-rows");
const clearDropMarks = () => campaignListRows.querySelectorAll(".drop-before, .drop-after").forEach(cell => cell.classList.remove("drop-before", "drop-after"));
campaignListRows.addEventListener("dragstart", event => {
  const cell = event.target.closest?.(".metric-cell[data-metric]");
  if (!cell) return;
  draggedMetric = { group: cell.closest("[data-group-key]").dataset.groupKey, metric: cell.dataset.metric };
  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain", draggedMetric.metric);
  cell.classList.add("dragging");
});
campaignListRows.addEventListener("dragover", event => {
  const cell = event.target.closest?.(".metric-cell[data-metric]");
  if (!draggedMetric || !cell || cell.closest("[data-group-key]").dataset.groupKey !== draggedMetric.group || cell.dataset.metric === draggedMetric.metric) return;
  event.preventDefault();
  clearDropMarks();
  const box = cell.getBoundingClientRect();
  cell.classList.add(event.clientX > box.left + box.width / 2 ? "drop-after" : "drop-before");
});
campaignListRows.addEventListener("drop", event => {
  const cell = event.target.closest?.(".metric-cell[data-metric]");
  if (!draggedMetric || !cell || cell.closest("[data-group-key]").dataset.groupKey !== draggedMetric.group) return;
  event.preventDefault();
  const after = cell.classList.contains("drop-after");
  const reordered = reorderMetrics(metricsForCampaign(metricPrefs, draggedMetric.group), draggedMetric.metric, cell.dataset.metric, after);
  metricPrefs = writeMetricPrefs(localStorage, setCampaignMetrics(metricPrefs, draggedMetric.group, reordered));
  draggedMetric = null;
  renderCampaigns(document.querySelector("#client-filter").value);
});
campaignListRows.addEventListener("dragend", () => { draggedMetric = null; clearDropMarks(); campaignListRows.querySelectorAll(".dragging").forEach(cell => cell.classList.remove("dragging")); });

document.querySelector("#campaign-list-rows").addEventListener("click", event => {
  const edit = event.target.closest("[data-edit-metrics]");
  if (edit) { openMetricPicker(edit.dataset.editMetrics); return; }
  const open = event.target.closest("[data-open-campaign]");
  if (open) { openCampaignDialog(Number(open.dataset.openCampaign)); return; }
  const editCampaign = event.target.closest("[data-edit-campaign]");
  if (editCampaign) { openCampaignEdit(editCampaign.dataset.editCampaign); return; }
  const move = event.target.closest("[data-move-campaign]");
  if (move) {
    // Only the campaigns on screen trade places; completed ones stay at the bottom.
    const shown = lastCampaignGroups.filter(group => group.status !== "completed").map(group => group.key);
    campaignOrder = moveCampaign(campaignOrder, shown, move.dataset.moveCampaign, move.dataset.move);
    try { localStorage.setItem(CAMPAIGN_ORDER_KEY, JSON.stringify(campaignOrder)); } catch { /* the order lasts for this session */ }
    renderCampaigns(document.querySelector("#client-filter").value);
    return;
  }
  if (event.target.closest("[data-campaign-status], .campaign-status-control")) return;
  const statusButton = event.target.closest("[data-status-menu]");
  if (statusButton) { openStatusMenu(statusButton); return; }
  const head = event.target.closest("[data-toggle-campaign]");
  if (!head) return;
  const key = head.dataset.toggleCampaign;
  if (expandedCampaigns.has(key)) expandedCampaigns.delete(key); else expandedCampaigns.add(key);
  renderCampaigns(document.querySelector("#client-filter").value);
});

/**
 * A line's status as a button that opens the same menu as a campaign's. `key` is where the line's own status is kept;
 * `from` is the key its shown status comes from (its own, its IO line's, or its campaign's).
 */
function lineStatusButton(status, key, from, name) {
  const own = Boolean(campaignStatus[key]);
  const label = lineStatusLabel(shownStatus(status, from));
  return `<button class="status-dot-label status-button line-status-button ${shownStatus(status, from)}${own ? " manual" : ""}" type="button" data-status-menu="${escapeHtml(key)}" data-status-name="${escapeHtml(name)}" aria-haspopup="menu" aria-expanded="false" aria-label="${escapeHtml(`${name}: ${label}. Change status`)}" title="${own ? "Set by you for this line. Click to change." : from !== key ? "Follows its campaign. Click to set this line's own status." : "Set by the flight dates. Click to change."}">${escapeHtml(label)}</button>`;
}

function changeCampaignStatus(key, value, lineName = null) {
  campaignStatus = setCampaignStatus(campaignStatus, key, value);
  try { localStorage.setItem(CAMPAIGN_STATUS_KEY, JSON.stringify(campaignStatus)); } catch { /* the status lasts for this session */ }
  if (lineName) {
    renderCampaigns(document.querySelector("#client-filter").value);
    showToast("Line status", { auto: `${lineName} follows its campaign and flight dates again.`, paused: `${lineName} is paused. It leaves the live totals and alerts.`, completed: `${lineName} is marked completed. It leaves the live totals and alerts.`, canceled: `${lineName} is marked canceled by the client.` }[value] || "");
    return;
  }
  const name = lastCampaignGroups.find(group => group.key === key)?.name || "Campaign";
  renderCampaigns(document.querySelector("#client-filter").value);
  const message = {
    auto: `${name} follows its flight dates again.`,
    paused: `${name} is paused. It leaves the live totals and alerts until you set it back.`,
    completed: `${name} is marked completed. It moves to the bottom and leaves the live totals and alerts.`,
    canceled: `${name} is marked canceled by the client. It moves to the bottom and leaves the live totals and alerts.`
  }[value] || "";
  showToast("Campaign status", message);
}
document.querySelector("#campaign-list-rows").addEventListener("change", event => {
  const select = event.target.closest("[data-campaign-status]");
  if (select) changeCampaignStatus(select.dataset.campaignStatus, select.value);
});

// Clicking a campaign's status opens a short menu: back to its dates, or paused, completed, or canceled by hand.
const STATUS_CHOICES = [
  { value: "auto", label: "By flight dates", note: "Live, scheduled or completed from the dates" },
  { value: "paused", label: "Paused", note: "On hold for now" },
  { value: "completed", label: "Completed", note: "Ended early, or finished" },
  { value: "canceled", label: "Client canceled", note: "The client ended it" }
];
let statusMenu = null;
function closeStatusMenu({ focus = false } = {}) {
  if (!statusMenu) return;
  const { menu, button } = statusMenu;
  statusMenu = null;
  menu.remove();
  button.setAttribute("aria-expanded", "false");
  if (focus && button.isConnected) button.focus();
}
function openStatusMenu(button) {
  const key = button.dataset.statusMenu;
  const wasOpen = statusMenu?.button === button;
  closeStatusMenu();
  if (wasOpen) return;
  const current = campaignStatus[key] || "auto";
  const menu = document.createElement("div");
  menu.className = "status-menu";
  menu.setAttribute("role", "menu");
  menu.setAttribute("aria-label", button.dataset.statusName ? "Line status" : "Campaign status");
  menu.innerHTML = (button.dataset.statusName ? STATUS_CHOICES.map(choice => choice.value === "auto" ? { ...choice, label: "Follow the campaign", note: "Its campaign's status, or its flight dates" } : choice) : STATUS_CHOICES).map(choice => `<button type="button" role="menuitemradio" aria-checked="${choice.value === current}" data-status-value="${choice.value}"><span class="status-dot-label ${choice.value === "auto" ? "live" : choice.value}">${escapeHtml(choice.label)}</span><small>${escapeHtml(choice.note)}</small></button>`).join("");
  document.body.append(menu);
  const box = button.getBoundingClientRect();
  menu.style.left = `${Math.min(box.left + scrollX, scrollX + document.documentElement.clientWidth - menu.offsetWidth - 12)}px`;
  menu.style.top = `${box.bottom + scrollY + 6}px`;
  button.setAttribute("aria-expanded", "true");
  statusMenu = { menu, button, key };
  menu.querySelector('[aria-checked="true"]')?.focus();
  menu.addEventListener("click", event => {
    const choice = event.target.closest("[data-status-value]");
    if (!choice) return;
    closeStatusMenu();
    if (choice.dataset.statusValue !== current) changeCampaignStatus(key, choice.dataset.statusValue, button.dataset.statusName || null);
  });
  menu.addEventListener("keydown", event => {
    const items = [...menu.querySelectorAll("[data-status-value]")];
    const index = items.indexOf(document.activeElement);
    if (event.key === "ArrowDown" || event.key === "ArrowUp") { event.preventDefault(); items[(index + (event.key === "ArrowDown" ? 1 : -1) + items.length) % items.length].focus(); }
    if (event.key === "Escape" || event.key === "Tab") { event.preventDefault(); closeStatusMenu({ focus: true }); }
  });
}
document.addEventListener("pointerdown", event => { if (statusMenu && !statusMenu.menu.contains(event.target) && !statusMenu.button.contains(event.target)) closeStatusMenu(); });
window.addEventListener("resize", () => closeStatusMenu());

document.querySelector("#toggle-all-campaigns").addEventListener("click", () => {
  const allOpen = lastCampaignGroups.every(group => expandedCampaigns.has(group.key));
  lastCampaignGroups.forEach(group => allOpen ? expandedCampaigns.delete(group.key) : expandedCampaigns.add(group.key));
  renderCampaigns(document.querySelector("#client-filter").value);
});

const metricPickerDialog = document.querySelector("#metric-picker-dialog");

function openMetricPicker(key) {
  metricPickerTarget = key;
  const group = lastCampaignGroups.find(item => item.key === key);
  const selected = new Set(key === null ? metricPrefs.defaults : metricsForCampaign(metricPrefs, key));
  document.querySelector("#metric-picker-title").textContent = key === null ? "Metrics for all campaigns" : "Choose metrics";
  document.querySelector("#metric-picker-subtitle").textContent = key === null ? "Replaces every campaign's metrics and the default for new campaigns." : `${group?.name || "Campaign"} · ${group?.client || ""}`;
  document.querySelector("#metric-picker-reset").hidden = key === null;
  const ordered = [...(key === null ? metricPrefs.defaults : metricsForCampaign(metricPrefs, key)), ...METRIC_CATALOG.map(metric => metric.key).filter(metricKey => !selected.has(metricKey))];
  document.querySelector("#metric-picker-grid").innerHTML = ordered.map(metricKey => `<div class="metric-pick" draggable="true" data-key="${metricKey}"><span class="metric-pick-handle" aria-hidden="true">⋮⋮</span><label><input type="checkbox" name="row-metric" value="${metricKey}"${selected.has(metricKey) ? " checked" : ""} />${escapeHtml(metricLabel(metricKey))}</label><span class="metric-pick-moves"><button type="button" data-move="up" aria-label="Move ${escapeHtml(metricLabel(metricKey))} up">↑</button><button type="button" data-move="down" aria-label="Move ${escapeHtml(metricLabel(metricKey))} down">↓</button></span></div>`).join("");
  updateMetricPickerCount();
  document.querySelector("#metric-picker-error").hidden = true;
  metricPickerDialog.showModal();
}

function updateMetricPickerCount() {
  const count = document.querySelectorAll('input[name="row-metric"]:checked').length;
  document.querySelector("#metric-picker-count").textContent = `${count} of ${MAX_ROW_METRICS} selected · shown in the order listed`;
}

document.querySelector("#metric-picker-grid").addEventListener("click", event => {
  const button = event.target.closest("[data-move]");
  if (!button) return;
  const item = button.closest(".metric-pick");
  const sibling = button.dataset.move === "up" ? item.previousElementSibling : item.nextElementSibling;
  if (!sibling) return;
  if (button.dataset.move === "up") sibling.before(item); else sibling.after(item);
  button.focus();
});
let draggedPick = null;
const metricPickerGrid = document.querySelector("#metric-picker-grid");
metricPickerGrid.addEventListener("dragstart", event => {
  const item = event.target.closest?.(".metric-pick");
  if (!item) return;
  draggedPick = item;
  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain", item.dataset.key);
  item.classList.add("dragging");
});
metricPickerGrid.addEventListener("dragover", event => {
  const target = event.target.closest?.(".metric-pick");
  if (!draggedPick || !target || target === draggedPick) return;
  event.preventDefault();
  const box = target.getBoundingClientRect();
  if (event.clientY > box.top + box.height / 2) target.after(draggedPick); else target.before(draggedPick);
});
metricPickerGrid.addEventListener("dragend", () => { draggedPick?.classList.remove("dragging"); draggedPick = null; });
document.querySelector("#metric-picker-grid").addEventListener("change", event => {
  const checked = document.querySelectorAll('input[name="row-metric"]:checked');
  if (checked.length > MAX_ROW_METRICS) { event.target.checked = false; }
  updateMetricPickerCount();
});
document.querySelectorAll(".close-metric-picker").forEach(button => button.addEventListener("click", () => metricPickerDialog.close()));
document.querySelector("#customize-all-metrics").addEventListener("click", () => openMetricPicker(null));
document.querySelector("#metric-picker-reset").addEventListener("click", () => {
  metricPrefs = writeMetricPrefs(localStorage, resetCampaignMetrics(metricPrefs, metricPickerTarget));
  metricPickerDialog.close();
  renderCampaigns(document.querySelector("#client-filter").value);
});
document.querySelector("#metric-picker-form").addEventListener("submit", event => {
  event.preventDefault();
  const selection = [...document.querySelectorAll('input[name="row-metric"]:checked')].map(input => input.value);
  if (!selection.length) {
    const error = document.querySelector("#metric-picker-error");
    error.textContent = "Choose at least one metric.";
    error.hidden = false;
    return;
  }
  metricPrefs = writeMetricPrefs(localStorage, setCampaignMetrics(metricPrefs, metricPickerTarget, selection));
  metricPickerDialog.close();
  renderCampaigns(document.querySelector("#client-filter").value);
});

let lastPacingRows = [];

const todayIso = () => new Date().toISOString().slice(0, 10);

// --- Report builder: spend and results over any dates, as a table, chart, pivot, or best days ---
const REPORT_COLUMNS = Object.freeze([
  ["spend", "Spend", "money"], ["impressions", "Impressions", "count"], ["clicks", "Clicks", "count"], ["ctr", "CTR", "percent"], ["cpm", "CPM", "rate"], ["cpc", "CPC", "rate"],
  ["conversions", "Conversions", "count"], ["cpa", "CPA", "rate"], ["revenue", "Revenue", "money"], ["roas", "ROAS", "rate"], ["videoCompletions", "Completions", "count"], ["vcr", "VCR", "percent"]
]);
const REPORT_COLORS = ["#6658e8", "#1f9d8b", "#e3973c", "#d6456b", "#3b82c4", "#9b59b6", "#8b93a3"];
const REPORT_STATE_KEY = "northstar-report-builder";
// Kept on the function so a render during startup (before this part of the file runs) can read it.
function builderState() {
  if (!builderState.value) {
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(REPORT_STATE_KEY)) || {}; } catch { /* defaults */ }
    builderState.value = { range: "30", custom: {}, grain: "total", group: null, spend: "billable", metrics: ["spend", "impressions", "clicks", "ctr", "conversions", "cpa"], view: "table", chartMetric: "spend", chartType: "line", series: "groups", bestMetric: "ctr", bestMin: "1000", pacingMode: "cumulative", ...saved };
    // Pivot was folded into the table and chart.
    if (!["table", "chart", "best", "pacing"].includes(builderState.value.view)) builderState.value.view = "table";
  }
  return builderState.value;
}
function saveBuilderState() { try { localStorage.setItem(REPORT_STATE_KEY, JSON.stringify(builderState())); } catch { /* this visit only */ } }
const reportColumn = key => REPORT_COLUMNS.find(([id]) => id === key);
function formatReportValue(key, value) {
  if (value === null || value === undefined || !Number.isFinite(value)) return "—";
  const kind = reportColumn(key)?.[2];
  if (kind === "money") return formatExactMoney(value);
  if (kind === "rate") return `$${value.toFixed(2)}`;
  if (kind === "percent") return `${value.toFixed(2)}%`;
  return Math.round(value).toLocaleString("en-US");
}
let lastReport = null;

/** Draws the report builder for the records in view, in the chosen view. */
function renderReport(records) {
  const panel = document.querySelector("#report-builder");
  if (!panel) return;
  const state = builderState();
  // A client page reads best by line; the overview by campaign, until you pick one yourself.
  const group = state.group || (clientScope ? "line" : "campaign");
  const fill = (id, options, value) => { const select = document.querySelector(id); if (!select.options.length) select.innerHTML = options.map(([key, label]) => `<option value="${key}">${escapeHtml(label)}</option>`).join(""); select.value = value; };
  fill("#report-range", REPORT_RANGES.map(range => [range.id, range.label]), state.range);
  fill("#report-grain", REPORT_GRAINS.map(grain => [grain.id, grain.label]), state.grain);
  document.querySelector("#report-group").value = group;
  document.querySelector("#report-spend").value = state.spend;
  for (const [id, key] of [["#report-chart-metric", "chartMetric"], ["#report-best-metric", "bestMetric"]]) fill(id, REPORT_COLUMNS.map(([column, label]) => [column, label]), state[key]);
  document.querySelector("#report-chart-type").value = state.chartType;
  document.querySelector("#report-chart-series").value = state.series;
  document.querySelector("#report-best-min").value = state.bestMin;
  document.querySelector("#report-pacing-mode").value = state.pacingMode;
  const metricsBox = document.querySelector("#report-metrics");
  if (!metricsBox.querySelector("input")) metricsBox.insertAdjacentHTML("beforeend", REPORT_COLUMNS.map(([key, label]) => `<label><input type="checkbox" data-report-metric="${key}" />${escapeHtml(label)}</label>`).join(""));
  metricsBox.querySelectorAll("[data-report-metric]").forEach(box => { box.checked = state.metrics.includes(box.dataset.reportMetric); });
  const custom = document.querySelector("#report-custom");
  custom.hidden = state.range !== "custom";
  const today = todayLocal();
  const starts = records.map(record => record.startDate).filter(Boolean).sort();
  const ends = records.map(record => record.endDate).filter(Boolean).sort();
  const range = resolveReportRange(state.range, { today, custom: state.custom, flight: { start: starts[0], end: ends.at(-1) } });
  if (state.range === "custom") { document.querySelector("#report-from").value = state.custom.start || range.start; document.querySelector("#report-to").value = state.custom.end || range.end; }
  const report = buildReport(records, { start: range.start, end: range.end, grain: state.grain, groupBy: group === "all" ? "all" : group, spendView: state.spend });
  lastReport = { report, records, range, state: { ...state, group } };
  const label = REPORT_RANGES.find(item => item.id === state.range)?.label || "";
  document.querySelector("#report-context").textContent = `${label}: ${shortDate(range.start)} to ${shortDate(range.end)}${report.dataEnd && report.dataEnd < range.end ? ` · data through ${shortDate(report.dataEnd)}` : ""} · ${records.length} line${records.length === 1 ? "" : "s"} in view`;
  const note = document.querySelector("#report-note");
  note.hidden = !(range.error || report.total.estimatedDays);
  note.textContent = range.error || "≈ marks rows that include days with no DCM or DSP numbers, where the report's totals are spread evenly between report dates. DCM and DSP days are exact.";
  document.querySelectorAll("[data-report-view]").forEach(button => button.setAttribute("aria-selected", String(button.dataset.reportView === state.view)));
  document.querySelectorAll(".report-view").forEach(view => { view.hidden = view.id !== `report-view-${state.view}`; });
  if (state.view === "table") renderReportTable(report, state);
  else if (state.view === "chart") renderReportChart(report, state);
  else if (state.view === "best") renderReportBest(records, range, state);
  else if (state.view === "pacing") renderReportPacing(records, range, state);
}

function renderReportTable(report, state) {
  const columns = state.metrics.map(reportColumn).filter(Boolean);
  const byDate = report.grain !== "total";
  const mark = row => row.estimatedDays ? '<span class="report-estimated" title="Includes days spread evenly between report dates">≈</span>' : "";
  const cells = row => columns.map(([key]) => `<td>${formatReportValue(key, row[key])}</td>`).join("");
  const body = report.rows.length
    ? report.rows.map(row => `<tr>${byDate ? `<td>${escapeHtml(bucketLabel(row.bucket, report.grain))}</td>` : ""}<td>${escapeHtml(row.group)} ${mark(row)}</td>${cells(row)}</tr>`).join("")
    : `<tr><td colspan="${columns.length + (byDate ? 2 : 1)}" class="report-empty">No numbers for these dates yet.</td></tr>`;
  const groupTotals = byDate && report.groups.length > 1 ? report.groups.map(row => `<tr class="report-subtotal"><td>All dates</td><td>${escapeHtml(row.group)} ${mark(row)}</td>${cells(row)}</tr>`).join("") : "";
  document.querySelector("#report-view-table").innerHTML = `<div class="report-table-wrap"><table class="report-table"><thead><tr>${byDate ? "<th>Date</th>" : ""}<th>${escapeHtml({ campaign: "Campaign", line: "Line", client: "Client", all: "" }[lastReport.state.group] || "Group")}</th>${columns.map(([, label]) => `<th>${escapeHtml(label)}</th>`).join("")}</tr></thead><tbody>${body}${groupTotals}</tbody><tfoot><tr><td${byDate ? ' colspan="2"' : ""}>Total</td>${cells(report.total)}</tr></tfoot></table></div>`;
}

/** Group names without the part every group shares ("McMaster · NY" → "NY" when every group is McMaster's). */
function shortGroupNames(names) {
  const parts = names.map(name => String(name).split(" · "));
  let shared = 0;
  while (parts.length > 1 && parts.every(list => list.length > shared + 1 && list[shared] === parts[0][shared])) shared += 1;
  return names.map((name, index) => parts[index].slice(shared).join(" · "));
}

/**
 * A line or bar chart over dates: `series` are { name, values, color?, dashed? } against `categories`. Labels along the
 * bottom are spread out so they never run into each other.
 */
function timeChart({ categories, labelFor, series, format, type = "line", ariaLabel }) {
  const width = 760, height = 290, left = 74, right = 24, topPad = 14, bottom = 40;
  const values = series.flatMap(item => item.values).filter(Number.isFinite);
  const max = Math.max(...values, 0) || 1;
  const plotWidth = width - left - right;
  const slot = plotWidth / Math.max(categories.length, 1);
  const centre = index => type === "bar" ? left + (index + 0.5) * slot : left + (categories.length === 1 ? plotWidth / 2 : index * plotWidth / (categories.length - 1));
  const y = value => topPad + (1 - value / max) * (height - topPad - bottom);
  const grid = [0, 0.25, 0.5, 0.75, 1].map(share => max * share).map(value => `<line x1="${left}" x2="${width - right}" y1="${y(value)}" y2="${y(value)}" class="report-grid"/><text x="${left - 8}" y="${y(value) + 4}" text-anchor="end" class="report-axis">${escapeHtml(format(value))}</text>`).join("");
  // About 110px per label keeps "Week of Oct 12" clear of its neighbours; the last date always shows.
  const every = Math.max(1, Math.ceil(categories.length / Math.max(1, Math.floor(plotWidth / 110))));
  const labels = categories.map((category, index) => {
    const last = index === categories.length - 1;
    if (index % every && !last) return "";
    if (last && index % every && (index % every) < every / 2) return "";
    const anchor = index === 0 && type !== "bar" ? "start" : last && type !== "bar" ? "end" : "middle";
    return `<text x="${centre(index)}" y="${height - bottom + 20}" text-anchor="${anchor}" class="report-axis">${escapeHtml(labelFor(category))}</text>`;
  }).join("");
  let marks = "";
  series.forEach((item, seriesIndex) => {
    const color = item.color || REPORT_COLORS[seriesIndex % REPORT_COLORS.length];
    if (type === "bar") {
      const barWidth = Math.max(1.5, slot * 0.8 / series.length);
      item.values.forEach((value, index) => {
        if (!Number.isFinite(value)) return;
        marks += `<rect x="${left + index * slot + slot * 0.1 + seriesIndex * barWidth}" y="${y(value)}" width="${barWidth}" height="${Math.max(0, y(0) - y(value))}" fill="${color}" rx="2"><title>${escapeHtml(`${item.name} · ${labelFor(categories[index])}: ${format(value)}`)}</title></rect>`;
      });
      return;
    }
    const points = item.values.map((value, index) => Number.isFinite(value) ? [centre(index), y(value), value, index] : null);
    const path = points.reduce((d, point, index) => point ? `${d}${d && points[index - 1] ? "L" : "M"}${point[0].toFixed(1)},${point[1].toFixed(1)}` : d, "");
    marks += `<path d="${path}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linejoin="round"${item.dashed ? ' stroke-dasharray="6 5"' : ""}/>`;
    if (categories.length <= 45 && !item.dashed) marks += points.filter(Boolean).map(([px, py, value, index]) => `<circle cx="${px}" cy="${py}" r="3" fill="${color}"><title>${escapeHtml(`${item.name} · ${labelFor(categories[index])}: ${format(value)}`)}</title></circle>`).join("");
  });
  const legend = `<div class="report-legend">${series.map((item, index) => `<span><i style="background:${item.color || REPORT_COLORS[index % REPORT_COLORS.length]}"></i>${escapeHtml(item.name)}</span>`).join("")}</div>`;
  return `<svg viewBox="0 0 ${width} ${height}" class="report-svg" role="img" aria-label="${escapeHtml(ariaLabel)}">${grid}${marks}${labels}</svg>${legend}`;
}

/** Bars across, one per group, with the names written out in full on the left: a "whole range" comparison. */
function groupBars(rows, metric) {
  const names = shortGroupNames(rows.map(row => row.group));
  const max = Math.max(...rows.map(row => row[metric]).filter(Number.isFinite), 0) || 1;
  return `<div class="report-hbars" role="img" aria-label="${escapeHtml(`${columnLabel(metric)} by group`)}">${rows.map((row, index) => `<div class="report-hbar"><span class="report-hbar-name" title="${escapeHtml(row.group)}">${escapeHtml(names[index] || row.group)}</span><span class="report-hbar-track"><span style="width:${Number.isFinite(row[metric]) ? Math.max(0.5, row[metric] / max * 100).toFixed(1) : 0}%"></span></span><b>${formatReportValue(metric, row[metric])}</b></div>`).join("")}</div>`;
}

/** The chart view: groups compared side by side for the whole range, or a line or bar per group over the dates. */
function renderReportChart(report, state) {
  const host = document.querySelector("#report-chart");
  const metric = state.chartMetric;
  if (!report.rows.length) { host.innerHTML = '<p class="report-empty">No numbers for these dates yet.</p>'; return; }
  if (report.grain === "total") { host.innerHTML = groupBars(report.groups, metric); return; }
  const top = report.groups.slice(0, 6).map(row => row.group);
  const short = shortGroupNames(top);
  const totals = pivotReport(report, metric).totals;
  const series = state.series === "total"
    ? [{ name: "Total", values: totals }]
    : top.map((name, index) => ({ name: short[index] || name, values: report.buckets.map(bucket => report.rows.find(row => row.group === name && row.bucket === bucket)?.[metric] ?? null) }));
  host.innerHTML = timeChart({ categories: report.buckets, labelFor: bucket => bucketLabel(bucket, report.grain), series, format: value => formatReportValue(metric, value), type: state.chartType, ariaLabel: `${columnLabel(metric)} over time` })
    + (state.series !== "total" && report.groups.length > top.length ? `<p class="report-note">The six biggest groups are drawn; ${report.groups.length - top.length} smaller ${report.groups.length - top.length === 1 ? "one isn't" : "ones aren't"}.</p>` : "");
}

/** Spend against plan over the chosen dates, cumulative or day by day, from the same daily numbers as the table. */
function renderReportPacing(records, range, state) {
  const host = document.querySelector("#report-pacing");
  const summary = document.querySelector("#report-pacing-summary");
  const units = budgetUnits(records, campaignTotals);
  const series = pacingSeries(records, units, { start: range.start, end: range.end, spendView: state.spend });
  const withData = series.filter(day => day.actual !== null);
  if (!withData.length) { summary.textContent = ""; host.innerHTML = '<p class="report-empty">No spend for these dates yet.</p>'; return; }
  const last = withData.at(-1);
  const percent = last.cumulativePlanned > 0 ? last.cumulativeActual / last.cumulativePlanned * 100 : null;
  summary.innerHTML = last.cumulativePlanned > 0
    ? `Spent <b>${escapeHtml(formatExactMoney(last.cumulativeActual))}</b> of <b>${escapeHtml(formatExactMoney(last.cumulativePlanned))}</b> planned from ${escapeHtml(shortDate(range.start))} through ${escapeHtml(shortDate(last.date))}: <b class="${paceClass(percent)}">${percent.toFixed(0)}% of plan</b>.`
    : `Spent <b>${escapeHtml(formatExactMoney(last.cumulativeActual))}</b> through ${escapeHtml(shortDate(last.date))}. Add budgets and flight dates to compare with a plan.`;
  const daily = state.pacingMode === "daily";
  host.innerHTML = timeChart({
    categories: series.map(day => day.date), labelFor: day => shortDate(day),
    series: [{ name: daily ? "Spend per day" : "Spent", values: series.map(day => daily ? day.actual : day.cumulativeActual), color: "#6658e8" }, { name: daily ? "Planned per day" : "Planned", values: series.map(day => daily ? day.planned : day.cumulativePlanned), color: "#8b93a3", dashed: true }],
    format: value => formatMoney(value), type: daily ? "bar" : "line", ariaLabel: `${daily ? "Daily" : "Cumulative"} spend against plan`
  });
}
const columnLabel = key => reportColumn(key)?.[1] || key;
const truncate = (text, length) => String(text).length > length ? `${String(text).slice(0, length - 1)}…` : String(text);

function renderReportBest(records, range, state) {
  const host = document.querySelector("#report-best");
  const result = bestDays(records, { start: range.start, end: range.end, metric: state.bestMetric, spendView: state.spend, minImpressions: Number(state.bestMin) });
  if (!result.judgedDays) { host.innerHTML = '<p class="report-empty">Not enough days with delivery in these dates to compare. Try a longer range or a lower minimum.</p>'; return; }
  const label = columnLabel(state.bestMetric);
  const better = result.lowerIsBetter ? "lowest" : "highest";
  const max = Math.max(...result.weekdays.map(day => day[state.bestMetric]).filter(Number.isFinite), 0) || 1;
  const summary = result.best ? `<p class="report-best-summary"><b>${escapeHtml(result.best)}s</b> had the best ${escapeHtml(label)}${result.worst ? ` and <b>${escapeHtml(result.worst)}s</b> the worst` : ""}, over ${result.judgedDays} days with delivery (${better} is better). Days of the week only matter if they hold over several weeks, so check a long range before shifting budget.</p>` : "";
  const weekdays = `<div class="report-table-wrap report-weekdays-wrap"><table class="report-table report-weekdays"><thead><tr><th>Day</th><th>${escapeHtml(label)}</th><th></th><th>Avg impressions</th><th>Avg spend</th><th>Days</th></tr></thead><tbody>${result.weekdays.map(day => `<tr class="${day.weekday === result.best ? "report-best-row" : day.weekday === result.worst ? "report-worst-row" : ""}"><td>${escapeHtml(day.weekday)}</td><td>${formatReportValue(state.bestMetric, day[state.bestMetric])}</td><td class="report-bar-cell"><span style="width:${Number.isFinite(day[state.bestMetric]) ? (day[state.bestMetric] / max * 100).toFixed(1) : 0}%"></span></td><td>${formatReportValue("impressions", day.impressions)}</td><td>${formatReportValue("spend", day.spend)}</td><td>${day.days}</td></tr>`).join("")}</tbody></table></div>`;
  const list = (title, days) => `<div class="report-day-list"><h4>${escapeHtml(title)}</h4><ol>${days.map(day => `<li><span>${escapeHtml(new Date(`${day.date}T00:00:00Z`).toLocaleDateString([], { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" }))}</span><b>${formatReportValue(state.bestMetric, day[state.bestMetric])}</b><small>${formatReportValue("impressions", day.impressions)} impr.</small></li>`).join("")}</ol></div>`;
  host.innerHTML = `${summary}${weekdays}<div class="report-day-lists">${list(`Best days by ${label}`, result.topDays)}${list(`Weakest days by ${label}`, result.bottomDays)}</div>`;
}

/** The current table (or pivot) as a CSV file, raw numbers rather than formatted ones. */
function exportReport() {
  if (!lastReport) return;
  const { report, state } = lastReport;
  const columns = state.metrics.map(reportColumn).filter(Boolean);
  let rows;
  if (state.view === "pacing") {
    const series = pacingSeries(lastReport.records, budgetUnits(lastReport.records, campaignTotals), { start: lastReport.range.start, end: lastReport.range.end, spendView: state.spend });
    rows = [["date", "spend", "planned", "cumulative_spend", "cumulative_planned"], ...series.map(day => [day.date, day.actual ?? "", day.planned, day.cumulativeActual ?? "", day.cumulativePlanned])];
  } else {
    rows = [["date", "group", ...columns.map(([key]) => key), "days", "estimated_days"], ...report.rows.map(row => [report.grain === "total" ? `${report.start} to ${report.end}` : row.bucket, row.group, ...columns.map(([key]) => row[key] ?? ""), row.days, row.estimatedDays]), ["total", "", ...columns.map(([key]) => report.total[key] ?? ""), report.total.days, report.total.estimatedDays]];
  }
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([rowsToCsv(rows)], { type: "text/csv" }));
  link.download = `${(clientScope || "All clients").replace(/[^A-Za-z0-9]+/g, "_")}_report_${report.start}_to_${report.end}.csv`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

/**
 * The report as an Excel file: the table on a "Report" tab and every DCM and DSP row behind it on "DCM & DSP data",
 * like the billing file. Lines whose rows weren't kept show their daily totals instead.
 */
async function exportReportWithData() {
  if (!lastReport) return;
  const { report, records, state } = lastReport;
  const button = document.querySelector("#report-export-data");
  button.disabled = true;
  button.textContent = "Preparing…";
  try {
    const rawRows = [];
    for (const record of records) {
      const kept = (await Promise.all(["CM360", "DSP"].map(source => readRawRows(indexedDB, source, [record.name], report.start, report.end).catch(() => [])))).flat();
      rawRows.push(...(kept.length ? kept : dailyTotalRows(record, report.start, report.end)));
    }
    rawRows.sort((a, b) => a.date.localeCompare(b.date) || String(a.line).localeCompare(String(b.line)) || String(a.placement).localeCompare(String(b.placement)));
    const columns = state.metrics.map(reportColumn).filter(Boolean);
    const groupLabel = { campaign: "Campaign", line: "Line", client: "Client", all: "All" }[state.group] || "Group";
    const blob = await writeExcelFile(reportWorkbook({ report, columns, rawRows, groupLabel, bucketText: bucket => bucketLabel(bucket, report.grain) })).toBlob();
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${(clientScope || "All clients").replace(/[^A-Za-z0-9]+/g, "_")}_report_${report.start}_to_${report.end}.xlsx`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    showToast("Report exported", `${rawRows.length.toLocaleString("en-US")} DCM and DSP row${rawRows.length === 1 ? "" : "s"} are on the “DCM & DSP data” tab.`);
  } catch (error) {
    showToast("Couldn’t export", error?.message || String(error));
  } finally {
    button.disabled = false;
    button.textContent = "Export with data";
  }
}

function rerenderReport() { saveBuilderState(); if (lastReport) renderReport(lastReport.records); }
document.querySelector("#report-builder")?.addEventListener("change", event => {
  const state = builderState();
  const target = event.target;
  const map = { "report-range": "range", "report-grain": "grain", "report-group": "group", "report-spend": "spend", "report-chart-metric": "chartMetric", "report-chart-type": "chartType", "report-chart-series": "series", "report-best-metric": "bestMetric", "report-best-min": "bestMin", "report-pacing-mode": "pacingMode" };
  if (map[target.id]) state[map[target.id]] = target.value;
  else if (target.id === "report-from" || target.id === "report-to") state.custom = { ...state.custom, [target.id === "report-from" ? "start" : "end"]: target.value };
  else if (target.dataset.reportMetric) state.metrics = REPORT_COLUMNS.map(([key]) => key).filter(key => key === target.dataset.reportMetric ? target.checked : state.metrics.includes(key));
  else return;
  rerenderReport();
});
document.querySelector("#report-builder")?.addEventListener("click", event => {
  const tab = event.target.closest("[data-report-view]");
  if (tab) { builderState().view = tab.dataset.reportView; rerenderReport(); return; }
  if (event.target.closest("#report-export")) { exportReport(); return; }
  if (event.target.closest("#report-export-data")) { exportReportWithData(); return; }
  const expand = event.target.closest("#report-expand");
  if (expand) {
    const panel = document.querySelector("#report-builder");
    const open = panel.classList.toggle("report-expanded");
    expand.textContent = open ? "Close" : "Expand";
    expand.setAttribute("aria-pressed", String(open));
    document.body.classList.toggle("report-open", open);
  }
});
document.addEventListener("keydown", event => {
  if (event.key !== "Escape" || !document.querySelector("#report-builder.report-expanded")) return;
  document.querySelector("#report-expand").click();
});

// --- Pacing details: click the Overall pacing card for daily spend against a 100% pace ---
const pacingDialog = document.querySelector("#pacing-dialog");
const shortDate = value => new Date(`${value}T00:00:00Z`).toLocaleDateString([], { month: "short", day: "numeric", timeZone: "UTC" });
const percentText = value => Number.isFinite(value) ? `${Math.round(value)}%` : "—";
const perDay = value => Number.isFinite(value) ? `${formatMoney(value)}/day` : "—";

let pacingRange = { preset: DEFAULT_PACING_RANGE, start: "", end: "" };
try {
  const saved = JSON.parse(localStorage.getItem("northstar-pacing-range"));
  if (saved && PACING_RANGES.some(item => item.id === saved.preset)) pacingRange = { preset: saved.preset, start: String(saved.start ?? ""), end: String(saved.end ?? "") };
} catch { /* the default period is used */ }
const savePacingRange = () => { try { localStorage.setItem("northstar-pacing-range", JSON.stringify(pacingRange)); } catch { /* the choice lasts for this session */ } };
const longDate = value => new Date(`${value}T00:00:00Z`).toLocaleDateString([], { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

function pacingChartSvg(days) {
  const width = 760, height = 250, left = 54, right = 8, top = 10, bottom = 26;
  const plotWidth = width - left - right, plotHeight = height - top - bottom;
  const maximum = Math.max(...days.flatMap(day => [day.actual ?? 0, day.baseline]), 1) * 1.05;
  const y = value => top + plotHeight - value / maximum * plotHeight;
  const step = plotWidth / days.length;
  const barWidth = Math.max(1, step * 0.72);
  const centre = index => left + index * step + step / 2;
  const grid = [0, 1 / 3, 2 / 3, 1].map(fraction => { const value = maximum * fraction; return `<line class="grid" x1="${left}" x2="${width - right}" y1="${y(value).toFixed(1)}" y2="${y(value).toFixed(1)}"/><text class="axis" x="${left - 6}" y="${(y(value) + 3).toFixed(1)}" text-anchor="end">${escapeHtml(formatMoney(value))}</text>`; }).join("");
  const bars = days.map((day, index) => {
    if (day.actual === null) return "";
    const percent = day.baseline > 0 ? day.actual / day.baseline * 100 : null;
    const band = percent === null ? "on-track" : pacingBand(percent, alertRules);
    const barTop = y(day.actual);
    return `<rect class="daily-bar pace-bar-${band}${day.estimated ? " estimated" : ""}" x="${(centre(index) - barWidth / 2).toFixed(2)}" y="${barTop.toFixed(2)}" width="${barWidth.toFixed(2)}" height="${(top + plotHeight - barTop).toFixed(2)}"><title>${escapeHtml(day.date)}: ${escapeHtml(formatExactMoney(day.actual))}${day.baseline > 0 ? ` vs ${escapeHtml(formatExactMoney(day.baseline))} at 100% pace (${Math.round(percent)}%)` : ""}${day.estimated ? " · averaged between reports" : ""}</title></rect>`;
  }).join("");
  const line = days.some(day => day.baseline > 0) ? `<path class="pace-line" d="${days.map((day, index) => `${index ? "L" : "M"}${centre(index).toFixed(1)},${y(day.baseline).toFixed(1)}`).join(" ")}"/>` : "";
  const labelCount = Math.min(5, days.length);
  const labelIndexes = [...new Set(Array.from({ length: labelCount }, (_, position) => labelCount === 1 ? 0 : Math.round(position * (days.length - 1) / (labelCount - 1))))];
  const labels = labelIndexes.map(index => `<text class="axis" x="${centre(index).toFixed(1)}" y="${height - 8}" text-anchor="${index === 0 ? "start" : index === days.length - 1 ? "end" : "middle"}">${escapeHtml(shortDate(days[index].date))}</text>`).join("");
  const todayIndex = days.findIndex(day => day.date === todayIso());
  const today = todayIndex < 0 ? "" : `<line class="today" x1="${centre(todayIndex).toFixed(1)}" x2="${centre(todayIndex).toFixed(1)}" y1="${top}" y2="${top + plotHeight}"/>`;
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Daily spend from ${escapeHtml(days[0].date)} to ${escapeHtml(days.at(-1).date)} against the daily spend of a 100% pace">${grid}${bars}${line}${today}${labels}</svg>`;
}

function syncPacingRangeControls() {
  const select = document.querySelector("#pacing-range");
  if (!select.options.length) select.innerHTML = PACING_RANGES.map(item => `<option value="${item.id}">${escapeHtml(item.label)}</option>`).join("");
  select.value = pacingRange.preset;
  document.querySelector("#pacing-custom").hidden = pacingRange.preset !== "custom";
  document.querySelector("#pacing-start").value = pacingRange.start;
  document.querySelector("#pacing-end").value = pacingRange.end;
}

function renderPacingDetail() {
  syncPacingRangeControls();
  const detail = buildPacingDetail({ campaigns: lastPacingRows, totals: campaignTotals, spendView: "billing", range: { preset: pacingRange.preset, custom: { start: pacingRange.start, end: pacingRange.end } } });
  const { period, range } = detail;
  document.querySelector("#pacing-dialog-eyebrow").textContent = clientScope ? `${clientScope} · Pacing details` : "Pacing details";
  const status = detail.pacing === null ? "No pacing data" : detail.pacing > alertRules.overPacing ? "Above plan" : detail.pacing < alertRules.underPacing ? "Below plan" : "On track";
  const delivered = lastPacingRows.some(record => record.deliveredRate);
  const stat = (label, value, sub, cls = "") => `<div class="pacing-stat"><small>${escapeHtml(label)}</small><strong class="${cls}">${escapeHtml(value)}</strong><span>${escapeHtml(sub)}</span></div>`;
  const periodSub = period.daysWithData === 0 ? "No reports cover this period yet"
    : `${formatMoney(period.actualTotal)} over ${period.daysWithData} day${period.daysWithData === 1 ? "" : "s"}${period.baselineTotal > 0 ? ` · ${percentText(period.percent)} of a 100% pace (${perDay(period.avgBaseline)})` : ""}`;
  document.querySelector("#pacing-stats").innerHTML = [
    stat("Pacing", detail.pacing === null ? "—" : `${detail.pacing.toFixed(0)}%`, `${status} · target ${alertRules.underPacing}–${alertRules.overPacing}%`, paceClass(detail.pacing)),
    stat(delivered ? "Delivered to date" : "Spend to date", formatMoney(detail.spend), detail.budget > 0 ? `${(detail.spend / detail.budget * 100).toFixed(1)}% of ${formatMoney(detail.budget)} budget` : "No budget set"),
    stat("Expected at 100% pace", detail.expected > 0 ? formatMoney(detail.expected) : "—", detail.expected > 0 ? `${detail.spend >= detail.expected ? "ahead by" : "behind by"} ${formatMoney(Math.abs(detail.spend - detail.expected))}` : "Needs a budget and flight dates"),
    stat(range.label, perDay(period.avgActual), periodSub),
    stat("Needed from today", perDay(detail.requiredDaily), detail.requiredDaily === null ? "No live flight with budget left" : "to spend the remaining budget by each flight's end")
  ].join("");
  document.querySelector("#pacing-chart").innerHTML = pacingChartSvg(detail.days);
  document.querySelector("#pacing-chart-context").textContent = `${longDate(range.start)} to ${longDate(range.end)} · ${period.totalDays} day${period.totalDays === 1 ? "" : "s"}`;
  const error = document.querySelector("#pacing-range-error");
  error.textContent = range.error ? `${range.error} Showing the last 30 days.` : "";
  error.hidden = !range.error;
  const note = [];
  if (period.daysWithData === 0) note.push("No dated reports cover this period, so there are no spend bars. Pick a longer period, or import a report that covers these days.");
  else if (period.daysWithData < period.totalDays) note.push(`Reports cover ${period.daysWithData} of the ${period.totalDays} days in this period. Days with no bar have no report yet.`);
  if (range.clipped) note.push("Showing the most recent 400 days.");
  if (detail.withoutHistory && period.daysWithData) note.push(`${detail.withoutHistory} campaign${detail.withoutHistory === 1 ? " has" : "s have"} only one dated report, so ${detail.withoutHistory === 1 ? "it is" : "they are"} left out of the daily bars. ${detail.withoutHistory === 1 ? "Its" : "Their"} spend still counts in the totals above.`);
  if (detail.skippedUnits) note.push(`${detail.skippedUnits} campaign${detail.skippedUnits === 1 ? "" : "s"} without a budget or flight dates ${detail.skippedUnits === 1 ? "is" : "are"} left out of the 100% line. Upload an insertion order to add them.`);
  document.querySelector("#pacing-chart-note").textContent = note.join(" ");
  document.querySelector("#pacing-table").innerHTML = detail.rows.length ? `<table><thead><tr><th>Campaign</th><th>Flight</th><th>Budget</th><th>${delivered ? "Delivered" : "Spend"}</th><th>Expected</th><th>Pacing</th></tr></thead><tbody>${detail.rows.map(row => `<tr><td><strong>${escapeHtml(row.name)}</strong><small>${escapeHtml(row.client)} · ${row.lines} line${row.lines === 1 ? "" : "s"}${row.fromOrder ? " · budget and flight from IO" : ""}</small></td><td>${escapeHtml(row.flight || "Not set")}</td><td>${row.budget ? escapeHtml(formatMoney(row.budget)) : "—"}</td><td>${escapeHtml(formatMoney(row.spend))}</td><td>${row.expected > 0 ? escapeHtml(formatMoney(row.expected)) : "—"}</td><td class="${paceClass(row.pacing)}"><strong>${row.pacing === null ? "—" : `${row.pacing.toFixed(1)}%`}</strong></td></tr>`).join("")}</tbody></table>` : '<p class="history-empty">No live campaigns for the current filters.</p>';
}

document.querySelector("#pacing-range").addEventListener("change", event => {
  pacingRange.preset = event.target.value;
  if (pacingRange.preset === "custom" && !pacingRange.start) {
    // Start the custom range from what is already on screen: the last 30 days.
    const end = todayIso();
    pacingRange.end = end;
    pacingRange.start = new Date(Date.parse(`${end}T00:00:00Z`) - 29 * 86_400_000).toISOString().slice(0, 10);
  }
  savePacingRange();
  renderPacingDetail();
});
for (const id of ["#pacing-start", "#pacing-end"]) {
  const input = document.querySelector(id);
  input.addEventListener("change", () => {
    pacingRange.start = document.querySelector("#pacing-start").value;
    pacingRange.end = document.querySelector("#pacing-end").value;
    savePacingRange();
    renderPacingDetail();
  });
  // Enter inside the dialog's form would close it; here it only applies the date.
  input.addEventListener("keydown", event => { if (event.key === "Enter") { event.preventDefault(); input.dispatchEvent(new Event("change")); } });
}

function openPacingDetail() {
  renderPacingDetail();
  pacingDialog.showModal();
}
document.querySelector("#pacing-card").addEventListener("click", openPacingDetail);
document.querySelector("#pacing-card").addEventListener("keydown", event => {
  if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openPacingDetail(); }
});

/**
 * On a client's tab the KPI card shows each live campaign's main KPI and where it stands: the biggest campaign's in
 * large, the others below. A campaign's KPI comes from all its live lines' numbers together.
 */
function renderClientKpi(rows) {
  const value = document.querySelector("#portfolio-kpi-value");
  const detail = document.querySelector("#kpi-watch-detail");
  const mostCommon = list => [...list.reduce((map, item) => map.set(item, (map.get(item) || 0) + 1), new Map())].sort((a, b) => b[1] - a[1])[0]?.[0] || null;
  const goalNumber = text => { const parsed = Number(String(text ?? "").replace(/^target\s*/i, "").replace(/[$,%x×\s]/gi, "")); return String(text ?? "").trim() && Number.isFinite(parsed) && parsed !== 0 ? parsed : null; };
  const campaignsKpi = groupCampaigns(rows).map(group => {
    const metric = String(mostCommon(group.records.map(record => record.kpi).filter(Boolean)) || "").toUpperCase();
    if (!metric) return null;
    const sum = field => group.records.reduce((total, record) => total + (Number(field === "spend" ? resolveSpend(record, "billing") : record[field]) || 0), 0);
    const totals = Object.fromEntries(["spend", "impressions", "clicks", "conversions", "revenue", "videoStarts", "videoCompletions"].map(field => [field, sum(field)]));
    const kpi = ["CPA", "ROAS", "CPC"].includes(metric) && !(totals.spend > 0) ? null : calculateKpi(metric, totals);
    const goalText = mostCommon(group.records.map(record => String(record.target ?? "").replace(/^target\s*/i, "")).filter(text => goalNumber(text) !== null));
    const goal = goalNumber(goalText);
    const lower = ["CPA", "CPC", "CPM", "CPL", "CPV"].includes(metric);
    const gap = kpi && goal !== null ? (lower ? kpi.value - goal : goal - kpi.value) / Math.abs(goal) * 100 : null;
    const state = gap === null ? "" : gap > alertRules.kpiTolerance ? "off" : gap > 0 ? "near" : "on";
    return { name: group.name, metric, kpi, goalText, state, spend: totals.spend };
  }).filter(Boolean).sort((a, b) => b.spend - a.spend);
  value.classList.remove("pace-over", "pace-on-track", "pace-under");
  const main = campaignsKpi[0];
  if (!main) { value.textContent = "—"; detail.innerHTML = "<span>No live campaign has a KPI set</span>"; return; }
  value.textContent = main.kpi ? `${main.metric} ${main.kpi.formatted}` : `${main.metric} —`;
  if (main.state) value.classList.add(main.state === "off" ? "pace-over" : main.state === "near" ? "pace-under" : "pace-on-track");
  const stateText = item => item.state === "off" ? "off goal" : item.state === "near" ? "just off goal" : item.state === "on" ? "on goal" : "";
  const others = campaignsKpi.slice(1, 4).map(item => `<small class="kpi-watch-worst">${escapeHtml(item.name)} · ${escapeHtml(item.metric)} ${escapeHtml(item.kpi?.formatted || "—")}${item.goalText ? ` vs ${escapeHtml(item.goalText)}` : ""}</small>`).join("");
  detail.innerHTML = `<span>${main.goalText ? `Goal ${escapeHtml(main.goalText)}${main.state ? ` · <b class="${main.state === "on" ? "positive" : main.state === "near" ? "pace-under" : "warning-text"}">${stateText(main)}</b>` : ""}` : "No goal set"}${campaignsKpi.length > 1 ? ` · ${escapeHtml(main.name)}` : ""}</span>${others}`;
}

// --- Budget, spend and KPI details: each summary card opens a breakdown by campaign, like the pacing card ---
const metricDialog = document.querySelector("#metric-dialog");
let metricDetailKind = null;
const SOURCE_LABEL = { billing: "billing", first: "1st-party", third: "3rd-party" };
const KPI_VIEW_LABEL = { primary: "Campaign primary", CTR: "CTR", VCR: "VCR", CPA: "CPA", ROAS: "ROAS" };
const shareText = (part, whole) => whole > 0 ? `${(part / whole * 100).toFixed(1)}%` : "—";
const rowCampaign = row => `<td><strong>${escapeHtml(row.name)}</strong><small>${escapeHtml(row.client)} · ${row.lines} line${row.lines === 1 ? "" : "s"}</small></td>`;
const metricStat = (label, value, sub, cls = "") => `<div class="pacing-stat"><small>${escapeHtml(label)}</small><strong class="${cls}">${escapeHtml(value)}</strong><span>${escapeHtml(sub)}</span></div>`;
const metricTable = (head, rows, empty = "No live campaigns for the current filters.") => rows.length ? `<table><thead><tr>${head.map(label => `<th>${escapeHtml(label)}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table>` : `<p class="history-empty">${escapeHtml(empty)}</p>`;

function metricDetailRows() {
  return buildPacingDetail({ campaigns: lastPacingRows, totals: campaignTotals, spendView: "billing", range: { preset: "7", custom: {} } });
}

function setMetricExtra(title, note, html) {
  document.querySelector("#metric-extra-section").hidden = !html;
  document.querySelector("#metric-extra-title").textContent = title;
  document.querySelector("#metric-extra-note").textContent = note;
  document.querySelector("#metric-extra").innerHTML = html;
}

function renderBudgetDetail() {
  const detail = metricDetailRows();
  const rows = [...detail.rows].sort((a, b) => (b.budget ?? 0) - (a.budget ?? 0) || a.name.localeCompare(b.name));
  const fromIo = rows.filter(row => row.fromOrder && row.budget);
  const ioBudget = fromIo.reduce((sum, row) => sum + row.budget, 0);
  const missing = rows.filter(row => !row.budget).length;
  const largest = rows.find(row => row.budget);
  document.querySelector("#metric-dialog-title").textContent = "Active media budget";
  document.querySelector("#metric-stats").innerHTML = [
    metricStat("Active media budget", formatMoney(detail.budget), `across ${rows.length} campaign${rows.length === 1 ? "" : "s"} running this month`),
    metricStat("From insertion orders", formatMoney(ioBudget), `${fromIo.length} campaign${fromIo.length === 1 ? "" : "s"} · ${shareText(ioBudget, detail.budget)} of the budget`),
    metricStat("From reports", formatMoney(Math.max(detail.budget - ioBudget, 0)), missing ? `${missing} campaign${missing === 1 ? " has" : "s have"} no budget yet` : "Every live campaign has a budget"),
    metricStat("Largest campaign", largest ? formatMoney(largest.budget) : "—", largest ? largest.name : "No budgets yet")
  ].join("");
  document.querySelector("#metric-table-note").textContent = "Campaigns running this month, largest budget first";
  document.querySelector("#metric-table").innerHTML = metricTable(["Campaign", "Flight", "Budget", "Share", "Budget from", "Days left"], rows.map(row => `<tr>${rowCampaign(row)}<td>${escapeHtml(row.flight || "Not set")}</td><td>${row.budget ? escapeHtml(formatExactMoney(row.budget)) : "—"}</td><td>${row.budget ? shareText(row.budget, detail.budget) : "—"}</td><td>${row.budget ? (row.fromOrder ? "Insertion order" : "Report") : '<span class="warning-text">Needs a budget</span>'}</td><td>${row.daysLeft ?? "—"}</td></tr>`));
  setMetricExtra("", "", "");
}

function renderSpendDetail() {
  const detail = metricDetailRows();
  const spendOf = row => row.records.reduce((sum, record) => sum + (Number(resolveSpend(record, selectedSource)) || 0), 0);
  const rows = detail.rows.map(row => ({ ...row, shownSpend: spendOf(row) })).sort((a, b) => b.shownSpend - a.shownSpend || a.name.localeCompare(b.name));
  const spend = rows.reduce((sum, row) => sum + row.shownSpend, 0);
  const lastWeek = detail.period.daysWithData ? detail.period.actualTotal : null;
  document.querySelector("#metric-dialog-title").textContent = "Spend to date";
  document.querySelector("#metric-stats").innerHTML = [
    metricStat("Spend to date", formatMoney(spend), `${SOURCE_LABEL[selectedSource]} spend across ${rows.length} campaign${rows.length === 1 ? "" : "s"} running this month`),
    metricStat("Budget used", shareText(spend, detail.budget), detail.budget > 0 ? `of ${formatMoney(detail.budget)}` : "No budget set"),
    metricStat("Remaining", detail.budget > 0 ? formatMoney(Math.max(detail.budget - spend, 0)) : "—", detail.requiredDaily ? `${perDay(detail.requiredDaily)} needed to finish on time` : "No live flight with budget left"),
    metricStat("Last 7 days", lastWeek === null ? "—" : formatMoney(lastWeek), lastWeek === null ? "No reports cover the last 7 days" : `${perDay(detail.period.avgActual)} on average (billing)`)
  ].join("");
  document.querySelector("#metric-table-note").textContent = `Campaigns running this month, most spend first · ${SOURCE_LABEL[selectedSource]} spend`;
  document.querySelector("#metric-table").innerHTML = metricTable(["Campaign", "Budget", "Spend", "Budget used", "Remaining", "Data through"], rows.map(row => {
    const through = row.records.map(record => record.dataAsOf).filter(Boolean).sort().at(-1);
    return `<tr>${rowCampaign(row)}<td>${row.budget ? escapeHtml(formatMoney(row.budget)) : "—"}</td><td><strong>${escapeHtml(formatExactMoney(row.shownSpend))}</strong></td><td>${row.budget ? shareText(row.shownSpend, row.budget) : "—"}</td><td>${row.budget ? escapeHtml(formatMoney(Math.max(row.budget - row.shownSpend, 0))) : "—"}</td><td>${escapeHtml(through || "—")}</td></tr>`;
  }));
  // On the overview, spend also rolls up by client.
  const byClient = clientScope ? [] : [...rows.reduce((map, row) => map.set(row.client, { spend: (map.get(row.client)?.spend || 0) + row.shownSpend, budget: (map.get(row.client)?.budget || 0) + (row.budget || 0), count: (map.get(row.client)?.count || 0) + 1 }), new Map())].sort((a, b) => b[1].spend - a[1].spend);
  setMetricExtra("By client", "Campaigns running this month", byClient.length > 1 ? metricTable(["Client", "Campaigns", "Budget", "Spend", "Budget used"], byClient.map(([client, item]) => `<tr><td><strong>${escapeHtml(client)}</strong></td><td>${item.count}</td><td>${item.budget ? escapeHtml(formatMoney(item.budget)) : "—"}</td><td>${escapeHtml(formatMoney(item.spend))}</td><td>${shareText(item.spend, item.budget)}</td></tr>`)) : "");
}

const KPI_CHOICES = ["CTR", "VCR", "CPA", "ROAS"];
let kpiEditGroups = [];

function renderKpiDetail() {
  const view = document.querySelector("#kpi-view").value || "primary";
  const detail = metricDetailRows();
  document.querySelector("#metric-dialog-title").textContent = "KPI watcher";
  document.querySelector("#metric-dialog-controls").innerHTML = `<label>KPI shown<select id="metric-kpi-view">${Object.entries(KPI_VIEW_LABEL).map(([value, label]) => `<option value="${value}"${value === view ? " selected" : ""}>${escapeHtml(label)}</option>`).join("")}</select></label><small>Set each campaign's primary KPI and goal at the bottom. A campaign whose lines use different KPIs has a row for each.</small>`;
  const targetOf = record => String(record.target ?? "").replace(/^target\s*/i, "").replace(/^not provided$/i, "");
  const watch = lastKpiWatch || kpiWatch([], {});
  document.querySelector("#metric-stats").innerHTML = [
    metricStat("Off goal", String(watch.off.length), `more than ${alertRules.kpiTolerance}% from goal`, watch.off.length ? "pace-over" : ""),
    metricStat("Close", String(watch.near.length), "behind goal, within tolerance"),
    metricStat("On goal", String(watch.on.length), `of ${watch.watched} line${watch.watched === 1 ? "" : "s"} with a goal`, watch.on.length ? "pace-on-track" : ""),
    ...(watch.noGoal.length ? [metricStat("No goal set", String(watch.noGoal.length), "set one below")] : [])
  ].join("");
  const watchRows = [...watch.off, ...watch.near];
  const watchHtml = metricTable(["Line", "KPI", "Actual", "Goal", "Gap", ""], watchRows.map(item => `<tr class="${watch.off.includes(item) ? "kpi-off" : "kpi-near"}"><td><strong>${escapeHtml(recordLineLabel(item.record) || item.record.name)}</strong><small>${escapeHtml(item.record.client)} · ${escapeHtml(campaignGroupName(item.record))}</small></td><td>${escapeHtml(item.metric)}</td><td><strong>${escapeHtml(item.formatted)}</strong></td><td>${escapeHtml(item.goalText)}</td><td><span class="${watch.off.includes(item) ? "warning-text" : ""}">${item.gap.toFixed(0)}% ${item.lowerIsBetter ? "over" : "under"}</span></td><td><button class="text-button" type="button" data-kpi-open="${campaigns.indexOf(item.record)}">Details</button></td></tr>`), watch.watched ? "Every line with a goal is on it." : "No live lines have a KPI goal yet. Set goals below.");
  // One editable row per campaign and primary KPI, so a campaign with display on CTR and video on VCR gets two.
  kpiEditGroups = detail.rows.flatMap(row => {
    const byKpi = new Map();
    for (const record of row.records) byKpi.set(record.kpi || "", [...(byKpi.get(record.kpi || "") || []), record]);
    return [...byKpi.entries()].map(([kpi, records]) => ({ name: row.name, client: row.client, kpi, records, split: byKpi.size > 1 }));
  });
  document.querySelector("#metric-table-title").textContent = "Lines off or close to goal";
  document.querySelector("#metric-table-note").textContent = "Furthest from goal first";
  document.querySelector("#metric-table").innerHTML = watchHtml;
  const goalsHtml = metricTable(["Campaign", "Primary KPI", "Goal", "Actual", ""], kpiEditGroups.map((group, index) => {
    const targets = [...new Set(group.records.map(targetOf).filter(Boolean))];
    const actual = aggregateKpiView(group.records, view === "primary" ? group.kpi || "primary" : view).formatted;
    const lineNames = group.split ? ` · ${group.records.map(record => recordLineLabel(record)).slice(0, 3).join(", ")}${group.records.length > 3 ? "…" : ""}` : "";
    return `<tr><td><strong>${escapeHtml(group.name)}</strong><small>${escapeHtml(group.client)} · ${group.records.length} line${group.records.length === 1 ? "" : "s"}${escapeHtml(lineNames)}</small></td>
      <td><select class="kpi-edit-select" data-kpi-group="${index}" aria-label="Primary KPI for ${escapeHtml(group.name)}"><option value="">Not set</option>${KPI_CHOICES.map(kpi => `<option${kpi === group.kpi ? " selected" : ""}>${kpi}</option>`).join("")}${group.kpi && !KPI_CHOICES.includes(group.kpi) ? `<option selected>${escapeHtml(group.kpi)}</option>` : ""}</select></td>
      <td><input class="kpi-edit-goal" data-kpi-goal="${index}" value="${escapeHtml(targets.length === 1 ? targets[0] : "")}" placeholder="${targets.length > 1 ? "Several" : "e.g. 0.15%"}" aria-label="Goal for ${escapeHtml(group.name)}" /></td>
      <td><strong>${escapeHtml(actual)}</strong></td>
      <td><button class="text-button" type="button" data-kpi-save="${index}">Save</button></td></tr>`;
  }));
  setMetricExtra("KPIs and goals by campaign", view === "primary" ? "Actual uses each row's primary KPI" : `Actual shows ${view} for every row`, goalsHtml);
}

function renderMetricDetail() {
  document.querySelector("#metric-dialog-eyebrow").textContent = `${clientScope ? `${clientScope} · ` : ""}${{ budget: "Budget", spend: "Spend", kpi: "KPI" }[metricDetailKind]} details`;
  document.querySelector("#metric-dialog-controls").innerHTML = "";
  document.querySelector("#metric-table-title").textContent = "Campaigns";
  ({ budget: renderBudgetDetail, spend: renderSpendDetail, kpi: renderKpiDetail })[metricDetailKind]();
  document.querySelector("#metric-dialog-controls").hidden = !document.querySelector("#metric-dialog-controls").innerHTML;
}

function openMetricDetail(kind) {
  metricDetailKind = kind;
  renderMetricDetail();
  metricDialog.showModal();
}
for (const card of document.querySelectorAll("[data-metric-detail]")) {
  card.addEventListener("click", event => { if (!event.target.closest(".kpi-card-picker")) openMetricDetail(card.dataset.metricDetail); });
  card.addEventListener("keydown", event => {
    if (event.target !== card) return;
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openMetricDetail(card.dataset.metricDetail); }
  });
}
// The KPI card, its dialog and the More filters menu all choose the same KPI view.
function setKpiView(value) {
  document.querySelector("#kpi-view").value = value;
  document.querySelector("#kpi-view").dispatchEvent(new Event("change"));
  if (metricDialog.open && metricDetailKind === "kpi") renderMetricDetail();
}
metricDialog.addEventListener("change", event => { if (event.target.id === "metric-kpi-view") setKpiView(event.target.value); });
metricDialog.addEventListener("click", event => {
  const openLine = event.target.closest("[data-kpi-open]");
  if (openLine) { event.preventDefault(); metricDialog.close(); openCampaignDialog(Number(openLine.dataset.kpiOpen)); return; }
  const save = event.target.closest("[data-kpi-save]");
  if (save) {
    event.preventDefault();
    const index = Number(save.dataset.kpiSave);
    const group = kpiEditGroups[index];
    if (!group) return;
    const kpi = metricDialog.querySelector(`[data-kpi-group="${index}"]`).value;
    const target = metricDialog.querySelector(`[data-kpi-goal="${index}"]`).value.trim();
    if (!kpi && !target) return;
    const keys = group.records.map(record => campaigns.indexOf(record)).filter(position => position >= 0).map(position => lineKey(position, "record"));
    writeImportRollback(localStorage, createRemovalUndo({ campaigns, importHistory, campaignTotals, label: `setting the KPI for ${group.name}` }));
    campaigns = applyBulkEdits(campaigns, keys, { kpi, target }).campaigns;
    saveCampaigns();
    refreshAfterDataChange();
    renderMetricDetail();
    showToast("KPI updated", `${group.name}: ${kpi || group.kpi || "KPI"}${target ? ` with a goal of ${target}` : ""} on ${keys.length} line${keys.length === 1 ? "" : "s"}. Use Undo to revert.`);
    return;
  }
  const edit = event.target.closest("[data-metric-edit]");
  if (!edit) return;
  event.preventDefault();
  metricDialog.close();
  openCampaignEdit(edit.dataset.metricEdit);
});

function refreshClientFilter() {
  const select = document.querySelector("#client-filter");
  const selected = select.value;
  const clients = [...new Set(campaigns.map(campaign => campaign.client))].sort();
  select.innerHTML = '<option value="all">All clients</option>' + clients.map(client => `<option value="${escapeHtml(client)}">${escapeHtml(client)}</option>`).join("");
  select.value = clients.includes(selected) ? selected : "all";
  const ownerSelect = document.querySelector("#owner-filter");
  const selectedOwner = ownerSelect.value;
  const owners = [...new Set(campaigns.map(campaign => campaign.owner).filter(Boolean))].sort();
  ownerSelect.innerHTML = '<option value="all">All account managers</option>' + owners.map(owner => `<option value="${escapeHtml(owner)}">${escapeHtml(owner)}</option>`).join("");
  ownerSelect.value = owners.includes(selectedOwner) ? selectedOwner : "all";
  const channelSelect = document.querySelector("#channel-filter");
  const selectedChannel = channelSelect.value;
  const channels = [...new Set(campaigns.map(campaign => campaign.channel).filter(Boolean))].sort();
  channelSelect.innerHTML = '<option value="all">All channels</option>' + channels.map(channel => `<option value="${escapeHtml(channel)}">${escapeHtml(channel)}</option>`).join("");
  channelSelect.value = channels.includes(selectedChannel) ? selectedChannel : "all";
}

// --- Reporting period: the current flight, or any of the pacing periods, including a custom range ---
const periodSelect = document.querySelector("#period-filter");
periodSelect.innerHTML = `<option value="current">Current flight</option>${PACING_RANGES.map(range => `<option value="${range.id}">${escapeHtml(range.label.replace("…", ""))}</option>`).join("")}`;
/** The selected period as one value: a preset id, or "custom:start:end" once both dates are set. */
function currentPeriod() {
  if (periodSelect.value !== "custom") return periodSelect.value || "current";
  const start = document.querySelector("#period-start").value;
  const end = document.querySelector("#period-end").value;
  return start && end && start <= end ? `custom:${start}:${end}` : "current";
}
/** How the period reads in labels: "last 30 days", "this quarter", "Oct 1 – Oct 15". */
function periodText(period = currentPeriod()) {
  if (period.startsWith("custom:")) { const [, start, end] = period.split(":"); return `${shortDate(start)} – ${shortDate(end)}`; }
  const label = PACING_RANGES.find(range => range.id === period)?.label || period;
  return label.charAt(0).toLowerCase() + label.slice(1);
}
function syncPeriodCustom() {
  const custom = periodSelect.value === "custom";
  document.querySelector("#period-custom").hidden = !custom;
  if (custom && !document.querySelector("#period-start").value) {
    const end = todayIso();
    document.querySelector("#period-end").value = end;
    document.querySelector("#period-start").value = new Date(Date.parse(`${end}T00:00:00Z`) - 29 * 86_400_000).toISOString().slice(0, 10);
  }
}
for (const id of ["#period-start", "#period-end"]) document.querySelector(id).addEventListener("change", () => { captureDashboardView(); renderCampaigns(document.querySelector("#client-filter").value); });

function captureDashboardView() {
  dashboardView = writeDashboardView(localStorage, {
    client: document.querySelector("#client-filter").value,
    period: currentPeriod(),
    status: document.querySelector("#status-filter").value,
    owner: document.querySelector("#owner-filter").value,
    channel: document.querySelector("#channel-filter").value,
    attention: document.querySelector("#attention-filter").value,
    sort: document.querySelector("#campaign-sort").value,
    query: document.querySelector("#campaign-search").value,
    spendSource: selectedSource,
    kpiView: document.querySelector("#kpi-view").value
  });
}

function applyDashboardView(view) {
  const assignOption = (selector, value) => {
    const select = document.querySelector(selector);
    select.value = [...select.options].some(option => option.value === value) ? value : "all";
  };
  assignOption("#client-filter", view.client);
  if (String(view.period).startsWith("custom:")) {
    const [, start, end] = view.period.split(":");
    periodSelect.value = "custom";
    document.querySelector("#period-start").value = start;
    document.querySelector("#period-end").value = end;
  } else periodSelect.value = [...periodSelect.options].some(option => option.value === view.period) ? view.period : "current";
  syncPeriodCustom();
  assignOption("#status-filter", view.status);
  assignOption("#owner-filter", view.owner);
  assignOption("#channel-filter", view.channel);
  assignOption("#attention-filter", view.attention);
  assignOption("#campaign-sort", view.sort);
  assignOption("#kpi-view", view.kpiView);
  document.querySelector("#campaign-search").value = view.query;
  selectedSource = view.spendSource;
  document.querySelectorAll(".segmented button").forEach(button => {
    const active = button.dataset.source === selectedSource;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

document.querySelector("#client-filter").addEventListener("change", event => renderCampaigns(event.target.value));
document.querySelector("#status-filter").addEventListener("change", event => renderCampaigns(document.querySelector("#client-filter").value, event.target.value));
document.querySelector("#owner-filter").addEventListener("change", event => renderCampaigns(document.querySelector("#client-filter").value, document.querySelector("#status-filter").value, event.target.value));
document.querySelector("#channel-filter").addEventListener("change", event => renderCampaigns(document.querySelector("#client-filter").value, document.querySelector("#status-filter").value, document.querySelector("#owner-filter").value, event.target.value));
document.querySelector("#campaign-search").addEventListener("input", () => renderCampaigns(document.querySelector("#client-filter").value));
document.querySelector("#campaign-sort").addEventListener("change", () => renderCampaigns(document.querySelector("#client-filter").value));
document.querySelector("#attention-filter").addEventListener("change", () => renderCampaigns(document.querySelector("#client-filter").value));
document.querySelector("#kpi-view").addEventListener("change", () => renderCampaigns(document.querySelector("#client-filter").value));
document.querySelector('[aria-label="Search"]').addEventListener("click", () => document.querySelector("#campaign-search").focus());
document.querySelector("#period-filter").addEventListener("change", () => { syncPeriodCustom(); renderCampaigns(document.querySelector("#client-filter").value); });
document.querySelector(".control-bar").addEventListener("change", captureDashboardView);
document.querySelector("#campaign-search").addEventListener("input", captureDashboardView);
document.querySelector("#reset-dashboard-view").addEventListener("click", () => {
  dashboardView = writeDashboardView(localStorage, DEFAULT_DASHBOARD_VIEW);
  applyDashboardView(dashboardView);
  renderCampaigns();
});

function renderSavedViews() {
  const container = document.querySelector("#saved-view-list");
  container.innerHTML = savedViews.length ? savedViews.map(item => `<div><span><strong>${escapeHtml(item.name)}</strong><small>${item.savedAt ? `Saved ${new Date(item.savedAt).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}` : "Saved dashboard view"}</small></span><span><button class="text-button" type="button" data-open-view="${escapeHtml(item.id)}">Open</button><button class="text-button destructive-text" type="button" data-delete-view="${escapeHtml(item.id)}">Delete</button></span></div>`).join("") : '<p class="history-empty">No dashboard views have been saved yet.</p>';
}

document.querySelector("#manage-saved-views").addEventListener("click", () => {
  document.querySelector("#saved-view-name").value = "";
  document.querySelector("#saved-view-error").hidden = true;
  renderSavedViews();
  savedViewsDialog.showModal();
});
document.querySelectorAll(".close-saved-views").forEach(button => button.addEventListener("click", () => savedViewsDialog.close()));
document.querySelector("#saved-views-form").addEventListener("submit", event => {
  event.preventDefault();
  captureDashboardView();
  const result = saveNamedView(savedViews, document.querySelector("#saved-view-name").value, dashboardView);
  const error = document.querySelector("#saved-view-error");
  if (!result.valid) { error.textContent = result.error; error.hidden = false; return; }
  savedViews = writeSavedViews(localStorage, result.views);
  document.querySelector("#saved-view-name").value = "";
  error.hidden = true;
  renderSavedViews();
});
document.querySelector("#saved-view-list").addEventListener("click", event => {
  const openButton = event.target.closest("[data-open-view]");
  const deleteButton = event.target.closest("[data-delete-view]");
  if (openButton) {
    const selected = savedViews.find(item => item.id === openButton.dataset.openView);
    if (!selected) return;
    dashboardView = writeDashboardView(localStorage, selected.view);
    applyDashboardView(dashboardView);
    renderCampaigns(document.querySelector("#client-filter").value);
    savedViewsDialog.close();
  }
  if (deleteButton) {
    savedViews = writeSavedViews(localStorage, removeNamedView(savedViews, deleteButton.dataset.deleteView));
    renderSavedViews();
  }
});
document.querySelector("#export-dashboard-button").addEventListener("click", () => {
  const matching = filterCampaigns(campaigns, { client: document.querySelector("#client-filter").value, status: document.querySelector("#status-filter").value, owner: document.querySelector("#owner-filter").value, channel: document.querySelector("#channel-filter").value, query: document.querySelector("#campaign-search").value });
  const activeAlerts = unacknowledgedAlerts(evaluateAlerts(matching), acknowledgedAlertIds);
  const exportRows = filterCampaignsByAttention(matching, activeAlerts, document.querySelector("#attention-filter").value);
  const csv = exportCampaignsCsv(exportRows, { sort: document.querySelector("#campaign-sort").value, spendView: selectedSource, period: currentPeriod(), kpiView: document.querySelector("#kpi-view").value });
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = Object.assign(document.createElement("a"), { href: url, download: `northstar-campaigns-${new Date().toISOString().slice(0, 10)}.csv` });
  link.click();
  URL.revokeObjectURL(url);
});
document.querySelectorAll(".segmented button").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".segmented button").forEach(item => { item.classList.remove("active"); item.setAttribute("aria-pressed", "false"); });
  button.classList.add("active");
  button.setAttribute("aria-pressed", "true");
  selectedSource = button.dataset.source;
  captureDashboardView();
  renderCampaigns(document.querySelector("#client-filter").value);
}));

// --- More filters: owner, channel, alert status, KPI view, and spend source sit in a dropdown so the bar fits ---
const MORE_FILTER_DEFAULTS = { "#owner-filter": "all", "#channel-filter": "all", "#attention-filter": "all", "#kpi-view": "primary" };
function updateMoreFiltersCount() {
  const active = Object.entries(MORE_FILTER_DEFAULTS).filter(([id, value]) => (document.querySelector(id)?.value || value) !== value).length + (selectedSource !== "billing" ? 1 : 0);
  const badge = document.querySelector("#more-filters-count");
  badge.textContent = active;
  badge.hidden = active === 0;
}
document.querySelector("#clear-more-filters").addEventListener("click", () => {
  for (const [id, value] of Object.entries(MORE_FILTER_DEFAULTS)) document.querySelector(id).value = value;
  // Going back to billing spend goes through the source buttons so the saved view follows; it re-renders.
  document.querySelector('.segmented button[data-source="billing"]').click();
});
document.addEventListener("click", event => {
  const panel = document.querySelector("#more-filters");
  if (panel.open && !panel.contains(event.target)) panel.open = false;
});

const dialog = document.querySelector("#upload-dialog");
const campaignDialog = document.querySelector("#campaign-dialog");
const alertDialog = document.querySelector("#alert-dialog");
const workspaceBackupDialog = document.querySelector("#workspace-backup-dialog");
const importAuditDialog = document.querySelector("#import-audit-dialog");
const savedViewsDialog = document.querySelector("#saved-views-dialog");
let activeCampaignIndex = null;
document.querySelector("#workspace-backup-button").addEventListener("click", () => {
  pendingWorkspaceBackup = null;
  document.querySelector("#workspace-backup-input").value = "";
  document.querySelector("#workspace-backup-error").hidden = true;
  document.querySelector("#restore-workspace-backup").disabled = true;
  workspaceBackupDialog.showModal();
});
document.querySelectorAll(".close-workspace-backup").forEach(button => button.addEventListener("click", () => workspaceBackupDialog.close()));
document.querySelector("#download-workspace-backup").addEventListener("click", () => {
  const backup = createWorkspaceBackup({ campaigns, importHistory, uploadTrail, alertRules, visibleColumns, acknowledgedAlerts: acknowledgedAlertIds, dashboardView, savedViews, metricPrefs, campaignTotals, campaignStatus, campaignOrder, todos, billing, salesforce, reporting });
  const url = URL.createObjectURL(new Blob([backup], { type: "application/json" }));
  const link = Object.assign(document.createElement("a"), { href: url, download: `northstar-workspace-${new Date().toISOString().slice(0, 10)}.json` });
  link.click();
  URL.revokeObjectURL(url);
});
document.querySelector("#workspace-backup-input").addEventListener("change", async event => {
  const result = event.target.files[0] ? validateWorkspaceBackup(await event.target.files[0].text()) : { valid: false, errors: ["Choose a backup file."] };
  const error = document.querySelector("#workspace-backup-error");
  pendingWorkspaceBackup = result.valid ? result.backup : null;
  error.textContent = result.valid ? "" : result.errors.join(" ");
  error.hidden = result.valid;
  document.querySelector("#restore-workspace-backup").disabled = !result.valid;
});
document.querySelector("#workspace-backup-form").addEventListener("submit", async event => {
  event.preventDefault();
  if (!pendingWorkspaceBackup) return;
  // The backup's DCM and DSP days go to IndexedDB, so a large backup still fits local storage.
  await clearDeliveryStores(indexedDB).catch(() => {});
  await writeLineDeliveries(indexedDB, pendingWorkspaceBackup.campaigns, new Map()).catch(() => {});
  const campaignsOnly = pendingWorkspaceBackup.campaigns.map(({ thirdPartyDelivery, ...record }) => record);
  try {
    restoreWorkspaceBackup(localStorage, { ...pendingWorkspaceBackup, campaigns: campaignsOnly });
  } catch (error) {
    storageProblem(error);
    return;
  }
  window.location.reload();
});
document.querySelector("#reset-workspace").addEventListener("click", () => {
  if (!window.confirm("Reset this browser workspace? Imported campaigns, audit history, settings, saved views, and acknowledgments will be removed. Download a backup first if you may need them.")) return;
  resetWorkspaceStorage(localStorage);
  clearDeliveryStores(indexedDB).catch(() => {}).finally(() => window.location.reload());
});
document.querySelectorAll("#upload-button, #upload-nav, #client-documents-import").forEach(button => button.addEventListener("click", () => openImportDialog()));
const fileInput = document.querySelector("#file-input");
// Reports can be dragged onto the upload box as well as picked.
{
  const dropzone = document.querySelector("label.dropzone[for='file-input']");
  const hasFiles = event => [...(event.dataTransfer?.types || [])].includes("Files");
  dropzone.addEventListener("dragenter", event => { if (hasFiles(event)) { event.preventDefault(); dropzone.classList.add("drag-over"); } });
  dropzone.addEventListener("dragover", event => { if (hasFiles(event)) { event.preventDefault(); event.dataTransfer.dropEffect = "copy"; dropzone.classList.add("drag-over"); } });
  dropzone.addEventListener("dragleave", event => { if (!dropzone.contains(event.relatedTarget)) dropzone.classList.remove("drag-over"); });
  dropzone.addEventListener("drop", event => {
    event.preventDefault();
    dropzone.classList.remove("drag-over");
    const file = [...(event.dataTransfer?.files || [])][0];
    if (!file) return;
    const transfer = new DataTransfer();
    transfer.items.add(file);
    document.querySelector("#file-input").files = transfer.files;
    document.querySelector("#file-input").dispatchEvent(new Event("change"));
  });
}
const filePreview = document.querySelector("#file-preview");
const validateButton = document.querySelector("#validate-button");
const confirmImportButton = document.querySelector("#confirm-import-button");
const validationResult = document.querySelector("#validation-result");
fileInput.addEventListener("change", () => {
  if (!fileInput.files.length) {
    resetImportForm();
    return;
  }
  pendingValidatedImport = null;
  confirmImportButton.disabled = true;
  document.querySelector("#import-preview").hidden = true;
  document.querySelector("#mapping-review").hidden = true;
  validationResult.hidden = true;
  const file = fileInput.files[0];
  selectedFile = file;
  document.querySelector("#file-name").textContent = file.name;
  filePreview.hidden = false;
  if (!/\.(csv|xlsx|zip)$/i.test(file.name)) {
    showValidationResult(["Choose a .csv or .xlsx report, or a .zip with one inside."], "error");
    validateButton.disabled = true;
    return;
  }
  if (file.size > 25 * 1024 * 1024) {
    showValidationResult(["The selected file is larger than the 25 MB import limit."], "error");
    validateButton.disabled = true;
    return;
  }
  validateButton.disabled = false;
});
document.querySelector("#remove-file").addEventListener("click", () => {
  resetImportForm();
  document.querySelector(".dropzone").focus();
});
dialog.addEventListener("close", resetImportForm);
let allowDuplicateOnce = false;
let reviewingReportKey = null;
validationResult.addEventListener("click", event => {
  if (!event.target.closest("#import-anyway")) return;
  allowDuplicateOnce = true;
  validateButton.click();
});
/** The reports inside a .zip as files, named as they are in the zip and dated like the zip. */
async function zipReports(file) {
  return (await unzipReports(await file.arrayBuffer())).map(entry => new File([entry.bytes], entry.name, { lastModified: file.lastModified }));
}

/**
 * Reads and checks one report file and matches its campaigns, the same way for the import dialog and the watched report
 * folder. Returns `{ status: "ready", pending }`, or `{ status: "duplicate" | "rejected", messages }` (already recorded).
 */
async function prepareImport(file, { allowDuplicate = false } = {}) {
  // A zipped report (some DCM emails send one) is opened and the report inside is imported.
  if (isZipName(file.name)) {
    let inner;
    try {
      inner = await zipReports(file);
    } catch (error) {
      recordImport(file.name, await fingerprintBytes(await file.arrayBuffer()), "Rejected", 0, [error.message]);
      return { status: "rejected", messages: [error.message] };
    }
    if (inner.length !== 1) {
      const message = inner.length ? `This .zip holds ${inner.length} reports. Unzip it and import each one.` : "This .zip has no .csv or .xlsx report in it.";
      recordImport(file.name, await fingerprintBytes(await file.arrayBuffer()), "Rejected", 0, [message]);
      return { status: "rejected", messages: [message] };
    }
    file = inner[0];
  }
  const fileBytes = await file.arrayBuffer();
  const fingerprint = await fingerprintBytes(fileBytes);
  if (hasSuccessfulFingerprint(importHistory, fingerprint) && !allowDuplicate) {
    recordImport(file.name, fingerprint, "Duplicate", 0, ["This exact report has already been imported."]);
    return { status: "duplicate", messages: ["This exact report has already been imported. No dashboard data was changed."] };
  }
  let report;
  try {
    report = await readReportFile(file, fileBytes);
  } catch (error) {
    recordImport(file.name, fingerprint, "Rejected", 0, [error.message]);
    return { status: "rejected", messages: [error.message] };
  }
  // A CM360 (DCM) delivery report is ad-server data: it sits beside each line's own report, compared over the same days.
  if (report.kind === "daily-delivery" && ["CM360", "DSP"].includes(report.parsed.source)) {
    if (!report.parsed.records.length) {
      const messages = report.parsed.errors.length ? report.parsed.errors : ["No dated delivery rows were found in this report."];
      recordImport(file.name, fingerprint, "Rejected", 0, messages);
      return { status: "rejected", messages };
    }
    return { status: "ready", pending: { kind: "delivery", fileName: file.name, fingerprint, report, parsed: report.parsed, targets: {}, placements: {}, skipAlways: {} } };
  }
  if (report.kind === "daily-delivery" || report.kind === "line-items") {
    // Flashtalking daily files and DSP line-item exports are not imported on their own; campaign reports carry the lines.
    const message = "This file is a Flashtalking daily file or a DSP line-item export. Import the campaign's performance report instead; its line breakdown is read automatically.";
    recordImport(file.name, fingerprint, "Rejected", 0, [message]);
    return { status: "rejected", messages: [message] };
  }
  const result = validateCampaignCsv(report.csvText);
  if (result.valid && report.notes?.length) result.warnings.push(...report.notes);
  if (!result.valid) {
    recordImport(file.name, fingerprint, "Rejected", 0, result.errors);
    return { status: "rejected", messages: result.errors };
  }
  const pending = { fileName: file.name, fingerprint, report, result, choices: defaultImportChoices(result.campaigns), groupEdits: {}, skippedLines: new Set() };
  // Rows going into a campaign with an IO take their budget from the IO, so a missing report budget is not a problem.
  if (result.campaigns.every(row => campaignTotals[pending.choices[assignmentKey(row)]])) result.warnings = result.warnings.filter(warning => !/has no budget|have no budget/.test(warning));
  return { status: "ready", pending };
}

/** Saves the prepared import (`pendingValidatedImport`) into the dashboard. Returns how many lines it brought in. */
function commitPendingImport({ automatic = false } = {}) {
  if (pendingValidatedImport.kind === "delivery") return commitDeliveryImport({ automatic });
  const { fileName, fingerprint, result } = pendingValidatedImport;
  const effectiveRows = effectiveImport().campaigns;
  rememberAssignments(localStorage, result.campaigns, { ...pendingValidatedImport.choices, ...Object.fromEntries([...pendingValidatedImport.skippedLines].map(key => [key, SKIP])) });
  const uploadedAt = new Date().toISOString();
  const shellGroups = new Set(campaigns.filter(isPlaceholder).map(groupKey));
  const mergeResult = previewCampaignImport(campaigns, effectiveRows.map(row => ({ ...row, sourceFile: fileName, uploads: [makeUpload({ kind: "report", fileName, source: row.source, date: row.dataAsOf || null, uploadedAt })] })), "merge");
  writeImportRollback(localStorage, createImportRollback({ campaigns, importHistory, fileName, fingerprint, rowCount: effectiveRows.length, campaignKeys: effectiveRows.map(campaignImportKey), campaignTotals }));
  // Lines that join a campaign set up beforehand do not own it, so removing their report keeps the campaign.
  campaigns = removeFilledShells(mergeResult.campaigns, effectiveRows).map(record => shellGroups.has(groupKey(record)) && record.uploads ? { ...record, uploads: record.uploads.map(upload => upload.fileName === fileName ? { ...upload, created: false } : upload) } : record);
  saveCampaigns();
  const warnings = automatic ? [...result.warnings, "Imported automatically from the watched report folder."] : result.warnings;
  recordImport(fileName, fingerprint, result.warnings.length ? "Imported with warnings" : "Imported", effectiveRows.length, [], effectiveRows.map(campaignImportKey), warnings);
  return effectiveRows.length;
}

validateButton.addEventListener("click", async () => {
  const file = fileInput.files[0];
  if (!file) return;
  validateButton.disabled = true;
  validateButton.textContent = "Validating…";
  document.querySelector("#import-preview").hidden = true;
  document.querySelector("#mapping-review").hidden = true;
  const prepared = await prepareImport(file, { allowDuplicate: allowDuplicateOnce });
  allowDuplicateOnce = false;
  validateButton.textContent = "Validate report";
  if (prepared.status !== "ready") {
    showValidationResult(prepared.messages, "error");
    if (prepared.status === "duplicate") validationResult.insertAdjacentHTML("beforeend", '<p class="duplicate-hint">Removed it from the client\u2019s uploads, or imported only part of it? Importing again is safe: rows already in the dashboard are updated, not duplicated. <button type="button" class="text-button" id="import-anyway">Import it again anyway</button></p>');
    validateButton.disabled = false;
    return;
  }
  pendingValidatedImport = prepared.pending;
  if (pendingValidatedImport.kind === "delivery") { showDeliveryImport(); return; }
  const { report, result } = pendingValidatedImport;
  normalizeLineSkips();
  renderImportAssignments();
  // Also turns Import off until every unmatched campaign has been placed.
  refreshImportAfterAssignment();
  renderMappingReview(report.headers);
  const location = report.worksheet ? `${report.worksheet}, header row ${report.headerRow}` : `header row ${report.headerRow}`;
  const mappingSummary = report.headerMappings.length ? ` ${report.headerMappings.length} source column alias${report.headerMappings.length === 1 ? " was" : "es were"} mapped automatically.` : "";
  showValidationResult([`${result.campaigns.length} campaign row${result.campaigns.length === 1 ? "" : "s"} passed validation from ${location}.${mappingSummary} Review warnings and choose Import validated report to continue.`, ...result.warnings], "success", result.warnings);
});
confirmImportButton.addEventListener("click", () => {
  if (!pendingValidatedImport) return;
  const delivery = pendingValidatedImport.kind === "delivery";
  if (!delivery && setupErrors().length) return;
  const count = commitPendingImport();
  // A report held for review is done once it is imported by hand.
  if (reviewingReportKey) { localStorage.setItem(REPORT_INBOX_KEY, JSON.stringify(readReportInbox(localStorage).filter(item => item.key !== reviewingReportKey))); reviewingReportKey = null; renderReportAutomation(); }
  refreshClientFilter();
  renderCampaigns();
  document.querySelector("#toast-message").textContent = delivery ? `${deliveryLabel()} delivery added to ${count} line${count === 1 ? "" : "s"}.` : `${count} campaign row${count === 1 ? "" : "s"} imported successfully.`;
  document.querySelector("#toast-title").textContent = delivery ? `${deliveryLabel()} report imported` : "Report imported";
  setTimeout(() => {
    dialog.close();
    const toast = document.querySelector("#toast");
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3200);
    resetImportForm();
  }, 550);
});

// --- Import preview, one block per campaign: what it becomes, its setup, and its insertion order ---
// One report can hold several campaigns (e.g. Hyperlocal and OLA); each gets its own choice, setup, and IO.
const SETUP_FIELDS = [
  ["client", "Client", "text"], ["name", "Campaign name", "text"], ["owner", "Owner", "text"], ["channel", "Channel", "text"],
  ["kpi", "Primary KPI", "text"], ["target", "KPI target", "text"]
];
const SINGLE_LINE_FIELDS = [["campaignId", "Stable campaign ID", "text"], ["startDate", "Start date", "date"], ["endDate", "End date", "date"], ["budget", "Approved budget", "text"]];

function importGroups() {
  return groupReportRows(pendingValidatedImport.result.campaigns);
}

/** Applies a campaign-level setup edit to one of its rows: shared fields everywhere, and a rename keeps each line's label. */
function rowWithGroupEdits(row, edits, groupSize) {
  if (!edits || !Object.keys(edits).length) return row;
  const { name: groupName, ...shared } = edits;
  const fields = groupSize === 1 ? shared : Object.fromEntries(Object.entries(shared).filter(([field]) => !["campaignId", "startDate", "endDate", "budget"].includes(field)));
  let next = applySetupEdits(row, fields);
  const renamed = String(groupName ?? "").trim();
  if (renamed) {
    const hasLabel = String(row.name).includes(" — ");
    next = { ...next, campaignGroup: renamed, name: groupSize === 1 && !hasLabel ? renamed : `${renamed} — ${lineLabel(row)}` };
  }
  return next;
}

/** Lines remembered as skipped (e.g. a stale summary row) stay individual skips unless every line of the campaign is skipped. */
function normalizeLineSkips() {
  const pending = pendingValidatedImport;
  for (const group of importGroups()) {
    const skipped = group.rows.filter(row => pending.choices[assignmentKey(row)] === SKIP);
    if (skipped.length && skipped.length < group.rows.length) skipped.forEach(row => { pending.skippedLines.add(assignmentKey(row)); delete pending.choices[assignmentKey(row)]; });
  }
}

function effectiveImport() {
  const { result, choices, groupEdits, skippedLines } = pendingValidatedImport;
  // Individually skipped lines never reach the import; the campaign's other lines are unaffected.
  const kept = result.campaigns.filter(row => !skippedLines.has(assignmentKey(row)));
  const sizes = new Map();
  kept.forEach(row => sizes.set(groupKey(row), (sizes.get(groupKey(row)) || 0) + 1));
  // Setup edits only apply to rows that stay their own campaign; rows added elsewhere or skipped ignore them.
  const rows = kept.map(row => choices[assignmentKey(row)] ? row : rowWithGroupEdits(row, groupEdits[groupKey(row)], sizes.get(groupKey(row))));
  return applyAssignments(rows, choices, groupCampaigns(campaigns));
}

function setupErrors() {
  const { choices, groupEdits } = pendingValidatedImport;
  return importGroups().filter(group => groupEdits[group.key] && !choices[assignmentKey(group.rows[0])]).flatMap(group => {
    const base = setupFieldsFromRow(group.rows[0]);
    const edits = group.rows.length === 1 ? groupEdits[group.key] : Object.fromEntries(Object.entries(groupEdits[group.key]).filter(([field]) => !["campaignId", "startDate", "endDate", "budget"].includes(field)));
    return validateSetupEdits({ ...base, ...edits }).map(message => `${group.name}: ${message}`);
  });
}

function refreshImportAfterAssignment() {
  const effective = effectiveImport();
  const errors = setupErrors();
  const errorBox = document.querySelector("#import-setup-error");
  errorBox.hidden = errors.length === 0;
  errorBox.textContent = errors.join(" ");
  // A report campaign that matches nothing must be placed on purpose, so an older report doesn't quietly become a new campaign.
  const undecided = importGroups().filter(needsDecision).length;
  const messages = [...errors, ...(undecided ? [`Pick where ${undecided === 1 ? "the highlighted campaign goes" : `the ${undecided} highlighted campaigns go`} before importing: an existing campaign, a new one, or skip.`] : [])];
  errorBox.hidden = messages.length === 0;
  errorBox.textContent = messages.join(" ");
  renderImportPreview(effective.campaigns);
  confirmImportButton.disabled = effective.campaigns.length === 0 || messages.length > 0;
}

/** True when a report campaign matches nothing you track and you haven't said yet whether it's new. */
function needsDecision(group) {
  const pending = pendingValidatedImport;
  if (groupChoice(group) || pending.confirmedNew?.has(group.key)) return false;
  if (groupCampaigns(campaigns).some(item => item.key === group.key)) return false;
  const actions = previewCampaignImport(campaigns, group.rows).actions.map(item => item.action);
  return !(actions.length && actions.every(action => action === "update"));
}
const clientWords = name => String(name || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const sameClient = (a, b) => { const x = clientWords(a), y = clientWords(b); return Boolean(x && y) && (x === y || x.startsWith(y) || y.startsWith(x) || x.split(" ")[0] === y.split(" ")[0]); };

const groupChoice = group => {
  const choices = group.rows.map(row => pendingValidatedImport.choices[assignmentKey(row)] || "");
  return choices.every(choice => choice === choices[0]) ? choices[0] : "";
};

function setGroupChoice(group, value) {
  group.rows.forEach(row => {
    if (value === KEEP) delete pendingValidatedImport.choices[assignmentKey(row)];
    else pendingValidatedImport.choices[assignmentKey(row)] = value;
  });
}

function renderImportAssignments() {
  const section = document.querySelector("#import-assignments");
  const pending = pendingValidatedImport;
  const groups = importGroups();
  const existing = groupCampaigns(campaigns);
  section.hidden = !groups.length;
  if (!groups.length) return;
  pending.openSetup ??= new Set(groups.length === 1 ? [groups[0].key] : []);
  const sizes = new Map(groups.map(group => [group.key, group.rows.length]));
  // The report's own client comes first, since a report almost always belongs to a campaign that client already has.
  const campaignOption = (group, selected) => `<option value="${escapeHtml(group.key)}"${selected === group.key ? " selected" : ""}>Add to ${escapeHtml(group.client)} · ${escapeHtml(group.name)}</option>`;
  const targetOptions = (selected, client = null) => {
    const mine = client ? existing.filter(group => sameClient(group.client, client)) : [];
    const others = existing.filter(group => !mine.includes(group));
    const campaignsHtml = mine.length ? `<optgroup label="${escapeHtml(client)} campaigns">${mine.map(group => campaignOption(group, selected)).join("")}</optgroup>${others.length ? `<optgroup label="Other clients">${others.map(group => campaignOption(group, selected)).join("")}</optgroup>` : ""}` : others.map(group => campaignOption(group, selected)).join("");
    return `<option value="${SKIP}"${selected === SKIP ? " selected" : ""}>Skip this campaign</option>${campaignsHtml}`;
  };
  document.querySelector("#import-assign-all").innerHTML = `<option value="__mixed" selected disabled>Choose…</option><option value="${KEEP}">New or matching campaigns</option>${targetOptions("")}`;
  document.querySelector("#import-assign-all").closest("label").hidden = groups.length < 2;
  document.querySelector("#import-assignment-list").innerHTML = groups.map(group => {
    const choice = groupChoice(group);
    const edits = pending.groupEdits[group.key] || {};
    const editedRows = group.rows.map(row => rowWithGroupEdits(row, edits, sizes.get(group.key)));
    const actions = choice ? [] : previewCampaignImport(campaigns, editedRows).actions.map(item => item.action);
    const updates = actions.includes("update");
    // A report campaign with the same client and name as one you track (often one created from its IO) joins it.
    const sameName = existing.find(item => item.key === group.key);
    const keepLabel = sameName ? `Add to ${sameName.client} · ${sameName.name} (same name)` : updates ? "Update the matching campaign" : "New campaign from this report";
    const undecided = needsDecision(group);
    const isNew = !choice && !sameName && !updates;
    const firstOptions = undecided ? `<option value="" selected disabled>Choose a campaign (required)</option><option value="${NEW_CAMPAIGN}">New campaign from this report</option>` : isNew ? `<option value="${NEW_CAMPAIGN}" selected>New campaign from this report</option>` : `<option value="${KEEP}"${!choice ? " selected" : ""}>${keepLabel}</option>`;
    const chip = undecided ? '<em class="preview-action required">choose a campaign</em>' : choice === SKIP ? '<em class="preview-action replace">skipped</em>' : choice || sameName ? '<em class="preview-action update">added to campaign</em>' : updates ? '<em class="preview-action update">updates existing</em>' : '<em class="preview-action add">new campaign</em>';
    const budgetTotal = group.rows.reduce((sum, row) => sum + (Number.isFinite(row.budget) ? row.budget : 0), 0);
    const meta = [group.client, `${group.rows.length} line${group.rows.length === 1 ? "" : "s"}`, budgetTotal ? `${formatMoney(budgetTotal)} budget in report` : ""].filter(Boolean).map(escapeHtml).join(" · ");
    const skippedHere = group.rows.filter(row => pending.skippedLines.has(assignmentKey(row))).length;
    // The line selector is the one thing to review here; campaign details are edited from the campaign afterwards.
    const lines = `<details class="import-group-lines" open><summary>${group.rows.length} line${group.rows.length === 1 ? "" : "s"} to import${skippedHere ? ` · ${skippedHere} left out` : ""} <small>(untick a line to leave it out)</small></summary>${group.rows.map(row => `<label class="import-line-include"><input type="checkbox" data-line-include="${escapeHtml(assignmentKey(row))}"${pending.skippedLines.has(assignmentKey(row)) ? "" : " checked"} /><span>${escapeHtml(lineLabel(row))}</span><span>${formatMoney(row.spend)} spend${Number.isFinite(row.budget) ? ` · ${formatMoney(row.budget)} budget` : ""}</span></label>`).join("")}</details>`;
    return `<div class="import-assignment-block${undecided ? " needs-choice" : ""}"><div class="import-assignment-row"><span><strong>${escapeHtml(group.name)}</strong><small>${meta} ${chip}</small>${undecided ? `<small class="import-required-note">This doesn’t match a campaign you track. If it’s an older report for a current campaign, pick that campaign.</small>` : ""}</span><select data-group-choice="${escapeHtml(group.key)}" aria-label="What to do with ${escapeHtml(group.name)}"${undecided ? ' aria-invalid="true" required' : ""}>${firstOptions}${targetOptions(choice, group.client)}</select></div>${lines}</div>`;
  }).join("");
}

async function readIoFiles(files) {
  const read = [];
  for (const file of files) {
    try {
      if (!/\.pdf$/i.test(file.name)) { read.push({ file, error: "Not a PDF." }); continue; }
      const io = await readIoPdf(file);
      read.push(io.valid ? { file, io } : { file, error: io.errors.join(" ") });
    } catch (error) {
      read.push({ file, error: `Could not read this PDF: ${error.message}` });
    }
  }
  return read;
}

document.querySelector("#import-assignment-list").addEventListener("change", async event => {
  const pending = pendingValidatedImport;
  if (!pending?.result) return;
  const include = event.target.closest("[data-line-include]");
  if (include) {
    if (include.checked) pending.skippedLines.delete(include.dataset.lineInclude); else pending.skippedLines.add(include.dataset.lineInclude);
    renderImportAssignments();
    refreshImportAfterAssignment();
    return;
  }
  const choice = event.target.closest("[data-group-choice]");
  if (choice) {
    const group = importGroups().find(item => item.key === choice.dataset.groupChoice);
    pending.confirmedNew ??= new Set();
    if (group && choice.value === NEW_CAMPAIGN) { pending.confirmedNew.add(group.key); setGroupChoice(group, KEEP); }
    else if (group) { pending.confirmedNew.delete(group.key); setGroupChoice(group, choice.value); }
    renderImportAssignments();
    refreshImportAfterAssignment();
    return;
  }
});

document.querySelector("#import-assignment-list").addEventListener("input", event => {
  const field = event.target.closest("[data-setup-field]");
  if (!field || !pendingValidatedImport?.result) return;
  const key = field.dataset.setupKey;
  pendingValidatedImport.groupEdits[key] = { ...(pendingValidatedImport.groupEdits[key] || {}), [field.dataset.setupField]: field.value };
  refreshImportAfterAssignment();
});

document.querySelector("#import-assignment-list").addEventListener("toggle", event => {
  const details = event.target.closest?.("[data-setup-details]");
  if (!details || !pendingValidatedImport?.openSetup) return;
  if (details.open) pendingValidatedImport.openSetup.add(details.dataset.setupDetails); else pendingValidatedImport.openSetup.delete(details.dataset.setupDetails);
}, true);

document.querySelector("#import-assign-all").addEventListener("change", event => {
  if (!pendingValidatedImport?.result) return;
  pendingValidatedImport.confirmedNew ??= new Set();
  importGroups().forEach(group => {
    // "New or matching campaigns" for all is an explicit answer for every campaign in the report.
    if (event.target.value === KEEP) pendingValidatedImport.confirmedNew.add(group.key); else pendingValidatedImport.confirmedNew.delete(group.key);
    setGroupChoice(group, event.target.value);
  });
  renderImportAssignments();
  refreshImportAfterAssignment();
});

// --- One import flow: pick where the report goes (an existing campaign or a new one), then the report itself ---
/** Rows grouped by the campaign they belong to ("Drive To Store — Flight 1" and "— Flight 2" are one campaign). */
function groupReportRows(rows) {
  const groups = new Map();
  for (const row of rows) {
    const key = groupKey(row);
    if (!groups.has(key)) groups.set(key, { key, name: campaignGroupName(row), client: row.client, rows: [] });
    groups.get(key).rows.push(row);
  }
  return [...groups.values()];
}

/** Where each report campaign goes before the person changes anything: what it matched last time, or by name. */
function defaultImportChoices(rows) {
  const groups = groupCampaigns(campaigns.filter(campaign => !isCampaignArchived(campaign)));
  return { ...suggestCampaigns(rows, groups, campaignTotals), ...initialChoices(rows, readAssignments(localStorage), groups) };
}

function openImportDialog() {
  resetImportForm();
  renderImportHistory();
  dialog.showModal();
}

function renderImportPreview(importedCampaigns) {
  document.querySelector("#import-preview-title").textContent = "Import impact preview";
  const mode = "merge";
  const preview = previewCampaignImport(campaigns, importedCampaigns, mode);
  const container = document.querySelector("#import-preview");
  container.hidden = false;
  document.querySelector("#import-preview-mode").textContent = mode === "merge" ? "No unrelated campaigns removed" : `${preview.removed} existing campaign${preview.removed === 1 ? "" : "s"} removed`;
  document.querySelector("#import-preview-summary").innerHTML = `<div><strong>${preview.added}</strong><small>${mode === "merge" ? "Added" : "Imported"}</small></div><div><strong>${preview.updated}</strong><small>Updated</small></div><div><strong>${preview.unchanged}</strong><small>Unchanged</small></div><div class="${preview.removed ? "destructive" : ""}"><strong>${preview.removed}</strong><small>Removed</small></div>`;
  document.querySelector("#import-preview-list").innerHTML = preview.actions.slice(0, 8).map(item => `<div><span><strong>${escapeHtml(item.campaign)}</strong><small>${escapeHtml(item.client)} · ${escapeHtml(item.source || "Unknown source")}${item.campaignId ? ` · ${escapeHtml(item.campaignId)}` : ""}</small></span><em class="preview-action ${item.action}">${item.action}</em></div>`).join("") + (preview.actions.length > 8 ? `<p>${preview.actions.length - 8} more campaign changes</p>` : "");
}

function renderMappingReview(headers) {
  const review = buildMappingReview(headers);
  const container = document.querySelector("#mapping-review");
  container.hidden = false;
  container.dataset.review = JSON.stringify(review);
  document.querySelector("#mapping-review-summary").innerHTML = `<span><strong>${review.supported}</strong> supported</span><span><strong>${review.aliased}</strong> aliased</span><span class="${review.unmapped ? "warning-text" : ""}"><strong>${review.unmapped}</strong> unmapped</span>`;
  document.querySelector("#mapping-review-list").innerHTML = review.columns.map(column => `<div><span>${escapeHtml(column.source)}</span><span>→ ${escapeHtml(column.canonical)}</span><em class="mapping-status ${column.status.toLowerCase()}">${column.status}</em></div>`).join("");
}

document.querySelector("#export-mapping-review").addEventListener("click", () => {
  if (!pendingValidatedImport) return;
  const review = buildMappingReview(pendingValidatedImport.report.headers);
  const url = URL.createObjectURL(new Blob([exportMappingReviewCsv(review, pendingValidatedImport.fileName)], { type: "text/csv;charset=utf-8" }));
  const link = Object.assign(document.createElement("a"), { href: url, download: `${pendingValidatedImport.fileName.replace(/\.[^.]+$/, "").replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-column-mapping.csv` });
  link.click();
  URL.revokeObjectURL(url);
});
document.querySelector("#mobile-menu").addEventListener("click", event => {
  const open = document.querySelector(".sidebar").classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(open));
});
// Alert rules open from the Alerts page and from Settings.
function openAlertRules() {
  document.querySelector("#under-pacing-input").value = alertRules.underPacing;
  document.querySelector("#over-pacing-input").value = alertRules.overPacing;
  document.querySelector("#discrepancy-input").value = alertRules.discrepancy;
  document.querySelector("#kpi-tolerance-input").value = alertRules.kpiTolerance;
  document.querySelector("#kpi-deterioration-input").value = alertRules.kpiDeterioration;
  document.querySelector("#stale-hours-input").value = alertRules.staleHours;
  document.querySelector("#minimum-impressions-input").value = alertRules.minimumImpressions;
  document.querySelector("#alert-settings-error").hidden = true;
  const resetAcknowledged = document.querySelector("#reset-acknowledged-alerts");
  resetAcknowledged.textContent = `Reset acknowledged alerts (${acknowledgedAlertIds.length})`;
  resetAcknowledged.disabled = acknowledgedAlertIds.length === 0;
  renderAcknowledgmentList();
  alertDialog.showModal();
}

function renderAcknowledgmentList() {
  const container = document.querySelector("#acknowledgment-list");
  container.innerHTML = acknowledgedAlertIds.length ? [...acknowledgedAlertIds].reverse().map(record => `<div><span><strong>${escapeHtml(record.id)}</strong><small>${record.acknowledgedAt ? `Acknowledged ${new Date(record.acknowledgedAt).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}` : "Legacy acknowledgment"}</small></span><button class="text-button" type="button" data-restore-alert="${escapeHtml(record.id)}">Restore</button></div>`).join("") : '<p class="history-empty">No acknowledged alert conditions.</p>';
}

document.querySelector("#acknowledgment-list").addEventListener("click", event => {
  const button = event.target.closest("[data-restore-alert]");
  if (!button) return;
  acknowledgedAlertIds = removeAcknowledgment(acknowledgedAlertIds, button.dataset.restoreAlert);
  writeAcknowledgedAlerts(localStorage, acknowledgedAlertIds);
  renderAcknowledgmentList();
  document.querySelector("#reset-acknowledged-alerts").textContent = `Reset acknowledged alerts (${acknowledgedAlertIds.length})`;
  document.querySelector("#reset-acknowledged-alerts").disabled = acknowledgedAlertIds.length === 0;
  renderCampaigns(document.querySelector("#client-filter").value);
});
document.querySelectorAll(".close-alert-dialog").forEach(button => button.addEventListener("click", () => alertDialog.close()));
document.querySelector("#alert-settings-form").addEventListener("submit", event => {
  event.preventDefault();
  const result = validateAlertRules({ underPacing: document.querySelector("#under-pacing-input").value, overPacing: document.querySelector("#over-pacing-input").value, discrepancy: document.querySelector("#discrepancy-input").value, kpiTolerance: document.querySelector("#kpi-tolerance-input").value, kpiDeterioration: document.querySelector("#kpi-deterioration-input").value, staleHours: document.querySelector("#stale-hours-input").value, minimumImpressions: document.querySelector("#minimum-impressions-input").value });
  const error = document.querySelector("#alert-settings-error");
  if (!result.valid) { error.textContent = result.errors.join(" "); error.hidden = false; return; }
  alertRules = result.rules;
  localStorage.setItem("northstar-alert-rules", JSON.stringify(alertRules));
  renderCampaigns(document.querySelector("#client-filter").value);
  alertDialog.close();
});
document.querySelector("#reset-acknowledged-alerts").addEventListener("click", () => {
  acknowledgedAlertIds = [];
  writeAcknowledgedAlerts(localStorage, acknowledgedAlertIds);
  renderCampaigns(document.querySelector("#client-filter").value);
  document.querySelector("#reset-acknowledged-alerts").textContent = "Reset acknowledged alerts (0)";
  document.querySelector("#reset-acknowledged-alerts").disabled = true;
  renderAcknowledgmentList();
  document.querySelector("#toast-title").textContent = "Acknowledgments reset";
  document.querySelector("#toast-message").textContent = "Active conditions are visible in the alert queue again.";
  const toast = document.querySelector("#toast"); toast.classList.add("show"); setTimeout(() => toast.classList.remove("show"), 3200);
});
document.querySelectorAll(".close-campaign-dialog").forEach(button => button.addEventListener("click", () => campaignDialog.close()));
document.querySelector("#snapshot-period-select").addEventListener("change", () => renderSnapshotComparison(campaigns[activeCampaignIndex]));
document.querySelector("#export-snapshot-history").addEventListener("click", () => {
  const campaign = campaigns[activeCampaignIndex];
  if (!campaign) return;
  const url = URL.createObjectURL(new Blob([exportPerformanceSnapshotsCsv(campaign)], { type: "text/csv;charset=utf-8" }));
  const link = Object.assign(document.createElement("a"), { href: url, download: `${campaign.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-snapshot-history.csv` });
  link.click();
  URL.revokeObjectURL(url);
});
document.querySelector("#toggle-budget-revision").addEventListener("click", () => {
  const fields = document.querySelector("#budget-revision-fields");
  fields.hidden = !fields.hidden;
  document.querySelector("#toggle-budget-revision").textContent = fields.hidden ? "+ Add budget revision" : "Cancel revision";
});
document.querySelector("#export-budget-revisions").addEventListener("click", () => {
  const campaign = campaigns[activeCampaignIndex];
  if (!campaign?.budgetRevisions?.length) return;
  const url = URL.createObjectURL(new Blob([exportBudgetRevisionsCsv(campaign)], { type: "text/csv;charset=utf-8" }));
  const link = Object.assign(document.createElement("a"), { href: url, download: `${campaign.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-budget-revisions.csv` });
  link.click();
  URL.revokeObjectURL(url);
});
document.querySelector("#campaign-settings-form").addEventListener("submit", event => {
  event.preventDefault();
  if (activeCampaignIndex === null) return;
  const result = applyCampaignSettings(campaigns[activeCampaignIndex], {
    name: document.querySelector("#campaign-name-input").value,
    campaignId: document.querySelector("#campaign-id-input").value,
    owner: document.querySelector("#campaign-owner-input").value,
    channel: document.querySelector("#campaign-channel-input").value,
    billingSource: document.querySelector("#billing-source-input").value,
    reportCadence: document.querySelector("#report-cadence-input").value,
    billingCpm: document.querySelector("#billing-cpm-input").value,
    kpi: document.querySelector("#campaign-kpi-input").value,
    value: document.querySelector("#campaign-kpi-value-input").value,
    target: document.querySelector("#campaign-kpi-target-input").value,
    startDate: document.querySelector("#campaign-start-input").value,
    endDate: document.querySelector("#campaign-end-input").value
  });
  const error = document.querySelector("#campaign-settings-error");
  const totalsKey = groupKey(campaigns[activeCampaignIndex]);
  const totalsEntry = campaignTotals[totalsKey];
  const pacingStart = document.querySelector("#io-start-input").value;
  const pacingEnd = document.querySelector("#io-end-input").value;
  const flightEdited = Boolean(totalsEntry) && (pacingStart !== (totalsEntry.startDate || "") || pacingEnd !== (totalsEntry.endDate || ""));
  if (result.valid && flightEdited && pacingStart && pacingEnd && pacingEnd < pacingStart) { result.valid = false; result.errors = ["Order flight end must be on or after its start."]; }
  if (!result.valid) {
    error.textContent = result.errors.join(" ");
    error.hidden = false;
    return;
  }
  let updatedCampaign = result.campaign;
  const revisionFields = document.querySelector("#budget-revision-fields");
  if (!revisionFields.hidden) {
    const ioFile = document.querySelector("#revision-io-input").files[0];
    const revision = createBudgetRevision(updatedCampaign, {
      amount: document.querySelector("#revision-budget-input").value,
      effectiveDate: document.querySelector("#revision-date-input").value,
      fileName: ioFile?.name,
      note: document.querySelector("#revision-note-input").value
    });
    if (!revision.valid) {
      error.textContent = revision.errors.join(" ");
      error.hidden = false;
      return;
    }
    updatedCampaign = revision.campaign;
  }
  const before = campaigns[activeCampaignIndex];
  const datesChanged = (before.startDate || null) !== (updatedCampaign.startDate || null) || (before.endDate || null) !== (updatedCampaign.endDate || null) || flightEdited;
  if (datesChanged) writeImportRollback(localStorage, createRemovalUndo({ campaigns, importHistory, campaignTotals, label: `changing the flight dates of ${updatedCampaign.name}` }));
  if (flightEdited) campaignTotals = writeCampaignTotals(localStorage, setTotalsFlight(campaignTotals, totalsKey, pacingStart, pacingEnd));
  campaigns[activeCampaignIndex] = updatedCampaign;
  saveCampaigns();
  renderCampaigns(document.querySelector("#client-filter").value);
  renderUndoButton();
  campaignDialog.close();
  document.querySelector("#toast-title").textContent = "Campaign updated";
  document.querySelector("#toast-message").textContent = "Dashboard settings saved in this browser.";
  const toast = document.querySelector("#toast");
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3200);
});

document.querySelector("#archive-campaign-button").addEventListener("click", () => {
  if (activeCampaignIndex === null) return;
  const campaign = campaigns[activeCampaignIndex];
  const archived = !isCampaignArchived(campaign);
  campaigns[activeCampaignIndex] = setCampaignArchived(campaign, archived);
  saveCampaigns();
  campaignDialog.close();
  renderCampaigns(document.querySelector("#client-filter").value);
  document.querySelector("#toast-title").textContent = archived ? "Campaign archived" : "Campaign restored";
  document.querySelector("#toast-message").textContent = archived ? "The campaign was removed from operational totals and alerts." : "The campaign is active in dashboard monitoring again.";
  const toast = document.querySelector("#toast"); toast.classList.add("show"); setTimeout(() => toast.classList.remove("show"), 3200);
});

function openCampaignDialog(index, alertId = null) {
  const campaign = campaigns[index];
  if (!campaign) return;
  activeCampaignIndex = index;
  activeAlertId = alertId;
  document.querySelector("#acknowledge-alert-button").hidden = !activeAlertId;
  const discrepancy = discrepancyStatus(campaign);
  document.querySelector("#campaign-dialog-client").textContent = campaign.client;
  document.querySelector("#campaign-name-input").value = campaign.name;
  document.querySelector("#campaign-id-input").value = campaign.campaignId || "";
  document.querySelector("#campaign-owner-input").value = campaign.owner || "";
  document.querySelector("#campaign-channel-input").value = campaign.channel || "";
  document.querySelector("#billing-source-input").value = ["first", "third", "reported"].includes(campaign.billingSource) ? campaign.billingSource : campaign.source.toLowerCase().includes("party") && campaign.source.startsWith("1") ? "first" : campaign.source.toLowerCase().includes("cm") ? "third" : "reported";
  document.querySelector("#report-cadence-input").value = campaign.reportCadence || "none";
  document.querySelector("#billing-cpm-input").value = Number.isFinite(campaign.billingCpm) ? campaign.billingCpm : "";
  document.querySelector("#campaign-kpi-input").value = campaign.kpi;
  document.querySelector("#campaign-kpi-value-input").value = campaign.value;
  document.querySelector("#campaign-kpi-target-input").value = String(campaign.target || "").replace(/^Target\s*/i, "");
  document.querySelector("#archive-campaign-button").textContent = isCampaignArchived(campaign) ? "Restore campaign" : "Archive campaign";
  document.querySelector("#detail-first-spend").textContent = formatMoney(resolveSpend(campaign, "first"));
  document.querySelector("#detail-third-spend").textContent = formatMoney(resolveSpend(campaign, "third"));
  const variance = document.querySelector("#detail-variance");
  variance.textContent = discrepancy.absoluteDifference === null ? discrepancy.label : `${discrepancy.label} · ${formatMoney(discrepancy.absoluteDifference)}`;
  variance.className = discrepancy.flagged ? "detail-variance flagged" : "detail-variance";
  const pacing = calculateSpendPacing({ ...campaign, spend: resolveSpend(campaign, "billing") });
  document.querySelector("#detail-expected-spend").textContent = pacing ? formatMoney(pacing.expectedSpend) : "Add flight dates";
  document.querySelector("#detail-projected-spend").textContent = pacing?.projectedSpend === null || !pacing ? "—" : formatMoney(pacing.projectedSpend);
  document.querySelector("#detail-flight-progress").textContent = pacing ? `${Math.round(pacing.timeElapsed * 100)}% · ${pacing.elapsedDays}/${pacing.totalDays} days` : "—";
  const componentMetrics = [
    ["Impressions", campaign.impressions, formatCount], ["Clicks", campaign.clicks, formatCount],
    ["Conversions", campaign.conversions, formatCount], ["Revenue", campaign.revenue, formatMoney],
    ["Video starts", campaign.videoStarts, formatCount], ["Video completions", campaign.videoCompletions, formatCount]
  ].filter(([, value]) => Number.isFinite(value));
  const componentSection = document.querySelector("#component-metrics-section");
  componentSection.hidden = componentMetrics.length === 0;
  document.querySelector("#component-metrics").innerHTML = componentMetrics.map(([label, value, formatter]) => `<div><span>${label}</span><strong>${formatter(value)}</strong></div>`).join("");
  document.querySelector("#kpi-calculation-note").textContent = campaign.reportedValue && campaign.reportedValue !== campaign.value ? `${campaign.kpi}: ${campaign.value} calculated · ${campaign.reportedValue} reported` : "Source components retained for audit";
  const calculatedKpis = calculateAvailableKpis({ ...campaign, spend: resolveSpend(campaign, "billing") });
  document.querySelector("#calculated-kpis").innerHTML = calculatedKpis.map(metric => `<div><span>${metric.metric}</span><strong>${escapeHtml(metric.formatted)}</strong></div>`).join("");
  document.querySelector("#calculated-kpis-group").hidden = calculatedKpis.length === 0;
  document.querySelector("#snapshot-period-select").value = "previous";
  renderSnapshotComparison(campaign);
  renderSnapshotHistory(campaign);
  renderDailyDelivery(campaign);
  renderDcmComparison(campaign);
  const latestRevision = latestBudgetRevision(campaign);
  const revisions = campaign.budgetRevisions?.length || 0;
  document.querySelector("#current-budget-value").textContent = hasBudget(campaign) ? formatMoney(campaign.budget) : "Not set";
  document.querySelector("#budget-revision-meta").textContent = latestRevision ? `${revisions} revision${revisions === 1 ? "" : "s"} · Latest effective ${latestRevision.effectiveDate}` : "No budget revisions recorded";
  renderBudgetRevisionHistory(campaign);
  document.querySelector("#budget-revision-fields").hidden = true;
  document.querySelector("#toggle-budget-revision").textContent = "+ Add budget revision";
  document.querySelector("#revision-budget-input").value = hasBudget(campaign) ? campaign.budget : "";
  document.querySelector("#revision-date-input").value = "";
  document.querySelector("#revision-note-input").value = "";
  document.querySelector("#revision-io-input").value = "";
  document.querySelector("#campaign-settings-error").hidden = true;
  document.querySelector("#campaign-start-input").value = campaign.startDate || "";
  document.querySelector("#campaign-end-input").value = campaign.endDate || "";
  renderIoTotalsNote(campaign);
  campaignDialog.showModal();
}

// --- Insertion order (PDF) review: parse in the browser, confirm, then apply ---
// --- Upload IO: one order at a time (several files queue up). It creates a campaign or revises one; nothing else. ---
const ioReviewDialog = document.querySelector("#io-review-dialog");
let pendingIo = null;
let ioQueue = [];

const ioTargetGroups = () => groupCampaigns(campaigns.filter(campaign => !isCampaignArchived(campaign)));
const orderLabel = io => [io.orderNumber, io.revision].filter(Boolean).join(" ");

async function queueIoFiles(files, { presetKey = null } = {}) {
  ioQueue.push(...files.map(file => ({ file, presetKey })));
  if (!pendingIo) await nextIo();
}

async function nextIo() {
  while (ioQueue.length) {
    const { file, presetKey } = ioQueue.shift();
    const [entry] = await readIoFiles([file]);
    if (entry.error) { showToast("Insertion order", `${file.name}: ${entry.error}`); continue; }
    pendingIo = { io: entry.io, fileName: file.name, presetKey };
    renderIoReview();
    if (!ioReviewDialog.open) ioReviewDialog.showModal();
    return;
  }
  pendingIo = null;
  if (ioReviewDialog.open) ioReviewDialog.close();
}

// Planned impressions on an added-value IO's lines.
function ioUnits(items) { return (items || []).reduce((sum, item) => sum + (Number(item.units) > 0 ? Number(item.units) : 0), 0); }

function renderIoReview() {
  const { io, fileName, presetKey } = pendingIo;
  document.querySelector("#io-review-eyebrow").textContent = ioQueue.length ? `Insertion order · ${ioQueue.length} more after this` : "Insertion order";
  document.querySelector("#io-review-subtitle").textContent = [io.advertiser, io.campaign, fileName].filter(Boolean).join(" · ");
  const facts = [["Agency", io.agency], ["Order", orderLabel(io) || "—"], ["Flight", io.startDate && io.endDate ? `${io.startDate} → ${io.endDate}` : "—"], ["Budget", io.budget ? formatExactMoney(io.budget) : io.budget === 0 && ioUnits(io.lineItems) ? `Added value · ${formatCount(ioUnits(io.lineItems))} impressions` : "—"]];
  document.querySelector("#io-review-facts").innerHTML = facts.map(([label, value]) => `<div><span>${escapeHtml(label)}</span><strong>${escapeHtml(value || "—")}</strong></div>`).join("");
  const warnings = document.querySelector("#io-review-warnings");
  warnings.hidden = io.warnings.length === 0;
  warnings.innerHTML = io.warnings.map(warning => `<li>${escapeHtml(warning)}</li>`).join("");
  const groups = ioTargetGroups();
  const match = presetKey ? { key: presetKey, reason: "preset" } : findCampaignForIo(clientScope ? groups.filter(group => group.client === clientScope) : groups, campaignTotals, io) || findCampaignForIo(groups, campaignTotals, io);
  const selected = match?.key || NEW_CAMPAIGN;
  document.querySelector("#io-review-target").innerHTML = `<option value="${NEW_CAMPAIGN}">New campaign from this IO</option>${groups.map(group => `<option value="${escapeHtml(group.key)}"${group.key === selected ? " selected" : ""}>${escapeHtml(`${group.client} · ${group.name}`)}</option>`).join("")}`;
  document.querySelector("#io-review-target").value = selected;
  document.querySelector("#io-new-client").value = clientScope || io.advertiser || "";
  document.querySelector("#io-new-name").value = io.campaign || "";
  document.querySelector("#io-review-match-note").textContent = !match ? "No campaign matches this order, so it will start a new one. Choose a campaign instead if it revises one you track."
    : match.reason === "preset" ? "This order will be applied to the campaign you opened."
      : match.reason === "order" ? (match.isRevision ? `This revises order ${match.appliedOrder}, already applied to this campaign. Applying it replaces that order.` : `Order ${match.appliedOrder} is already applied to this campaign. Applying it again replaces it.`)
        : "Matched to this campaign by name. Change it if that is wrong.";
  // The lines the campaign will be paced on: placements with the same name are one line.
  const lines = ioLines(setCampaignTotals({}, "preview", io, fileName).preview);
  document.querySelector("#io-review-selection").textContent = `${lines.length} line${lines.length === 1 ? "" : "s"} · ${io.budget === 0 && ioUnits(io.lineItems) ? `${formatCount(ioUnits(io.lineItems))} impressions` : formatExactMoney(lines.reduce((sum, line) => sum + line.budget, 0))}`;
  document.querySelector("#io-review-lines").innerHTML = lines.map(line => `<div class="io-review-line"><span class="io-line-main"><strong>${escapeHtml(line.name)}</strong><small>${escapeHtml(line.startDate)} → ${escapeHtml(line.endDate)}${line.placements.length > 1 ? ` · ${line.placements.length} flights combined` : ""}</small></span><span class="io-line-budget">${escapeHtml(io.budget === 0 && ioUnits(line.placements) ? `${formatCount(ioUnits(line.placements))} impr.` : formatExactMoney(line.budget))}</span></div>`).join("");
  document.querySelector("#io-review-error").hidden = true;
  syncIoTarget();
}

function syncIoTarget() {
  const isNew = document.querySelector("#io-review-target").value === NEW_CAMPAIGN;
  document.querySelector("#io-new-campaign").hidden = !isNew;
  const key = document.querySelector("#io-review-target").value;
  const revises = !isNew && campaignTotals[key];
  document.querySelector("#io-review-apply").textContent = isNew ? "Create campaign" : revises ? "Update campaign" : "Apply to campaign";
  document.querySelector("#io-review-skip").textContent = ioQueue.length ? "Skip this order" : "Cancel";
}
document.querySelector("#io-review-target").addEventListener("change", syncIoTarget);
document.querySelectorAll(".close-io-review").forEach(button => button.addEventListener("click", () => { pendingIo = null; nextIo(); }));
ioReviewDialog.addEventListener("cancel", event => { event.preventDefault(); pendingIo = null; nextIo(); });

document.querySelector("#io-review-form").addEventListener("submit", event => {
  event.preventDefault();
  if (!pendingIo) return;
  const { io, fileName } = pendingIo;
  const error = document.querySelector("#io-review-error");
  const fail = message => { error.textContent = message; error.hidden = false; };
  let key = document.querySelector("#io-review-target").value;
  let created = null;
  if (key === NEW_CAMPAIGN) {
    const client = document.querySelector("#io-new-client").value.trim();
    const name = document.querySelector("#io-new-name").value.trim();
    if (!client || !name) { fail("Enter the client and the campaign name."); return; }
    const result = createCampaign({ client, name, startDate: io.startDate, endDate: io.endDate, budget: io.budget, noCost: io.budget === 0, budgetSource: "io", billingSource: "reported", kpi: io.lineItems.find(item => item.kpi)?.kpi || "CTR", target: "Not provided", ioFileName: fileName });
    if (!result.valid) { fail(result.errors.join(" ")); return; }
    if (ioTargetGroups().some(group => group.key === groupKey(result.campaign))) { fail(`${client} already has a campaign named “${name}”. Choose it from the list to revise it.`); return; }
    created = result.campaign;
    key = groupKey(created);
  }
  const targetName = created ? created.name : groupCampaigns(campaigns).find(group => group.key === key)?.name || "the campaign";
  // Applying an order changes budgets and dates, so it gets a restore point like any other change.
  writeImportRollback(localStorage, createRemovalUndo({ campaigns, importHistory, campaignTotals, label: `${created ? "creating" : "applying order to"} ${targetName}` }));
  if (created) campaigns.push(created);
  campaignTotals = writeCampaignTotals(localStorage, setCampaignTotals(campaignTotals, key, io, fileName));
  const ioOpportunity = findOpportunityId(fileName) || findOpportunityId(io.orderNumber);
  if (ioOpportunity && !salesforce.ids[key]) setOpportunity(key, ioOpportunity);
  const index = campaigns.findIndex(record => groupKey(record) === key);
  campaigns[index] = { ...campaigns[index], ioFileName: fileName, ioOrder: [io.orderNumber, io.revision].filter(Boolean).join("-") || null };
  saveCampaigns();
  const entry = campaignTotals[key];
  refreshAfterDataChange();
  if (activeCampaignIndex !== null && campaigns[activeCampaignIndex] && groupKey(campaigns[activeCampaignIndex]) === key) renderIoTotalsNote(campaigns[activeCampaignIndex]);
  logUpload({ fileName, kind: "io", clients: [created?.client || groupCampaigns(campaigns).find(group => group.key === key)?.client], campaigns: [targetName], detail: [orderLabel(io), entry.noCost ? `added value · ${formatCount(entry.impressionGoal)} impressions` : formatExactMoney(io.budget ?? 0), io.startDate && io.endDate ? `${io.startDate} → ${io.endDate}` : ""].filter(Boolean).join(" · ") });
  showToast(created ? "Campaign created" : "Insertion order applied", `${targetName} is paced on ${entry.noCost ? `${formatCount(entry.impressionGoal)} impressions (added value, $0)` : `${entry.orders.length > 1 ? `${entry.orders.length} orders totalling ` : ""}${formatExactMoney(entry.budget)}`} from ${entry.startDate} to ${entry.endDate}.${created ? " Import its reports to add delivery." : ""}`);
  pendingIo = null;
  nextIo();
});

document.querySelector("#client-io-button").addEventListener("click", () => document.querySelector("#client-io-input").click());
document.querySelector("#client-io-input").addEventListener("change", async event => {
  const files = [...event.target.files];
  event.target.value = "";
  if (files.length) await queueIoFiles(files);
});

function renderIoTotalsNote(campaign) {
  const note = document.querySelector("#io-totals-note");
  const entry = campaignTotals[groupKey(campaign)];
  note.hidden = !entry;
  document.querySelector("#io-section-title").textContent = entry ? `${formatExactMoney(entry.budget)} · ${entry.startDate} → ${entry.endDate}` : "No IO uploaded";
  document.querySelector("#io-flight-fields").hidden = !entry;
  document.querySelector("#io-start-input").value = entry?.startDate || "";
  document.querySelector("#io-end-input").value = entry?.endDate || "";
  if (!entry) return;
  const many = entry.orders.length > 1;
  note.innerHTML = `Pacing for this campaign uses ${many ? `${entry.orders.length} orders totalling` : "the order total"} ${escapeHtml(formatExactMoney(entry.budget))}${entry.startDate && entry.endDate ? ` · ${escapeHtml(entry.startDate)} → ${escapeHtml(entry.endDate)}` : ""}<span class="io-order-chips">${entry.orders.map(order => `<span class="io-order-chip">${escapeHtml(order.order || order.fileName || "Order")} · ${escapeHtml(formatExactMoney(order.budget))}<button type="button" data-remove-order="${escapeHtml(order.order || "")}" aria-label="Remove order ${escapeHtml(order.order || order.fileName || "")}" title="Remove this order">×</button></span>`).join("")}</span><button type="button" id="remove-io-totals">${many ? "Remove all" : "Remove"}</button>`;
}

document.querySelector("#io-totals-note").addEventListener("click", event => {
  const oneOrder = event.target.closest("[data-remove-order]");
  if (!(oneOrder || event.target.closest("#remove-io-totals")) || activeCampaignIndex === null) return;
  const record = campaigns[activeCampaignIndex];
  const key = groupKey(record);
  writeImportRollback(localStorage, createRemovalUndo({ campaigns, importHistory, campaignTotals, label: oneOrder ? `removing order ${oneOrder.dataset.removeOrder} from ${campaignGroupName(record)}` : `removing the insertion orders from ${campaignGroupName(record)}` }));
  campaignTotals = writeCampaignTotals(localStorage, oneOrder ? removeOrderFromTotals(campaignTotals, key, oneOrder.dataset.removeOrder) : removeCampaignTotals(campaignTotals, key));
  renderIoTotalsNote(record);
  renderCampaigns(document.querySelector("#client-filter").value);
  renderUndoButton();
});

function refreshBudgetAndFlights(campaign) {
  renderIoTotalsNote(campaign);
  const latestRevision = latestBudgetRevision(campaign);
  const revisions = campaign.budgetRevisions?.length || 0;
  document.querySelector("#current-budget-value").textContent = hasBudget(campaign) ? formatMoney(campaign.budget) : "Not set";
  document.querySelector("#budget-revision-meta").textContent = latestRevision ? `${revisions} revision${revisions === 1 ? "" : "s"} · Latest effective ${latestRevision.effectiveDate}` : "No budget revisions recorded";
  renderBudgetRevisionHistory(campaign);
}

document.querySelector("#io-pdf-input").addEventListener("change", async event => {
  const file = event.target.files[0];
  event.target.value = "";
  if (file && campaigns[activeCampaignIndex]) await queueIoFiles([file], { presetKey: groupKey(campaigns[activeCampaignIndex]) });
});

function renderBudgetRevisionHistory(campaign) {
  const revisions = budgetRevisionHistory(campaign);
  document.querySelector("#export-budget-revisions").disabled = revisions.length === 0;
  document.querySelector("#budget-revision-list").innerHTML = revisions.length ? revisions.map(revision => `<div><span><strong>Revision ${revision.revisionNumber} · ${escapeHtml(revision.effectiveDate)}</strong><small>${escapeHtml(revision.fileName)}${revision.note ? ` · ${escapeHtml(revision.note)}` : ""}</small></span><span><strong>${formatExactMoney(revision.amount)}</strong><small>from ${formatExactMoney(revision.previousBudget)}</small></span></div>`).join("") : '<p class="history-empty">No budget revisions recorded.</p>';
}

function renderSnapshotComparison(campaign) {
  const selected = document.querySelector("#snapshot-period-select").value;
  const snapshotComparison = compareLatestSnapshots(campaign, selected === "previous" ? null : Number(selected));
  const snapshotSection = document.querySelector("#snapshot-comparison-section");
  snapshotSection.hidden = !snapshotComparison;
  if (!snapshotComparison) return;
  document.querySelector("#snapshot-comparison-period").textContent = `${snapshotComparison.previous.date} to ${snapshotComparison.latest.date} · ${snapshotComparison.latest.source}`;
  const comparisonMetrics = [["Spend", snapshotComparison.changes.spend, formatExactMoney], ["Impressions", snapshotComparison.changes.impressions, formatCount], ["Clicks", snapshotComparison.changes.clicks, formatCount], ["Conversions", snapshotComparison.changes.conversions, formatCount]].filter(([, value]) => value !== null);
  document.querySelector("#snapshot-comparison-metrics").innerHTML = comparisonMetrics.map(([label, value, formatter]) => `<div><span>${label}</span><strong>${value >= 0 ? "+" : ""}${formatter(value)}</strong></div>`).join("");
}

function renderDailyDelivery(campaign) {
  const rows = Object.entries(campaign.dailyDelivery || {}).flatMap(([source, days]) => Object.entries(days).map(([date, metrics]) => ({ source, date, ...metrics }))).sort((a, b) => b.date.localeCompare(a.date) || a.source.localeCompare(b.source));
  document.querySelector("#daily-delivery-section").hidden = rows.length === 0;
  document.querySelector("#daily-delivery-remove").innerHTML = Object.keys(campaign.dailyDelivery || {}).map(source => `<button class="text-button" type="button" data-remove-daily="${escapeHtml(source)}">Remove ${escapeHtml(source)} data</button>`).join("");
  document.querySelector("#daily-delivery-list").innerHTML = rows.slice(0, 14).map(row => `<div><span><strong>${escapeHtml(row.date)}</strong><small>${escapeHtml(row.source)}</small></span><span><strong>${Number.isFinite(row.spend) ? formatExactMoney(row.spend) : "—"}</strong><small>${Number.isFinite(row.impressions) ? `${formatCount(row.impressions)} impressions` : "No impressions"}${Number.isFinite(row.clicks) ? ` · ${formatCount(row.clicks)} clicks` : ""}</small></span></div>`).join("");
}

document.querySelector("#export-daily-delivery").addEventListener("click", () => {
  const campaign = campaigns[activeCampaignIndex];
  if (!campaign) return;
  const url = URL.createObjectURL(new Blob([exportDailyDeliveryCsv(campaign)], { type: "text/csv;charset=utf-8" }));
  const link = Object.assign(document.createElement("a"), { href: url, download: `${campaign.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-daily-delivery.csv` });
  link.click();
  URL.revokeObjectURL(url);
});

function renderSnapshotHistory(campaign) {
  const snapshots = campaignSnapshotHistory(campaign);
  document.querySelector("#export-snapshot-history").disabled = snapshots.length === 0;
  document.querySelector("#snapshot-history-list").innerHTML = snapshots.length ? snapshots.slice(0, 10).map(snapshot => `<div><span><strong>${escapeHtml(snapshot.date)}</strong><small>${escapeHtml(snapshot.source)}</small></span><span><strong>${Number.isFinite(snapshot.spend) ? formatExactMoney(snapshot.spend) : "—"}</strong><small>${Number.isFinite(snapshot.impressions) ? `${formatCount(snapshot.impressions)} impressions` : "Spend snapshot"}</small></span><button class="campaign-line-remove" type="button" data-remove-snapshot="${escapeHtml(snapshot.date)}|${escapeHtml(snapshot.source)}" aria-label="Remove ${escapeHtml(snapshot.date)} ${escapeHtml(snapshot.source)} report" title="Remove this report">✕</button></div>`).join("") : '<p class="history-empty">No dated report snapshots are available yet.</p>';
}

/** Web addresses in already-escaped text become a link that opens in a new tab. */
function linkify(html) {
  return html.replace(/https?:\/\/[^\s<"]+[^\s<".,;:)]/g, url => `<a href="${url}" target="_blank" rel="noopener">Open the download link ↗</a>`);
}
function showValidationResult(messages, type, exportIssues = messages) {
  validationResult.className = `validation-result ${type}`;
  validationResult.innerHTML = `<strong>${type === "error" ? "We found an issue" : "Validation complete"}</strong><ul>${messages.map(message => `<li>${linkify(escapeHtml(message))}</li>`).join("")}</ul>`;
  validationResult.hidden = false;
  currentValidationIssues = [...exportIssues];
  const exportButton = document.querySelector("#export-validation-issues");
  exportButton.hidden = currentValidationIssues.length === 0;
  exportButton.textContent = type === "error" ? "Download validation errors" : "Download validation warnings";
}

document.querySelector("#export-validation-issues").addEventListener("click", () => {
  if (!currentValidationIssues.length) return;
  const severity = validationResult.classList.contains("error") ? "error" : "warning";
  const name = selectedFile?.name || "report";
  const url = URL.createObjectURL(new Blob([exportValidationIssuesCsv(name, currentValidationIssues, severity)], { type: "text/csv;charset=utf-8" }));
  const link = Object.assign(document.createElement("a"), { href: url, download: `${name.replace(/\.[^.]+$/, "").replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-validation-${severity}s.csv` });
  link.click();
  URL.revokeObjectURL(url);
});

function resetImportForm() {
  fileInput.form?.reset();
  fileInput.value = "";
  selectedFile = null;
  document.querySelector("#file-name").textContent = "";
  filePreview.hidden = true;
  validationResult.hidden = true;
  document.querySelector("#import-preview").hidden = true;
  document.querySelector("#mapping-review").hidden = true;
  document.querySelector("#import-assignments").hidden = true;
  currentValidationIssues = [];
  document.querySelector("#export-validation-issues").hidden = true;
  validateButton.disabled = true;
  validateButton.textContent = "Validate report";
  confirmImportButton.disabled = true;
  pendingValidatedImport = null;
}

function campaignImportKey(campaign) {
  const identity = campaign.campaignId || campaign.name;
  return [campaign.client, identity, campaign.source].map(value => String(value ?? "").trim().toLowerCase()).join("::");
}

function recordImport(fileName, fingerprint, status, rowCount = 0, errors = [], campaignKeys = [], warnings = []) {
  importHistory = addImportRecord(importHistory, createImportRecord({ fileName, fingerprint, status, rowCount, errors, campaignKeys, warnings }));
  writeImportHistory(localStorage, importHistory);
  // A duplicate carries no campaigns of its own: it takes them from the import it repeats.
  const earlier = status === "Duplicate" ? importHistory.find(record => record.fingerprint === fingerprint && record.status !== "Duplicate" && record.campaignKeys?.length) : null;
  if (earlier) campaignKeys = earlier.campaignKeys;
  const dcm = campaignKeys.some(key => key.endsWith("::cm360"));
  const keys = new Set(campaignKeys.map(key => key.replace(/::cm360$/, "")));
  const touched = campaigns.filter(record => keys.has(campaignImportKey(record)));
  const failed = status === "Rejected";
  logUpload({ fileName, kind: dcm ? "dcm" : "report", status, clients: touched.map(record => record.client), campaigns: touched.map(campaignGroupName), detail: status === "Duplicate" ? "Same report as one already imported, so nothing changed" : failed ? errors[0] || "" : `${rowCount} line${rowCount === 1 ? "" : "s"}${warnings.some(warning => /automatically/i.test(warning)) ? " · from the watched folder" : ""}` });
  renderImportHistory();
  renderDataHealth();
}

function renderImportHistory() {
  const container = document.querySelector("#import-history");
  document.querySelector("#export-import-history").disabled = importHistory.length === 0;
  document.querySelector("#undo-last-import").disabled = !readImportRollback(localStorage);
  renderUndoButton();
  if (!importHistory.length) {
    container.innerHTML = '<p class="history-empty">No reports have been processed in this browser.</p>';
    return;
  }
  container.innerHTML = importHistory.slice(0, 3).map(record => {
    const date = new Date(record.importedAt);
    const statusClass = record.status.toLowerCase().replace(/\s+/g, "-");
    const imported = ["Imported", "Imported with warnings", "Partially imported"].includes(record.status);
    const detail = imported ? `${record.rowCount} row${record.rowCount === 1 ? "" : "s"}${record.warnings?.[0] ? ` · ${record.warnings[0]}` : ""}` : record.status === "Superseded" ? "Replaced by a corrected report" : record.status === "Reverted" ? record.warnings?.[0] || "Import was undone" : record.errors[0] || "No data changed";
    return `<div class="history-item"><span class="history-file">▤</span><span><strong>${escapeHtml(record.fileName)}</strong><small>${escapeHtml(detail)} · ${date.toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}</small></span><em class="history-status ${statusClass}">${record.status}</em></div>`;
  }).join("");
}

// --- A client's upload history: every file uploaded for the account, with the option to remove any of them ---
let lastClientDocuments = [];

function documentDetail(doc) {
  const when = doc.uploadedAt ? new Date(doc.uploadedAt).toLocaleString([], { dateStyle: "medium", timeStyle: "short" }) : "";
  const campaignsText = doc.campaigns.join(", ");
  if (doc.kind === "io-order") return [doc.order, Number.isFinite(doc.budget) ? formatExactMoney(doc.budget) : "", doc.startDate && doc.endDate ? `${doc.startDate} → ${doc.endDate}` : "", campaignsText, when && `applied ${when}`].filter(Boolean).join(" · ");
  const unit = doc.kind === "io-flights" ? "flight" : doc.kind === "daily" ? "line" : doc.kind === "line-items" ? "line" : "line";
  return [`${doc.lines} ${unit}${doc.lines === 1 ? "" : "s"}`, campaignsText, doc.source && doc.kind !== "report" ? doc.source : "", doc.dataAsOf ? `data through ${doc.dataAsOf}` : "", when && `uploaded ${when}`, doc.legacy ? "added before uploads were tracked" : ""].filter(Boolean).join(" · ");
}

// --- Client account view: the insertion order(s) behind each campaign, so budget and flight are easy to find ---
const IO_DATE = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
const IO_SHORT = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
const CALENDAR_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>';
const ioDate = value => value ? IO_DATE.format(new Date(`${value}T00:00:00Z`)) : "—";
const ioRange = (start, end) => start && end ? `${ioDate(start)} → ${ioDate(end)}` : "Dates not set";

function renderClientIo() {
  const panel = document.querySelector("#client-io");
  panel.hidden = !clientScope;
  if (!clientScope) return;
  const summary = buildClientIoSummary({ campaigns, totals: campaignTotals, client: clientScope });
  const withIo = summary.filter(item => item.hasIo).length;
  document.querySelector("#client-io-context").textContent = summary.length ? `${withIo} of ${summary.length} campaign${summary.length === 1 ? "" : "s"} paced on an insertion order · reports fill in spend and KPIs against these budgets and flights` : `No campaigns for ${clientScope} yet`;
  // One card per campaign: live ones first, then completed ones in the same grid, smaller.
  const shortRange = (start, end) => start && end ? `${IO_SHORT.format(new Date(`${start}T00:00:00Z`))} – ${IO_SHORT.format(new Date(`${end}T00:00:00Z`))}` : "Dates not set";
  const cardFor = item => {
    const records = campaigns.filter(record => record.client === clientScope && groupKey(record) === item.key && !isCampaignArchived(record));
    const metrics = computeMetrics(records, { spendView: selectedSource, totals: campaignTotals[item.key] || null });
    const done = item.status === "completed";
    const free = impressionPacing(records, campaignTotals[item.key], new Date());
    const budget = item.budget || metrics.budget || null;
    const spend = Number.isFinite(metrics.spend) ? metrics.spend : null;
    const delivered = records.some(record => record.deliveredRate) ? "Delivered" : "Spent";
    const plan = budget && item.startDate && item.endDate ? calculateSpendPacing({ budget, spend: spend || 0, startDate: item.startDate, endDate: item.endDate }) : null;
    const share = value => `${Math.max(0, Math.min(100, value / budget * 100)).toFixed(1)}%`;
    // Added value is tracked on impressions: delivered against the IO's goal, with the same 100% pacing marker.
    const freePlan = free && item.startDate && item.endDate ? calculateSpendPacing({ budget: free.goal, spend: free.impressions, startDate: item.startDate, endDate: item.endDate }) : null;
    const freeShare = value => `${Math.max(0, Math.min(100, value / free.goal * 100)).toFixed(1)}%`;
    const bar = free ? `<div class="io-progress"><div class="io-progress-label"><span><b>${escapeHtml(formatCount(free.impressions))}</b> impressions of ${escapeHtml(formatCount(free.goal))}</span>${done ? "" : `<b class="${paceClass(free.pacing)}">${escapeHtml(formatMetric("pacing", free.pacing))} pacing</b>`}</div><div class="io-bar ${done ? "" : paceClass(free.pacing)}" role="img" aria-label="${escapeHtml(`${formatCount(free.impressions)} impressions of ${formatCount(free.goal)}`)}"><span style="width:${freeShare(free.impressions)}"></span>${!done && freePlan ? `<i title="Where 100% pacing would be today" style="left:${freeShare(freePlan.expectedSpend)}"></i>` : ""}</div></div>`
      : budget && spend !== null ? `<div class="io-progress"><div class="io-progress-label"><span><b>${escapeHtml(formatMoney(spend))}</b> ${delivered.toLowerCase()} of ${escapeHtml(formatMoney(budget))}</span>${done ? "" : `<b class="${paceClass(metrics.pacing)}">${escapeHtml(formatMetric("pacing", metrics.pacing))} pacing</b>`}</div><div class="io-bar ${done ? "" : paceClass(metrics.pacing)}" role="img" aria-label="${escapeHtml(`${formatMoney(spend)} ${delivered.toLowerCase()} of ${formatMoney(budget)}`)}"><span style="width:${share(spend)}"></span>${!done && plan ? `<i title="Where 100% pacing would be today" style="left:${share(plan.expectedSpend)}"></i>` : ""}</div></div>` : "";
    const chips = [`<span class="io-chip io-chip-date">${CALENDAR_ICON}${escapeHtml(shortRange(item.startDate, item.endDate))}</span>`, records.length ? `<span class="io-chip">${records.length} line${records.length === 1 ? "" : "s"}</span>` : "", free ? '<span class="io-chip">Added value · $0</span>' : "", item.hasIo ? item.orders.map(order => `<span class="io-chip io-chip-order" title="${escapeHtml(`${order.fileName || ""}${order.appliedAt ? ` · applied ${ioDate(order.appliedAt.slice(0, 10))}` : ""}`)}">${escapeHtml(order.order || "IO")}</span>`).join("") : '<span class="io-chip io-chip-muted">No IO</span>', campaignTotals[item.key]?.edits ? '<span class="io-chip io-chip-edited">Edited by hand</span>' : ""].join("");
    const actions = `<div class="io-card-actions">${salesforceLink(item.key)}${item.hasIo ? `<button class="text-button" type="button" data-edit-io="${escapeHtml(item.key)}">Edit IO</button>` : ""}<button class="text-button" type="button" data-edit-campaign="${escapeHtml(item.key)}">Campaign</button></div>`;
    const details = item.hasIo && !done ? `<details class="io-more"><summary>${item.placements.length} line${item.placements.length === 1 ? "" : "s"} on this IO${item.orders.length > 1 ? ` · ${item.orders.length} orders` : ""}</summary>${item.orders.length > 1 ? `<ul class="io-orders">${item.orders.map(order => `<li><span><strong>${escapeHtml(order.order || "Order")}</strong><small>${escapeHtml(order.fileName || "")}</small></span><span class="io-order-figures">${Number.isFinite(order.budget) ? `<strong>${escapeHtml(formatExactMoney(order.budget))}</strong>` : ""}</span></li>`).join("")}</ul>` : ""}<ul class="io-lines">${item.placements.map(placement => `<li><span><strong>${escapeHtml(placement.name || placement.id)}</strong><small>${escapeHtml(shortRange(placement.startDate, placement.endDate))}${placement.flights > 1 ? ` · ${placement.flights} flights` : ""}</small></span><b>${Number.isFinite(placement.budget) ? escapeHtml(formatMoney(placement.budget)) : "—"}</b></li>`).join("")}</ul></details>` : "";
    const note = !item.hasIo && !done ? `<p class="io-empty">No insertion order yet. Pacing uses the budget and dates from the reports.</p>` : "";
    return `<article class="io-card${done ? " io-card-done" : ""}${item.hasIo ? "" : " no-io"}" data-io-key="${escapeHtml(item.key)}">
      <div class="io-card-top"><span class="io-status ${item.status}">${lineStatusLabel(item.status)}</span>${actions}</div>
      <h3 class="io-card-name" title="${escapeHtml(item.name)}">${escapeHtml(item.name)}</h3>
      <div class="io-chips">${chips}</div>
      ${bar}${note}${details}
    </article>`;
  };
  const active = summary.filter(item => item.status !== "completed");
  const done = summary.filter(item => item.status === "completed");
  document.querySelector("#client-io-list").innerHTML = summary.length ? [...active, ...done].map(cardFor).join("") : '<p class="history-empty">Upload an insertion order to see its budget and flight here.</p>';
  document.querySelector("#client-io-done").hidden = true;
}
document.querySelector("#client-io-upload").addEventListener("click", () => document.querySelector("#client-io-input").click());
// --- Edit IO: budget, flight, line budgets and monthly amounts, until the updated IO arrives ---
const ioEditDialog = document.querySelector("#io-edit-dialog");
let ioEditKey = null;
const monthsBetween = (from, to) => { const list = []; for (let month = from.slice(0, 7); month <= to.slice(0, 7) && list.length < 24; month = previousMonth(new Date(Date.UTC(Number(month.slice(0, 4)), Number(month.slice(5, 7)) + 1, 15)))) list.push(month); return list; };
function openIoEdit(key) {
  const entry = campaignTotals[key];
  if (!entry) return;
  ioEditKey = key;
  const name = lastCampaignGroups.find(group => group.key === key)?.name || buildClientIoSummary({ campaigns, totals: campaignTotals, client: clientScope }).find(item => item.key === key)?.name || "this campaign";
  document.querySelector("#io-edit-title").textContent = `Edit IO · ${name}`;
  const money = value => Number.isFinite(value) ? String(Math.round(value * 100) / 100) : "";
  document.querySelector("#io-edit-body").innerHTML = `<div class="settings-grid io-edit-campaign"><label>Total IO budget<input data-io-edit="budget" inputmode="decimal" value="${money(entry.budget)}" /></label><label>Flight start<input type="date" data-io-edit="startDate" value="${entry.startDate || ""}" /></label><label>Flight end<input type="date" data-io-edit="endDate" value="${entry.endDate || ""}" /></label></div>
    ${ioLines(entry).map(line => `<fieldset class="io-edit-line" data-io-line="${escapeHtml(line.key)}"><legend>${escapeHtml(line.name)}${line.edited ? " · edited" : ""}</legend><div class="settings-grid"><label>Line budget<input data-io-line-field="budget" inputmode="decimal" value="${money(line.budget)}" /></label><label>Start<input type="date" data-io-line-field="startDate" value="${line.startDate}" /></label><label>End<input type="date" data-io-line-field="endDate" value="${line.endDate}" /></label></div><details class="io-edit-months"${line.months ? "" : ""}><summary>Monthly amounts${line.months ? "" : " (none on this IO)"}</summary><div class="io-month-grid">${monthsBetween(line.startDate, line.endDate).map(month => `<label>${escapeHtml(monthLabel(month))}<input inputmode="decimal" data-io-month="${month}" value="${line.months && Number.isFinite(line.months[month]) ? money(line.months[month]) : ""}" placeholder="—" /></label>`).join("")}</div></details></fieldset>`).join("")}`;
  document.querySelector("#io-edit-reset").hidden = !entry.edits && !entry.datesOverride;
  document.querySelector("#io-edit-error").hidden = true;
  ioEditDialog.showModal();
}
document.querySelectorAll(".close-io-edit").forEach(button => button.addEventListener("click", () => ioEditDialog.close()));
document.querySelector("#io-edit-campaign").addEventListener("click", () => { ioEditDialog.close(); openCampaignEdit(ioEditKey); });
document.querySelector("#io-edit-reset").addEventListener("click", () => {
  campaignTotals = writeCampaignTotals(localStorage, setTotalsFlight(setTotalsEdits(campaignTotals, ioEditKey, null), ioEditKey, null, null));
  ioEditDialog.close();
  renderCampaigns(document.querySelector("#client-filter").value);
  showToast("Back to the IO", "Pacing and billing use the uploaded IO again.");
});
document.querySelector("#io-edit-form").addEventListener("submit", event => {
  event.preventDefault();
  const entry = campaignTotals[ioEditKey];
  if (!entry) return;
  const amount = input => { const text = input.value.trim().replace(/[$,\s]/g, ""); return text === "" ? null : Number(text); };
  const form = document.querySelector("#io-edit-body");
  const errors = [];
  // What the uploaded orders say, so only real changes are kept as edits.
  const original = setTotalsEdits({ [ioEditKey]: { orders: entry.orders } }, ioEditKey, null)[ioEditKey];
  const originalLines = new Map(ioLines(original).map(line => [line.key, line]));
  const budget = amount(form.querySelector('[data-io-edit="budget"]'));
  if (budget !== null && !(budget > 0)) errors.push("The total budget needs to be a number above 0.");
  const lines = {};
  for (const fieldset of form.querySelectorAll("[data-io-line]")) {
    const before = originalLines.get(fieldset.dataset.ioLine) || {};
    const lineBudget = amount(fieldset.querySelector('[data-io-line-field="budget"]'));
    const startDate = fieldset.querySelector('[data-io-line-field="startDate"]').value;
    const endDate = fieldset.querySelector('[data-io-line-field="endDate"]').value;
    if (lineBudget !== null && !Number.isFinite(lineBudget)) errors.push(`${fieldset.querySelector("legend").textContent}: the budget isn't a number.`);
    if (startDate && endDate && endDate < startDate) errors.push(`${fieldset.querySelector("legend").textContent}: the end is before the start.`);
    const months = {};
    for (const input of fieldset.querySelectorAll("[data-io-month]")) {
      const value = amount(input);
      if (value === null) continue;
      if (!Number.isFinite(value)) { errors.push(`${input.closest("label").textContent.trim()}: not a number.`); continue; }
      if (before.months?.[input.dataset.ioMonth] !== value) months[input.dataset.ioMonth] = value;
    }
    const change = {
      ...(lineBudget !== null && Math.abs(lineBudget - (before.budget || 0)) > 0.004 ? { budget: lineBudget } : {}),
      ...(startDate && startDate !== before.startDate ? { startDate } : {}),
      ...(endDate && endDate !== before.endDate ? { endDate } : {}),
      ...(Object.keys(months).length ? { months } : {})
    };
    if (Object.keys(change).length) lines[fieldset.dataset.ioLine] = change;
  }
  const error = document.querySelector("#io-edit-error");
  if (errors.length) { error.textContent = errors.join(" "); error.hidden = false; return; }
  const edits = { ...(budget !== null && Math.abs(budget - original.budget) > 0.004 ? { budget } : {}), lines };
  let next = setTotalsEdits(campaignTotals, ioEditKey, edits.budget !== undefined || Object.keys(lines).length ? edits : null);
  const startDate = form.querySelector('[data-io-edit="startDate"]').value;
  const endDate = form.querySelector('[data-io-edit="endDate"]').value;
  if (startDate !== (entry.startDate || "") || endDate !== (entry.endDate || "")) next = setTotalsFlight(next, ioEditKey, startDate !== original.startDate ? startDate : null, endDate !== original.endDate ? endDate : null);
  campaignTotals = writeCampaignTotals(localStorage, next);
  ioEditDialog.close();
  renderCampaigns(document.querySelector("#client-filter").value);
  showToast("IO updated", "Pacing and billing use your changes until the updated IO is uploaded.");
});

document.querySelector("#client-io").addEventListener("click", event => {
  const editIo = event.target.closest("[data-edit-io]");
  if (editIo) { event.preventDefault(); openIoEdit(editIo.dataset.editIo); return; }
  const edit = event.target.closest("[data-edit-campaign]");
  if (!edit) return;
  event.preventDefault();
  openCampaignEdit(edit.dataset.editCampaign);
});

let clientDocumentsAll = false;
function renderClientDocuments() {
  const panel = document.querySelector("#client-documents");
  panel.hidden = !clientScope;
  if (!clientScope) { lastClientDocuments = []; return; }
  lastClientDocuments = listClientDocuments({ campaigns, totals: campaignTotals, client: clientScope });
  // Everything else pulled in for the client: DCM and DSP files, folder imports, billing files and status docs.
  const history = clientFileHistory(uploadTrail, clientScope, { docs: lastClientDocuments, campaigns });
  const items = [...lastClientDocuments.map(doc => ({ doc, at: doc.uploadedAt || doc.dataAsOf || "" })), ...history.map(entry => ({ entry, at: entry.at || "" }))].sort((a, b) => b.at.localeCompare(a.at));
  const total = items.length;
  document.querySelector("#client-documents-context").textContent = total ? `${total} file${total === 1 ? "" : "s"} for ${clientScope}, uploaded and automatic · remove a report or IO that was added by mistake` : `Nothing has been uploaded for ${clientScope} yet`;
  const docRow = doc => `<div class="document-row"><span class="document-kind kind-${escapeHtml(doc.kind)}">${escapeHtml(DOCUMENT_KINDS[doc.kind] || doc.kind)}</span><span class="document-main"><strong>${escapeHtml(doc.fileName)}</strong><small>${escapeHtml(documentDetail(doc))}</small></span><button class="text-button destructive-text" type="button" data-remove-document="${escapeHtml(doc.id)}" aria-label="Remove ${escapeHtml(doc.fileName)}">Remove</button></div>`;
  const entryRow = entry => {
    const label = entry.kind === "delivery" ? "DCM or DSP report" : TRAIL_KINDS[entry.kind] || entry.kind;
    const when = entry.at ? new Date(entry.at).toLocaleString([], { dateStyle: "medium", timeStyle: "short" }) : "";
    const detail = [trailFailed(entry) ? entry.status : trailDuplicate(entry) ? "Already imported" : "", entry.campaigns.join(", "), trailDuplicate(entry) ? "" : entry.detail, entry.times > 1 ? `came in ${entry.times} times` : "", when && `${entry.automatic ? "imported" : "added"} ${when}`].filter(Boolean).join(" · ");
    return `<div class="document-row trail-row${trailFailed(entry) ? " failed" : trailDuplicate(entry) ? " duplicate" : ""}"><span class="document-kind kind-trail-${escapeHtml(entry.kind)}">${escapeHtml(label)}</span><span class="document-main"><strong>${escapeHtml(entry.fileName)}</strong><small>${escapeHtml(detail)}</small></span>${entry.automatic ? '<span class="document-auto" title="Imported on its own from a watched folder">Automatic</span>' : '<span class="document-auto muted">Record</span>'}</div>`;
  };
  const shown = clientDocumentsAll ? items : items.slice(0, 15);
  document.querySelector("#client-document-list").innerHTML = total
    ? `${shown.map(item => item.doc ? docRow(item.doc) : entryRow(item.entry)).join("")}${total > shown.length ? `<button class="text-button document-more" type="button" data-documents-all>Show all ${total} files</button>` : clientDocumentsAll && total > 15 ? '<button class="text-button document-more" type="button" data-documents-less>Show fewer</button>' : ""}`
    : '<p class="history-empty">Reports, DCM and DSP files, insertion orders, billing files and status docs for this client are listed here.</p>';
}

const DOCUMENT_REMOVAL_NOTES = {
  report: "Lines this report brought in are removed; lines that later reports updated go back to the previous report's numbers.",
  daily: "The days of delivery data from this file are removed.",
  "line-items": "The line items from this file are removed.",
  "io-order": "Pacing stops using this order's budget and flight.",
  "io-flights": "The flights saved from this order are removed."
};

/** Removes one uploaded document and the data it added for a client, with a restore point (Undo). */
function removeUploadedDocument(client, doc) {
  const feeds = doc.campaigns?.length ? `\n\nThis file feeds: ${doc.campaigns.join(", ")}.` : "";
  return applyRemoval(`removing ${doc.fileName} from ${client}`, `Remove “${doc.fileName}” and the data it added for ${client}?${feeds}\n\n${DOCUMENT_REMOVAL_NOTES[doc.kind] || ""}`, () => {
    const result = removeClientDocument({ campaigns, totals: campaignTotals, importHistory, client, document: doc });
    campaigns = result.campaigns;
    campaignTotals = writeCampaignTotals(localStorage, result.totals);
    importHistory = result.importHistory;
    writeImportHistory(localStorage, importHistory);
  });
}

document.querySelector("#client-document-list").addEventListener("click", event => {
  if (event.target.closest("[data-documents-all], [data-documents-less]")) { clientDocumentsAll = Boolean(event.target.closest("[data-documents-all]")); renderClientDocuments(); return; }
  const button = event.target.closest("[data-remove-document]");
  const doc = button ? lastClientDocuments.find(item => item.id === button.dataset.removeDocument) : null;
  if (doc) removeUploadedDocument(clientScope, doc);
});

// --- Upload trail: every file pulled in, kept day by day even after newer files replace its data ---
let uploadTrail = readUploadTrail(localStorage);
function logUpload(entry) {
  uploadTrail = addTrailEntry(uploadTrail, entry);
  try { writeUploadTrail(localStorage, uploadTrail); } catch { /* storage full: the trail is a record, never a blocker */ }
}
const trailDayLabel = day => {
  const today = todayLocal();
  const yesterday = new Date(Date.now() - 864e5);
  const label = new Date(`${day}T12:00:00`).toLocaleDateString([], { weekday: "long", month: "short", day: "numeric", year: day.slice(0, 4) === today.slice(0, 4) ? undefined : "numeric" });
  return day === today ? `Today · ${label}` : day === `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, "0")}-${String(yesterday.getDate()).padStart(2, "0")}` ? `Yesterday · ${label}` : label;
};

function renderUploadTrail() {
  if (!uploadTrail.length) {
    uploadTrail = seedUploadTrail(uploadTrail, { docs: listAllUploads({ campaigns, totals: campaignTotals, importHistory }), importHistory });
    if (uploadTrail.length) try { writeUploadTrail(localStorage, uploadTrail); } catch { /* shown either way */ }
  }
  const clients = [...new Set(uploadTrail.flatMap(entry => entry.clients))].sort((a, b) => a.localeCompare(b));
  if (sourcesFilter.client !== "all" && !clients.includes(sourcesFilter.client)) sourcesFilter.client = "all";
  const clientSelect = document.querySelector("#sources-client");
  clientSelect.innerHTML = `<option value="all">All clients</option>${clients.map(client => `<option value="${escapeHtml(client)}">${escapeHtml(client)}</option>`).join("")}`;
  clientSelect.value = sourcesFilter.client;
  const kindSelect = document.querySelector("#sources-kind");
  kindSelect.innerHTML = TRAIL_KIND_OPTIONS.map(item => `<option value="${item.id}">${escapeHtml(item.label)}</option>`).join("");
  if (!TRAIL_KIND_OPTIONS.some(item => item.id === sourcesFilter.kind)) sourcesFilter.kind = "all";
  kindSelect.value = sourcesFilter.kind;
  document.querySelector("#sources-group").value = "day";
  const filtered = filterTrail(uploadTrail, sourcesFilter);
  const days = groupTrailByDay(filtered);
  document.querySelector("#data-sources-context").textContent = uploadTrail.length
    ? `${uploadTrail.length} upload${uploadTrail.length === 1 ? "" : "s"} on record${filtered.length === uploadTrail.length ? "" : ` · showing ${filtered.length}`} · every file pulled in, day by day`
    : "Nothing has been uploaded yet";
  const time = at => new Date(at).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  const row = entry => `<div class="source-row trail-row${trailFailed(entry) ? " failed" : trailDuplicate(entry) ? " duplicate" : ""}"><span class="document-kind kind-trail-${escapeHtml(entry.kind)}">${escapeHtml(TRAIL_KINDS[entry.kind] || entry.kind)}</span><span class="document-main"><strong>${escapeHtml(entry.fileName)}</strong><small>${escapeHtml([trailFailed(entry) ? entry.status : trailDuplicate(entry) ? "Already imported" : "", entry.clients.join(", "), entry.campaigns.length && entry.campaigns.join(", ") !== entry.clients.join(", ") ? entry.campaigns.slice(0, 3).join(", ") + (entry.campaigns.length > 3 ? ` +${entry.campaigns.length - 3}` : "") : "", entry.detail, entry.backfilled ? "from before the trail started" : ""].filter(Boolean).join(" · "))}</small></span><span class="source-when">${escapeHtml(time(entry.at))}</span></div>`;
  document.querySelector("#data-sources-list").innerHTML = days.length
    ? days.map(day => `<section class="source-group" aria-label="${escapeHtml(trailDayLabel(day.day))}"><div class="source-group-head"><h3>${escapeHtml(trailDayLabel(day.day))}</h3><small>${day.imported} pulled in${day.duplicates ? ` · ${day.duplicates} already imported` : ""}${day.failed ? ` · ${day.failed} not imported` : ""}</small></div>${day.entries.map(row).join("")}</section>`).join("")
    : `<p class="history-empty">${uploadTrail.length ? "No uploads match these filters." : "Every report, DCM file, IO, billing file, status doc, and morning brief you pull in is listed here by day."}</p>`;
}

// --- Data sources: every uploaded report, by client or campaign, with when it was uploaded ---
const sourcesFilter = { client: "all", kind: "all", query: "", by: "day" };
let lastSourceDocs = [];
const uploadedText = doc => doc.uploadedAt ? new Date(doc.uploadedAt).toLocaleString([], { dateStyle: "medium", timeStyle: "short" }) : "Upload time not recorded";

function sourceDetail(doc) {
  const others = doc.campaigns;
  if (doc.kind === "io-order") return [doc.order, Number.isFinite(doc.budget) ? formatExactMoney(doc.budget) : "", doc.startDate && doc.endDate ? `${doc.startDate} → ${doc.endDate}` : "", others.join(", ")].filter(Boolean).join(" · ");
  const unit = doc.kind === "io-flights" ? "flight" : "line";
  return [`${doc.lines} ${unit}${doc.lines === 1 ? "" : "s"}`, others.join(", "), doc.source && doc.kind !== "report" ? doc.source : "", doc.dataAsOf ? `data through ${doc.dataAsOf}` : "", doc.legacy ? "added before uploads were tracked" : ""].filter(Boolean).join(" · ");
}

function renderDataSources() {
  if (sourcesFilter.by === "day") { renderUploadTrail(); return; }
  lastSourceDocs = listAllUploads({ campaigns, totals: campaignTotals, importHistory });
  const clients = [...new Set(lastSourceDocs.map(doc => doc.client))];
  if (sourcesFilter.client !== "all" && !clients.includes(sourcesFilter.client)) sourcesFilter.client = "all";
  const clientSelect = document.querySelector("#sources-client");
  clientSelect.innerHTML = `<option value="all">All clients</option>${clients.map(client => `<option value="${escapeHtml(client)}">${escapeHtml(client)}</option>`).join("")}`;
  clientSelect.value = sourcesFilter.client;
  const kindSelect = document.querySelector("#sources-kind");
  kindSelect.innerHTML = UPLOAD_KIND_OPTIONS.map(item => `<option value="${item.id}">${escapeHtml(item.label)}</option>`).join("");
  if (!UPLOAD_KIND_OPTIONS.some(item => item.id === sourcesFilter.kind)) sourcesFilter.kind = "all";
  kindSelect.value = sourcesFilter.kind;
  document.querySelector("#sources-group").value = sourcesFilter.by;
  const filtered = filterUploads(lastSourceDocs, sourcesFilter);
  const summary = summarizeUploads(lastSourceDocs);
  const filteredNote = filtered.length === lastSourceDocs.length ? "" : ` · showing ${filtered.length}`;
  document.querySelector("#data-sources-context").textContent = summary.total
    ? `${summary.total} upload${summary.total === 1 ? "" : "s"} across ${summary.clients} client${summary.clients === 1 ? "" : "s"}${summary.latest ? ` · last upload ${uploadedText({ uploadedAt: summary.latest })}` : ""}${filteredNote} · remove anything uploaded by mistake`
    : "Nothing has been uploaded yet";
  const groups = groupUploads(filtered, sourcesFilter.by);
  const row = doc => `<div class="source-row"><span class="document-kind kind-${escapeHtml(doc.kind)}">${escapeHtml(DOCUMENT_KINDS[doc.kind] || doc.kind)}</span><span class="document-main"><strong>${escapeHtml(doc.fileName)}</strong><small>${escapeHtml(sourceDetail(doc))}</small></span><span class="source-when${doc.uploadedAt ? "" : " unknown"}">${escapeHtml(uploadedText(doc))}</span><button class="text-button destructive-text" type="button" data-remove-source="${escapeHtml(`${doc.client}||${doc.id}`)}" aria-label="Remove ${escapeHtml(doc.fileName)} from ${escapeHtml(doc.client)}">Remove</button></div>`;
  document.querySelector("#data-sources-list").innerHTML = groups.length
    ? groups.map(group => `<section class="source-group" aria-label="${escapeHtml(group.label)}"><div class="source-group-head"><h3>${escapeHtml(group.label)}</h3><small>${sourcesFilter.by === "campaign" ? `${escapeHtml(group.client)} · ` : ""}${group.docs.length} upload${group.docs.length === 1 ? "" : "s"}</small></div>${group.docs.map(row).join("")}</section>`).join("")
    : `<p class="history-empty">${summary.total ? "No uploads match these filters." : "Reports, daily files, DSP line items, and insertion orders you upload are listed here."}</p>`;
}

function applySourcesView() {
  document.body.classList.toggle("sources-view", sourcesView);
  document.querySelector("#data-sources-page").hidden = !sourcesView;
  if (!sourcesView) return;
  document.querySelector("#greeting").textContent = "Data sources";
  document.querySelector("#page-subtitle").textContent = "Every file pulled into the dashboard, day by day, or what's behind each client and campaign now.";
  document.querySelector("#client-back").hidden = true;
  document.title = "Zeta | Data sources";
  renderDataSources();
}

function setSourcesView(on) {
  sourcesView = on;
  if (on) { clientScope = null; alertsView = false; pageView = null; }
  history.pushState({ view: on ? "sources" : null }, "", on ? "?view=sources" : location.pathname);
  renderCampaigns();
  window.scrollTo({ top: 0, behavior: "instant" });
}

// --- Alerts page: every active alert, what it is based on, and a way into the campaign behind it ---
const ALERT_TYPES = {
  over: { label: "Overpacing", explain: "The campaign has spent more than a straight-line pace says it should have by today. Left alone, it will run out of budget before the flight ends.", action: "Lower daily caps or bids, or confirm the budget on the IO is right." },
  under: { label: "Underpacing", explain: "The campaign has spent less than a straight-line pace says it should have by today. Left alone, it will not spend its full budget by the end of the flight.", action: "Raise caps or bids, widen targeting, or check that the line is live in the platform." },
  stale: { label: "Stale data", explain: "The newest report for this campaign is older than your stale-data limit, so the numbers here may be behind what the platform shows.", action: "Import a newer report for this campaign." },
  "missing-report": { label: "Overdue report", explain: "This campaign is set to receive a report on a schedule, and the next one has not arrived.", action: "Import the latest report, or change the expected report cadence in Edit campaign." },
  "no-budget": { label: "Budget needed", explain: "There is no budget for this line, so pacing cannot be worked out.", action: "Upload the insertion order, or enter a budget in the campaign details." },
  unmapped: { label: "Needs mapping", explain: "This line has no stable campaign ID, so the next report might not land on it.", action: "Add the source campaign ID in the campaign details." },
  source: { label: "Source discrepancy", explain: "1st-party and 3rd-party numbers for this line disagree by more than your limit.", action: "Compare the two reports and decide which spend to bill on." },
  kpi: { label: "KPI off target", explain: "The campaign's primary KPI is outside the target range by more than your tolerance.", action: "Review creative, targeting and placements for this line." },
  delivery: { label: "DCM gap", explain: "The line’s own report and DCM (CM360) disagree on impressions or clicks by more than your limit, over the same days.", action: "Check the tracking tags and the placements DCM counts for this line." },
  "kpi-decline": { label: "KPI declining", explain: "The primary KPI got worse between the last two reports by more than your limit.", action: "Check what changed between the two reports." }
};
const SEVERITY_LABEL = { critical: "Critical", warning: "Warning", info: "Info" };
const alertsFilter = { client: "all", severity: "all", type: "all", query: "" };
let alertsPageAlerts = [];

function renderAlertsPage() {
  const rows = filterCampaigns(campaigns, { client: "all", status: "all", owner: "all", channel: "all", query: "" });
  const all = unacknowledgedAlerts(evaluateAlerts(rows), acknowledgedAlertIds);
  const clients = [...new Set(all.map(alert => alert.campaign.client))].sort();
  if (alertsFilter.client !== "all" && !clients.includes(alertsFilter.client)) alertsFilter.client = "all";
  document.querySelector("#alerts-client").innerHTML = `<option value="all">All clients</option>${clients.map(client => `<option${client === alertsFilter.client ? " selected" : ""}>${escapeHtml(client)}</option>`).join("")}`;
  const types = [...new Set(all.map(alert => alert.type))];
  document.querySelector("#alerts-type").innerHTML = `<option value="all">All types</option>${types.map(type => `<option value="${type}"${type === alertsFilter.type ? " selected" : ""}>${escapeHtml(ALERT_TYPES[type]?.label || type)}</option>`).join("")}`;
  document.querySelector("#alerts-severity").value = alertsFilter.severity;
  const query = alertsFilter.query.trim().toLowerCase();
  const shown = all.filter(alert => (alertsFilter.client === "all" || alert.campaign.client === alertsFilter.client)
    && (alertsFilter.severity === "all" || alert.severity === alertsFilter.severity)
    && (alertsFilter.type === "all" || alert.type === alertsFilter.type)
    && (!query || [alert.title, alert.detail, alert.campaign.client, alert.campaign.name].some(text => String(text).toLowerCase().includes(query))));
  alertsPageAlerts = shown;
  const count = severity => all.filter(alert => alert.severity === severity).length;
  document.querySelector("#alerts-page-context").textContent = all.length ? `${all.length} active alert${all.length === 1 ? "" : "s"} across ${new Set(all.map(alert => groupKey(alert.campaign))).size} campaign${new Set(all.map(alert => groupKey(alert.campaign))).size === 1 ? "" : "s"} · thresholds come from Alert rules` : "No active alerts. Everything is within your rules.";
  document.querySelector("#alerts-page-summary").innerHTML = ["critical", "warning", "info"].map(severity => `<button type="button" class="alerts-summary-chip ${severity}${alertsFilter.severity === severity ? " active" : ""}" data-alert-severity="${severity}"><strong>${count(severity)}</strong><span>${SEVERITY_LABEL[severity]}</span></button>`).join("");
  document.querySelector("#alerts-page-export").disabled = shown.length === 0;
  document.querySelector("#alerts-page-list").innerHTML = shown.length ? shown.map((alert, position) => {
    const record = alert.campaign;
    const key = groupKey(record);
    const info = ALERT_TYPES[alert.type] || { label: alert.title, explain: "", action: "" };
    const metrics = computeMetrics(campaigns.filter(item => groupKey(item) === key && !isCampaignArchived(item)), { spendView: selectedSource, totals: campaignTotals[key] || null });
    const facts = [
      ["Campaign spend", Number.isFinite(metrics.spend) ? formatMoney(metrics.spend) : "—"],
      ["Campaign budget", Number.isFinite(metrics.budget) && metrics.budget > 0 ? formatMoney(metrics.budget) : "—"],
      ["Campaign pacing", Number.isFinite(metrics.pacing) ? `${metrics.pacing.toFixed(1)}%` : "—"],
      ["Line flight", record.startDate && record.endDate ? `${record.startDate} → ${record.endDate}` : "Not set"],
      ["Data through", record.dataAsOf || "—"]
    ];
    const line = recordLineLabel(record);
    return `<article class="alert-detail ${alert.severity}">
      <div class="alert-detail-head"><span class="alert-symbol ${alert.severity}">${alert.symbol}</span><div><p class="alert-detail-meta"><span class="severity-tag ${alert.severity}">${SEVERITY_LABEL[alert.severity]}</span>${escapeHtml(info.label)}</p><h3>${escapeHtml(alert.title)}</h3><p class="alert-detail-where">${escapeHtml(record.client)} · ${escapeHtml(campaignGroupName(record))}${line && line !== campaignGroupName(record) ? ` · ${escapeHtml(line)}` : ""}</p></div></div>
      <p class="alert-detail-reading"><strong>What it shows:</strong> ${escapeHtml(alert.detail)}</p>
      ${info.explain ? `<p class="alert-detail-explain">${escapeHtml(info.explain)}</p>` : ""}
      <dl class="alert-detail-facts">${facts.map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("")}</dl>
      ${info.action ? `<p class="alert-detail-action"><strong>Next step:</strong> ${escapeHtml(info.action)}</p>` : ""}
      <div class="alert-detail-buttons"><button class="primary-button" type="button" data-alert-open="${position}">Open campaign details</button><button class="secondary-button" type="button" data-alert-client="${escapeHtml(record.client)}">Go to ${escapeHtml(record.client)}</button><button class="text-button" type="button" data-alert-ack="${position}">Acknowledge</button></div>
    </article>`;
  }).join("") : `<p class="history-empty">${all.length ? "No alerts match these filters." : "No active alerts right now."}</p>`;
}

function applyAlertsView() {
  document.body.classList.toggle("alerts-view", alertsView);
  document.querySelector("#alerts-page").hidden = !alertsView;
  const link = document.querySelector("#nav-alerts");
  link.classList.toggle("active", alertsView);
  if (alertsView) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current");
  if (!alertsView) return;
  document.querySelector("#nav-overview").classList.remove("active");
  document.querySelector("#nav-overview").removeAttribute("aria-current");
  document.querySelector("#greeting").textContent = "Alerts";
  document.querySelector("#page-subtitle").textContent = "Read each alert in full, see what it is based on, and jump into the campaign.";
  document.querySelector("#client-back").hidden = true;
  document.title = "Zeta | Alerts";
  renderAlertsPage();
}

function setAlertsView(on) {
  alertsView = on;
  if (on) { clientScope = null; sourcesView = false; pageView = null; }
  history.pushState({ view: on ? "alerts" : null }, "", on ? "?view=alerts" : location.pathname);
  renderCampaigns();
  window.scrollTo({ top: 0, behavior: "instant" });
}

document.querySelector("#alerts-client").addEventListener("change", event => { alertsFilter.client = event.target.value; renderAlertsPage(); });
document.querySelector("#alerts-severity").addEventListener("change", event => { alertsFilter.severity = event.target.value; renderAlertsPage(); });
document.querySelector("#alerts-type").addEventListener("change", event => { alertsFilter.type = event.target.value; renderAlertsPage(); });
document.querySelector("#alerts-search").addEventListener("input", event => { alertsFilter.query = event.target.value; renderAlertsPage(); });
document.querySelector("#alerts-page-rules").addEventListener("click", openAlertRules);
document.querySelector("#alerts-page-export").addEventListener("click", () => {
  if (!alertsPageAlerts.length) return;
  const url = URL.createObjectURL(new Blob([exportAlertsCsv(alertsPageAlerts)], { type: "text/csv;charset=utf-8" }));
  const link = Object.assign(document.createElement("a"), { href: url, download: `zeta-alerts-${new Date().toISOString().slice(0, 10)}.csv` });
  link.click();
  URL.revokeObjectURL(url);
});
document.querySelector("#alerts-page").addEventListener("click", event => {
  const chip = event.target.closest("[data-alert-severity]");
  if (chip) { alertsFilter.severity = alertsFilter.severity === chip.dataset.alertSeverity ? "all" : chip.dataset.alertSeverity; renderAlertsPage(); return; }
  const open = event.target.closest("[data-alert-open]");
  if (open) { const alert = alertsPageAlerts[Number(open.dataset.alertOpen)]; if (alert) openCampaignDialog(campaigns.indexOf(alert.campaign), alert.id); return; }
  const client = event.target.closest("[data-alert-client]");
  if (client) { alertsView = false; setClientScope(client.dataset.alertClient); return; }
  const ack = event.target.closest("[data-alert-ack]");
  if (ack) {
    const alert = alertsPageAlerts[Number(ack.dataset.alertAck)];
    if (!alert) return;
    acknowledgedAlertIds = acknowledgeAlert(acknowledgedAlertIds, alert);
    writeAcknowledgedAlerts(localStorage, acknowledgedAlertIds);
    renderCampaigns(document.querySelector("#client-filter").value);
  }
});
document.querySelector("#alert-card").addEventListener("click", () => setAlertsView(true));
document.querySelector("#alert-card").addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setAlertsView(true); } });

// --- Client to-dos: the morning scan's checklist plus what the dashboard's own alerts say to do ---
const saveTodos = () => { todos = pruneTodos(todos); writeTodos(localStorage, todos); scheduleSnapshot(); };
const TAG_LABEL = { urgent: "Urgent", waiting: "Waiting", todo: "To-do", upcoming: "Upcoming", fyi: "FYI" };
const todoTag = item => item.tag && item.tag !== "todo" ? `<em class="todo-tag ${item.tag}">${TAG_LABEL[item.tag]}</em>` : "";

/** Takes in one parsed file: a brief replaces the last brief's open items; a plain checklist adds to the list. */
function takeInTodos(parsed) {
  if (!parsed.brief) {
    const result = mergeTodos(todos, parsed.items);
    todos = result.todos;
    return { added: result.added, updated: 0, removed: 0 };
  }
  const result = applyBrief(todos, parsed);
  todos = result.todos;
  briefLog = logItems(briefLog, parsed.items, parsed.brief.date || todayIso());
  saveBriefLog();
  if (!brief || parsed.brief.date >= brief.date) {
    brief = { ...parsed.brief, receivedAt: new Date().toISOString() };
    localStorage.setItem(BRIEF_KEY, JSON.stringify(brief));
  }
  return result;
}

// --- Morning brief on the overview: today's meetings, then one feed of open items you can narrow to a client ---
let briefFeedClient = "all";
let briefFeedExpanded = false;
const BRIEF_FEED_LIMIT = 6;
function renderMorningBrief() {
  try { renderBriefOwnerPicks(); } catch { /* still loading */ }
  const panel = document.querySelector("#morning-brief");
  // The overview always shows the brief, so adding to-dos is always one click away there.
  const show = !clientScope && !sourcesView && !alertsView && (pageView === "brief" || !pageView);
  panel.hidden = !show;
  if (!show) return;
  const today = todayIso();
  const open = sortTodos(todos.filter(isOpen));
  const stale = brief && brief.date < today;
  document.querySelector("#morning-brief-title").textContent = brief ? `Morning brief · ${new Date(`${brief.date}T00:00:00Z`).toLocaleDateString([], { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" })}` : "To-dos";
  document.querySelector("#morning-brief-context").innerHTML = brief ? `${escapeHtml(brief.sources || "Morning scan")}${brief.skipped ? ` · <span class="warning-text">${escapeHtml(brief.skipped)}</span>` : ""}${brief.slack ? ` · ${escapeHtml(brief.slack)}` : ""}${stale ? ' · <span class="warning-text">not today’s brief yet</span>' : ""}` : "Add a morning brief to see your day here";
  const calendar = stale ? [] : brief?.calendar || [];
  // Today's meetings as small cards: the time, the meeting, and a link to the invite. Past ones fade; the next one stands out.
  const now = new Date();
  const minutesNow = now.getHours() * 60 + now.getMinutes();
  const meetingMinutes = time => {
    const match = /^(\d{1,2})(?::(\d{2}))?\s*([ap])\.?m\.?/i.exec(String(time || "").trim());
    return match ? (Number(match[1]) % 12 + (/p/i.test(match[3]) ? 12 : 0)) * 60 + Number(match[2] || 0) : null;
  };
  const isToday = brief?.date === todayLocal();
  const nextIndex = isToday ? calendar.findIndex(entry => (meetingMinutes(entry.time) ?? -1) >= minutesNow - 10) : -1;
  document.querySelector("#morning-brief-calendar").innerHTML = calendar.length ? `<span class="brief-strip-label">Today</span><div class="meeting-cards">${calendar.map((entry, index) => {
    const start = meetingMinutes(entry.time);
    const past = isToday && start !== null && start < minutesNow - 10 && index !== nextIndex;
    const state = index === nextIndex ? " next" : past ? " past" : "";
    const body = `<b class="meeting-time">${escapeHtml(entry.time || "Today")}</b><span class="meeting-title" title="${escapeHtml(entry.title)}">${escapeHtml(entry.title)}</span>${entry.link ? '<span class="meeting-link">Open invite ↗</span>' : ""}`;
    return entry.link ? `<a class="meeting-card${state}" href="${escapeHtml(entry.link)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(`${entry.time} ${entry.title}, open the invite in Outlook`)}">${body}</a>` : `<div class="meeting-card${state}">${body}</div>`;
  }).join("")}</div>` : "";
  // The Daily brief page already lists every item by account, so the feed shows only on the overview.
  const feedShown = pageView !== "brief";
  for (const id of ["#morning-brief-filter", "#morning-brief-feed", "#morning-brief-more"]) document.querySelector(id).hidden = !feedShown;
  if (!feedShown) return;
  const counts = new Map();
  open.filter(ownedByBriefPick).forEach(item => counts.set(item.client, (counts.get(item.client) || 0) + 1));
  if (briefFeedClient !== "all" && !counts.has(briefFeedClient)) briefFeedClient = "all";
  const accounts = [...counts.keys()].sort((a, b) => (a === INTERNAL) - (b === INTERNAL) || a.localeCompare(b));
  document.querySelector("#morning-brief-filter").innerHTML = open.length ? [["all", "All", open.length], ...accounts.map(account => [account, account, counts.get(account)])].map(([value, label, count]) => `<button type="button" class="brief-chip" data-brief-client="${escapeHtml(value)}" aria-pressed="${briefFeedClient === value}">${escapeHtml(label)}<span>${count}</span></button>`).join("") : "";
  const items = open.filter(item => (briefFeedClient === "all" || item.client === briefFeedClient) && ownedByBriefPick(item));
  const shown = briefFeedExpanded ? items : items.slice(0, BRIEF_FEED_LIMIT);
  document.querySelector("#morning-brief-feed").innerHTML = shown.length ? shown.map(item => todoRowHtml(item, { showClient: briefFeedClient === "all" })).join("") : '<li class="brief-empty">Nothing open</li>';
  document.querySelector("#morning-brief-more").innerHTML = items.length > BRIEF_FEED_LIMIT ? `<button class="text-button" type="button" data-brief-more>${briefFeedExpanded ? "Show less" : `Show all ${items.length}`}</button>` : "";
}
// --- Team: each account's manager (the owner on its lines) and the distribution lists its email goes to ---
// var, not let: the first render can run before this line, and these must read as empty rather than throw.
var team = readTeam(localStorage);
var briefOwner = "all";
function briefSettings() { return { ...automation, teamLists: teamLists(team || { lists: {} }, trackedClients()) }; }
function clientOwner(client) { return accountOwner(campaigns.filter(record => record.client === client && !isCampaignArchived(record))); }
function teamOwners() { return [...new Set(trackedClients().map(clientOwner).filter(Boolean))].sort((a, b) => a.localeCompare(b)); }
/** A to-do shows for the picked manager when its account is theirs. Internal items show for everyone. */
function ownedByBriefPick(item) { return !briefOwner || briefOwner === "all" || item.client === INTERNAL || clientOwner(item.client) === briefOwner; }
function renderBriefOwnerPicks() {
  const owners = teamOwners();
  if (briefOwner !== "all" && !owners.includes(briefOwner)) briefOwner = "all";
  for (const select of document.querySelectorAll("[data-brief-owner]")) {
    select.closest("label").hidden = owners.length < 2;
    select.innerHTML = `<option value="all">Everyone</option>${owners.map(owner => `<option${owner === briefOwner ? " selected" : ""}>${escapeHtml(owner)}</option>`).join("")}`;
  }
}
document.addEventListener("change", event => {
  const select = event.target.closest("[data-brief-owner]");
  if (!select) return;
  briefOwner = select.value;
  renderMorningBrief();
  if (pageView === "brief") renderBriefPage();
});
/** Sets the manager on every line of an account, so the campaign filters and to-dos follow it. */
function setClientOwner(client, owner) {
  let changed = 0;
  campaigns = campaigns.map(record => record.client === client && (record.owner || "") !== owner ? (changed += 1, { ...record, owner }) : record);
  if (changed) saveCampaigns();
  return changed;
}
function renderTeamSettings() {
  const box = document.querySelector("#team-settings-rows");
  if (!box) return;
  const clients = trackedClients();
  document.querySelector("#team-owner-names").innerHTML = teamOwners().map(owner => `<option value="${escapeHtml(owner)}"></option>`).join("");
  const set = clients.filter(client => clientOwner(client)).length;
  const listed = teamLists(team, clients).length;
  document.querySelector("#team-settings-summary").textContent = clients.length ? `${set} of ${clients.length} accounts have a manager · ${listed} distribution list${listed === 1 ? "" : "s"} in the morning brief` : "Add campaigns first, then set who manages each account.";
  box.innerHTML = clients.map(client => `<div class="team-row"><b>${escapeHtml(client)}</b><input data-team-owner="${escapeHtml(client)}" value="${escapeHtml(clientOwner(client))}" list="team-owner-names" placeholder="Account manager" aria-label="Account manager for ${escapeHtml(client)}" autocomplete="off" /><input data-team-lists="${escapeHtml(client)}" value="${escapeHtml((team.lists[client] || []).join(", "))}" placeholder="DL-… distribution lists" aria-label="Distribution lists for ${escapeHtml(client)}" spellcheck="false" autocomplete="off" /></div>`).join("");
}
document.querySelector("#team-settings-rows")?.addEventListener("change", event => {
  const owner = event.target.closest("[data-team-owner]");
  if (owner) {
    setClientOwner(owner.dataset.teamOwner, owner.value.trim());
    refreshClientFilter();
    renderCampaigns(document.querySelector("#client-filter").value);
    renderMorningBrief();
  }
  const lists = event.target.closest("[data-team-lists]");
  if (lists) {
    const parsed = parseLists(lists.value);
    team = writeTeam(localStorage, { ...team, lists: { ...team.lists, [lists.dataset.teamLists]: parsed } });
    if (!parsed.length) delete team.lists[lists.dataset.teamLists];
    writeTeam(localStorage, team);
  }
  renderTeamSettings();
});
document.querySelector("#team-hub-file")?.addEventListener("change", async event => {
  const file = event.target.files?.[0];
  event.target.value = "";
  if (!file) return;
  try {
    const found = hubOwners(await file.text(), trackedClients());
    // A manager you already set wins over the hub's.
    const filled = found.filter(entry => !clientOwner(entry.client));
    for (const entry of filled) setClientOwner(entry.client, entry.owner);
    refreshClientFilter();
    renderCampaigns(document.querySelector("#client-filter").value);
    renderMorningBrief();
    renderTeamSettings();
    const missing = trackedClients().length - found.length;
    showToast("Managers added", `${filled.length} account${filled.length === 1 ? "" : "s"} filled from the Incremental Hub${found.length > filled.length ? `, ${found.length - filled.length} already set` : ""}${missing > 0 ? `. ${missing} didn't match a hub account by name; set those by hand.` : "."}`);
  } catch (error) {
    showToast("Couldn't read that file", error.message);
  }
});

const trackedClients = () => [...new Set(campaigns.filter(record => !isCampaignArchived(record)).map(record => record.client))].filter(client => client !== INTERNAL).sort((a, b) => a.localeCompare(b));

function renderClientTodos() {
  const panel = document.querySelector("#client-todos");
  panel.hidden = !clientScope;
  if (!clientScope) return;
  const mine = sortTodos(todos.filter(item => item.client === clientScope));
  const open = mine.filter(isOpen).length;
  const today = todayIso();
  document.querySelector("#client-todos-context").textContent = mine.length ? `${open} open${mine.length > open ? ` · ${mine.length - open} done (cleared after two weeks)` : ""}` : "Nothing yet. Add your morning scan, or type one below.";
  document.querySelector("#client-todo-list").innerHTML = mine.map(item => todoRowHtml(item)).join("");
  // The dashboard's own reasons to act on this client, read from its open alerts.
  const clientAlerts = unacknowledgedAlerts(evaluateAlerts(campaigns.filter(record => record.client === clientScope && !isCampaignArchived(record))), acknowledgedAlertIds);
  document.querySelector("#client-todo-auto").innerHTML = clientAlerts.length ? `<p class="client-section-label">From the dashboard</p><ul class="todo-auto-list">${clientAlerts.slice(0, 4).map(alert => `<li class="${alert.severity}"><span class="client-alert-dot"></span><span><b>${escapeHtml(ALERT_TYPES[alert.type]?.action || alert.title)}</b><small>${escapeHtml(ALERT_TYPES[alert.type]?.label || alert.title)} · ${escapeHtml(recordLineLabel(alert.campaign))} · ${escapeHtml(String(alert.detail).replace(/ · /g, ", "))}</small></span></li>`).join("")}</ul>${clientAlerts.length > 4 ? `<button class="text-button" type="button" data-todo-alerts>See all ${clientAlerts.length} alerts</button>` : ""}` : "";
}

document.querySelector("#todo-quick-add").addEventListener("submit", event => {
  event.preventDefault();
  const text = document.querySelector("#todo-quick-text").value.trim();
  if (!text || !clientScope) return;
  const due = document.querySelector("#todo-quick-due").value || null;
  todos = mergeTodos(todos, [{ client: clientScope, text, due, source: "Added by you", addedOn: todayIso() }]).todos;
  saveTodos();
  document.querySelector("#todo-quick-add").reset();
  renderCampaigns(document.querySelector("#client-filter").value);
});

const todoDialog = document.querySelector("#todo-dialog");
let todoParsed = { items: [], unknownClients: [] };
function previewTodos() {
  todoParsed = parseTodoFile(document.querySelector("#todo-text").value, { clients: trackedClients(), today: todayIso() });
  const accountCount = new Set(todoParsed.items.map(item => item.client)).size;
  const parts = todoParsed.brief ? [`Morning brief for ${shortDate(todoParsed.brief.date)}${todoParsed.brief.calendar.length ? ` · ${todoParsed.brief.calendar.length} meeting${todoParsed.brief.calendar.length === 1 ? "" : "s"}` : ""}`] : [];
  if (todoParsed.items.length) parts.push(`${todoParsed.items.length} item${todoParsed.items.length === 1 ? "" : "s"} across ${accountCount} account${accountCount === 1 ? "" : "s"}`);
  if (todoParsed.brief) parts.push("replaces the last brief’s open items");
  if (todoParsed.unknownClients.length) parts.push(`not on the dashboard yet: ${todoParsed.unknownClients.join(", ")} (shown with the brief)`);
  document.querySelector("#todo-preview").textContent = parts.length ? parts.join(" · ") : document.querySelector("#todo-text").value.trim() ? "Nothing found. Each account needs a \"## Account\" heading with \"- [ ] item\" lines under it." : "";
  document.querySelector("#todo-add").disabled = !todoParsed.items.length && !todoParsed.brief;
}
function openTodoDialog() {
  document.querySelector("#todo-text").value = "";
  previewTodos();
  todoDialog.showModal();
}
document.querySelector("#client-todo-import").addEventListener("click", openTodoDialog);
document.querySelector("#brief-add").addEventListener("click", openTodoDialog);
document.querySelector("#todo-text").addEventListener("input", previewTodos);
document.querySelector("#todo-file").addEventListener("change", async event => {
  const file = event.target.files[0];
  if (!file) return;
  document.querySelector("#todo-text").value = await file.text();
  event.target.value = "";
  previewTodos();
});
document.querySelector("#todo-copy-prompt").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(morningScanPrompt(trackedClients(), briefSettings()));
    showToast("Prompt copied", "Paste it into a scheduled ChatGPT task that can read your Outlook.");
  } catch {
    document.querySelector("#todo-text").value = morningScanPrompt(trackedClients(), briefSettings());
    previewTodos();
  }
});
document.querySelector("#todo-download-template").addEventListener("click", () => {
  const url = URL.createObjectURL(new Blob([todoTemplate(trackedClients(), todayIso())], { type: "text/markdown;charset=utf-8" }));
  const link = Object.assign(document.createElement("a"), { href: url, download: `northstar-todos-${todayIso()}.md` });
  link.click();
  URL.revokeObjectURL(url);
});
// --- Watched to-do folder: the morning scan saves a checklist there and the dashboard takes it in on its own ---
const FOLDER_KEY = "todo-folder";
const folderSupported = typeof window.showDirectoryPicker === "function" && typeof indexedDB !== "undefined";
let todoFolder = null;
let folderState = { lastChecked: null, lastAdded: 0, needsClick: false };

function renderFolderStatus() {
  const status = document.querySelector("#todo-folder-status");
  document.querySelector("#todo-folder-connect").textContent = todoFolder ? "Change folder…" : "Connect folder…";
  document.querySelector("#todo-folder-connect").disabled = !folderSupported;
  document.querySelector("#todo-folder-disconnect").hidden = !todoFolder;
  document.querySelector("#todo-folder-reconnect").hidden = !(todoFolder && folderState.needsClick);
  if (!folderSupported) { status.textContent = "Watching a folder needs Chrome or Edge. In this browser, paste or drop the file instead."; return; }
  if (pageView === "automation") renderAutomationPage();
  if (!todoFolder) return;
  status.textContent = folderState.needsClick
    ? `Watching “${todoFolder.name}”. Chrome needs one click this visit: use Check to-do folder next to Clients.`
    : `Watching “${todoFolder.name}”${folderState.lastChecked ? ` · checked ${folderState.lastChecked.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}${folderState.lastAdded ? ` · ${folderState.lastAdded} added` : ""}` : ""}.`;
}

/** Reads new files in the watched folder. `ask` is true only from a click, when Chrome may show its permission prompt. */
async function checkTodoFolder({ ask = false } = {}) {
  if (!todoFolder) return;
  let permission = await todoFolder.queryPermission({ mode: "read" });
  if (permission !== "granted" && ask) permission = await todoFolder.requestPermission({ mode: "read" });
  folderState.needsClick = permission !== "granted";
  if (folderState.needsClick) { renderFolderStatus(); return; }
  try {
    const result = await readTodoFolder(todoFolder, readProcessedFiles(localStorage), { clients: trackedClients(), today: todayIso() });
    localStorage.setItem(TODO_FILES_KEY, JSON.stringify(result.processed));
    const totals = result.files.reduce((sum, file) => { const taken = takeInTodos(file.parsed); return { added: sum.added + taken.added, changed: sum.changed + taken.added + taken.updated + taken.removed }; }, { added: 0, changed: 0 });
    folderState = { lastChecked: new Date(), lastAdded: totals.added, needsClick: false };
    for (const file of result.files) logUpload({ fileName: file.name, kind: "brief", detail: `${file.parsed.items?.length ?? 0} item${file.parsed.items?.length === 1 ? "" : "s"}` });
    if (result.filesRead) {
      saveTodos();
      renderCampaigns(document.querySelector("#client-filter").value);
      if (totals.changed) showToast(result.files.some(file => file.parsed.brief) ? "Morning brief updated" : "New to-dos", `${totals.added} new item${totals.added === 1 ? "" : "s"} from ${result.filesRead} file${result.filesRead === 1 ? "" : "s"} in “${todoFolder.name}”.`);
    }
  } catch (error) {
    folderState.needsClick = true;
  }
  renderFolderStatus();
}

document.querySelector("#todo-folder-connect").addEventListener("click", async () => {
  try {
    const handle = await window.showDirectoryPicker({ id: "northstar-todos", mode: "read" });
    todoFolder = handle;
    await saveFolderHandle(indexedDB, FOLDER_KEY, handle);
    // A newly chosen folder is read in full, even files with names seen in an earlier folder.
    localStorage.removeItem(TODO_FILES_KEY);
    await checkTodoFolder({ ask: true });
  } catch { /* the picker was closed */ }
  renderFolderStatus();
});
document.querySelector("#todo-folder-disconnect").addEventListener("click", async () => {
  todoFolder = null;
  await saveFolderHandle(indexedDB, FOLDER_KEY, null).catch(() => {});
  renderFolderStatus();
});
document.querySelector("#todo-folder-reconnect").addEventListener("click", () => checkTodoFolder({ ask: true }));
if (folderSupported) {
  loadFolderHandle(indexedDB, FOLDER_KEY).then(handle => {
    todoFolder = handle;
    renderFolderStatus();
    checkFolderAccessAlert().catch(() => {});
    return checkTodoFolder();
  }).then(() => writeDuePacks()).catch(() => renderFolderStatus());
  setInterval(() => { if (todoFolder && !folderState.needsClick && document.visibilityState === "visible") checkTodoFolder(); }, 5 * 60_000);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && todoFolder && !folderState.needsClick) checkTodoFolder(); });
} else renderFolderStatus();

document.querySelector("#todo-add").addEventListener("click", () => {
  const result = takeInTodos(todoParsed);
  saveTodos();
  todoDialog.close();
  renderCampaigns(document.querySelector("#client-filter").value);
  showToast(todoParsed.brief ? "Morning brief added" : "To-dos added", `${result.added} new${result.updated ? `, ${result.updated} updated` : ""}${result.removed ? `, ${result.removed} resolved since the last brief` : ""}.`);
});

// --- Daily brief and Automation pages ---
function setPageView(page) {
  pageView = PAGE_VIEWS.includes(page) ? page : null;
  clientScope = null;
  sourcesView = false;
  alertsView = false;
  history.pushState({ view: pageView }, "", pageView ? `?view=${pageView}` : location.pathname);
  renderCampaigns();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function applyPageView() {
  for (const page of PAGE_VIEWS) document.body.classList.toggle(`${page}-view`, pageView === page);
  document.querySelector("#brief-page").hidden = pageView !== "brief";
  document.querySelector("#automation-page").hidden = pageView !== "automation";
  document.querySelector("#review-page").hidden = pageView !== "review";
  document.querySelector("#billing-page").hidden = pageView !== "billing";
  document.querySelector("#settings-page").hidden = pageView !== "settings";
  document.querySelector("#status-page").hidden = pageView !== "status";
  if (!pageView) return;
  document.querySelector("#client-back").hidden = true;
  const titles = { brief: "Daily brief", automation: "Automation", review: "Report review", billing: "Billing", status: "Weekly status", settings: "Settings" };
  const subtitles = { brief: "Your morning brief and every client's to-dos in one place.", automation: "Set up the morning brief and report uploads, step by step.", review: "Reports the automation held for you, and imports that need a look.", billing: "Monthly billing for each client, filled from DCM and DSP.", status: "Each Monday’s team status doc, drafted from the week’s numbers and your briefs.", settings: "Every setting and workspace tool in one place." };
  document.querySelector("#greeting").textContent = titles[pageView];
  document.querySelector("#page-subtitle").textContent = subtitles[pageView];
  document.title = `Zeta | ${titles[pageView]}`;
  if (pageView === "brief") renderBriefPage();
  else if (pageView === "billing") renderBillingPage();
  else if (pageView === "status") renderStatusPage();
  else if (pageView === "settings") renderSettingsPage();
  else if (pageView === "automation") { renderAutomationPage(); renderReportAutomation(); renderPromptBuilder(); }
  else renderReportAutomation();
}

/** One to-do row with its checkbox, tag, due date, source, link, and remove button. */
/** A to-do's link text: the Jira key, "Email" for an Outlook message, or "Open link". */
function linkLabel(link) {
  const ticket = /browse\/([A-Z]+-\d+)/.exec(link)?.[1];
  if (ticket) return ticket;
  if (/outlook\.(office|office365|live)\.com|outlook\.com\/(mail|owa)/i.test(link)) return "Email";
  return "Open link";
}

function todoRowHtml(item, { showClient = false } = {}) {
  const today = todayIso();
  const meta = [
    showClient ? escapeHtml(item.client) : "",
    item.due ? `<span class="${!item.done && item.due < today ? "overdue" : ""}">Due ${escapeHtml(longDate(item.due))}</span>` : "",
    item.source ? escapeHtml(item.source) : "",
    item.link ? `<a href="${escapeHtml(item.link)}" target="_blank" rel="noopener">${escapeHtml(linkLabel(item.link))} ↗</a>` : "",
    item.origin === "brief" && item.briefDate ? `brief ${escapeHtml(shortDate(item.briefDate))}` : item.addedOn ? `added ${escapeHtml(shortDate(item.addedOn))}` : ""
  ].filter(Boolean).join(" · ");
  return `<li class="${item.done ? "done" : ""}${item.tag === "fyi" ? " fyi" : ""}"><label><input type="checkbox" data-todo-done="${escapeHtml(item.id)}"${item.done ? " checked" : ""} /><span>${todoTag(item)}${escapeHtml(item.text)}</span></label><small>${meta}</small><button class="todo-remove" type="button" data-todo-remove="${escapeHtml(item.id)}" aria-label="Remove ${escapeHtml(item.text)}" title="Remove">✕</button></li>`;
}

function renderBriefPage() {
  const showAll = document.querySelector("#brief-filter").value === "all";
  renderBriefOwnerPicks();
  const visible = todos.filter(item => (showAll || !item.done) && ownedByBriefPick(item));
  const clients = trackedClients();
  const accounts = [...clients, INTERNAL, ...[...new Set(todos.filter(item => item.tracked === false).map(item => item.client))].sort()];
  const groups = accounts.map(account => ({ account, items: sortTodos(visible.filter(item => item.client === account)) })).filter(group => group.items.length);
  const open = todos.filter(isOpen).length;
  document.querySelector("#brief-page-context").textContent = `${open} open across ${new Set(todos.filter(isOpen).map(item => item.client)).size} account${new Set(todos.filter(isOpen).map(item => item.client)).size === 1 ? "" : "s"} · most urgent first`;
  const select = document.querySelector("#brief-quick-client");
  const chosen = select.value;
  select.innerHTML = [...clients, INTERNAL].map(client => `<option${client === chosen ? " selected" : ""}>${escapeHtml(client)}</option>`).join("");
  document.querySelector("#brief-groups").innerHTML = groups.length ? groups.map(group => {
    const tracked = clients.includes(group.account);
    return `<div class="brief-group"><div class="brief-group-head"><h3>${escapeHtml(group.account)}</h3>${tracked ? `<a class="text-button" href="?client=${encodeURIComponent(group.account)}" data-client-link="${escapeHtml(group.account)}">Open client ›</a>` : group.account === INTERNAL ? "" : '<small>Not on the dashboard yet</small>'}</div><ul class="todo-list">${group.items.map(item => todoRowHtml(item)).join("")}</ul></div>`;
  }).join("") : `<p class="history-empty">No to-dos yet. Set up the morning brief on the <a href="?view=automation" data-page-view="automation">Automation</a> page, or add one above.</p>`;
}

// Checking, removing, and adding work the same on the client panel and the Daily brief page.
for (const container of ["#client-todos", "#brief-page", "#morning-brief"]) {
  document.querySelector(container).addEventListener("change", event => {
    const box = event.target.closest("[data-todo-done]");
    if (!box) return;
    todos = setTodoDone(todos, box.dataset.todoDone, box.checked);
    const checked = todos.find(item => item.id === box.dataset.todoDone);
    if (checked?.done) { briefLog = logItems(briefLog, [checked], todayIso()); saveBriefLog(); }
    saveTodos();
    renderCampaigns(document.querySelector("#client-filter").value);
  });
  document.querySelector(container).addEventListener("click", event => {
    const remove = event.target.closest("[data-todo-remove]");
    if (remove) { todos = todos.filter(item => item.id !== remove.dataset.todoRemove); saveTodos(); renderCampaigns(document.querySelector("#client-filter").value); return; }
    if (event.target.closest("[data-todo-alerts]")) { alertsFilter.client = clientScope; setAlertsView(true); return; }
    const chip = event.target.closest("[data-brief-client]");
    if (chip) { briefFeedClient = chip.dataset.briefClient; briefFeedExpanded = false; renderMorningBrief(); return; }
    if (event.target.closest("[data-brief-more]")) { briefFeedExpanded = !briefFeedExpanded; renderMorningBrief(); return; }
    const page = event.target.closest("[data-page-view]");
    if (page) { event.preventDefault(); setPageView(page.dataset.pageView); return; }
    const client = event.target.closest("[data-client-link]");
    if (client) { event.preventDefault(); setClientScope(client.dataset.clientLink); }
  });
}
document.querySelector("#brief-filter").addEventListener("change", renderBriefPage);
document.querySelector("#brief-quick-add").addEventListener("submit", event => {
  event.preventDefault();
  const text = document.querySelector("#brief-quick-text").value.trim();
  const client = document.querySelector("#brief-quick-client").value;
  if (!text || !client) return;
  todos = mergeTodos(todos, [{ client, text, due: document.querySelector("#brief-quick-due").value || null, source: "Added by you", addedOn: todayIso() }]).todos;
  saveTodos();
  document.querySelector("#brief-quick-text").value = "";
  document.querySelector("#brief-quick-due").value = "";
  renderCampaigns();
});

// --- Automation setup guide ---
let automation = readAutomationSettings(localStorage);
const saveAutomation = () => localStorage.setItem(AUTOMATION_KEY, JSON.stringify(automation));
const AUTOMATION_FIELDS = { "#auto-slack-id": "slackId", "#auto-name": "name", "#auto-email": "email", "#auto-jira-user": "jiraUser", "#auto-jira-site": "jiraSite", "#auto-timezone": "timezone", "#auto-run-time": "runTime", "#auto-folder": "folder", "#auto-extra": "extraAccounts" };
if (!automation.timezone) automation.timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
for (const [selector, field] of Object.entries(AUTOMATION_FIELDS)) document.querySelector(selector).value = automation[field] ?? "";
document.querySelector("#auto-slack").checked = Boolean(automation.slack);
const currentPrompt = () => morningScanPrompt(trackedClients(), briefSettings());

function stepStatus(id, state, label) {
  ensureAutomationNav();
  const badge = document.querySelector(`#step-${id}-status`);
  badge.className = `step-status ${state}`;
  badge.textContent = label || { done: "✓", todo: "", warn: "!" }[state];
  badge.closest(".automation-step").classList.toggle("is-done", state === "done");
  queueAutomationNavRefresh();
}

// --- The Automation page as a guided flow: each topic folds open, and its steps go one at a time ---
// State lives on the page's elements (not in variables), because statuses are set before this part of the file runs.
function automationOpenKey() { return "northstar-automation-open"; }
function automationTopics() { return [...document.querySelectorAll("#automation-page .automation-topic")]; }
function savedTopicState() {
  try { return JSON.parse(localStorage.getItem(automationOpenKey())) || null; } catch { return null; }
}
function ensureAutomationNav() {
  const page = document.querySelector("#automation-page");
  if (page.dataset.navBuilt) return;
  page.dataset.navBuilt = "1";
  for (const heading of [...page.querySelectorAll(":scope > .automation-heading")]) {
    const parts = [];
    for (let next = heading.nextElementSibling; next && !next.matches(".automation-heading"); next = next.nextElementSibling) parts.push(next);
    const topic = document.createElement("details");
    topic.className = "automation-topic";
    topic.dataset.topic = heading.id || heading.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const summary = document.createElement("summary");
    summary.innerHTML = '<span class="topic-title"></span><span class="topic-progress"></span>';
    heading.before(topic);
    summary.querySelector(".topic-title").append(heading);
    if (heading.dataset.summary) summary.querySelector(".topic-title").insertAdjacentHTML("beforeend", `<small>${escapeHtml(heading.dataset.summary)}</small>`);
    const body = document.createElement("div");
    body.className = "topic-body";
    body.append(...parts);
    topic.append(summary, body);
    const steps = [...body.querySelectorAll(".automation-step")];
    steps.forEach((step, index) => {
      const head = step.querySelector(":scope > .step-head");
      const content = document.createElement("div");
      content.className = "step-body";
      content.id = `step-body-${step.dataset.step}`;
      content.append(...[...step.children].filter(child => child !== head));
      const last = index === steps.length - 1;
      content.insertAdjacentHTML("beforeend", `<div class="step-nav">${index ? '<button class="text-button" type="button" data-step-move="-1">‹ Back</button>' : "<span></span>"}<button class="secondary-button" type="button" data-step-move="1">${last ? "Done with this topic" : "Next step ›"}</button></div>`);
      step.append(content);
      Object.assign(head, { tabIndex: 0 });
      head.setAttribute("role", "button");
      head.setAttribute("aria-controls", content.id);
      head.setAttribute("aria-expanded", "false");
    });
    topic.addEventListener("toggle", () => {
      if (page.dataset.navRestoring) return;
      const state = Object.fromEntries(automationTopics().map(item => [item.dataset.topic, item.open]));
      try { localStorage.setItem(automationOpenKey(), JSON.stringify(state)); } catch { /* the page opens as before next visit */ }
    });
  }
  // Topics open the way you left them; the first time, only the first one with steps left is open.
  const saved = savedTopicState();
  page.dataset.navRestoring = "1";
  automationTopics().forEach(topic => { topic.open = saved ? Boolean(saved[topic.dataset.topic]) : false; });
  delete page.dataset.navRestoring;
  page.dataset.topicsFromSave = saved ? "1" : "";
  page.addEventListener("click", event => {
    const move = event.target.closest("[data-step-move]");
    if (move) { moveAutomationStep(move.closest(".automation-step"), Number(move.dataset.stepMove)); return; }
    const head = event.target.closest(".automation-step > .step-head");
    if (head && !event.target.closest("a, button, input, select")) toggleAutomationStep(head.closest(".automation-step"));
  });
  page.addEventListener("keydown", event => {
    const head = event.target.closest(".automation-step > .step-head");
    if (head && event.target === head && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); toggleAutomationStep(head.closest(".automation-step")); }
  });
}
function openAutomationStep(step, { focus = false } = {}) {
  const topic = step.closest(".automation-topic");
  for (const other of topic.querySelectorAll(".automation-step")) {
    other.classList.toggle("open", other === step);
    other.querySelector(":scope > .step-head").setAttribute("aria-expanded", String(other === step));
  }
  if (focus) {
    const head = step.querySelector(":scope > .step-head");
    head.focus({ preventScroll: true });
    head.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
}
function toggleAutomationStep(step) {
  const topic = step.closest(".automation-topic");
  topic.dataset.chosen = "1";
  if (step.classList.contains("open")) {
    step.classList.remove("open");
    step.querySelector(":scope > .step-head").setAttribute("aria-expanded", "false");
  } else openAutomationStep(step);
}
function moveAutomationStep(step, direction) {
  const topic = step.closest(".automation-topic");
  topic.dataset.chosen = "1";
  const steps = [...topic.querySelectorAll(".automation-step")];
  const target = steps[steps.indexOf(step) + direction];
  if (target) { openAutomationStep(target, { focus: true }); return; }
  // Past the last step: fold this topic and open the next one (wrapping around) that still has steps to do.
  topic.open = false;
  const topics = automationTopics();
  const position = topics.indexOf(topic);
  const next = [...topics.slice(position + 1), ...topics.slice(0, position)].find(item => !item.classList.contains("complete")) || null;
  if (next) {
    next.open = true;
    const current = next.querySelector(".automation-step.open") || next.querySelector(".automation-step:not(.is-done)") || next.querySelector(".automation-step");
    if (current) openAutomationStep(current, { focus: true });
  }
}
function queueAutomationNavRefresh() {
  const page = document.querySelector("#automation-page");
  if (page.dataset.refreshQueued) return;
  page.dataset.refreshQueued = "1";
  requestAnimationFrame(() => { delete page.dataset.refreshQueued; refreshAutomationNav(); });
}
function refreshAutomationNav() {
  const page = document.querySelector("#automation-page");
  const topics = automationTopics();
  for (const topic of topics) {
    const steps = [...topic.querySelectorAll(".automation-step")];
    const done = steps.filter(step => step.classList.contains("is-done")).length;
    topic.classList.toggle("complete", done === steps.length);
    topic.querySelector(".topic-progress").innerHTML = done === steps.length ? '<span class="topic-done">✓ All set</span>' : `${done} of ${steps.length} done`;
    // Until you pick a step yourself, the topic opens on the first one that isn't done.
    if (!topic.dataset.chosen) openAutomationStep(steps.find(step => !step.classList.contains("is-done")) || steps[0]);
  }
  // The bar at the top counts every step in every topic.
  const allSteps = [...page.querySelectorAll(".automation-step")];
  const allDone = allSteps.filter(step => step.classList.contains("is-done")).length;
  const setUp = topics.filter(topic => topic.classList.contains("complete")).length;
  document.querySelector("#automation-progress").innerHTML = allSteps.length ? `<div class="progress-track"><span style="width:${allDone / allSteps.length * 100}%"></span></div><span>${allDone} of ${allSteps.length} steps done · ${setUp} of ${topics.length} topics set up</span>` : "";
  if (!page.dataset.topicsFromSave && !page.dataset.firstTopicOpened && topics.length) {
    page.dataset.firstTopicOpened = "1";
    page.dataset.navRestoring = "1";
    const first = topics.find(topic => !topic.classList.contains("complete")) || topics[0];
    first.open = true;
    delete page.dataset.navRestoring;
  }
}

// --- Folder access: Chrome asks again for each connected folder after a restart; one button re-approves them all ---
/** Every folder the dashboard reads, with the access it needs (the morning brief folder also gets packs written to it). */
function connectedFolders() {
  try {
    return [[todoFolder, "Morning brief", "readwrite", null], [reportFolder, "Report uploads", "read", ""], [dcmFolder, "DCM and DSP emails", "read", DCM_PREFIX], [downloadsFolder, "Downloads", "read", DL_PREFIX]].filter(([handle]) => handle).map(([handle, label, mode, prefix]) => ({ prefix, handle, label, mode }));
  } catch {
    return []; // still loading
  }
}
/**
 * The banner across the top of every page when the dashboard can't reach a connected folder: Chrome wants your OK again
 * (usually after a restart) or the folder couldn't be read. Until then nothing new imports, so it says so, and the tab
 * title gets a warning mark you can see from another tab.
 */
async function checkFolderAccessAlert() {
  const banner = document.querySelector("#folder-alert");
  if (!banner) return;
  const folders = connectedFolders();
  const states = await Promise.all(folders.map(folder => folder.handle.queryPermission({ mode: folder.mode }).catch(() => "prompt")));
  let lastChecks = {};
  try { lastChecks = reportState.folders || {}; } catch { /* still loading */ }
  const blocked = folders.filter((folder, index) => states[index] !== "granted");
  const broken = folders.filter((folder, index) => states[index] === "granted" && folder.prefix !== null && lastChecks[folder.prefix]?.error);
  let stale = null;
  try { stale = staleSince(DCM_PREFIX); } catch { /* still loading */ }
  const show = blocked.length + broken.length > 0 || Boolean(stale);
  banner.hidden = !show;
  document.body.classList.toggle("folder-alert-open", show);
  if (show) {
    const names = list => list.map(folder => folder.label).join(", ");
    const what = [...new Set([...blocked, ...broken].map(folder => folder.label === "Morning brief" ? "the morning brief" : "new reports"))].join(" and ");
    if (!blocked.length && !broken.length) {
      // The folders read fine, but nothing new has landed in the DCM and DSP folder for days.
      document.querySelector("#folder-alert-title").textContent = `No new DCM or DSP files since ${shortDay(stale)}.`;
      document.querySelector("#folder-alert-detail").textContent = " The folder reads fine, so the emails or the Power Automate flow that saves them have likely stopped. Check the flow’s run history.";
      document.querySelector("#folder-alert-approve").textContent = "Check again";
      document.querySelector("#folder-alert-approve").dataset.mode = "";
    } else {
      document.querySelector("#folder-alert-title").textContent = blocked.length ? `The dashboard can’t reach ${blocked.length === 1 ? "a folder" : `${blocked.length} folders`}: ${names(blocked)}.` : `Couldn’t read ${names(broken)}.`;
      document.querySelector("#folder-alert-detail").textContent = ` ${blocked.length ? "Chrome needs your OK again, usually after a restart." : "OneDrive may be offline or the folder moved."} Until then ${what} won’t come in.`;
      // A folder whose saved link finds nothing needs picking again; trying again only repeats the same miss.
      const missing = !blocked.length && broken.find(folder => lastChecks[folder.prefix]?.missing);
      // Picked fresh and still not listed: Chrome gives up on the whole folder when one thing inside it is broken.
      const listing = missing && lastChecks[missing.prefix]?.listing;
      if (missing) document.querySelector("#folder-alert-detail").textContent = listing ? ` Chrome can’t list what’s inside “${missing.handle.name}”, usually because one library or folder in it is broken in OneDrive. Pick the folder inside it that holds your reports. Until then ${what} won’t come in.` : ` OneDrive may have re-created or moved “${missing.handle.name}” when it reconnected, so the dashboard needs you to pick it again. Until then ${what} won’t come in.`;
      const button = document.querySelector("#folder-alert-approve");
      button.textContent = blocked.length ? `Allow ${blocked.length === 1 ? "folder" : "folders"}` : listing ? "Pick a folder inside it" : missing ? "Pick it again" : "Try again";
      button.dataset.mode = missing ? "repick" : "";
      button.dataset.prefix = missing ? missing.prefix : "";
    }
  }
  const title = document.title.replace(/^⚠ /, "");
  document.title = show ? `⚠ ${title}` : title;
}
document.querySelector("#folder-alert-approve")?.addEventListener("click", async event => {
  if (event.currentTarget.dataset.mode === "repick") {
    // The folder picker has to open from this click, so it's the same as the folder's own Connect button.
    document.querySelector(repickButtonFor(event.currentTarget.dataset.prefix))?.click();
    return;
  }
  await approveAllFolders().catch(() => {});
  checkFolderAccessAlert().catch(() => {});
});
// Chrome can take a folder's access away at any time (a restart, a new day), so look again every minute and on return.
setInterval(() => checkFolderAccessAlert().catch(() => {}), 60_000);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") checkFolderAccessAlert().catch(() => {}); });

/**
 * The newest file in the DCM and DSP folder when it's more than 3 days old. Those emails come in daily, so a quiet
 * folder usually means the flow that saves them (Power Automate) stopped, even while the folder itself reads fine.
 */
function staleSince(prefix) {
  const last = prefix === DCM_PREFIX ? reportState.folders?.[prefix] : null;
  if (!last || last.error || !last.newest || Date.now() - last.newest < 3 * 86_400_000) return null;
  return new Date(last.newest);
}
function shortDay(date) { return date.toLocaleDateString([], { month: "short", day: "numeric" }); }
/** When each watched folder was last picked, kept across reloads, so a fresh pick that still fails gets a different fix. */
const FOLDER_PICKED_KEY = "northstar-folder-picked-at";
function notePicked(prefix) {
  try { localStorage.setItem(FOLDER_PICKED_KEY, JSON.stringify({ ...JSON.parse(localStorage.getItem(FOLDER_PICKED_KEY) || "{}"), [prefix]: Date.now() })); } catch { /* the message just stays general */ }
}
function pickedRecently(prefix) {
  try { return Date.now() - (JSON.parse(localStorage.getItem(FOLDER_PICKED_KEY) || "{}")[prefix] || 0) < 24 * 3_600_000; } catch { return false; }
}
/** The button that picks a watched folder again, for one whose saved link no longer finds it. */
function repickButtonFor(prefix) {
  return { "": "#report-connect-button", [DCM_PREFIX]: "#dcm-connect-button", [DL_PREFIX]: "#downloads-connect-button" }[prefix] || null;
}
/** "allowed · checked 9:05 AM, 2 new" or the error the last check hit. */
function folderCheckText(prefix) {
  const last = prefix === null ? null : reportState.folders[prefix];
  if (!last) return "allowed";
  const when = new Date(last.checkedAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  const skipped = last.skipped?.length ? ` · skipped ${last.skipped.length} item${last.skipped.length === 1 ? "" : "s"} OneDrive hasn’t synced (${last.skipped.slice(0, 2).map(path => `“${path}”`).join(", ")}${last.skipped.length > 2 ? "…" : ""})` : "";
  const stale = staleSince(prefix);
  const newest = last.newest ? ` · newest file ${shortDay(new Date(last.newest))}${stale ? ", nothing new since. Check the flow that saves these emails" : ""}` : "";
  return last.error ? `couldn't read it at ${when}: ${last.error}` : `allowed · checked ${when}${last.found ? `, ${last.found} new` : ""}${newest}${skipped}`;
}
async function renderFolderAccess() {
  checkFolderAccessAlert().catch(() => {});
  const box = document.querySelector("#folder-access");
  const folders = connectedFolders();
  box.hidden = !folders.length;
  if (!folders.length) return;
  const states = await Promise.all(folders.map(folder => folder.handle.queryPermission({ mode: folder.mode }).catch(() => "prompt")));
  const waiting = states.filter(state => state !== "granted").length;
  const unread = folders.filter((folder, index) => states[index] === "granted" && folder.prefix !== null && reportState.folders[folder.prefix]?.error).length;
  const summary = waiting ? `${waiting} of ${folders.length} folder${folders.length === 1 ? "" : "s"} need${waiting === 1 ? "s" : ""} your OK this visit` : unread ? `Allowed, but ${unread === 1 ? "1 folder" : `${unread} folders`} couldn’t be read` : staleSince(DCM_PREFIX) ? `Allowed and read, but no new DCM or DSP files since ${shortDay(staleSince(DCM_PREFIX))}` : "All folders allowed and read";
  box.innerHTML = `<div class="folder-access-head"><b>Folder access</b><span>${summary}</span><button class="${waiting ? "primary-button" : "secondary-button"}" type="button" id="folder-access-approve">${waiting ? "Re-approve all folders" : "Check access again"}</button></div><ul>${folders.map((folder, index) => `<li class="${states[index] === "granted" && !(folder.prefix !== null && (reportState.folders[folder.prefix]?.error || staleSince(folder.prefix))) ? "ok" : "warn"}"><span>${escapeHtml(folder.label)}</span><small>“${escapeHtml(folder.handle.name)}” · ${states[index] === "granted" ? folderCheckText(folder.prefix) : "needs a click"}</small>${states[index] === "granted" && folder.prefix !== null && reportState.folders[folder.prefix]?.missing ? `<button class="text-button" type="button" data-repick="${escapeHtml(folder.prefix)}">Pick it again</button>` : ""}</li>`).join("")}</ul><p>When Chrome asks, pick “Allow on every visit” if it offers it, so you won’t need this next time.</p>`;
}
/** Asks for each folder in turn from one click, then reads what came in while they were blocked. */
async function approveAllFolders() {
  for (const folder of connectedFolders()) {
    try {
      if (await folder.handle.queryPermission({ mode: folder.mode }) !== "granted") await folder.handle.requestPermission({ mode: folder.mode });
    } catch { /* Chrome only asks right after a click; the next click asks for whatever is left */ }
  }
  await checkTodoFolder();
  // A check already under way would make this one return early with the old result, so wait for it first.
  for (let waited = 0; reportState.running && waited < 120; waited += 1) await new Promise(resolve => setTimeout(resolve, 500));
  await checkReportFolder();
  renderFolderStatus();
  renderReportAutomation();
  const folders = connectedFolders();
  const states = await Promise.all(folders.map(folder => folder.handle.queryPermission({ mode: folder.mode }).catch(() => "prompt")));
  const left = states.filter(state => state !== "granted").length;
  // Allowed isn't the same as read: a folder that moved or went offline still needs looking at.
  const unread = folders.filter((folder, index) => states[index] === "granted" && folder.prefix !== null && reportState.folders[folder.prefix]?.error);
  if (left) showToast("Some folders still need you", `${left} folder${left === 1 ? "" : "s"} still need${left === 1 ? "s" : ""} your OK. Click Re-approve again.`);
  else if (unread.length) showToast("Allowed, but not read", `Couldn’t read ${unread.map(folder => folder.label).join(", ")}: ${reportState.folders[unread[0].prefix].error}.`);
  else showToast("Folders allowed", "The dashboard can read every connected folder again.");
}
document.querySelector("#folder-access").addEventListener("click", event => {
  if (event.target.closest("#folder-access-approve")) approveAllFolders();
  const repick = event.target.closest("[data-repick]");
  if (repick) document.querySelector(repickButtonFor(repick.dataset.repick))?.click();
});

function renderAutomationPage() {
  renderFolderAccess();
  renderSnapshotStatus();
  const clients = trackedClients();
  stepStatus("clients", clients.length ? "done" : "todo");
  document.querySelector("#step-clients-detail").textContent = clients.length ? `${clients.length} client${clients.length === 1 ? "" : "s"} on the dashboard: ${clients.join(", ")}. Add any that are missing before you copy the prompt.` : "No clients yet. Upload an IO to add your first one.";
  stepStatus("folder", todoFolder ? "done" : "todo");
  document.querySelector("#step-folder-name").textContent = automation.folder || "Northstar To-dos";
  stepStatus("connect", todoFolder ? (folderState.needsClick ? "warn" : "done") : "todo");
  document.querySelector("#step-connect-detail").textContent = !folderSupported ? "This browser can't watch a folder. Open the dashboard in Chrome or Edge." : todoFolder ? `Connected to “${todoFolder.name}”.${folderState.needsClick ? " Chrome needs one click this visit: press Connect folder again." : ""}` : "Not connected yet.";
  document.querySelector("#step-connect-button").textContent = todoFolder ? "Change folder…" : "Connect folder…";
  document.querySelector("#step-connect-button").disabled = !folderSupported;
  // A prompt copied before clients were added leaves them out of the brief.
  const copiedFor = automation.promptClients || null;
  const missing = copiedFor ? clients.filter(client => !copiedFor.includes(client)) : [];
  stepStatus("prompt", !automation.promptCopiedAt ? "todo" : missing.length ? "warn" : "done");
  document.querySelector("#step-prompt-clients").innerHTML = missing.length
    ? `<span class="warning-text">You've added ${escapeHtml(missing.join(", "))} since you copied the prompt. Copy it again and update your ChatGPT task.</span>`
    : clients.length ? `The prompt includes ${clients.length} client${clients.length === 1 ? "" : "s"}${automation.promptCopiedAt ? ` · copied ${escapeHtml(new Date(automation.promptCopiedAt).toLocaleDateString([], { month: "short", day: "numeric" }))}` : ""}.` : '<span class="warning-text">Add your clients first (step 1), so the prompt lists them.</span>';
  document.querySelector("#auto-prompt-preview").textContent = currentPrompt();
  document.querySelector("#step-schedule-quote").textContent = `Run this every weekday at ${automation.runTime || "7:00 AM"}${automation.timezone ? ` ${automation.timezone}` : ""}.`;
  stepStatus("schedule", automation.scheduledAt ? "done" : "todo");
  document.querySelector("#step-schedule-done").textContent = automation.scheduledAt ? "Scheduled ✓" : "I've scheduled it";
  const recent = brief && (Date.parse(`${todayIso()}T00:00:00Z`) - Date.parse(`${brief.date}T00:00:00Z`)) / 86_400_000 <= 3;
  stepStatus("test", recent ? "done" : "todo");
  document.querySelector("#step-test-detail").textContent = brief ? `Last brief: ${longDate(brief.date)} from ${brief.sources || "the morning scan"}${brief.skipped ? ` (skipped: ${brief.skipped})` : ""}.` : "No brief has arrived yet.";
}

document.querySelector("#automation-page").addEventListener("input", event => {
  const field = AUTOMATION_FIELDS[`#${event.target.id}`];
  if (field) automation[field] = event.target.value;
  if (event.target.id === "auto-slack") automation.slack = event.target.checked;
  if (field || event.target.id === "auto-slack") { saveAutomation(); renderAutomationPage(); }
});
document.querySelector("#automation-page").addEventListener("change", event => {
  if (event.target.id === "auto-slack") { automation.slack = event.target.checked; saveAutomation(); renderAutomationPage(); }
});
document.querySelector("#automation-page").addEventListener("click", async event => {
  const page = event.target.closest(".automation-review-inline");
  if (page) { event.preventDefault(); setPageView("review"); return; }
  const copy = event.target.closest("[data-copy-target]");
  if (copy) { try { await navigator.clipboard.writeText(document.querySelector(`#${copy.dataset.copyTarget}`).textContent); showToast("Copied", copy.dataset.copyLabel ? `${copy.dataset.copyLabel} copied. ${copy.dataset.copyHint || ""}`.trim() : "Folder name copied."); } catch { /* the text stays visible to copy by hand */ } }
});
// The DSP flow's steps and ChatGPT prompt follow the folder and subject you type, so each flow takes one report.
function renderDspFlowPrompts() {
  const folderInput = document.querySelector("#dsp-folder");
  const subjectInput = document.querySelector("#dsp-subject");
  const help = document.querySelector("#dsp-help-prompt");
  help.dataset.template ||= help.textContent;
  const folder = folderInput.value.trim() || "Inbox";
  const subject = subjectInput.value.trim();
  help.textContent = help.dataset.template
    .replace("Folder: the Outlook folder my DSP report emails land in (I'll tell you which).", `Folder: ${folder}.`)
    .replace("Subject Filter: text from the client's report email subject (I'll tell you which).", subject ? `Subject Filter: ${subject}.` : "Subject Filter: text from the client's report email subject (I'll tell you which).");
  document.querySelector("#dsp-subject-check").textContent = subject || "the subject text you typed above";
  document.querySelector("#dsp-folder-check").textContent = folder;
  // Each client's flow is named after its report, so a list of several flows stays readable.
  document.querySelector("#dsp-flow-name").textContent = subject ? `DSP ${subject} to dashboard` : "DSP report to dashboard";
}
{
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem("northstar-dsp-flow")) || {}; } catch { /* starts blank */ }
  document.querySelector("#dsp-folder").value = saved.folder || "";
  document.querySelector("#dsp-subject").value = saved.subject || "";
  renderDspFlowPrompts();
  for (const id of ["#dsp-folder", "#dsp-subject"]) document.querySelector(id).addEventListener("input", () => {
    try { localStorage.setItem("northstar-dsp-flow", JSON.stringify({ folder: document.querySelector("#dsp-folder").value, subject: document.querySelector("#dsp-subject").value })); } catch { /* the fields still fill the prompt */ }
    renderDspFlowPrompts();
  });
}
document.querySelector("#auto-copy-prompt").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(currentPrompt());
    automation.promptCopiedAt = new Date().toISOString();
    automation.promptClients = trackedClients();
    saveAutomation();
    renderAutomationPage();
    showToast("Prompt copied", "Paste it into a new ChatGPT chat with your connectors turned on (step 5).");
  } catch {
    document.querySelector(".prompt-preview").open = true;
    showToast("Copy it by hand", "Your browser blocked copying. Select the prompt in “See the full prompt” and copy it.");
  }
});
document.querySelector("#auto-download-template").addEventListener("click", () => document.querySelector("#todo-download-template").click());
document.querySelector("#step-clients-upload").addEventListener("click", () => document.querySelector("#client-io-button").click());
document.querySelector("#step-clients-report").addEventListener("click", () => document.querySelector("#upload-button").click());
document.querySelector("#step-connect-button").addEventListener("click", () => document.querySelector("#todo-folder-connect").click());
document.querySelector("#step-schedule-done").addEventListener("click", () => {
  automation.scheduledAt = automation.scheduledAt ? null : new Date().toISOString();
  saveAutomation();
  renderAutomationPage();
});

// --- Watched report folder: new reports import on their own when every campaign in them matches one on the dashboard ---
const REPORT_FOLDER_KEY = "report-folder";
const REPORT_ACTIVITY_KEY = "northstar-report-activity";
let reportFolder = null;
// A second, personal folder for DCM emails that Power Automate saves, kept apart from the team's shared report folder.
const DCM_FOLDER_KEY = "dcm-folder";
const DCM_PREFIX = "DCM:";
let dcmFolder = null;
// Downloads: where the browser saves a report from a DSP link the flow couldn't follow. Only new files at its top level count.
const DOWNLOADS_FOLDER_KEY = "downloads-folder";
const DOWNLOADS_SINCE_KEY = "northstar-downloads-since";
const DL_PREFIX = "DL:";
let downloadsFolder = null;
const watchedFolders = () => [[reportFolder, ""], [dcmFolder, DCM_PREFIX], [downloadsFolder, DL_PREFIX]].filter(([folder]) => folder);
const folderForKey = key => key.startsWith(DCM_PREFIX) ? [dcmFolder, key.slice(DCM_PREFIX.length)] : key.startsWith(DL_PREFIX) ? [downloadsFolder, key.slice(DL_PREFIX.length)] : [reportFolder, key];
// `folders` holds each watched folder's last check by its key prefix: when, how many new files, and any error.
let reportState = { lastChecked: null, needsClick: false, running: false, scanned: 0, truncated: false, waiting: [], folders: {} };
let reportSettings = readReportSettings(localStorage);
const readReportActivity = () => { try { const value = JSON.parse(localStorage.getItem(REPORT_ACTIVITY_KEY)); return Array.isArray(value) ? value : []; } catch { return []; } };

/** Whether a prepared import can go in without a person: every campaign in it lands on one already on the dashboard. */
function importIsClear() {
  if (pendingValidatedImport.kind === "delivery") {
    const plan = deliveryPlan();
    // A file holding only campaigns you skip for good has nothing to import and nothing to review.
    if (plan.length && plan.every(item => item.skippedAlways)) return { clear: false, skip: true, reason: `Every ${deliveryLabel()} campaign in it is set to skip` };
    const unmatched = plan.find(item => !item.target && !item.skippedAlways);
    if (unmatched) return { clear: false, reason: `${deliveryLabel()} campaign “${unmatched.entry.sourceCampaignName || unmatched.entry.sourceCampaignId}” doesn't match a campaign on the dashboard. Pick the campaign once and later reports follow it.` };
    if (!plan.some(item => item.assigned.size)) return { clear: false, reason: "None of its lines matched a line on the dashboard. Review it to check the campaign." };
    return { clear: true };
  }
  const existing = new Set(groupCampaigns(campaigns.filter(record => !isCampaignArchived(record))).map(group => group.key));
  if (!effectiveImport().campaigns.length) return { clear: false, reason: "Every line in it is skipped" };
  for (const group of importGroups()) {
    const choice = groupChoice(group);
    if (choice === SKIP || (choice && existing.has(choice)) || (choice === KEEP && existing.has(group.key))) continue;
    const actions = previewCampaignImport(campaigns, group.rows).actions.map(item => item.action);
    if (actions.length && actions.every(action => action === "update")) continue;
    return { clear: false, reason: `“${group.name}” doesn't match a campaign on the dashboard. Upload its IO first, or pick the campaign yourself.` };
  }
  return { clear: true };
}

async function checkReportFolder({ ask = false } = {}) {
  await deliveryReady;
  if (!watchedFolders().length || reportState.running || dialog.open) return;
  // Each folder is asked and read on its own: one that needs a click or can't be read never holds up the others.
  const ready = [];
  reportState.waiting = [];
  for (const [folder, prefix] of watchedFolders()) {
    let permission = await folder.queryPermission({ mode: "read" }).catch(() => "prompt");
    if (permission !== "granted" && ask) permission = await folder.requestPermission({ mode: "read" }).catch(() => "prompt");
    if (permission === "granted") ready.push([folder, prefix]);
    else reportState.waiting.push(prefix);
  }
  reportState.needsClick = reportState.waiting.length > 0;
  if (!ready.length) { renderReportAutomation(); return; }
  reportState.running = true;
  renderReportAutomation();
  const imported = [];
  let ledger = readReportLedger(localStorage);
  let inbox = readReportInbox(localStorage);
  const activity = readReportActivity();
  // Saved after every file, so a problem part-way through never makes the next check start over.
  const save = () => {
    localStorage.setItem(REPORT_LEDGER_KEY, JSON.stringify(ledger));
    localStorage.setItem(REPORT_INBOX_KEY, JSON.stringify(inbox));
    localStorage.setItem(REPORT_ACTIVITY_KEY, JSON.stringify(activity.slice(0, 40)));
  };
  try {
    const files = [];
    reportState.scanned = 0;
    reportState.truncated = false;
    for (const [folder, prefix] of ready) {
      try {
        // Each folder sees its own part of the ledger; the DCM folder takes every file, whatever its folder is called.
        const view = Object.fromEntries(Object.entries(ledger).filter(([key]) => prefix ? key.startsWith(prefix) : !key.startsWith(DCM_PREFIX) && !key.startsWith(DL_PREFIX)).map(([key, value]) => [key.slice(prefix.length), value]));
        const since = Number(localStorage.getItem(DOWNLOADS_SINCE_KEY)) || Date.now();
        const options = prefix === DL_PREFIX ? { ...reportSettings, onlyReportFolders: false, lookbackDays: 3, maxDepth: 0, since } : prefix ? { ...reportSettings, onlyReportFolders: false } : reportSettings;
        const scan = await withTimeout(findNewReports(folder, view, options), 5 * 60_000, "OneDrive didn't answer for 5 minutes, so this check moved on. It tries again on the next check");
        reportState.scanned += scan.scanned;
        reportState.truncated ||= scan.truncated;
        reportState.folders[prefix] = { checkedAt: new Date().toISOString(), found: scan.files.length, error: "", skipped: scan.skipped.map(item => item.path), newest: scan.newest };
        if (scan.skipped.length) console.warn("Skipped items the dashboard couldn't open", folder.name, scan.skipped);
        files.push(...scan.files.map(entry => ({ ...entry, key: prefix + entry.key, path: prefix === DL_PREFIX ? ["Downloads", ...entry.path] : prefix ? ["DCM folder", ...entry.path] : entry.path })));
      } catch (error) {
        console.warn("Couldn't read a watched folder", folder.name, error);
        reportState.folders[prefix] = { checkedAt: new Date().toISOString(), found: 0, missing: error?.name === "NotFoundError", listing: error?.name === "NotFoundError" && pickedRecently(prefix), error: error?.name !== "NotFoundError" ? error?.message || String(error) : pickedRecently(prefix) ? "Chrome can't list what's inside it. Picked fresh, this usually means one library or folder inside it is broken in OneDrive, and Chrome then lists nothing. Pick the library or folder inside it that holds your reports" : "the folder wasn't found. OneDrive may have re-created or moved it, so pick it again" };
      }
    }
    for (const entry of files.sort((a, b) => a.lastModified - b.lastModified)) {
      let outcome;
      let reason = "";
      try {
        // Read the file once, with a time limit, so a file OneDrive never delivers can't stall the check. The copy in
        // memory is what the import reads from then on.
        entry.file = new File([await withTimeout(entry.file.arrayBuffer(), 90_000, "OneDrive didn't download it in time. It tries again on the next check")], entry.file.name, { lastModified: entry.file.lastModified, type: entry.file.type });
        // A zip with several reports is taken one report at a time; its outcome is the one that most needs you.
        const parts = isZipName(entry.name) && entry.file.size <= 50 * 1024 * 1024 ? await zipReports(entry.file) : [entry.file];
        if (parts.length > 1) {
          const results = [];
          for (const part of parts) {
            const prepared = await prepareImport(part);
            if (prepared.status === "duplicate") { results.push(["already imported", ""]); continue; }
            if (prepared.status === "rejected") { results.push(["couldn't read", `${part.name}: ${prepared.messages[0]}`]); continue; }
            pendingValidatedImport = prepared.pending;
            if (pendingValidatedImport.kind !== "delivery") normalizeLineSkips();
            const check = importIsClear();
            if (check.clear) { const lines = commitPendingImport({ automatic: true }); results.push(["imported", `${part.name}: ${lines} line${lines === 1 ? "" : "s"}`]); imported.push(part.name); }
            else results.push([check.skip ? "skipped" : "needs review", `${part.name}: ${check.reason}`]);
            pendingValidatedImport = null;
          }
          outcome = ["couldn't read", "needs review", "imported", "already imported", "skipped"].find(value => results.some(([result]) => result === value));
          reason = results.map(([, text]) => text).filter(Boolean).join(" · ");
        } else {
          const prepared = await prepareImport(entry.file);
          if (prepared.status === "duplicate") outcome = "already imported";
          else if (prepared.status === "rejected") { outcome = "couldn't read"; reason = prepared.messages[0]; }
          else {
            pendingValidatedImport = prepared.pending;
            if (pendingValidatedImport.kind !== "delivery") normalizeLineSkips();
            const check = importIsClear();
            if (check.clear) {
              const lines = commitPendingImport({ automatic: true });
              outcome = "imported";
              reason = `${lines} line${lines === 1 ? "" : "s"}`;
              imported.push(entry.name);
            } else { outcome = check.skip ? "skipped" : "needs review"; reason = check.reason; }
          }
        }
      } catch (error) {
        // A file OneDrive didn't deliver in time isn't marked as seen, so the next check tries it again.
        if (error?.name === "TimeoutError") {
          console.warn("OneDrive didn't deliver a report in time", entry.name);
          activity.unshift({ at: new Date().toISOString(), name: entry.name, outcome: "waiting on OneDrive", reason: error.message });
          pendingValidatedImport = null;
          save();
          continue;
        }
        // A file that breaks the reader is set aside for review instead of stopping every report after it.
        console.warn("Couldn't import a report from the folder", entry.name, error);
        outcome = "couldn't read";
        reason = `The dashboard hit an error reading it (${error?.message || error}). Open it to review, or import it by hand.`;
        if (!entry.key.startsWith(DL_PREFIX)) logUpload({ fileName: entry.name, kind: entry.key.startsWith(DCM_PREFIX) ? "dcm" : "report", status: "Failed", detail: reason });
      } finally {
        pendingValidatedImport = null;
      }
      ledger = noteReport(ledger, entry.key, entry.lastModified, outcome, reportSettings);
      // Downloads holds all sorts of files: one that isn't a report is skipped quietly.
      if (!(entry.key.startsWith(DL_PREFIX) && outcome === "couldn't read")) {
        inbox = inbox.filter(item => item.key !== entry.key);
        if (outcome === "needs review" || outcome === "couldn't read") inbox.push({ key: entry.key, name: entry.name, folder: entry.path.join(" › "), reason, outcome, foundAt: new Date().toISOString() });
        activity.unshift({ at: new Date().toISOString(), name: entry.name, outcome, reason });
      }
      save();
    }
    reportState.lastChecked = new Date();
  } catch (error) {
    console.warn("Report folder check failed", error);
  } finally {
    save();
    reportState.running = false;
  }
  if (imported.length) {
    refreshAfterDataChange();
    showToast("Reports imported", `${imported.length} new report${imported.length === 1 ? "" : "s"}: ${imported.slice(0, 2).join(", ")}${imported.length > 2 ? "…" : ""}`);
  } else renderCampaigns(document.querySelector("#client-filter").value);
  renderReportAutomation();
}

const outcomeLabel = { imported: "Imported", "needs review": "Needs review", "couldn't read": "Couldn't read", "already imported": "Already imported", skipped: "Skipped", "waiting on OneDrive": "Waiting on OneDrive" };
function renderReportAutomation() {
  renderFolderAccess();
  const inbox = readReportInbox(localStorage);
  const chip = document.querySelector("#report-review-chip");
  chip.hidden = !inbox.length;
  chip.textContent = `${inbox.length} report${inbox.length === 1 ? "" : "s"} to review`;
  document.querySelector("#report-folder-reconnect").hidden = !(watchedFolders().length && reportState.needsClick);
  updateReviewBadge();
  if (pageView === "review") renderReviewPage(inbox);
  if (pageView !== "automation") return;
  document.querySelector("#automation-review-link").textContent = inbox.length ? `Open Report review · ${inbox.length} waiting` : "Open Report review";
  stepStatus("rfolder", reportFolder ? "done" : "todo");
  const dcmSeen = Object.keys(readReportLedger(localStorage)).some(key => key.startsWith(DCM_PREFIX));
  stepStatus("dfolder", dcmFolder || dcmSeen ? "done" : "todo");
  stepStatus("dflow", dcmSeen ? "done" : "todo");
  stepStatus("dconnect", dcmFolder ? (reportState.needsClick ? "warn" : "done") : "todo");
  stepStatus("ddownloads", downloadsFolder ? (reportState.needsClick ? "warn" : "done") : "todo");
  document.querySelector("#downloads-connect-detail").textContent = !folderSupported ? "This browser can't watch a folder. Open the dashboard in Chrome or Edge." : downloadsFolder ? `Watching “${downloadsFolder.name}” for new reports. Set Chrome to download into this folder.` : "Not connected. Download buttons still work; drag the file into Import report afterward.";
  document.querySelector("#downloads-connect-button").textContent = downloadsFolder ? "Change folder…" : "Connect Downloads…";
  document.querySelector("#downloads-connect-button").disabled = !folderSupported;
  document.querySelector("#downloads-disconnect").hidden = !downloadsFolder;
  document.querySelector("#dcm-connect-detail").textContent = !folderSupported ? "This browser can't watch a folder. Open the dashboard in Chrome or Edge." : !dcmFolder ? "Not connected yet." : `Watching “${dcmFolder.name}”.${dcmSeen ? " Email reports have come through." : " Waiting for the first report email."}`;
  document.querySelector("#dcm-connect-button").textContent = dcmFolder ? "Change folder…" : "Connect the folder…";
  document.querySelector("#dcm-connect-button").disabled = !folderSupported;
  document.querySelector("#dcm-disconnect").hidden = !dcmFolder;
  stepStatus("rconnect", reportFolder ? (reportState.needsClick ? "warn" : "done") : "todo");
  stepStatus("rreview", !reportFolder ? "todo" : inbox.length ? "warn" : "done");
  document.querySelector("#report-connect-detail").textContent = !folderSupported ? "This browser can't watch a folder. Open the dashboard in Chrome or Edge." : !reportFolder ? "Not connected yet." : reportState.needsClick ? `Connected to “${reportFolder.name}”. Chrome needs one click this visit: press Check now.` : reportState.running ? `Checking “${reportFolder.name}”…` : reportState.folders[""]?.error ? `Connected to “${reportFolder.name}”, but couldn't read it at ${new Date(reportState.folders[""].checkedAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}: ${reportState.folders[""].error}.` : `Watching “${reportFolder.name}”${reportState.lastChecked ? ` · checked ${reportState.lastChecked.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}, ${reportState.scanned.toLocaleString()} items looked at` : ""}${reportState.truncated ? ". That folder is very large; pick a narrower one so nothing is missed" : ""}.`;
  document.querySelector("#report-connect-button").textContent = reportFolder ? "Change folder…" : "Connect folder…";
  document.querySelector("#report-connect-button").disabled = !folderSupported;
  document.querySelector("#report-check-now").hidden = !reportFolder;
  document.querySelector("#report-disconnect").hidden = !reportFolder;
  document.querySelector("#report-only-folders").checked = reportSettings.onlyReportFolders;
  document.querySelector("#report-lookback").value = reportSettings.lookbackDays;
  document.querySelector("#report-retention").value = reportSettings.retentionDays;
}

document.querySelector("#report-connect-button").addEventListener("click", async () => {
  try {
    const handle = await window.showDirectoryPicker({ id: "northstar-reports", mode: "read" });
    reportFolder = handle;
    await saveFolderHandle(indexedDB, REPORT_FOLDER_KEY, handle);
    notePicked("");
    await checkReportFolder({ ask: true });
  } catch { /* the picker was closed */ }
  renderReportAutomation();
});
document.querySelector("#report-disconnect").addEventListener("click", async () => {
  reportFolder = null;
  await saveFolderHandle(indexedDB, REPORT_FOLDER_KEY, null).catch(() => {});
  renderReportAutomation();
});
document.querySelector("#downloads-connect-button").addEventListener("click", async () => {
  try {
    const handle = await window.showDirectoryPicker({ id: "northstar-downloads", mode: "read", startIn: "downloads" });
    downloadsFolder = handle;
    // Only files downloaded from now on: what's already there was never meant for the dashboard.
    try { localStorage.setItem(DOWNLOADS_SINCE_KEY, String(Date.now())); } catch { /* every scan then starts from now */ }
    await saveFolderHandle(indexedDB, DOWNLOADS_FOLDER_KEY, handle);
    notePicked(DL_PREFIX);
    await checkReportFolder({ ask: true });
  } catch { /* the picker was closed, or Chrome blocked that folder */ }
  renderReportAutomation();
});
document.querySelector("#downloads-disconnect").addEventListener("click", async () => {
  downloadsFolder = null;
  await saveFolderHandle(indexedDB, DOWNLOADS_FOLDER_KEY, null).catch(() => {});
  renderReportAutomation();
});
document.querySelector("#dcm-connect-button").addEventListener("click", async () => {
  try {
    const handle = await window.showDirectoryPicker({ id: "northstar-dcm", mode: "read" });
    dcmFolder = handle;
    await saveFolderHandle(indexedDB, DCM_FOLDER_KEY, handle);
    notePicked(DCM_PREFIX);
    await checkReportFolder({ ask: true });
  } catch { /* the picker was closed */ }
  renderReportAutomation();
});
document.querySelector("#dcm-disconnect").addEventListener("click", async () => {
  dcmFolder = null;
  await saveFolderHandle(indexedDB, DCM_FOLDER_KEY, null).catch(() => {});
  renderReportAutomation();
});
document.querySelector("#report-check-now").addEventListener("click", () => checkReportFolder({ ask: true }));
document.querySelector("#report-folder-reconnect").addEventListener("click", () => checkReportFolder({ ask: true }));
document.querySelector("#report-review-chip").addEventListener("click", () => setPageView("review"));
document.querySelector("#automation-page").addEventListener("change", event => {
  if (!["report-only-folders", "report-lookback", "report-retention"].includes(event.target.id)) return;
  const days = (value, fallback) => Math.max(1, Math.min(3650, Math.round(Number(value)) || fallback));
  reportSettings = { onlyReportFolders: document.querySelector("#report-only-folders").checked, lookbackDays: days(document.querySelector("#report-lookback").value, 30), retentionDays: days(document.querySelector("#report-retention").value, 180) };
  localStorage.setItem(REPORT_SETTINGS_KEY, JSON.stringify(reportSettings));
  renderReportAutomation();
});
/** After a Download report click, looks in Downloads a few times while the file arrives. */
function watchForDownload() {
  if (!downloadsFolder) return;
  for (const seconds of [6, 15, 30, 60, 120]) setTimeout(() => { if (!reportState.running) checkReportFolder(); }, seconds * 1000);
}
document.querySelector("#report-inbox").addEventListener("click", async event => {
  const download = event.target.closest("[data-report-download]");
  if (download) {
    // The link opens in a new tab and the browser downloads the file; with Downloads connected it imports by itself.
    if (downloadsFolder) {
      localStorage.setItem(REPORT_INBOX_KEY, JSON.stringify(readReportInbox(localStorage).filter(item => item.key !== download.dataset.reportDownload)));
      watchForDownload();
      setTimeout(renderReportAutomation, 0);
      showToast("Downloading the report", "It imports from Downloads as soon as it lands.");
    } else showToast("Downloading the report", "When it finishes, drag the file into Import report. Connect Downloads on the Automation page to skip this step.");
    return;
  }
  // Reads a file again (after a fix to the dashboard or the flow): it leaves the ledger, so the next check picks it up.
  const recheck = event.target.closest("[data-report-recheck]");
  if (recheck) {
    const ledger = readReportLedger(localStorage);
    delete ledger[recheck.dataset.reportRecheck];
    localStorage.setItem(REPORT_LEDGER_KEY, JSON.stringify(ledger));
    await checkReportFolder({ ask: true });
    return;
  }
  const dismiss = event.target.closest("[data-report-dismiss]");
  if (dismiss) { localStorage.setItem(REPORT_INBOX_KEY, JSON.stringify(readReportInbox(localStorage).filter(item => item.key !== dismiss.dataset.reportDismiss))); renderReportAutomation(); return; }
  const review = event.target.closest("[data-report-review]");
  if (!review) return;
  const [folder, path] = folderForKey(review.dataset.reportReview);
  if (!folder) return;
  try {
    const file = await openReportAt(folder, path);
    reviewingReportKey = review.dataset.reportReview;
    openImportDialog();
    const transfer = new DataTransfer();
    transfer.items.add(new File([file], file.name, { type: file.type, lastModified: file.lastModified }));
    fileInput.files = transfer.files;
    fileInput.dispatchEvent(new Event("change"));
    allowDuplicateOnce = true;
    validateButton.click();
  } catch {
    showToast("Couldn't open it", "The file moved or OneDrive hasn't finished syncing it. Try Check now, or import it with Import report.");
  }
});
if (folderSupported) {
  Promise.all([loadFolderHandle(indexedDB, REPORT_FOLDER_KEY), loadFolderHandle(indexedDB, DCM_FOLDER_KEY), loadFolderHandle(indexedDB, DOWNLOADS_FOLDER_KEY)]).then(([handle, dcmHandle, downloadsHandle]) => {
    reportFolder = handle;
    dcmFolder = dcmHandle;
    downloadsFolder = downloadsHandle;
    renderReportAutomation();
    return checkReportFolder();
  }).catch(() => renderReportAutomation());
  // Checks keep running while a folder waits for a click: the folders that are allowed are still read.
  setInterval(() => { if (watchedFolders().length && document.visibilityState === "visible") checkReportFolder(); }, 10 * 60_000);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && watchedFolders().length) checkReportFolder(); });
} else renderReportAutomation();

document.querySelector("#sources-client").addEventListener("change", event => { sourcesFilter.client = event.target.value; renderDataSources(); });
document.querySelector("#sources-kind").addEventListener("change", event => { sourcesFilter.kind = event.target.value; renderDataSources(); });
document.querySelector("#sources-group").addEventListener("change", event => { sourcesFilter.by = event.target.value; renderDataSources(); });
document.querySelector("#sources-search").addEventListener("input", event => { sourcesFilter.query = event.target.value; renderDataSources(); });
document.querySelector("#sources-import").addEventListener("click", () => document.querySelector("#upload-nav").click());
document.querySelector("#sources-history").addEventListener("click", () => document.querySelector("#view-import-audit").click());
document.querySelector("#data-sources-list").addEventListener("click", event => {
  const button = event.target.closest("[data-remove-source]");
  if (!button) return;
  const doc = lastSourceDocs.find(item => `${item.client}||${item.id}` === button.dataset.removeSource);
  if (doc) removeUploadedDocument(doc.client, doc);
});

// --- Undo (multi-step) and removals ---
function showToast(title, message) {
  document.querySelector("#toast-title").textContent = title;
  document.querySelector("#toast-message").textContent = message;
  const toast = document.querySelector("#toast");
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3600);
}

function renderUndoButton() {
  const stack = readUndoStack(localStorage);
  const button = document.querySelector("#undo-action");
  button.hidden = stack.length === 0;
  if (stack.length) {
    const label = undoLabel(stack[0]);
    button.textContent = `↶ Undo${stack.length > 1 ? ` (${stack.length})` : ""}`;
    button.title = `Undo ${label}`;
    button.setAttribute("aria-label", `Undo ${label}`);
  }
}

function refreshAfterDataChange() {
  selectedLines.clear();
  refreshClientFilter();
  renderCampaigns(document.querySelector("#client-filter").value);
  renderImportHistory();
  renderDataHealth();
  renderUndoButton();
}

function performUndo() {
  const rollback = readImportRollback(localStorage);
  if (!rollback || !window.confirm(`Undo ${undoLabel(rollback)} and restore the previous campaign data?`)) return;
  const restored = applyImportRollback(rollback);
  campaigns = restored.campaigns;
  importHistory = restored.importHistory;
  if (restored.campaignTotals) campaignTotals = writeCampaignTotals(localStorage, restored.campaignTotals);
  saveCampaigns();
  writeImportHistory(localStorage, importHistory);
  clearImportRollback(localStorage);
  refreshAfterDataChange();
  if (activeCampaignIndex !== null && campaignDialog.open && !campaigns[activeCampaignIndex]) campaignDialog.close();
  showToast(rollback.kind === "removal" ? "Removal undone" : "Import undone", rollback.kind === "removal" ? "The removed data was restored." : "Campaign data was restored to its pre-import state.");
}

document.querySelector("#undo-last-import").addEventListener("click", performUndo);
document.querySelector("#undo-action").addEventListener("click", performUndo);

/** Takes a restore point, applies the removal, saves, and refreshes. Everything removed here can be undone. */
function applyRemoval(label, confirmText, mutate) {
  if (!window.confirm(`${confirmText}\n\nYou can undo this from the Undo button.`)) return false;
  writeImportRollback(localStorage, createRemovalUndo({ campaigns, importHistory, campaignTotals, label }));
  mutate();
  saveCampaigns();
  refreshAfterDataChange();
  showToast("Removed", `${label.charAt(0).toUpperCase()}${label.slice(1)}. Use Undo to bring it back.`);
  return true;
}

function dropOrphanTotals(key) {
  if (campaignTotals[key] && !campaigns.some(campaign => groupKey(campaign) === key)) campaignTotals = writeCampaignTotals(localStorage, removeCampaignTotals(campaignTotals, key));
}

document.querySelector("#campaign-list-rows").addEventListener("click", event => {
  const removeCampaign = event.target.closest("[data-remove-campaign]");
  if (removeCampaign) {
    const key = removeCampaign.dataset.removeCampaign;
    const group = lastCampaignGroups.find(item => item.key === key);
    if (!group) return;
    applyRemoval(`removing the ${group.name} campaign`, `Remove the campaign “${group.name}” (${group.records.length} line${group.records.length === 1 ? "" : "s"}) and all of its imported data and report history?`, () => {
      campaigns = removeGroupRecords(campaigns, key);
      dropOrphanTotals(key);
    });
    return;
  }
  const removeLine = event.target.closest("[data-remove-line]");
  if (!removeLine) return;
  const index = Number(removeLine.dataset.removeLine);
  const record = campaigns[index];
  if (!record) return;
  const { lineKind, lineId, lineName } = removeLine.dataset;
  if (lineKind === "record") {
    applyRemoval(`removing ${lineName}`, `Remove the line “${lineName}” and its imported data and report history from this campaign?`, () => {
      const key = groupKey(record);
      campaigns = removeRecordAt(campaigns, index);
      dropOrphanTotals(key);
    });
  } else {
    applyRemoval(`removing ${lineName}`, `Remove “${lineName}” from this campaign?`, () => { campaigns[index] = removeLineItem(record, lineId); });
  }
});

// Removing individual reports (dated snapshots) and daily-delivery sources from a campaign's details.
document.querySelector("#snapshot-history-list").addEventListener("click", event => {
  const button = event.target.closest("[data-remove-snapshot]");
  if (!button || activeCampaignIndex === null) return;
  const [date, source] = button.dataset.removeSnapshot.split("|");
  const record = campaigns[activeCampaignIndex];
  const done = applyRemoval(`removing the ${date} ${source} report from ${record.name}`, `Remove the ${date} ${source} report from “${record.name}”?${record.dataAsOf === date ? " This is the newest report, so the campaign goes back to the previous report's numbers." : ""}`, () => { campaigns[activeCampaignIndex] = removeSnapshot(record, date, source); });
  if (done) { renderSnapshotHistory(campaigns[activeCampaignIndex]); renderDailyDelivery(campaigns[activeCampaignIndex]); }
});

document.querySelector("#daily-delivery-remove").addEventListener("click", event => {
  const button = event.target.closest("[data-remove-daily]");
  if (!button || activeCampaignIndex === null) return;
  const source = button.dataset.removeDaily;
  const record = campaigns[activeCampaignIndex];
  const done = applyRemoval(`removing ${source} daily data from ${record.name}`, `Remove all ${source} daily delivery data (and its report history) from “${record.name}”?`, () => { campaigns[activeCampaignIndex] = removeDailySource(record, source); });
  if (done) { renderSnapshotHistory(campaigns[activeCampaignIndex]); renderDailyDelivery(campaigns[activeCampaignIndex]); }
});



function renderImportAudit() {
  const summary = summarizeImportAudit(importHistory);
  const records = filterImportAudit(importHistory, { status: document.querySelector("#import-audit-status").value, query: document.querySelector("#import-audit-search").value });
  document.querySelector("#import-audit-summary").innerHTML = `<div><strong>${summary.total}</strong><small>Retained</small></div><div><strong>${summary.successful}</strong><small>Successful</small></div><div class="${summary.attention ? "destructive" : ""}"><strong>${summary.attention}</strong><small>Needs attention</small></div><div><strong>${summary.historical}</strong><small>Historical</small></div>`;
  document.querySelector("#import-audit-list").innerHTML = records.length ? records.map(record => {
    const detail = [...(record.errors || []), ...(record.warnings || [])].join(" · ") || `${record.rowCount || 0} campaign row${record.rowCount === 1 ? "" : "s"}`;
    const fingerprint = String(record.fingerprint || "Unavailable");
    return `<article><div><strong>${escapeHtml(record.fileName)}</strong><span class="history-status ${record.status.toLowerCase().replace(/\s+/g, "-")}">${escapeHtml(record.status)}</span></div><p>${escapeHtml(detail)}</p><small>${new Date(record.importedAt).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })} · ${escapeHtml(fingerprint.slice(0, 12))}${fingerprint.length > 12 ? "…" : ""}</small>${record.supersededBy ? `<small>Superseded by ${escapeHtml(record.supersededBy)}</small>` : ""}</article>`;
  }).join("") : '<p class="history-empty">No import records match these filters.</p>';
}

document.querySelector("#view-import-audit").addEventListener("click", () => {
  document.querySelector("#import-audit-search").value = "";
  document.querySelector("#import-audit-status").value = "all";
  renderImportAudit();
  importAuditDialog.showModal();
});
document.querySelector("#import-audit-search").addEventListener("input", renderImportAudit);
document.querySelector("#import-audit-status").addEventListener("change", renderImportAudit);

document.querySelector("#export-import-history").addEventListener("click", () => {
  if (!importHistory.length) return;
  const url = URL.createObjectURL(new Blob([exportImportHistoryCsv(importHistory)], { type: "text/csv;charset=utf-8" }));
  const link = Object.assign(document.createElement("a"), { href: url, download: `northstar-import-audit-${new Date().toISOString().slice(0, 10)}.csv` });
  link.click();
  URL.revokeObjectURL(url);
});

function renderAlerts(visibleCampaigns) {
  const alerts = unacknowledgedAlerts(evaluateAlerts(visibleCampaigns), acknowledgedAlertIds);
  currentVisibleAlerts = alerts;
  const critical = alerts.filter(alert => alert.severity === "critical").length;
  document.querySelector("#alert-count").textContent = alerts.length;
  document.querySelector("#alert-summary").innerHTML = `<span class="warning-text">${critical} critical</span><span>across ${new Set(alerts.map(alert => alert.campaign.name)).size} campaigns</span>`;
  document.querySelector("#nav-alert-count").textContent = alerts.length;
  document.querySelector("#nav-alert-count").hidden = alerts.length === 0;
}

document.querySelector("#acknowledge-alert-button").addEventListener("click", () => {
  if (!activeAlertId) return;
  const alert = currentVisibleAlerts.find(item => item.id === activeAlertId);
  acknowledgedAlertIds = acknowledgeAlert(acknowledgedAlertIds, alert || activeAlertId);
  writeAcknowledgedAlerts(localStorage, acknowledgedAlertIds);
  campaignDialog.close();
  renderCampaigns(document.querySelector("#client-filter").value);
  document.querySelector("#toast-title").textContent = "Alert acknowledged";
  document.querySelector("#toast-message").textContent = "The alert was removed from the active exception list.";
  const toast = document.querySelector("#toast"); toast.classList.add("show"); setTimeout(() => toast.classList.remove("show"), 3200);
});

function renderDataHealth() {
  let health = evaluateDataHealth(importHistory);
  // Once every flagged import is marked reviewed, the card stops asking for a look.
  if (health.state === "warning" && !pendingImportReviews(importHistory, reviewedImports).length) health = { ...health, state: "healthy", title: "Data is current", detail: "Latest import reviewed" };
  const card = document.querySelector("#data-health-card");
  card.dataset.state = health.state;
  const actionable = ["warning", "error"].includes(health.state);
  if (actionable) { card.setAttribute("role", "link"); card.tabIndex = 0; card.title = "Open Report review"; } else { card.removeAttribute("role"); card.removeAttribute("tabindex"); card.removeAttribute("title"); }
  document.querySelector("#data-health-title").textContent = health.title;
  document.querySelector("#data-health-detail").textContent = health.detail;
  document.querySelector("#data-health-sync").textContent = health.lastSync;
}

refreshClientFilter();
applyDashboardView(dashboardView);
renderDataHealth();
renderCampaigns();
// Attach each line's stored days (moving any still kept inline out of local storage), then bring top-ups up to date.
const deliveryReady = readLineDeliveries(indexedDB).then(stored => {
  campaigns = campaigns.map(record => {
    if (record.thirdPartyDelivery) return record;
    const delivery = stored.get(deliveryKey(record));
    return delivery ? { ...record, thirdPartyDelivery: delivery } : record;
  });
  for (const [key, delivery] of stored) writtenDeliveries.set(key, JSON.stringify(delivery));
}).catch(() => {}).finally(() => {
  deliveryLoaded = true;
  saveCampaigns();
  renderCampaigns();
  renderSnapshotStatus();
  updateStorageWarning();
});
// Ask Chrome to keep the reports database even when the disk gets low.
navigator.storage?.persisted?.().then(kept => kept || navigator.storage.persist?.()).catch(() => {});

// --- The sky behind the dashboard: time of day always, local weather once you turn it on ---
let sky = readSkySettings(localStorage);
let skyCondition = sky.weather && sky.checkedAt && Date.now() - sky.checkedAt < 3 * 3600_000 ? sky.weather : "clear";
// ?sky=rain&skytime=sunset previews a look (the Settings preview uses the same thing).
const skyPreview = { weather: new URLSearchParams(location.search).get("sky"), time: new URLSearchParams(location.search).get("skytime") };
let skyPainted = "";
function paintSky() {
  const time = skyPreview.time || skyTime(new Date(), sky.sun && sky.sun.sunset?.slice(0, 10) === todayLocal() ? sky.sun : {});
  const weather = skyPreview.weather || skyCondition;
  document.body.dataset.skyTime = time;
  document.body.dataset.skyWeather = weather;
  // The scene is only rebuilt when the look changes, so clouds keep drifting where they are.
  if (skyPainted !== `${time}:${weather}`) {
    skyPainted = `${time}:${weather}`;
    document.querySelector(".sky-scene").innerHTML = skyScene({ time, weather, seed: new Date().getDate() });
  }
  const preview = document.querySelector("#sky-preview");
  if (preview) preview.value = skyPreview.weather || skyPreview.time ? `${skyPreview.time || ""}:${skyPreview.weather || ""}` : "";
  const button = document.querySelector("#sky-weather");
  button.textContent = sky.coords ? "Stop matching weather" : "Match my weather";
  document.querySelector("#settings-sky-detail").textContent = sky.coords ? `Following your local weather: ${SKY_LABEL[skyCondition].toLowerCase()} right now. Only a rounded location is sent to Open-Meteo.` : "The sky follows the time of day. Turn on weather to follow your local weather too; it asks for your location once.";
  button.title = sky.coords ? "Stop matching the sky to your local weather" : "Ask once for your location so the background follows your weather";
}
async function refreshWeather() {
  if (!sky.coords) return;
  try {
    const response = await fetch(weatherUrl(sky.coords));
    if (!response.ok) return;
    const data = await response.json();
    skyCondition = skyWeather(data.current?.weather_code);
    sky = { ...sky, weather: skyCondition, sun: sunTimes(data) || sky.sun, checkedAt: Date.now() };
    localStorage.setItem(SKY_KEY, JSON.stringify(sky));
  } catch {
    // Offline or blocked: the sky keeps its last mood.
  }
  paintSky();
}
document.querySelector("#sky-weather").addEventListener("click", () => {
  if (sky.coords) {
    sky = {};
    skyCondition = "clear";
    localStorage.removeItem(SKY_KEY);
    paintSky();
    return;
  }
  if (!navigator.geolocation) { showToast("Weather sky unavailable", "This browser can’t share a location."); return; }
  navigator.geolocation.getCurrentPosition(position => {
    sky = { coords: { latitude: Math.round(position.coords.latitude * 10) / 10, longitude: Math.round(position.coords.longitude * 10) / 10 } };
    localStorage.setItem(SKY_KEY, JSON.stringify(sky));
    refreshWeather();
  }, () => showToast("Location not shared", "The sky will keep following the time of day."), { maximumAge: 3600_000, timeout: 15_000 });
});
document.querySelector("#sky-preview").addEventListener("change", event => {
  const [time, weather] = event.target.value.split(":");
  skyPreview.time = time || null;
  skyPreview.weather = weather || null;
  paintSky();
});
paintSky();
refreshWeather();
setInterval(() => { paintSky(); if (sky.coords && Date.now() - (sky.checkedAt || 0) > 30 * 60_000) refreshWeather(); }, 5 * 60_000);

// --- Getting started: a full-page welcome on an empty workspace, then a short checklist until the first client is open ---
function renderWelcome() {
  const panel = document.querySelector("#welcome");
  const progress = setupProgress({ campaigns, totals: campaignTotals, state: onboarding, isPlaceholder });
  const onOverview = !clientScope && !sourcesView && !alertsView && !pageView;
  const mode = progress.mode;
  document.body.classList.toggle("first-run", mode === "welcome" && onOverview);
  if (mode === "welcome" && onOverview) document.querySelector("#page-subtitle").textContent = "Let’s get your first client in.";
  panel.hidden = mode === "hidden" || !onOverview;
  panel.classList.toggle("compact", mode === "checklist");
  document.querySelector("#welcome-reopen").hidden = !onboarding.dismissed;
  if (panel.hidden) return;
  const current = progress.steps.find(step => !step.done)?.id || null;
  document.querySelector("#welcome-title").textContent = mode === "welcome" ? "Welcome to Zeta Campaign Pacing" : progress.coreDone ? "You’re set up" : `Getting started · ${progress.doneCount} of 3`;
  document.querySelector("#welcome-lede").hidden = mode !== "welcome";
  document.querySelector("#welcome-name-field").hidden = mode !== "welcome";
  document.querySelector("#welcome-skip").textContent = mode === "welcome" ? "Skip setup" : progress.coreDone ? "Done" : "Hide";
  const nameInput = document.querySelector("#welcome-name");
  if (document.activeElement !== nameInput) { try { nameInput.value = localStorage.getItem("northstar-profile-name") || ""; } catch { nameInput.value = ""; } }
  const client = progress.reportClient || progress.ioClient;
  const copy = {
    io: { title: "Upload a client’s IO", body: "Pick one live client and upload the IO PDF. The dashboard reads the budget, flights, and line items.", action: "Upload IO", done: progress.ioClient ? `IO added for ${progress.ioClient}` : "IO added" },
    report: { title: client && progress.ioClient ? `Import ${client}’s latest report` : "Import the latest report", body: "Use the xlsx or csv linked from the Jira ticket. Report lines match to the IO on their own, and you confirm anything unclear.", action: "Import report", done: progress.reportClient ? `Report in for ${progress.reportClient}` : "Report imported" },
    open: { title: progress.reportClient ? `Open ${progress.reportClient}` : "Open the client", body: "Check pacing and KPIs line by line. Each line’s Details show where every number came from.", action: progress.reportClient ? `Open ${progress.reportClient}` : "Open client", done: "Opened" }
  };
  document.querySelector("#welcome-steps").innerHTML = progress.steps.map((step, index) => {
    const text = copy[step.id];
    const state = step.done ? "done" : step.id === current ? "current" : "upcoming";
    const blocked = step.id === "open" && !progress.reportClient;
    return `<li class="welcome-step ${state}"${state === "current" ? ' aria-current="step"' : ""}><span class="welcome-marker">${step.done ? CHECK_ICON : index + 1}</span><div><h3>${escapeHtml(text.title)}</h3><p>${escapeHtml(step.done ? text.done : text.body)}</p></div>${step.done ? "" : `<button class="${state === "current" ? "primary-button" : "secondary-button"}" type="button" data-welcome-action="${step.id}"${blocked ? " disabled" : ""}>${escapeHtml(text.action)}</button>`}</li>`;
  }).join("");
  // Once a client is in, point at the two automations that save time every morning.
  const automationReady = typeof window.showDirectoryPicker === "function";
  document.querySelector("#welcome-next").innerHTML = mode === "welcome" ? "" : `<p class="welcome-next-label">Next, save time every morning</p><div class="welcome-next-grid"><a href="?view=automation" data-page-view="automation"><b>Morning brief</b><span>A scheduled ChatGPT scan of your email, Jira, and Slack drops to-dos here by client.</span></a><a href="?view=automation" data-page-view="automation"><b>Report folder</b><span>Watch a SharePoint folder in OneDrive and new reports come in on their own.</span></a></div><p class="welcome-note">Both run in this Chrome profile${automationReady ? "" : ", so open the dashboard in Chrome or Edge to set them up"}.</p>`;
  document.querySelector("#welcome-note").hidden = mode !== "welcome";
  document.querySelector("#welcome-browser").hidden = mode !== "welcome";
  // Chrome and Edge both expose the folder picker the automations use; Safari and Firefox do not.
  document.querySelector("#welcome-browser-warning").hidden = automationReady;
}
document.querySelector("#welcome").addEventListener("click", event => {
  const action = event.target.closest("[data-welcome-action]")?.dataset.welcomeAction;
  if (action === "io") document.querySelector("#client-io-button").click();
  else if (action === "report") document.querySelector("#upload-button").click();
  else if (action === "open") {
    const progress = setupProgress({ campaigns, totals: campaignTotals, state: onboarding, isPlaceholder });
    if (progress.reportClient) setClientScope(progress.reportClient);
  }
  const page = event.target.closest("[data-page-view]");
  if (page) { event.preventDefault(); setPageView(page.dataset.pageView); }
});
document.querySelector("#welcome-skip").addEventListener("click", () => {
  onboarding = writeOnboarding(localStorage, { ...onboarding, dismissed: true });
  renderWelcome();
});
document.querySelector("#welcome-reopen").addEventListener("click", () => {
  onboarding = writeOnboarding(localStorage, { ...onboarding, dismissed: false });
  setPageView(null);
});
document.querySelector("#welcome-name").addEventListener("change", event => {
  const name = event.target.value.trim();
  try { if (name) localStorage.setItem("northstar-profile-name", name); else localStorage.removeItem("northstar-profile-name"); } catch { /* keeps the default greeting */ }
  renderProfile();
});
renderWelcome();

// --- Report review: what the folder automation held back, and imports with warnings, in one place ---
function pendingImports() { return pendingImportReviews(importHistory, reviewedImports); }
function updateReviewBadge() {
  const count = readReportInbox(localStorage).length + pendingImports().length;
  const badge = document.querySelector("#nav-review-count");
  badge.textContent = count;
  badge.hidden = count === 0;
}
function renderReviewPage(inbox = readReportInbox(localStorage)) {
  document.querySelector("#review-inbox-context").textContent = inbox.length ? `${inbox.length} report${inbox.length === 1 ? "" : "s"} from your folder need${inbox.length === 1 ? "s" : ""} you to pick the campaign` : "Reports from your folder that couldn’t be matched on their own";
  document.querySelector("#report-inbox").innerHTML = inbox.length ? inbox.map(item => {
    // The flow saved a link page instead of the report: one button downloads the real file.
    const download = /saved a redirect/.test(item.reason || "") ? /https?:\/\/[^\s]+[^\s.,;:)]/.exec(item.reason)?.[0] : null;
    if (download) return `<li class="report-download"><span><b>${escapeHtml(item.name)}</b><small>${escapeHtml(item.folder || "")}${item.folder ? " · " : ""}The flow saved the email’s download link, not the report.${downloadsFolder ? " Download it and it imports from Downloads on its own." : " Download it, then drag the file into Import report."}</small></span><span class="report-inbox-actions"><a class="primary-button" href="${escapeHtml(download)}" target="_blank" rel="noopener" data-report-download="${escapeHtml(item.key)}">Download report</a><button class="text-button" type="button" data-report-dismiss="${escapeHtml(item.key)}">Dismiss</button></span></li>`;
    return `<li><span><b>${escapeHtml(item.name)}</b><small>${escapeHtml(item.folder || "")}${item.folder ? " · " : ""}${linkify(escapeHtml(item.reason))}</small></span><span class="report-inbox-actions">${item.outcome === "couldn't read" ? `<button class="text-button" type="button" data-report-recheck="${escapeHtml(item.key)}">Check again</button>` : ""}<button class="secondary-button" type="button" data-report-review="${escapeHtml(item.key)}">Review</button><button class="text-button" type="button" data-report-dismiss="${escapeHtml(item.key)}">Dismiss</button></span></li>`;
  }).join("") : `<li class="report-inbox-empty">${reportFolder ? "Nothing waiting. Reports that need a decision show up here." : "Connect a report folder first."}</li>`;
  const activity = readReportActivity().slice(0, 8);
  document.querySelector("#report-activity").innerHTML = activity.length ? activity.map(item => `<li><span class="report-outcome ${escapeHtml(item.outcome.replace(/[^a-z]+/g, "-"))}">${escapeHtml(outcomeLabel[item.outcome] || item.outcome)}</span><span>${escapeHtml(item.name)}${item.reason ? `<small>${linkify(escapeHtml(item.reason))}</small>` : ""}</span><time>${escapeHtml(new Date(item.at).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }))}</time></li>`).join("") : '<li class="report-inbox-empty">No reports checked yet.</li>';
  const pending = pendingImports();
  const clients = [...new Set(campaigns.map(record => record.client))];
  const statusLabel = { "Imported with warnings": "Imported with warnings", "Partially imported": "Partly imported", Rejected: "Didn’t import" };
  document.querySelector("#review-mark-all").hidden = pending.length < 2;
  document.querySelector("#review-imports-context").textContent = pending.length ? `${pending.length} import${pending.length === 1 ? "" : "s"} to check. Mark each one reviewed once it looks right.` : "Imports that came in with warnings, came in partly, or didn’t come in";
  // The same file failing the same way several times shows once, newest first, and is marked reviewed all at once.
  const grouped = new Map();
  for (const record of pending) {
    const key = `${record.status}|${record.fileName}`;
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(record);
  }
  document.querySelector("#review-imports").innerHTML = pending.length ? [...grouped.values()].map(records => {
    const record = records.sort((a, b) => String(b.importedAt).localeCompare(String(a.importedAt)))[0];
    const touched = importClients(record, clients);
    // A DSP file the flow saved as its download link: say so briefly and put the download next to Mark reviewed.
    const download = [...(record.errors || [])].map(note => /saved a redirect/.test(note) ? /https?:\/\/[^\s]+[^\s.,;:)]/.exec(note)?.[0] : null).find(Boolean);
    const notes = download ? [`The flow saved the email’s download link, not the report.${downloadsFolder ? " Download it and it imports from Downloads on its own." : " Download it, then drag the file into Import report."}`] : [...(record.warnings || []), ...(record.errors || [])];
    return `<li class="review-import ${record.status === "Rejected" ? "rejected" : ""}"><div class="review-import-head"><span class="report-outcome ${record.status === "Rejected" ? "failed" : "review"}">${escapeHtml(statusLabel[record.status] || record.status)}</span><b>${escapeHtml(record.fileName)}</b>${records.length > 1 ? `<small class="review-repeat">${records.length} tries</small>` : ""}<time>${escapeHtml(new Date(record.importedAt).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }))}</time></div>${download ? `<ul class="review-notes">${notes.map(note => `<li>${linkify(escapeHtml(note))}</li>`).join("")}</ul>` : notes.length ? `<div class="warn-pills">${warnPill(`${notes.length} ${record.status === "Rejected" ? "problem" : "warning"}${notes.length === 1 ? "" : "s"}`, "", notes, record.status === "Rejected" ? "failed" : "")}</div>` : ""}<div class="review-import-actions">${touched.map(client => `<a class="text-button" href="?client=${encodeURIComponent(client)}" data-review-client="${escapeHtml(client)}">Open ${escapeHtml(client)}</a>`).join("")}${download ? `<a class="primary-button review-download" href="${escapeHtml(download)}" target="_blank" rel="noopener" data-review-download="${escapeHtml(records.map(item => item.id).join(" "))}">Download report</a>` : ""}<button class="secondary-button" type="button" data-review-done="${escapeHtml(records.map(item => item.id).join(" "))}">Mark reviewed</button></div></li>`;
  }).join("") : '<li class="report-inbox-empty">Nothing to check. Imports with warnings show up here.</li>';
}
document.querySelector("#review-page").addEventListener("click", event => {
  // Downloading the report deals with the failed import: it's marked reviewed, and with Downloads connected it imports.
  const download = event.target.closest("[data-review-download]");
  if (download) {
    reviewedImports = markImportsReviewed(localStorage, reviewedImports, download.dataset.reviewDownload.split(" "));
    watchForDownload();
    showToast("Downloading the report", downloadsFolder ? "It imports from Downloads as soon as it lands." : "When it finishes, drag the file into Import report. Connect Downloads on the Automation page to skip this step.");
    setTimeout(() => { renderReportAutomation(); renderDataHealth(); }, 0);
    return;
  }
  const done = event.target.closest("[data-review-done]");
  if (done) { reviewedImports = markImportsReviewed(localStorage, reviewedImports, done.dataset.reviewDone.split(" ")); renderReportAutomation(); renderDataHealth(); return; }
  if (event.target.closest("#review-mark-all")) { reviewedImports = markImportsReviewed(localStorage, reviewedImports, pendingImports().map(record => record.id)); renderReportAutomation(); renderDataHealth(); return; }
  const client = event.target.closest("[data-review-client]");
  if (client) { event.preventDefault(); setClientScope(client.dataset.reviewClient); }
});
document.querySelector("#automation-review-link").addEventListener("click", event => { event.preventDefault(); setPageView("review"); });
// The sidebar health card opens Report review when something needs a look.
document.querySelector("#data-health-card").addEventListener("click", () => { if (["warning", "error"].includes(document.querySelector("#data-health-card").dataset.state)) setPageView("review"); });
document.querySelector("#data-health-card").addEventListener("keydown", event => { if ((event.key === "Enter" || event.key === " ") && ["warning", "error"].includes(event.currentTarget.dataset.state)) { event.preventDefault(); setPageView("review"); } });
updateReviewBadge();

// --- DCM (CM360) delivery reports: matched to a campaign, split across its lines by placement, kept beside the report ---
const NEW_LINE = "__new__:";
/** A new line for a campaign, named like its others ("Campaign — Display") and set up like its first line. */
function newLineRecord(template, label) {
  const group = campaignGroupName(template);
  const { thirdPartyDelivery, dcmTopUp, reportBase, performanceSnapshots, uploads, sourceIds, thirdPartyFiles, lineItems, lineItemFlights, deliveredRate, deliveredValue, ioLine, ...base } = template;
  return { ...base, id: `line-${Date.now().toString(36)}-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`, name: `${group} — ${label}`, campaignGroup: group, spend: 0, firstPartySpend: null, thirdPartySpend: null, impressions: 0, clicks: 0, conversions: 0, revenue: 0, videoStarts: null, videoCompletions: null, budget: null, pacing: null, dataAsOf: null, value: "—", updated: "Just now", createdAt: new Date().toISOString(), addedFrom: "dcm-import" };
}
/** The lines a delivery import would add: one per "New line" picked, on the campaign its source campaign goes to. */
function pendingNewLines(plan) {
  const added = new Map();
  for (const item of plan) {
    if (!item.target) continue;
    const template = campaigns.find(record => groupKey(record) === item.target);
    for (const [key, value] of Object.entries(pendingValidatedImport.placements || {})) {
      if (!key.startsWith(`${item.entry.key}::`) || !String(value).startsWith(NEW_LINE) || !template) continue;
      const record = newLineRecord(template, value.slice(NEW_LINE.length));
      if (!campaigns.some(other => groupKey(other) === item.target && other.name === record.name)) added.set(record.name, record);
    }
  }
  return [...added.values()];
}
function deliveryPlan() {
  const pending = pendingValidatedImport;
  const targets = Object.fromEntries(Object.entries(pending.targets).filter(([, value]) => value !== SKIP_DELIVERY));
  const live = campaigns.filter(record => !isCampaignArchived(record));
  // The IO's flights, in date order, tell "Flight 1", "Flight 2"… lines which placements are theirs.
  const flightsFor = key => (campaignTotals[key]?.orders || []).flatMap(order => order.placements || []);
  const first = planDelivery(live, pending.parsed, thirdPartyLinks, targets, {}, { flightsFor });
  // A "New line" pick stands for the line it will make, so the plan counts its placements already.
  const added = pendingNewLines(first);
  const groupName = item => campaignGroupName(campaigns.find(record => groupKey(record) === item.target) || {});
  const choices = Object.fromEntries(Object.entries(pending.placements || {}).map(([key, value]) => {
    if (!String(value).startsWith(NEW_LINE)) return [key, value];
    const item = first.find(entry => key.startsWith(`${entry.entry.key}::`) && entry.target);
    return [key, item ? `${groupName(item)} — ${value.slice(NEW_LINE.length)}` : LEAVE_OUT];
  }));
  const plan = planDelivery([...live, ...added], pending.parsed, thirdPartyLinks, targets, choices, { flightsFor });
  // A skip ticked "indefinitely" here (or unticked on one skipped before) is saved with the import.
  const always = key => pending.skipAlways?.[key];
  return Object.assign(plan.map(item => {
    if (pending.targets[item.entry.key] === SKIP_DELIVERY) return { ...item, target: null, skipped: true, skipAlways: always(item.entry.key) ?? false, skippedAlways: false };
    if (item.skippedAlways && always(item.entry.key) === false) return { ...item, skippedAlways: false, skipAlways: false };
    return item;
  }), { added, choices });
}
/** "Display", "Native", "Video"… from what most of the placements are, for a new line's name. */
function suggestedLineName(names) {
  const kinds = [["Native", /native/i], ["YouTube", /youtube|\byt\b/i], ["CTV", /\bctv\b|\bott\b/i], ["Audio", /audio/i], ["Video", /video|\bolv\b|pre-?roll/i], ["Display", /display|banner|\d{2,3}x\d{2,3}/i]];
  const counts = kinds.map(([label, pattern]) => [label, names.filter(name => pattern.test(name)).length]).sort((a, b) => b[1] - a[1]);
  return counts[0][1] ? counts[0][0] : "New line";
}
function showDeliveryImport() {
  const { parsed, report } = pendingValidatedImport;
  const first = parsed.records[0]?.date;
  const last = parsed.records.at(-1)?.date;
  renderDeliveryAssignments();
  document.querySelector("#mapping-review").hidden = true;
  const unit = parsed.source === "DSP" ? "line item" : "placement";
  const units = new Set(parsed.placements.map(row => row.placement)).size;
  showValidationResult([`${deliveryLabel()} delivery report: ${parsed.campaigns.length} campaign${parsed.campaigns.length === 1 ? "" : "s"}, ${units ? `${units} ${unit}${units === 1 ? "" : "s"}, ` : ""}${first} to ${last}, from header row ${report.headerRow}. It fills in spend and delivery for the days after each line's latest report, and is compared to the report where both cover the same days.`], "success");
}
/** A small pill ("3 placements left out") that opens to show the details, so long lists don't fill the card. */
function warnPill(label, intro, items, tone = "") {
  return `<details class="warn-pill${tone ? ` ${tone}` : ""}"><summary>${escapeHtml(label)}</summary><div class="warn-pill-body">${intro ? `<p>${escapeHtml(intro)}</p>` : ""}<ul>${items.map(item => `<li>${linkify(escapeHtml(item))}</li>`).join("")}</ul></div></details>`;
}

/**
 * Placements no line matched by name: pick a line for each (or for all at once), add a new line, or leave them out.
 * Picks are remembered, so later reports place them the same way on their own.
 */
function placementPicker(item, unplaced, picked, unit) {
  const names = [...unplaced, ...picked];
  const lineOptions = item.lines.map(name => [name, name.includes(" — ") ? name.split(" — ").slice(1).join(" — ") : name]);
  const suggested = suggestedLineName(names);
  const options = (selected, blank) => `${blank ? `<option value="" selected>${escapeHtml(blank)}</option>` : ""}<option value="${LEAVE_OUT}"${selected === LEAVE_OUT ? " selected" : ""}>Leave out</option>${lineOptions.map(([value, label]) => `<option value="${escapeHtml(value)}"${selected === value ? " selected" : ""}>${escapeHtml(label)}</option>`).join("")}<option value="${escapeHtml(NEW_LINE + suggested)}"${selected === NEW_LINE + suggested ? " selected" : ""}>New line: ${escapeHtml(suggested)}</option>`;
  const rows = names.map(name => {
    const key = placementChoiceKey(item.entry.key, name);
    // A placement placed by an earlier import shows where it went until you change it here.
    const current = pendingValidatedImport.placements[key] || (item.assigned.has(name) ? item.lines[item.assigned.get(name)] : LEAVE_OUT);
    return `<li class="placement-pick"><span>${escapeHtml(name)}</span><select data-placement-pick="${escapeHtml(key)}" aria-label="Line for ${escapeHtml(name)}">${options(current)}</select></li>`;
  }).join("");
  const all = `<label class="placement-pick-all">Put all ${names.length} on<select data-placement-pick-all="${escapeHtml(item.entry.key)}" data-placement-names="${escapeHtml(JSON.stringify(names))}">${options("", "Choose a line…")}</select></label>`;
  const label = unplaced.length ? `${unplaced.length} ${unit}${unplaced.length === 1 ? "" : "s"} not on a line · choose` : `${picked.length} ${unit}${picked.length === 1 ? "" : "s"} placed by you · change`;
  return `<details class="warn-pill${unplaced.length ? "" : " subtle"}"><summary>${escapeHtml(label)}</summary><div class="warn-pill-body"><p>These didn’t match a line by name. Pick where each one goes and later reports follow your choice.</p>${all}<ul class="placement-picks">${rows}</ul></div></details>`;
}

function renderDeliveryAssignments() {
  const plan = deliveryPlan();
  const section = document.querySelector("#import-assignments");
  section.hidden = false;
  document.querySelector("#import-assign-all").closest("label").hidden = true;
  const groups = groupCampaigns(campaigns.filter(record => !isCampaignArchived(record)));
  document.querySelector("#import-assignment-list").innerHTML = plan.map(item => {
    const chosen = pendingValidatedImport.targets[item.entry.key];
    const undecided = !item.target && !item.skipped;
    const forGood = item.skipped && (pendingValidatedImport.skipAlways?.[item.entry.key] ?? Boolean(item.skippedAlways));
    const skipBox = item.skipped ? `<label class="skip-always"><input type="checkbox" data-skip-always="${escapeHtml(item.entry.key)}"${forGood ? " checked" : ""}> Skip this campaign indefinitely<small>${forGood ? "Later reports leave it out without asking. Untick it or pick a campaign to bring it back." : "Only this file leaves it out. Tick to leave it out of every report from now on."}</small></label>` : "";
    const options = `${undecided ? '<option value="" selected disabled>Choose a campaign (required)</option>' : ""}<option value="${SKIP_DELIVERY}"${item.skipped ? " selected" : ""}>Skip this campaign</option>${groups.map(group => `<option value="${escapeHtml(group.key)}"${item.target === group.key ? " selected" : ""}>${escapeHtml(group.client)} · ${escapeHtml(group.name)}${!chosen && item.target === group.key ? " (matched)" : ""}</option>`).join("")}`;
    const perLine = item.lines.map((name, index) => [name, [...item.assigned.values()].filter(value => value === index).length]);
    const lines = item.target ? `<ul class="delivery-lines">${perLine.map(([name, count]) => `<li><span>${escapeHtml(name.includes(" — ") ? name.split(" — ").slice(1).join(" — ") : name)}</span><span>${count ? `${count} ${pendingValidatedImport.parsed.source === "DSP" ? "line item" : "placement"}${count === 1 ? "" : "s"}` : '<em class="muted">nothing matched</em>'}</span></li>`).join("")}</ul>${item.unassigned.length || item.chosen?.size ? (() => {
      const unit = pendingValidatedImport.parsed.source === "DSP" ? "line item" : "placement";
      const free = item.unassigned.filter(isAddedValue);
      const other = item.unassigned.filter(name => !isAddedValue(name));
      const picked = [...(item.chosen || [])].filter(name => !other.includes(name) && !isAddedValue(name));
      return `${other.length || free.length || picked.length ? `<div class="warn-pills">${other.length || picked.length ? placementPicker(item, other, picked, unit) : ""}${free.length ? warnPill(`${free.length} added value`, `Added-value ${unit}s are free and no line is for added value, so they’re left out:`, free, "subtle") : ""}</div>` : ""}`;
    })() : ""}` : "";
    return `<div class="import-assignment-block${undecided ? " needs-choice" : ""}"><div class="import-assignment-row"><span><strong>${escapeHtml(item.entry.sourceCampaignName || item.entry.sourceCampaignId)}</strong><small>${deliveryLabel()} campaign${item.entry.sourceCampaignId ? ` ${escapeHtml(item.entry.sourceCampaignId)}` : ""} · ${item.entry.days} day${item.entry.days === 1 ? "" : "s"}, ${escapeHtml(item.entry.firstDate)} to ${escapeHtml(item.entry.lastDate)}</small>${undecided ? `<small class="import-required-note">Pick the dashboard campaign this ${deliveryLabel()} campaign belongs to. Later reports follow your choice.</small>` : ""}</span><select data-delivery-target="${escapeHtml(item.entry.key)}" aria-label="Dashboard campaign for ${escapeHtml(item.entry.sourceCampaignName)}"${undecided ? ' aria-invalid="true" required' : ""}>${options}</select></div>${skipBox}${lines}</div>`;
  }).join("");
  const undecided = plan.filter(item => !item.target && !item.skipped).length;
  const assigned = plan.some(item => item.target && item.assigned.size);
  const errorBox = document.querySelector("#import-setup-error");
  const message = undecided ? `Pick the campaign for ${undecided === 1 ? `the highlighted ${deliveryLabel()} campaign` : `the ${undecided} highlighted ${deliveryLabel()} campaigns`} before importing, or skip it.` : !assigned && !plan.every(item => item.skipped) ? "Nothing in it matches a line in the chosen campaign." : "";
  errorBox.hidden = !message;
  errorBox.textContent = message;
  document.querySelector("#import-preview").hidden = true;
  confirmImportButton.disabled = Boolean(message);
}
document.querySelector("#import-assignment-list").addEventListener("change", event => {
  const pick = event.target.closest("[data-placement-pick], [data-placement-pick-all]");
  if (pick && pendingValidatedImport?.kind === "delivery") {
    const keys = pick.dataset.placementPickAll ? JSON.parse(pick.dataset.placementNames).map(name => placementChoiceKey(pick.dataset.placementPickAll, name)) : [pick.dataset.placementPick];
    for (const key of keys) { if (pick.value) pendingValidatedImport.placements[key] = pick.value; }
    renderDeliveryAssignments();
    // Keep the list open after a pick so the next one is right there.
    const entryKey = pick.dataset.placementPickAll || pick.dataset.placementPick.slice(0, pick.dataset.placementPick.indexOf("::"));
    document.querySelector(`#import-assignment-list [data-placement-pick-all="${CSS.escape(entryKey)}"]`)?.closest(".warn-pill")?.setAttribute("open", "");
    return;
  }
  const always = event.target.closest("[data-skip-always]");
  if (always && pendingValidatedImport?.kind === "delivery") {
    const key = always.dataset.skipAlways;
    pendingValidatedImport.skipAlways[key] = always.checked;
    if (!always.checked) pendingValidatedImport.targets[key] = SKIP_DELIVERY;
    renderDeliveryAssignments();
    return;
  }
  const select = event.target.closest("[data-delivery-target]");
  if (!select || pendingValidatedImport?.kind !== "delivery") return;
  pendingValidatedImport.targets[select.dataset.deliveryTarget] = select.value;
  renderDeliveryAssignments();
});
function commitDeliveryImport({ automatic = false } = {}) {
  const { fileName, fingerprint, parsed } = pendingValidatedImport;
  const plan = deliveryPlan();
  // Lines made from "New line" picks join the campaign before its delivery is stored on them.
  const before = campaigns;
  campaigns = [...campaigns, ...plan.added];
  const result = applyDelivery(campaigns, parsed, plan, { fileName });
  campaigns = before;
  // The file's own rows are kept for billing's raw data tab.
  saveRawRows(indexedDB, parsed.source, rawRowsForPlan(parsed, plan)).catch(() => {});
  writeImportRollback(localStorage, createImportRollback({ campaigns, importHistory, fileName, fingerprint, rowCount: result.lineCount, campaignKeys: [], campaignTotals }));
  campaigns = result.campaigns;
  saveCampaigns();
  thirdPartyLinks = rememberThirdPartyLinks(localStorage, thirdPartyLinks, plan, parsed.source);
  thirdPartyLinks = rememberPlacementLinks(localStorage, thirdPartyLinks, plan, parsed.source, plan.choices);
  const touched = campaigns.filter(record => plan.some(item => item.target && groupKey(record) === item.target) && record.thirdPartyFiles?.[0] === fileName);
  const warnings = [
    ...plan.filter(item => item.target && item.unassigned.some(name => !isAddedValue(name))).map(item => ({ ...item, unassigned: item.unassigned.filter(name => !isAddedValue(name)) })).map(item => `${item.unassigned.length} ${deliveryLabel()} ${pendingValidatedImport.parsed.source === "DSP" ? "line item" : "placement"}${item.unassigned.length === 1 ? "" : "s"} in “${item.entry.sourceCampaignName}” didn’t match a line: ${item.unassigned.slice(0, 3).join(", ")}${item.unassigned.length > 3 ? "…" : ""}`),
    // A campaign skipped for good is your standing choice, not something to flag on every import.
    ...plan.filter(item => item.skipped && !item.skippedAlways && !item.skipAlways).map(item => `${deliveryLabel()} campaign “${item.entry.sourceCampaignName}” was skipped.`),
    ...(automatic ? ["Imported automatically from the watched report folder."] : [])
  ];
  const flagged = warnings.filter(warning => !warning.startsWith("Imported automatically"));
  // Keys carry ::cm360 so a DCM import never counts as a newer copy of the line's own report.
  recordImport(fileName, fingerprint, flagged.length ? "Imported with warnings" : "Imported", result.lineCount, [], touched.map(record => `${campaignImportKey(record)}::cm360`), warnings);
  return result.lineCount;
}

function renderDcmComparison(campaign) {
  const section = document.querySelector("#dcm-section");
  const sources = DELIVERY_SOURCES.filter(source => Object.keys(campaign.thirdPartyDelivery?.[source] || {}).length);
  section.hidden = !sources.length;
  if (section.hidden) return;
  const topUp = campaign.dcmTopUp;
  const topLabel = SHORT_SOURCE[topUp?.source] || "DCM";
  document.querySelector("#dcm-topup").hidden = !topUp;
  if (topUp) document.querySelector("#dcm-topup").innerHTML = `Spend and pacing include ${topLabel} for <b>${escapeHtml(shortDate(topUp.from))} to ${escapeHtml(shortDate(topUp.to))}</b> on top of the report through ${escapeHtml(shortDate(topUp.reportAsOf))}: +${escapeHtml(formatExactMoney(topUp.added.spend))} spend and +${escapeHtml(formatCount(topUp.added.impressions))} impressions.${topUp.factor !== 1 ? ` ${topLabel} cost is scaled ×${topUp.factor.toFixed(2)} to match this line’s report over the days both cover.` : ""} The next report replaces these days.`;
  const gap = (value, flag = true) => value === null ? "—" : `<span class="${flag && Math.abs(value) > alertRules.discrepancy ? "warning-text" : ""}">${value > 0 ? "+" : ""}${value.toFixed(1)}%</span>`;
  const money = value => Number.isFinite(value) ? formatExactMoney(value) : "—";
  const countText = value => Number.isFinite(value) ? formatCount(value) : "—";
  document.querySelector("#dcm-window").hidden = true;
  document.querySelector("#dcm-table").innerHTML = sources.map(source => {
    const label = SHORT_SOURCE[source];
    const dates = Object.keys(campaign.thirdPartyDelivery[source]).sort();
    const comparison = deliveryComparison(campaign, source);
    const heading = `<h5 class="dcm-source">${escapeHtml(source === "CM360" ? "DCM (CM360)" : "DSP")} vs this report</h5>`;
    if (!comparison) return `${heading}<p class="dcm-window">${label} data from ${shortDate(dates[0])} to ${shortDate(dates.at(-1))}. The comparison shows once this line’s report covers the same days.</p>`;
    // The DSP is the 1P spend itself, so only DCM gaps are flagged.
    const flag = source === "CM360";
    const rows = [
      ["Impressions", countText(comparison.report.impressions), countText(comparison.adServer.impressions), gap(comparison.gaps.impressions, flag)],
      ["Clicks", countText(comparison.report.clicks), countText(comparison.adServer.clicks), gap(comparison.gaps.clicks, flag)],
      // DCM cost is worked out from its own rates, so it is shown for reference and never flagged.
      ["Cost", money(comparison.report.spend), money(comparison.adServer.spend), gap(comparison.gaps.spend, false)],
      ["Conversions", countText(comparison.report.conversions), countText(comparison.adServer.conversions), ""],
      ["Revenue", money(comparison.report.revenue), money(comparison.adServer.revenue), ""]
    ];
    const kpis = source === "CM360" ? `<p class="dcm-kpis"><span>DCM CPA <b>${comparison.cpa === null ? "—" : `$${Math.round(comparison.cpa).toLocaleString("en-US")}`}</b></span><span>DCM ROAS <b>${comparison.roas === null ? "—" : `$${comparison.roas.toFixed(2)}`}</b></span><small>DCM conversions and revenue against this report’s spend for the same days.</small></p>` : "";
    return `${heading}<p class="dcm-window">${shortDate(comparison.from)} to ${shortDate(comparison.to)} · ${comparison.days} day${comparison.days === 1 ? "" : "s"} both cover</p><div class="dcm-row dcm-head"><span></span><span>This report</span><span>${label}</span><span>Gap</span></div>${rows.map(row => `<div class="dcm-row">${row.map((cell, index) => `<span>${index ? cell : escapeHtml(cell)}</span>`).join("")}</div>`).join("")}${kpis}`;
  }).join("");
}
document.querySelector("#dcm-remove").addEventListener("click", () => {
  const campaign = campaigns[activeCampaignIndex];
  if (!campaign) return;
  const { thirdPartyDelivery, thirdPartyAsOf, thirdPartyFiles, ...rest } = campaign;
  deleteRawRows(indexedDB, campaign.name).catch(() => {});
  campaigns[activeCampaignIndex] = rest;
  saveCampaigns();
  renderDcmComparison(campaigns[activeCampaignIndex]);
  renderCampaigns();
});

// --- Billing: each client's rows set up once (or read from last month's file), filled each month from DCM and DSP ---
function clientLines(client) { return campaigns.filter(record => record.client === client && !isCampaignArchived(record) && !isPlaceholder(record)); }
function lineLabelText(record) { return record.name; }
function saveBilling() { billing = writeBilling(localStorage, billing); scheduleSnapshot(); }
function billingConfig(client) { return (billing[client] ||= { agency: "", advertiser: client, currency: "USD", periodMode: "month", periods: [], rows: [], history: {} }); }
/**
 * A billing row's IO amount, from the insertion order: each line's IO line budget (once per IO line), or the whole
 * campaign's IO when all its lines are in the row and none is matched to an IO line; otherwise the lines' own budgets.
 */
function rowIoParts(row, lines) {
  const chosen = lines.filter(record => (row.lines || []).includes(record.name));
  const seen = new Set();
  const parts = [];
  const monthsOf = list => list.length && list.every(line => line.months) ? list.reduce((sum, line) => { for (const [month, amount] of Object.entries(line.months)) sum[month] = (sum[month] || 0) + amount; return sum; }, {}) : null;
  for (const record of chosen) {
    const key = groupKey(record);
    const entry = campaignTotals[key];
    if (entry && record.ioLineStatus === "matched" && record.ioLine) {
      const ioLine = ioLines(entry).find(line => line.key === record.ioLine);
      if (ioLine && !seen.has(`${key}|${ioLine.key}`)) { seen.add(`${key}|${ioLine.key}`); parts.push({ budget: ioLine.budget, months: ioLine.months || null, from: ioLine.startDate, to: ioLine.endDate }); }
      if (ioLine) continue;
    }
    if (entry && Number(entry.budget) > 0 && lines.filter(item => groupKey(item) === key).every(item => chosen.includes(item))) {
      if (!seen.has(key)) { seen.add(key); parts.push({ budget: Number(entry.budget), months: monthsOf(ioLines(entry)), from: entry.startDate, to: entry.endDate }); }
      continue;
    }
    if (Number(record.budget) > 0) parts.push({ budget: Number(record.budget), months: null });
  }
  return parts;
}
function rowIoAmount(row, lines) {
  const total = rowIoParts(row, lines).reduce((sum, part) => sum + part.budget, 0);
  return total > 0 ? Math.round(total * 100) / 100 : null;
}
/** The IO's dates for a row: first start to last end of the IO lines or campaigns it bills (what pacing uses too). */
function rowIoDates(row, lines) {
  const parts = rowIoParts(row, lines).filter(part => part.from && part.to);
  return parts.length ? { from: parts.map(part => part.from).sort()[0], to: parts.map(part => part.to).sort().at(-1) } : null;
}
/** A row's IO amount for one month, from the IO's flighting details; null when the IO doesn't split by month. */
function rowIoMonth(row, lines, month) {
  const parts = rowIoParts(row, lines);
  if (!parts.length || parts.some(part => !part.months)) return null;
  return Math.round(parts.reduce((sum, part) => sum + (part.months[month] || 0), 0) * 100) / 100;
}
function newRowId() { return `row-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`; }
/** The source a row most likely bills from: the DSP when its lines have DSP days, else DCM, else the client's report. */
const defaultSource = lines => lines.some(line => Object.keys(line.thirdPartyDelivery?.DSP || {}).length) ? "DSP" : lines.some(line => Object.keys(line.thirdPartyDelivery?.CM360 || {}).length) ? "CM360" : "report";
const nameWords = text => new Set(String(text || "").toLowerCase().split(/[^a-z0-9]+/).filter(word => word.length > 2 && !["zeta", "the", "and", "campaign", "2025", "2026", "2027"].includes(word)));
/** Dashboard lines a billing row names: those sharing the most words with its line and campaign names, else all of them. */
function guessLines(row, lines) {
  const words = new Set([...nameWords(row.lineName), ...nameWords(row.campaignName)]);
  const scored = lines.map(line => [line, [...nameWords(line.name)].filter(word => words.has(word)).length]);
  const best = Math.max(0, ...scored.map(([, score]) => score));
  return (best ? scored.filter(([, score]) => score === best).map(([line]) => line) : lines).map(line => line.name);
}

function renderClientBilling() {
  const panel = document.querySelector("#client-billing");
  panel.hidden = !clientScope;
  if (!clientScope) return;
  const config = billingConfig(clientScope);
  const lines = clientLines(clientScope);
  // The setup opens on its own only for a client with no rows yet; after that it stays as you left it.
  const setup = document.querySelector("#billing-setup");
  if (setup.dataset.client !== clientScope) { setup.dataset.client = clientScope; setup.open = !config.rows.length; }
  document.querySelector("#billing-setup-count").textContent = config.rows.length ? `${config.rows.length} row${config.rows.length === 1 ? "" : "s"}` : "Not set up";
  document.querySelector("#billing-client-fields").innerHTML = `
    <label>Agency<input data-billing-client="agency" value="${escapeHtml(config.agency || "")}" placeholder="Agency name from the IO" /></label>
    <label>Advertiser<input data-billing-client="advertiser" value="${escapeHtml(config.advertiser || "")}" /></label>
    <label>Currency<input data-billing-client="currency" value="${escapeHtml(config.currency || "USD")}" /></label>
    <label>Billing periods<select data-billing-client="periodMode"><option value="month"${config.periodMode !== "custom" ? " selected" : ""}>Calendar months</option><option value="custom"${config.periodMode === "custom" ? " selected" : ""}>Custom periods</option></select></label>
    ${config.periodMode === "custom" ? `<label class="billing-periods">Periods, one per line<textarea data-billing-client="periods" rows="3" placeholder="08/30/2026 - 09/26/2026">${escapeHtml((config.periods || []).map(period => `${period.from.slice(5, 7)}/${period.from.slice(8)}/${period.from.slice(0, 4)} - ${period.to.slice(5, 7)}/${period.to.slice(8)}/${period.to.slice(0, 4)}`).join("\n"))}</textarea></label>` : ""}`;
  const option = (value, label, selected) => `<option value="${escapeHtml(value)}"${value === selected ? " selected" : ""}>${escapeHtml(label)}</option>`;
  document.querySelector("#billing-rows").innerHTML = config.rows.length ? config.rows.map((row, index) => `<div class="billing-row" data-billing-row="${escapeHtml(row.id)}">
      <div class="billing-row-head"><b>Row ${index + 1}</b><button class="text-button danger-text" type="button" data-billing-remove="${escapeHtml(row.id)}">Remove</button></div>
      <div class="billing-row-fields">
        <label class="wide">Campaign name<input data-billing-field="campaignName" value="${escapeHtml(row.campaignName || "")}" /></label>
        <label class="wide">Line item name<input data-billing-field="lineName" value="${escapeHtml(row.lineName || "")}" /></label>
        <label>Salesforce ID<input data-billing-field="sfid" value="${escapeHtml(row.sfid || "")}" /></label>
        <label>PO #<input data-billing-field="po" value="${escapeHtml(row.po || "")}" /></label>
        <label>Numbers from<select data-billing-field="source">${Object.entries(BILLING_SOURCES).map(([value, label]) => option(value, label, row.source)).join("")}</select></label>
        <label>Billed as<select data-billing-field="rateType">${Object.entries(RATE_TYPES).map(([value, label]) => option(value, label, row.rateType)).join("")}</select></label>
        <label>${row.rateType === "flat" ? "Fee" : row.rateType === "spend" ? "IO rate (shown only)" : "Rate"}<input data-billing-field="rate" inputmode="decimal" value="${escapeHtml(String(row.rate ?? ""))}" /></label>
        <label>Discount %<input data-billing-field="discount" inputmode="decimal" value="${escapeHtml(String(row.discount || ""))}" placeholder="0" /></label>
        <label>IO amount<input data-billing-field="ioAmount" inputmode="decimal" value="${escapeHtml(String(row.ioAmount || ""))}" placeholder="${rowIoAmount(row, clientLines(clientScope)) ? `From the IO: ${escapeHtml(formatExactMoney(rowIoAmount(row, clientLines(clientScope))))}` : "Total on the IO"}" /><small>Billing never goes over this.</small></label>
        <label>Monthly budget<input data-billing-field="monthlyBudget" inputmode="decimal" value="${escapeHtml(String(row.monthlyBudget || ""))}" placeholder="${rowIoMonth(row, clientLines(clientScope), billingMonth()) !== null ? `From the IO: ${escapeHtml(formatExactMoney(rowIoMonth(row, clientLines(clientScope), billingMonth())))} in ${escapeHtml(monthName(billingMonth()))}` : "Only if the IO sets one"}" /><small>Caps each month. The IO’s monthly amounts fill in on their own.</small></label>
        <label>Billed before the dashboard<input data-billing-field="billedBefore" inputmode="decimal" value="${escapeHtml(String(row.billedBefore || ""))}" placeholder="0" /><small>Billed in months before you used this. ${(() => { const before = billedBefore(config, row, billingMonth()); return before ? `${escapeHtml(formatExactMoney(before))} billed before ${escapeHtml(monthLabel(billingMonth()))} in all.` : ""; })()}</small></label>
        <label class="wide">Note<input data-billing-field="note" value="${escapeHtml(row.note || "")}" /></label>
      </div>
      <fieldset class="billing-lines"><legend>Dashboard lines in this row</legend>${lines.map(line => `<label><input type="checkbox" data-billing-line="${escapeHtml(line.name)}"${(row.lines || []).includes(line.name) ? " checked" : ""} /> ${escapeHtml(lineLabelText(line))}</label>`).join("") || "<small>No lines on the dashboard yet.</small>"}</fieldset>
    </div>`).join("") : '<p class="billing-empty">No billing rows yet. Fill them from last month’s billing file, or add a row.</p>';
  renderBillingPreview();
}

function billingResult(client, month) {
  const config = billingConfig(client);
  const lines = clientLines(client);
  const ioAmounts = Object.fromEntries((config.rows || []).map(row => [row.id, rowIoAmount(row, lines)]));
  const ioMonthly = Object.fromEntries((config.rows || []).map(row => [row.id, rowIoMonth(row, lines, month)]));
  const ioDates = Object.fromEntries((config.rows || []).map(row => [row.id, rowIoDates(row, lines)]));
  const result = attachLineDays(computeClientBilling(config, lines, month, todayLocal(), { ioAmounts, ioMonthly, ioDates }), lines);
  if (result.pace) result.pace.month = month;
  return result;
}
function moneyText(value) { return formatExactMoney(value); }
/** Line names without their campaign ("NY" for "McMaster Q3 2026 - Zeta — NY"), the first few then a count. */
function listLines(names) {
  const short = names.map(name => name.includes(" — ") ? name.split(" — ").slice(1).join(" — ") : name);
  return short.length > 3 ? `${short.slice(0, 3).join(", ")} and ${short.length - 3} more` : short.join(", ");
}
function dayList(days) { return days.length > 4 ? `${shortDate(days[0])} to ${shortDate(days.at(-1))} (${days.length} days)` : days.map(shortDate).join(", "); }
function billingStatusText(result) {
  if (!result.rows.length) return "Not set up";
  if (result.running) return result.through ? `Month to date through ${shortDate(result.through)} · final numbers after the month ends` : "Month to date · no data this month yet";
  if (result.noDataLines?.length) return `Needs data: no DCM or DSP days for ${listLines(result.noDataLines)}`;
  if (result.unavailable.length) return `Needs data: ${result.unavailable.join(", ")} has no numbers for these dates`;
  if (result.missingDays.length) return `Missing ${dayList(result.missingDays)}`;
  if (result.pendingDays?.length) return `Data through ${shortDate(result.dataThrough)} · ${dayList(result.pendingDays)} not in yet`;
  return "Ready";
}
// The client's billing preview shows the month billing is on (this month, or last month in the first week); you can
// switch to another recent month.
function billingPreviewMonths() { return Array.from({ length: 13 }, (_, index) => previousMonth(new Date(Date.UTC(new Date().getFullYear(), new Date().getMonth() - index + 1, 15)))); }
/** Why a row bills nothing: its lines ended, or none of them are on the dashboard; with the fix one click away. */
function rowProblem(item, month) {
  return `${rowGaps(item, month)}${reviewControls(item, month)}`;
}
/** "Looks good" for a row whose gaps are expected (live from the 5th), or the note that you already said so. */
function reviewControls(item, month) {
  const open = item.missingDays.length || item.pendingDays?.length || item.noDataLines?.length;
  if (open) {
    // Say exactly what the check covers, so a line that did run isn't marked fine by accident.
    const covers = [[...item.missingDays, ...(item.pendingDays || [])].length ? dayList([...item.missingDays, ...(item.pendingDays || [])].sort()) : "", item.noDataLines?.length ? listLines(item.noDataLines) : ""].filter(Boolean).join(" and ");
    return `<small class="billing-review"><button class="secondary-button billing-review-button" type="button" data-billing-review="${escapeHtml(item.row.id)}" data-billing-for="${month}">✓ Looks good, nothing to bill for ${escapeHtml(covers)}</button> Use this when the gaps are expected, like a campaign that went live mid-month.</small>`;
  }
  if (item.reviewed) return `<small class="billing-reviewed">✓ Gaps marked as fine${item.reviewed.at ? ` on ${escapeHtml(new Date(item.reviewed.at).toLocaleDateString([], { month: "short", day: "numeric" }))}` : ""}${item.reviewed.days.length ? ` · ${escapeHtml(dayList(item.reviewed.days))}` : ""}${item.reviewed.lines.length ? ` · ${escapeHtml(listLines(item.reviewed.lines))}` : ""} <button class="text-button" type="button" data-billing-unreview="${escapeHtml(item.row.id)}" data-billing-for="${month}">Undo</button></small>`;
  return "";
}
function rowGaps(item, month) {
  const lines = clientLines(clientScope);
  const known = (item.row.lines || []).filter(name => lines.some(line => line.name === name));
  const unbilled = unbilledCampaigns(clientScope, month, billingConfig(clientScope));
  const move = unbilled.map(campaign => `<button class="text-button" type="button" data-billing-move-row="${escapeHtml(item.row.id)}" data-billing-campaign="${escapeHtml(campaign.key)}" data-billing-for="${month}">Bill ${escapeHtml(campaign.name)} on this row</button>`).join(" ");
  if (!known.length) return `<small class="billing-problem">None of this row’s lines are on the dashboard. ${move || `<button class="text-button" type="button" data-billing-pick-lines="${escapeHtml(item.row.id)}">Pick its lines ›</button>`}</small>`;
  if (item.notLive) return `<small class="billing-problem">Its lines ran before or after ${escapeHtml(monthName(month))}. ${move || ""}</small>`;
  if (item.noDataLines?.length) {
    const names = item.noDataLines;
    const which = names.length === known.length ? (known.length === 1 ? "its line" : "any of its lines") : `${names.length} of its ${known.length} lines`;
    return `<small class="billing-problem">No DCM or DSP days from ${escapeHtml(shortDate(item.period.from))} to ${escapeHtml(shortDate(item.period.to))} for ${which}:</small><ul class="billing-missing-lines">${names.map(name => `<li>${escapeHtml(listLines([name]))}</li>`).join("")}</ul><small class="billing-problem">If they ran, import the DCM or DSP report and put their placements on these lines (the “not on a line” list). If they didn’t run this month, take them off the row. <button class="text-button" type="button" data-billing-drop-lines="${escapeHtml(item.row.id)}" data-billing-lines="${escapeHtml(JSON.stringify(names))}">Take ${names.length === 1 ? "it" : "them"} off this row</button></small>`;
  }
  if (item.unavailable && !item.quantity) return `<small class="billing-problem">No DCM or DSP days for ${known.length === 1 ? "its line" : "its lines"} from ${escapeHtml(shortDate(item.period.from))} to ${escapeHtml(shortDate(item.period.to))}. Billing reads only DCM and DSP, so import the DCM or DSP report for these dates.</small>`;
  if (item.missingDays.length) return `<small class="billing-problem">No DCM or DSP numbers for ${escapeHtml(dayList(item.missingDays))}. If the campaign wasn’t live then, those days have nothing to bill.</small>`;
  if (item.pendingDays?.length) return `<small class="billing-note-inline">Data through ${escapeHtml(shortDate(item.through))}. ${escapeHtml(dayList(item.pendingDays))} not in yet.</small>`;
  if (!item.quantity && !item.unavailable) return `<small class="billing-problem">No delivery found for these dates in its ${known.length} line${known.length === 1 ? "" : "s"}${Object.keys(item.lineSources || {}).length ? "" : ""}. Check the DCM or DSP report covers them.</small>`;
  return "";
}
/** Under a row's billable: how far it is from what the IO expects (shown once, on the row's last period). */
function rowPaceText(result, item) {
  const pace = result.pace?.rows.find(row => row.id === item.row.id);
  if (!pace || pace.deviation === null || result.rows.filter(other => other.row.id === item.row.id).at(-1) !== item) return "";
  const off = Math.round(pace.deviation * 100);
  return `<small class="pace-row ${Math.abs(off) <= 10 ? "on" : off > 0 ? "over" : "under"}">${Math.abs(off) <= 1 ? "On pace" : `${Math.abs(off)}% ${off > 0 ? "over" : "under"}`} · ${moneyText(result.running ? pace.expectedToDate : pace.expected)} expected</small>`;
}
/** The always-visible line: the month, where it stands, its total so far, and the download. */
function billingHead(result, month, config, client = clientScope) {
  const months = billingPreviewMonths();
  return `<div class="billing-preview-head"><div class="month-stepper"><button class="month-step" type="button" data-billing-step="1" aria-label="Previous month"${month === months.at(-1) ? " disabled" : ""}>‹</button><select class="billing-month-select" data-billing-preview-month aria-label="Billing month">${months.map(option => `<option value="${option}"${option === month ? " selected" : ""}>${escapeHtml(monthLabel(option))}</option>`).join("")}</select><button class="month-step" type="button" data-billing-step="-1" aria-label="Next month"${month === months[0] ? " disabled" : ""}>›</button></div>${!result.ready && !result.running && problemRowId(result) ? `<button type="button" class="billing-status warn billing-jump-status" data-billing-show="${escapeHtml(problemRowId(result))}" title="Show the row this is about">` : `<span class="billing-status ${result.ready ? "ready" : result.running ? "progress" : "warn"}">`}${escapeHtml(billingStatusText(result))}${!result.ready && !result.running && problemRowId(result) ? " ›</button>" : "</span>"}<strong>${moneyText(result.total)}</strong><label class="billing-by-line" title="List each dashboard line under its billing line item in the downloaded file. The total stays the same."><input type="checkbox" data-billing-by-line${config.fileByLine ? " checked" : ""} /> Break out by line</label><button class="secondary-button" type="button" data-billing-download="${escapeHtml(client)}" data-billing-month="${month}">Download</button></div>${emptyRowsNotice(result)}${unbilledNotice(client, month, config)}${paceBar(result.pace, result.running)}${month === todayLocal().slice(0, 7) ? projectionField(config, month, result.pace, client) : ""}${billingNote(config, month)}`;
}
/** The client's campaigns live this month whose lines no billing row includes, one entry per campaign. */
function unbilledCampaigns(client, month, config) {
  const range = { from: `${month}-01`, to: new Date(Date.UTC(Number(month.slice(0, 4)), Number(month.slice(5, 7)), 0)).toISOString().slice(0, 10) };
  const billed = new Set((config.rows || []).flatMap(row => row.lines || []));
  // Added-value campaigns cost nothing, so they never need a billing row.
  const lines = clientLines(client).filter(line => !billed.has(line.name) && !campaignTotals[groupKey(line)]?.noCost && (!line.startDate || line.startDate <= range.to) && (!line.endDate || line.endDate >= range.from) && campaignStatus[groupKey(line)] !== "canceled");
  const groups = new Map();
  for (const line of lines) groups.set(groupKey(line), [...(groups.get(groupKey(line)) || []), line]);
  return [...groups].map(([key, list]) => ({ key, name: campaignGroupName(list[0]), lines: list }));
}
function emptyRowsNotice(result) {
  const empty = [...new Map(result.rows.filter(item => item.notLive || (item.unavailable && !item.quantity)).map(item => [item.row.id, item.row.lineName || item.row.campaignName])).entries()];
  return empty.length ? `<div class="billing-unbilled"><b>Billing nothing this month:</b> ${empty.map(([id, name]) => `<button class="billing-jump" type="button" data-billing-show="${escapeHtml(id)}">${escapeHtml(name)} ›</button>`).join(" ")} <span>Click one to see why and fix it.</span></div>` : "";
}
/** The first row that needs attention: billing nothing, missing days, or no numbers for its dates. */
function problemRowId(result) { return result.rows.find(item => item.notLive || item.unavailable || item.missingDays.length || item.pendingDays?.length)?.row.id || null; }
function unbilledNotice(client, month, config) {
  if (!config.rows?.length) return "";
  const missing = unbilledCampaigns(client, month, config);
  return missing.length ? `<div class="billing-unbilled"><b>Not in any billing row:</b> ${missing.map(item => `${escapeHtml(item.name)} (${item.lines.length} line${item.lines.length === 1 ? "" : "s"}) <button class="text-button" type="button" data-billing-add-campaign="${escapeHtml(item.key)}" data-billing-client="${escapeHtml(client)}" data-billing-for="${month}">Add a row</button>`).join(" · ")}</div>` : "";
}
/** This month's projected spend, updated each Friday from the doc in Slack, next to what the IO expects. */
function projectionField(config, month, pace, client) {
  const latest = latestProjection(config, month);
  const due = projectionDue(config, todayLocal());
  const versus = latest && pace?.expected > 0 ? Math.round((latest.amount - pace.expected) / pace.expected * 100) : null;
  // Until you type one in, the projection is what the IO expects for the month: its monthly amounts, else its daily share.
  const fromIo = pace?.expected > 0 ? `IO projection ${moneyText(pace.expected)} (${pace.basis === "days" ? "IO spread by day" : pace.basis === "mixed" ? "IO monthly amounts and daily share" : "IO monthly amounts"})` : "";
  const detail = latest ? [`Updated ${new Date(latest.at).toLocaleDateString([], { month: "short", day: "numeric" })}`, versus === null ? "" : Math.abs(versus) <= 1 ? "in line with the IO" : `${Math.abs(versus)}% ${versus > 0 ? "over" : "under"} the IO’s ${moneyText(pace.expected)}`].filter(Boolean).join(" · ") : fromIo || "Not set yet";
  const hint = pace?.basis === "days" ? '<small class="projection-hint">This IO has no monthly amounts saved. Re-upload the IO PDF, or use Edit IO, to project from its monthly amounts.</small>' : "";
  return `<div class="projection-field${due ? " due" : ""}"><label>Projected spend for ${escapeHtml(monthName(month))}<input inputmode="decimal" data-billing-projection="${escapeHtml(client)}" data-projection-month="${month}" value="${latest ? escapeHtml(String(latest.amount)) : pace?.expected > 0 ? escapeHtml(String(pace.expected)) : ""}" placeholder="From Friday’s doc" /></label><small>${escapeHtml(detail)}${due ? ' · <b>Update for this week</b>' : ""}</small>${hint}</div>`;
}
/** Saves a projection typed anywhere (the client's billing panel or the Billing page). */
function saveProjection(input) {
  const text = input.value.trim().replace(/[$,\s]/g, "");
  const amount = text === "" ? NaN : Number(text);
  if (text !== "" && !Number.isFinite(amount)) { showToast("That isn't a number", "Type the projected spend, like 52000."); return; }
  const client = input.dataset.billingProjection;
  billing[client] = setProjection(billingConfig(client), input.dataset.projectionMonth, amount);
  saveBilling();
  if (clientScope === client) renderBillingPreview();
  if (pageView === "billing") renderBillingPage();
}
document.addEventListener("change", event => {
  const input = event.target.closest("[data-billing-projection]");
  if (input) saveProjection(input);
});
/** Billed so far against what the IO expects this month, with a tick at where it should be by now. */
function paceBar(pace, running) {
  if (!pace || !(pace.expected > 0)) return "";
  const percent = value => `${Math.round(value * 100)}%`;
  const scale = Math.max(pace.expected, pace.delivered);
  const off = pace.deviation === null ? null : Math.round(pace.deviation * 100);
  const state = off === null ? "" : Math.abs(off) <= 10 ? "on" : off > 0 ? "over" : "under";
  const words = off === null ? "" : Math.abs(off) <= 1 ? "on pace" : `${Math.abs(off)}% ${off > 0 ? "over" : "under"}${running ? " for this point in the month" : ""}`;
  const basis = { month: "from the IO’s monthly amounts", mixed: "from the IO’s monthly amounts where it has them, the rest spread by day", days: "the IO spread evenly by day" }[pace.basis];
  return `<div class="pace-bar ${state}"><div class="pace-bar-text"><span>${escapeHtml(monthName(pace.month || ""))} pace</span><b>${moneyText(pace.delivered)}</b> of <abbr title="${escapeHtml(`Expected ${basis}`)}">${moneyText(pace.expected)}</abbr> expected this month${running ? ` · ${moneyText(pace.expectedToDate)} expected by now` : ""}${words ? ` · <em>${escapeHtml(words)}</em>` : ""}</div><div class="pace-track" role="img" aria-label="${escapeHtml(`${moneyText(pace.delivered)} of ${moneyText(pace.expected)} expected${words ? `, ${words}` : ""}`)}"><span class="pace-fill" style="width:${percent(pace.delivered / scale)}"></span>${running ? `<i class="pace-mark" title="Expected by now" style="left:${percent(pace.expectedToDate / scale)}"></i>` : ""}${pace.delivered > pace.expected ? `<i class="pace-end" title="Expected for the month" style="left:${percent(pace.expected / scale)}"></i>` : ""}</div></div>`;
}
/** Under the preview: when this month was downloaded, and what the month before it billed. */
function billingNote(config, month) {
  const entry = config.history?.[month];
  if (entry && month < todayLocal().slice(0, 7)) return `<p class="billing-note">${escapeHtml(`${monthLabel(month)} billed ${moneyText(entry.total || 0)}${entry.downloadedAt ? `, downloaded ${new Date(entry.downloadedAt).toLocaleDateString([], { month: "short", day: "numeric" })}` : entry.importedAt ? ", from your billing file" : ""}${entry.from && entry.to ? ` (${shortDate(entry.from)} to ${shortDate(entry.to)})` : ""}. Each row shows what was billed beside what the dashboard works out now.`)}</p>`;
  const done = entry?.downloadedAt ? `Downloaded ${new Date(entry.downloadedAt).toLocaleDateString([], { month: "short", day: "numeric" })}.` : entry?.importedAt ? "Read from your billing file." : "";
  const lastMonth = Object.keys(config.history || {}).filter(key => key < month).sort().at(-1);
  const last = lastMonth ? `Last billed: ${monthLabel(lastMonth)}, ${moneyText(config.history[lastMonth].total || 0)}${config.history[lastMonth].importedAt ? " (from your billing file)" : ""}.` : "";
  return done || last ? `<p class="billing-note">${escapeHtml([done, last].filter(Boolean).join(" "))}</p>` : "";
}
/**
 * Under a billing row: each of its lines with the days and numbers it bills, so the row's total can be checked line
 * by line against the DCM or DSP report.
 */
function lineBreakout(item) {
  const details = item.lineDetails || [];
  if (!details.length) return "";
  const second = item.row.rateType === "cpv" ? ["Completions", "videoCompletions"] : item.row.rateType === "spend" ? ["Spend", "spend"] : ["Clicks", "clicks"];
  const short = name => name.includes(" — ") ? name.split(" — ").slice(1).join(" — ") : name;
  const dataText = detail => detail.noData ? "No DCM or DSP days"
    : `${shortDate(detail.from)} to ${shortDate(detail.through)} · ${detail.days} day${detail.days === 1 ? "" : "s"}${detail.missing.length ? ` · missing ${dayList(detail.missing)}` : ""}${detail.pending.length ? ` · ${dayList(detail.pending)} not in yet` : ""}`;
  const rows = details.map(detail => `<tr class="${(detail.noData && !detail.reviewed) || detail.missing.length ? "breakout-problem" : detail.reviewed ? "breakout-reviewed" : ""}"><td>${escapeHtml(short(detail.name))}</td><td>${escapeHtml(detail.source ? BILLING_SOURCES[detail.source] : "—")}</td><td>${escapeHtml(dataText(detail))}</td><td>${formatCount(detail.totals.impressions || 0)}</td><td>${second[1] === "spend" ? moneyText(detail.totals.spend || 0) : formatCount(detail.totals[second[1]] || 0)}</td><td>${detail.billable === null ? "—" : moneyText(detail.billable)}</td></tr>`).join("");
  const sum = details.reduce((total, detail) => total + (detail.billable || 0), 0);
  return `<tr class="billing-breakout-row"><td colspan="5"><details class="billing-breakout"${item.noDataLines?.length || item.missingDays.length ? " open" : ""}><summary>See each line (${details.length})</summary><table class="breakout-table"><thead><tr><th>Line</th><th>From</th><th>Data</th><th>Impressions</th><th>${second[0]}</th><th>Billable</th></tr></thead><tbody>${rows}</tbody>${item.row.rateType !== "flat" ? `<tfoot><tr><td colspan="5">Lines together${item.capped ? " (before the IO cap)" : ""}</td><td>${moneyText(Math.round(sum * 100) / 100)}</td></tr></tfoot>` : ""}</table></details></td></tr>`;
}

/** Opens Line items and setup at a row's line in the table, and points it out. */
function showBillingRow(id) {
  const setup = document.querySelector("#billing-setup");
  setup.open = true;
  const rows = [...document.querySelectorAll(`#billing-lines-table [data-billing-row-item="${CSS.escape(id)}"]`)];
  const target = rows.find(row => row.querySelector(".billing-problem")) || rows[0];
  if (!target) { setup.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
  // Open the row's line breakout so the line the problem is about is right there.
  const breakout = rows.at(-1)?.nextElementSibling?.querySelector(".billing-breakout");
  if (breakout) breakout.open = true;
  target.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
  rows.forEach(row => { row.classList.remove("billing-flash"); void row.offsetWidth; row.classList.add("billing-flash"); });
  const focusable = target.querySelector(".billing-problem button, .billing-problem a");
  if (!focusable) target.tabIndex = -1;
  (focusable || target).focus({ preventScroll: true });
}

/**
 * For a month already billed: what the billing file (or your download) said for this row, beside what the dashboard
 * works out now. Shown once, on the row's last period, so you can check a past month is right.
 */
function billedCheck(result, item, entry) {
  if (!entry?.rows || !(item.row.id in entry.rows) || result.rows.filter(other => other.row.id === item.row.id).at(-1) !== item) return "";
  const billed = Number(entry.rows[item.row.id]) || 0;
  const here = result.rows.filter(other => other.row.id === item.row.id).reduce((sum, other) => sum + (other.billable || 0), 0);
  const gap = here - billed;
  const close = Math.abs(gap) <= Math.max(1, billed * 0.01);
  return `<small class="billed-check ${close ? "match" : "off"}">Billed ${moneyText(billed)}${close ? " · matches" : ` · dashboard ${gap > 0 ? "+" : "−"}${moneyText(Math.abs(gap))}`}</small>`;
}

function renderBillingPreview() {
  if (!clientScope) return;
  const preview = document.querySelector("#billing-preview");
  const month = billingPreviewMonths().includes(preview.dataset.month) ? preview.dataset.month : billingMonth();
  const result = billingResult(clientScope, month);
  const config = billingConfig(clientScope);
  document.querySelector("#billing-preview").innerHTML = result.rows.length ? `${billingHead(result, month, config)}` : '<p class="billing-empty">No billing set up yet. Upload last month’s billing file and this month fills in from your DCM and DSP reports.</p>';
  document.querySelector("#billing-lines-table").innerHTML = result.rows.length ? `<table class="billing-table"><thead><tr><th>Line item</th><th>Period</th><th>Quantity</th><th>Rate</th><th>Billable</th></tr></thead><tbody>${result.rows.map(item => `<tr data-billing-row-item="${escapeHtml(item.row.id)}"><td>${escapeHtml(item.row.lineName || item.row.campaignName || "—")}<small>${escapeHtml(`${BILLING_SOURCES[item.source] || BILLING_SOURCES[item.row.source]}${item.source && item.row.source !== "report" && item.source !== item.row.source ? ` (no newer ${BILLING_SOURCES[item.row.source]} days)` : ""}`)} · ${escapeHtml(RATE_TYPES[item.row.rateType])}</small></td><td>${escapeHtml(item.period.label || `${shortDate(item.period.from)} to ${shortDate(item.period.to)}`)}</td><td>${formatCount(item.quantity)}</td><td>${escapeHtml(item.row.rateType === "spend" ? "spend" : String(item.rate))}</td><td>${moneyText(item.billable)}${item.capped ? `<small class="billing-capped">Capped at the IO · ${moneyText(item.deliveredBillable)} delivered</small>` : ""}${billedCheck(result, item, config.history?.[month])}${rowPaceText(result, item)}${rowProblem(item, month)}</td></tr>${lineBreakout(item)}`).join("")}</tbody></table>` : "";
}

document.querySelector("#client-billing").addEventListener("change", event => {
  if (!clientScope) return;
  const byLine = event.target.closest("[data-billing-by-line]");
  if (byLine) {
    billingConfig(clientScope).fileByLine = byLine.checked;
    saveBilling();
    if (pageView === "billing") renderBillingPage();
    showToast(byLine.checked ? "Breaking out by line" : "One row per line item", byLine.checked ? `${clientScope}’s billing file lists each line under its billing line item. The total stays the same.` : `${clientScope}’s billing file has one row per billing line item again.`);
    return;
  }
  const previewMonth = event.target.closest("[data-billing-preview-month]");
  if (previewMonth) { document.querySelector("#billing-preview").dataset.month = previewMonth.value; renderBillingPreview(); return; }
  const config = billingConfig(clientScope);
  const clientField = event.target.closest("[data-billing-client]");
  if (clientField) {
    const key = clientField.dataset.billingClient;
    if (key === "periods") {
      config.periods = clientField.value.split(/\n+/).map(text => text.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})\s*-\s*(\d{1,2})\/(\d{1,2})\/(\d{4})/)).filter(Boolean).map(match => ({ from: `${match[3]}-${match[1].padStart(2, "0")}-${match[2].padStart(2, "0")}`, to: `${match[6]}-${match[4].padStart(2, "0")}-${match[5].padStart(2, "0")}` }));
    } else config[key] = clientField.value;
    saveBilling();
    if (key === "periodMode") renderClientBilling(); else renderBillingPreview();
    return;
  }
  const rowElement = event.target.closest("[data-billing-row]");
  if (!rowElement) return;
  const row = config.rows.find(item => item.id === rowElement.dataset.billingRow);
  if (!row) return;
  const field = event.target.closest("[data-billing-field]");
  const lineBox = event.target.closest("[data-billing-line]");
  if (field) row[field.dataset.billingField] = ["rate", "discount", "ioAmount", "monthlyBudget", "billedBefore"].includes(field.dataset.billingField) ? field.value.trim().replace(/[$,\s]/g, "") : field.value;
  if (lineBox) row.lines = lineBox.checked ? [...new Set([...(row.lines || []), lineBox.dataset.billingLine])] : (row.lines || []).filter(name => name !== lineBox.dataset.billingLine);
  saveBilling();
  if (field?.dataset.billingField === "rateType") renderClientBilling(); else renderBillingPreview();
});
document.querySelector("#client-billing").addEventListener("click", event => {
  const step = event.target.closest("[data-billing-step]");
  if (step && clientScope) {
    const months = billingPreviewMonths();
    const preview = document.querySelector("#billing-preview");
    const current = months.includes(preview.dataset.month) ? preview.dataset.month : billingMonth();
    const next = months[months.indexOf(current) + Number(step.dataset.billingStep)];
    if (next) { preview.dataset.month = next; renderBillingPreview(); preview.querySelector(`[data-billing-step="${step.dataset.billingStep}"]`)?.focus(); }
    return;
  }
  const show = event.target.closest("[data-billing-show]");
  if (show) { showBillingRow(show.dataset.billingShow); return; }
  const review = event.target.closest("[data-billing-review], [data-billing-unreview]");
  if (review && clientScope) {
    const month = review.dataset.billingFor;
    const id = review.dataset.billingReview || review.dataset.billingUnreview;
    if (review.dataset.billingReview) {
      // Every period of the row this month (custom billing periods split a month in two).
      const items = billingResult(clientScope, month).rows.filter(item => item.row.id === id);
      billing[clientScope] = items.reduce((config, item) => reviewBillingRow(config, month, item), billingConfig(clientScope));
    } else billing[clientScope] = unreviewBillingRow(billingConfig(clientScope), month, id);
    saveBilling();
    renderClientBilling();
    if (pageView === "billing") renderBillingPage();
    showToast(review.dataset.billingReview ? "Marked as fine" : "Gaps showing again", review.dataset.billingReview ? `${monthLabel(month)} no longer waits on those days. Undo is on the row.` : `${monthLabel(month)} shows the row’s gaps again.`);
    return;
  }
  const drop = event.target.closest("[data-billing-drop-lines]");
  if (drop && clientScope) {
    const config = billingConfig(clientScope);
    const row = config.rows.find(item => item.id === drop.dataset.billingDropLines);
    const names = JSON.parse(drop.dataset.billingLines);
    if (row) {
      row.lines = (row.lines || []).filter(name => !names.includes(name));
      saveBilling();
      renderClientBilling();
      if (pageView === "billing") renderBillingPage();
      showToast("Lines taken off the row", `${listLines(names)} no longer bill${names.length === 1 ? "s" : ""} on ${row.lineName || row.campaignName}. Tick ${names.length === 1 ? "it" : "them"} under the row’s lines to add ${names.length === 1 ? "it" : "them"} back.`);
    }
    return;
  }
  const pick = event.target.closest("[data-billing-pick-lines]");
  if (pick) {
    const row = document.querySelector(`#billing-rows [data-billing-row="${CSS.escape(pick.dataset.billingPickLines)}"]`);
    const box = row?.querySelector("[data-billing-line]");
    (box || row)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
    box?.focus({ preventScroll: true });
    return;
  }
  const remove = event.target.closest("[data-billing-remove]");
  if (remove && clientScope) {
    const config = billingConfig(clientScope);
    config.rows = config.rows.filter(row => row.id !== remove.dataset.billingRemove);
    saveBilling();
    renderClientBilling();
  }
});
// Moves a row whose lines have ended onto a campaign no row bills yet (the next IO for the same placement).
document.querySelector("#client-billing").addEventListener("click", event => {
  const button = event.target.closest("[data-billing-move-row]");
  if (!button || !clientScope) return;
  const config = billingConfig(clientScope);
  const row = config.rows.find(item => item.id === button.dataset.billingMoveRow);
  const campaign = unbilledCampaigns(clientScope, button.dataset.billingFor, config).find(item => item.key === button.dataset.billingCampaign);
  if (!row || !campaign) return;
  row.lines = campaign.lines.map(line => line.name);
  row.source = defaultSource(campaign.lines);
  saveBilling();
  renderCampaigns(document.querySelector("#client-filter").value);
  showToast("Row updated", `${row.lineName || row.campaignName} now bills ${campaign.name}. Rename the row under Line items and setup if the billing file should show the new name.`);
});
// A row for a campaign no row bills yet: its lines, the source they have data from, and the IO's rate.
document.querySelector("#client-billing").addEventListener("click", event => {
  const button = event.target.closest("[data-billing-add-campaign]");
  if (!button) return;
  const client = button.dataset.billingClient;
  const config = billingConfig(client);
  const item = unbilledCampaigns(client, button.dataset.billingFor, config).find(entry => entry.key === button.dataset.billingAddCampaign);
  if (!item) return;
  const ioLine = campaignTotals[item.key] ? ioLines(campaignTotals[item.key]).find(line => Number.isFinite(line.rate)) : null;
  const rateType = /cpv/i.test(ioLine?.rateType || "") ? "cpv" : "cpm";
  const template = config.rows.find(row => row.sfid) || {};
  config.rows.push({ id: newRowId(), campaignName: item.name, lineName: item.name, sfid: salesforce.ids[item.key] || "", po: "", source: defaultSource(item.lines), rateType, rate: ioLine?.rate ?? template.rate ?? "", discount: "", note: "", lines: item.lines.map(line => line.name) });
  saveBilling();
  renderClientBilling();
  showToast("Row added", `${item.name} bills ${ioLine?.rate ? `at the IO's $${ioLine.rate} ${rateType.toUpperCase()}` : "once you add its rate"}. Check it under Line items and setup.`);
});
document.querySelector("#billing-add-row").addEventListener("click", () => {
  if (!clientScope) return;
  const lines = clientLines(clientScope);
  billingConfig(clientScope).rows.push({ id: newRowId(), campaignName: "", lineName: "", sfid: "", po: "", source: defaultSource(lines), rateType: "cpm", rate: "", discount: "", note: "", lines: lines.map(line => line.name) });
  saveBilling();
  renderClientBilling();
});
document.querySelector("#billing-template-input").addEventListener("change", async event => {
  const file = event.target.files[0];
  event.target.value = "";
  if (!file || !clientScope) return;
  try {
    const names = await readSheetNames(file);
    const sheet = names.find(name => /final billing/i.test(name)) || names[0];
    const parsed = parseBillingSheet(await readXlsxFile(file, { sheet }));
    if (!parsed?.rows.length) { showToast("No billing rows found", "Look for a Final Billing tab with a Customer / Agency header row."); return; }
    const config = billingConfig(clientScope);
    const lines = clientLines(clientScope);
    config.agency = parsed.agency || config.agency;
    config.advertiser = parsed.advertiser || config.advertiser;
    config.currency = parsed.currency || config.currency;
    if (parsed.periods.length) { config.periodMode = "custom"; config.periods = parsed.periods; }
    // A row you've set up before keeps its id (so its billing history still counts), its lines, and its IO settings.
    const sameRow = (a, b) => (a.lineName || "").trim().toLowerCase() === (b.lineName || "").trim().toLowerCase() && (a.campaignName || "").trim().toLowerCase() === (b.campaignName || "").trim().toLowerCase();
    const before = config.rows || [];
    const rows = parsed.rows.map(row => {
      const existing = before.find(item => sameRow(item, row));
      if (existing) return { ...existing, ...row, source: existing.source, lines: existing.lines };
      const matched = guessLines(row, lines);
      // A billing row's Salesforce ID also links the campaigns its lines belong to.
      if (isOpportunityId(row.sfid)) for (const key of new Set(lines.filter(line => matched.includes(line.name)).map(groupKey))) if (!salesforce.ids[key]) setOpportunity(key, row.sfid);
      return { id: newRowId(), ...row, source: defaultSource(lines.filter(line => matched.includes(line.name))), lines: matched };
    });
    // What the file billed counts toward each row's IO, and this month picks up from where it ended.
    const month = billingFileMonth(file.name, parsed.periods, new Date());
    const kept = config.history?.[month]?.downloadedAt ? null : { ...importedHistory(month, parsed.periods, rows), fileName: file.name };
    // A file read earlier and filed under a later month (before the month fix) gives way to this one.
    if (kept) config.history = { ...Object.fromEntries(Object.entries(config.history || {}).filter(([key, entry]) => !(key > month && entry.importedAt && !entry.downloadedAt))), [month]: kept };
    config.rows = rows.map(({ billed, ...row }) => row);
    saveBilling();
    renderClientBilling();
    if (pageView === "billing") renderBillingPage();
    updateBillingReminder();
    logUpload({ fileName: file.name, kind: "billing", clients: [clientScope], detail: `${parsed.rows.length} billing row${parsed.rows.length === 1 ? "" : "s"}${kept ? ` · ${moneyText(kept.total)} billed for ${monthLabel(month)}` : ""}` });
    showToast("Billing set up", `${parsed.rows.length} row${parsed.rows.length === 1 ? "" : "s"} read from ${file.name}${kept ? `, with ${moneyText(kept.total)} billed for ${monthLabel(month)}` : ""}. Check each row’s lines and source.`);
  } catch (error) {
    showToast("Couldn't read that file", error.message);
  }
});

async function downloadBilling(client, month) {
  const config = billingConfig(client);
  const result = billingResult(client, month);
  if (!result.rows.length) return;
  for (const item of result.rows) {
    if (!["CM360", "DSP"].includes(item.source)) continue;
    const lines = (item.row.lines || []).filter(name => (item.lineSources?.[name] || item.source) === item.source);
    item.rawRows = await readRawRows(indexedDB, item.source || item.row.source, lines, item.period.from, item.period.to).catch(() => []);
  }
  const blob = await writeExcelFile(billingSheets(config, result, client)).toBlob();
  const url = URL.createObjectURL(blob);
  const link = Object.assign(document.createElement("a"), { href: url, download: billingFileName(config, client, month) });
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  // Each row's billed amount is kept, so next month's cap knows how much of the IO is left.
  const rowTotals = {};
  for (const item of result.rows) rowTotals[item.row.id] = Math.round(((rowTotals[item.row.id] || 0) + item.billable) * 100) / 100;
  config.history = { ...(config.history || {}), [month]: { from: result.window.from, to: result.window.to, downloadedAt: new Date().toISOString(), total: result.total, rows: rowTotals } };
  saveBilling();
  renderClientBilling();
  if (pageView === "billing") renderBillingPage();
  updateBillingReminder();
}
document.addEventListener("click", event => {
  const button = event.target.closest("[data-billing-download]");
  if (button) downloadBilling(button.dataset.billingDownload, button.dataset.billingMonth);
});

function billedClients() { return [...new Set(campaigns.filter(record => !isCampaignArchived(record)).map(record => record.client))].sort((a, b) => a.localeCompare(b)); }
function renderBillingPage() {
  const select = document.querySelector("#billing-month");
  const months = Array.from({ length: 12 }, (_, index) => previousMonth(new Date(Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth() - index + 1, 1))));
  const chosen = select.value || billingMonth();
  select.innerHTML = months.map(month => `<option value="${month}"${month === chosen ? " selected" : ""}>${escapeHtml(monthLabel(month))}</option>`).join("");
  const month = select.value;
  const stepper = document.querySelector('[data-stepper-for="billing-month"]');
  stepper.querySelector('[data-month-step="-1"]').disabled = select.selectedIndex === select.options.length - 1;
  stepper.querySelector('[data-month-step="1"]').disabled = select.selectedIndex === 0;
  const items = billedClients().map(client => ({ client, result: billingResult(client, month), config: billing[client] }));
  const ready = items.filter(item => item.result.ready);
  const running = items.some(item => item.result.running);
  document.querySelector("#billing-page-context").textContent = running
    ? `${monthLabel(month)} is month to date · ${moneyText(items.reduce((sum, item) => sum + item.result.total, 0))} so far across ${items.filter(item => item.result.rows.length).length} set-up client${items.filter(item => item.result.rows.length).length === 1 ? "" : "s"}. Final numbers in the first week of next month.`
    : `${ready.length} of ${items.length} client${items.length === 1 ? "" : "s"} ready for ${monthLabel(month)} · ${moneyText(ready.reduce((sum, item) => sum + item.result.total, 0))} ready to bill`;
  // Fridays: the projections still to update from this week's doc.
  const current = todayLocal().slice(0, 7);
  const due = items.filter(item => projectionDue(item.config, todayLocal()));
  const projections = document.querySelector("#billing-projections");
  projections.hidden = !items.length;
  projections.innerHTML = items.length ? `<div class="projection-head"><b>Projected spend for ${escapeHtml(monthLabel(current))}</b><span>${due.length ? `${due.length} to update from this week’s doc` : "Update each Friday from the doc in Slack"}</span></div><ul>${items.map(({ client, config }) => {
    const latest = latestProjection(config, current);
    const fromIo = config?.rows?.length ? billingResult(client, current).pace?.expected : null;
    return `<li class="${projectionDue(config, todayLocal()) ? "due" : ""}"><span>${escapeHtml(client)}<small>${latest ? `Updated ${escapeHtml(new Date(latest.at).toLocaleDateString([], { month: "short", day: "numeric" }))}` : fromIo > 0 ? "From the IO" : "Not set yet"}</small></span><input inputmode="decimal" aria-label="${escapeHtml(`Projected spend for ${client}`)}" data-billing-projection="${escapeHtml(client)}" data-projection-month="${current}" value="${latest ? escapeHtml(String(latest.amount)) : fromIo > 0 ? escapeHtml(String(fromIo)) : ""}" placeholder="$0" /></li>`;
  }).join("")}</ul>` : "";
  document.querySelector("#billing-list").innerHTML = items.map(({ client, result, config }) => {
    const downloaded = config?.history?.[month];
    return `<li><span class="billing-client"><b>${escapeHtml(client)}</b><small class="billing-status ${!result.rows.length ? "" : result.ready ? "ready" : result.running ? "progress" : "warn"}">${escapeHtml(billingStatusText(result))}${downloaded ? ` · downloaded ${escapeHtml(new Date(downloaded.downloadedAt).toLocaleDateString([], { month: "short", day: "numeric" }))}` : ""}</small></span><strong>${result.rows.length ? moneyText(result.total) : ""}</strong><span class="billing-actions">${result.rows.length ? `<button class="secondary-button" type="button" data-billing-download="${escapeHtml(client)}" data-billing-month="${month}">Download</button>` : ""}<a class="text-button" href="?client=${encodeURIComponent(client)}" data-billing-setup="${escapeHtml(client)}">${result.rows.length ? "Edit setup" : "Set up"}</a></span></li>`;
  }).join("") || '<li class="billing-empty">No clients yet.</li>';
}
document.querySelector("#billing-month").addEventListener("change", renderBillingPage);
document.querySelector('[data-stepper-for="billing-month"]').addEventListener("click", event => {
  const step = event.target.closest("[data-month-step]");
  if (!step) return;
  const select = document.querySelector("#billing-month");
  // The list runs newest first, so an earlier month is further down it.
  const index = select.selectedIndex - Number(step.dataset.monthStep);
  if (index < 0 || index >= select.options.length) return;
  select.selectedIndex = index;
  renderBillingPage();
});
document.querySelector("#billing-list").addEventListener("click", event => {
  const setup = event.target.closest("[data-billing-setup]");
  if (!setup) return;
  event.preventDefault();
  setClientScope(setup.dataset.billingSetup);
  setTimeout(() => document.querySelector("#client-billing").scrollIntoView({ block: "start" }), 50);
});

/** From the 1st, the sidebar counts set-up clients whose last month hasn't been downloaded. */
function updateBillingReminder() {
  const month = previousMonth();
  const due = Object.entries(billing).filter(([client, config]) => config.rows?.length && !config.history?.[month] && campaigns.some(record => record.client === client)).length;
  const badge = document.querySelector("#nav-billing-count");
  badge.textContent = due;
  badge.hidden = due === 0;
  badge.title = due ? `${monthLabel(month)} billing to download for ${due} client${due === 1 ? "" : "s"}` : "";
}
updateBillingReminder();

// --- Weekly status: each Monday's row per live campaign for the team status doc ---
function saveStatusCarry() { try { localStorage.setItem(STATUS_CARRY_KEY, JSON.stringify(statusCarry)); } catch { /* kept this session */ } scheduleSnapshot(); }
function saveStatusDrafts() { try { localStorage.setItem(STATUS_DRAFTS_KEY, JSON.stringify(statusDrafts)); } catch { /* drafts last this session */ } scheduleSnapshot(); }
/**
 * Each line's CPM, to price DCM impressions (DCM has no spend): its IO line's rate, else the campaign IO's, else the
 * billing row it's in, else its report's own cost per thousand.
 */
function lineRates(group) {
  const entry = campaignTotals[group.key];
  const io = entry ? ioLines(entry) : [];
  const billingRows = billing[group.client]?.rows || [];
  return Object.fromEntries(group.records.map(record => {
    const ioRate = io.find(line => line.key === record.ioLine && Number.isFinite(line.rate) && !/cpv/i.test(line.rateType || ""))?.rate ?? io.find(line => Number.isFinite(line.rate) && !/cpv/i.test(line.rateType || ""))?.rate;
    const rowRate = Number(billingRows.find(row => row.rateType === "cpm" && (row.lines || []).includes(record.name))?.rate);
    // Last resort: what the line's own report paid per thousand.
    const reportRate = Number(record.spend) > 0 && Number(record.impressions) > 0 ? Number(record.spend) / Number(record.impressions) * 1000 : null;
    return [record.name, ioRate ?? (rowRate > 0 ? rowRate : reportRate)];
  }));
}
/** Live and paused campaigns, in your client order; each row with your edits on top. */
function statusRows() {
  const today = todayLocal();
  const records = campaigns.filter(record => !isCampaignArchived(record));
  const order = orderClients([...new Set(records.map(record => record.client))], readClientOrder(localStorage));
  // Completed and canceled campaigns (by their dates or marked by you) stay out of the doc.
  const groups = groupCampaigns(records).filter(group => group.records.some(record => !isPlaceholder(record)) && group.status !== "completed" && !["completed", "canceled"].includes(campaignStatus[group.key]) && (group.status === "live" || campaignStatus[group.key] === "paused"));
  // Pacing and the KPI are written out already; DCM gaps are the alerts worth a line in the notes.
  const alerts = unacknowledgedAlerts(evaluateAlerts(records), acknowledgedAlertIds).filter(alert => String(alert.type).startsWith("delivery"));
  const edits = statusDrafts[weekKey(today)]?.rows || {};
  return groups.sort((a, b) => order.indexOf(a.client) - order.indexOf(b.client) || a.name.localeCompare(b.name)).map(group => {
    const row = campaignStatusRow({ group, log: briefLog, alerts: alerts.filter(alert => groupKey(alert.campaign) === group.key), today, kpiTolerance: alertRules.kpiTolerance, io: campaignTotals[group.key] || null, rates: lineRates(group) });
    const carry = statusCarry[group.key] || {};
    const schedule = { weekly: "Weekly", biweekly: "Bi-weekly", monthly: "Monthly" }[reporting.clients?.[group.client]?.cadence];
    return { ...row, cadence: carry.cadence ?? (schedule || ""), reportName: carry.reportName || "", carry, ...(edits[group.key] || {}), drafted: row, edited: Object.keys(edits[group.key] || {}) };
  });
}
function renderStatusPage() {
  const today = todayLocal();
  const { thisWeek } = statusWeeks(today);
  const rows = statusRows();
  const done = statusDrafts[weekKey(today)]?.doneAt;
  document.querySelector("#status-title").textContent = `Status doc for ${shortDate(thisWeek.from)} to ${shortDate(thisWeek.to)}`;
  document.querySelector("#status-context").textContent = done ? `Marked done ${new Date(done).toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })}. ${rows.length} campaign${rows.length === 1 ? "" : "s"}.` : `${rows.length} campaign${rows.length === 1 ? "" : "s"} to update. Edit what you need, then copy each row in.`;
  document.querySelector("#status-done").textContent = done ? "Done for this week ✓" : "Mark this week done";
  const field = (row, key, label, multiline = false) => `<label class="status-field${multiline ? " wide" : ""}${row.edited.includes(key) ? " edited" : ""}">${escapeHtml(label)}${multiline ? `<textarea rows="3" data-status-field="${key}">${escapeHtml(row[key] || "")}</textarea>` : `<input data-status-field="${key}" value="${escapeHtml(row[key] || "")}" />`}</label>`;
  document.querySelector("#status-list").innerHTML = rows.length ? rows.map(row => `<section class="status-card" data-status-row="${escapeHtml(row.key)}">
      <header><div><b>${escapeHtml(row.name)}</b><small>${escapeHtml(row.client)}</small></div><select class="status-track ${escapeHtml(row.track.toLowerCase().replace(/[^a-z]+/g, "-"))}" data-status-field="track" aria-label="On or off track">${["On Track", "Watch", "Off Track", "Not Tracking"].map(option => `<option${option === row.track ? " selected" : ""}>${option}</option>`).join("")}</select><button class="secondary-button" type="button" data-status-copy="${escapeHtml(row.key)}">Copy row</button></header>
      ${row.lastWeek || row.thisWeek ? `<p class="status-facts">${escapeHtml([row.lastWeek && `Last week ${row.lastWeek}`, row.thisWeek && `this week ${row.thisWeek}`, row.change].filter(Boolean).join(" · "))}</p>` : ""}
      <div class="status-fields">${field(row, "performance", "Performance notes & optimizations", true)}${field(row, "notes", "Notes", true)}<label class="status-field"><span>Date last updated</span><input value="${escapeHtml(`${Number(row.updated.slice(5, 7))}/${Number(row.updated.slice(8, 10))}/${row.updated.slice(0, 4)}`)}" readonly /></label>${field(row, "cadence", "Reporting cadence")}${field(row, "reportName", "Report name")}</div>
      ${row.carry.lastPerformance || row.carry.lastNotes ? `<details class="status-last"><summary>What the doc said last time</summary>${row.carry.lastTrack ? `<p><b>On/Off Track:</b> ${escapeHtml(row.carry.lastTrack)}</p>` : ""}${row.carry.lastPerformance ? `<p><b>Performance notes:</b> ${escapeHtml(row.carry.lastPerformance)}</p>` : ""}${row.carry.lastNotes ? `<p><b>Notes:</b> ${escapeHtml(row.carry.lastNotes)}</p>` : ""}</details>` : ""}
      ${row.edited.length ? `<button class="text-button" type="button" data-status-reset="${escapeHtml(row.key)}">Use the dashboard’s draft again</button>` : ""}
    </section>`).join("") : '<p class="billing-empty">No live campaigns this week.</p>';
}
function updateStatusBadge() {
  const badge = document.querySelector("#nav-status-due");
  const due = statusDue(statusDrafts, todayLocal());
  badge.hidden = !due;
  badge.title = due ? "This week’s status doc is ready to fill in" : "";
}
updateStatusBadge();
document.querySelector("#status-list").addEventListener("change", event => {
  const input = event.target.closest("[data-status-field]");
  const card = event.target.closest("[data-status-row]");
  if (!input || !card) return;
  // Reporting cadence and report name stay with the campaign from week to week.
  if (["cadence", "reportName"].includes(input.dataset.statusField)) {
    statusCarry[card.dataset.statusRow] = { ...(statusCarry[card.dataset.statusRow] || {}), [input.dataset.statusField]: input.value.trim() };
    saveStatusCarry();
    return;
  }
  const week = weekKey(todayLocal());
  const entry = (statusDrafts[week] ||= { rows: {} });
  entry.rows ||= {};
  entry.rows[card.dataset.statusRow] = { ...(entry.rows[card.dataset.statusRow] || {}), [input.dataset.statusField]: input.value };
  saveStatusDrafts();
  if (input.dataset.statusField === "track") renderStatusPage();
});
document.querySelector("#status-list").addEventListener("click", async event => {
  const reset = event.target.closest("[data-status-reset]");
  if (reset) { delete statusDrafts[weekKey(todayLocal())]?.rows?.[reset.dataset.statusReset]; saveStatusDrafts(); renderStatusPage(); return; }
  const copy = event.target.closest("[data-status-copy]");
  if (!copy) return;
  const row = statusRows().find(item => item.key === copy.dataset.statusCopy);
  try { await navigator.clipboard.writeText(statusRowTsv(row)); showToast("Row copied", "Click its LAST WEEK cell in the status doc and paste."); } catch { showToast("Couldn't copy", "Your browser blocked the clipboard. Select the text and copy it instead."); }
});
// Fills each campaign's reporting cadence and report name (and last week's text) from the team status doc.
document.querySelector("#status-doc-input").addEventListener("change", async event => {
  const file = event.target.files[0];
  event.target.value = "";
  if (!file) return;
  try {
    const names = await readSheetNames(file);
    const sheets = await Promise.all(names.filter(name => !/archiv/i.test(name)).map(sheet => readXlsxFile(file, { sheet }).catch(() => [])));
    const groups = groupCampaigns(campaigns.filter(record => !isCampaignArchived(record)));
    const found = readStatusDoc(sheets, groups);
    for (const [key, values] of Object.entries(found)) {
      const { score, ...kept } = values;
      statusCarry[key] = { ...(statusCarry[key] || {}), ...Object.fromEntries(Object.entries(kept).filter(([, value]) => value)), docFile: file.name };
    }
    saveStatusCarry();
    renderStatusPage();
    const count = Object.keys(found).length;
    logUpload({ fileName: file.name, kind: "status", status: count ? "Imported" : "Failed", clients: groups.filter(group => found[group.key]).map(group => group.client), detail: count ? `${count} campaign${count === 1 ? "" : "s"} matched` : "No campaigns matched" });
    showToast(count ? "Status doc read" : "No campaigns matched", count ? `${count} campaign${count === 1 ? "" : "s"} matched in ${file.name}. Reporting cadence and report name fill in from it.` : "Rows match by the name in CLIENT/ CAMPAIGN/ZETA ID. Check the names line up with the dashboard.");
  } catch (error) {
    showToast("Couldn't read that file", error.message);
  }
});
document.querySelector("#status-copy-prompt").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(statusPrompt(statusRows(), todayLocal())); showToast("Prompt copied", "Paste it into ChatGPT for notes in your own words."); } catch { showToast("Couldn't copy", "Your browser blocked the clipboard."); }
});
document.querySelector("#status-done").addEventListener("click", () => {
  const week = weekKey(todayLocal());
  statusDrafts[week] = { ...(statusDrafts[week] || {}), doneAt: statusDrafts[week]?.doneAt ? null : new Date().toISOString() };
  // Only the last few weeks' drafts are kept.
  statusDrafts = Object.fromEntries(Object.entries(statusDrafts).sort(([a], [b]) => b.localeCompare(a)).slice(0, 6));
  saveStatusDrafts();
  renderStatusPage();
  updateStatusBadge();
});

// --- Settings: every setting and workspace tool in one place; most open the screen where that setting already lives ---
function renderSettingsPage() {
  renderTeamSettings();
  let name = "";
  try { name = localStorage.getItem("northstar-profile-name") || ""; } catch { name = ""; }
  const nameInput = document.querySelector("#settings-name");
  if (document.activeElement !== nameInput) nameInput.value = name;
  document.querySelector("#settings-alert-summary").textContent = `Underpacing below ${alertRules.underPacing}%, overpacing above ${alertRules.overPacing}%, KPI tolerance ${alertRules.kpiTolerance}%, DCM gap above ${alertRules.discrepancy}%, data stale after ${alertRules.staleHours} hours.`;
  const watch = lastKpiWatch;
  document.querySelector("#settings-kpi-summary").textContent = watch ? `${watch.watched} live line${watch.watched === 1 ? "" : "s"} with a goal, ${watch.noGoal.length} without one. Set each campaign's KPI and goal in the KPI watcher.` : "Set each campaign's KPI and goal in the KPI watcher.";
  document.querySelector("#settings-metrics-summary").textContent = `Every campaign shows ${metricPrefs.defaults.map(metricLabel).join(", ")} unless you change it on that campaign.`;
  const viewCount = Array.isArray(savedViews) ? savedViews.length : Object.keys(savedViews?.views || savedViews || {}).length;
  document.querySelector("#settings-views-summary").textContent = viewCount ? `${viewCount} saved filter view${viewCount === 1 ? "" : "s"}.` : "Save the filters you use often and switch back to them in one click.";
  document.querySelector("#settings-brief-status").textContent = todoFolder ? `Watching “${todoFolder.name}”.` : brief ? `Last brief ${shortDate(brief.date)}; no folder connected.` : "Not set up yet.";
  document.querySelector("#settings-report-status").textContent = reportFolder ? `Watching “${reportFolder.name}”${reportState.lastChecked ? `, checked ${reportState.lastChecked.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}` : ""}.` : "Not connected.";
  document.querySelector("#settings-dcm-status").textContent = dcmFolder ? `Watching “${dcmFolder.name}”.` : "Not connected.";
  const waiting = readReportInbox(localStorage).length + pendingImports().length;
  document.querySelector("#settings-review-status").textContent = waiting ? `${waiting} item${waiting === 1 ? "" : "s"} waiting.` : "Nothing waiting.";
  document.querySelector("#settings-history-status").textContent = importHistory.length ? `${importHistory.length} import${importHistory.length === 1 ? "" : "s"} recorded; the last on ${new Date(importHistory[0].importedAt).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}.` : "No imports yet.";
  const setUp = Object.values(billing).filter(config => config.rows?.length).length;
  document.querySelector("#settings-billing-status").textContent = setUp ? `${setUp} client${setUp === 1 ? "" : "s"} set up.` : "No clients set up yet. Upload a past billing file on a client's tab.";
  renderStorageMeters();
  renderSalesforceSettings();
}
document.querySelector("#settings-name").addEventListener("change", event => {
  const name = event.target.value.trim().slice(0, 60);
  try { if (name) localStorage.setItem("northstar-profile-name", name); else localStorage.removeItem("northstar-profile-name"); } catch { /* keeps the default greeting */ }
  renderProfile();
  applyPageView();
});
document.querySelector("#settings-page").addEventListener("click", event => {
  const open = event.target.closest("[data-settings-open]");
  if (open) { document.querySelector(open.dataset.settingsOpen)?.click(); return; }
  if (event.target.closest("[data-settings-kpi]")) { openMetricDetail("kpi"); return; }
  if (event.target.closest("[data-settings-welcome]")) { onboarding = writeOnboarding(localStorage, { ...onboarding, dismissed: false }); setPageView(null); return; }
  if (event.target.closest("[data-settings-sources]")) { event.preventDefault(); setSourcesView(true); return; }
  const page = event.target.closest("[data-page-view]");
  if (page) { event.preventDefault(); setPageView(page.dataset.pageView); }
});

// --- Storage: how full each store is, shown in Settings and flagged on the sidebar when it's nearly full ---
const STORAGE_TEXT = { ok: "", filling: "Getting full", full: "Nearly full" };
function setMeter(id, share, valueText) {
  const meter = document.querySelector(id);
  const level = storageLevel(share);
  meter.dataset.level = level;
  meter.querySelector(".storage-bar span").style.width = `${Math.min(100, Math.max(1, share * 100))}%`;
  meter.querySelector(".storage-bar").setAttribute("aria-valuenow", String(Math.round(share * 100)));
  meter.querySelector(".storage-meter-value").textContent = `${valueText}${STORAGE_TEXT[level] ? ` · ${STORAGE_TEXT[level]}` : ""}`;
}
const megabytes = bytes => bytes >= 1_073_741_824 ? `${(bytes / 1_073_741_824).toFixed(1)} GB` : `${(bytes / 1_048_576).toFixed(1)} MB`;
async function storageShares() {
  const local = localStorageUsed(localStorage) / LOCAL_STORAGE_LIMIT;
  const estimate = await navigator.storage?.estimate?.().catch(() => null) ?? null;
  const persisted = await navigator.storage?.persisted?.().catch(() => false) ?? false;
  return { local, estimate, persisted };
}
async function renderStorageMeters() {
  const { local, estimate, persisted } = await storageShares();
  setMeter("#storage-local", local, `${Math.round(local * 100)}% of about 5 MB`);
  const dbShare = estimate?.quota ? estimate.usage / estimate.quota : 0;
  setMeter("#storage-db", dbShare, estimate ? `${megabytes(estimate.usage || 0)} of ${megabytes(estimate.quota || 0)} available` : "Not available in this browser");
  document.querySelector("#storage-note").textContent = persisted ? "Chrome keeps this data even when your disk is low." : "Chrome may clear the DCM and DSP data if your disk gets very low. Keeping a recent backup protects it.";
}
async function updateStorageWarning() {
  const { local, estimate } = await storageShares();
  const full = storageFullShown || local >= 0.8 || (estimate?.quota && estimate.usage / estimate.quota >= 0.8);
  document.querySelector("#nav-settings-warning").hidden = !full;
  if (full && !storageWarned && !storageFullShown) { storageWarned = true; showToast("Storage is nearly full", "Open Settings to see what’s using it, and download a backup."); }
  if (pageView === "settings") renderStorageMeters();
}

// --- Salesforce: each campaign's opportunity, one click away ---
function setOpportunity(key, id) {
  const ids = { ...salesforce.ids };
  if (id) ids[key] = id; else delete ids[key];
  salesforce = writeSalesforce(localStorage, { ...salesforce, ids });
}
function salesforceLink(key, label = "Salesforce ↗") {
  const id = salesforce.ids[key];
  return id ? `<a class="text-button salesforce-link" href="${escapeHtml(opportunityUrl(id, salesforce.domain))}" target="_blank" rel="noopener" title="Opportunity ${escapeHtml(id)}">${escapeHtml(label)}</a>` : "";
}
function renderSalesforceSettings() {
  const groups = groupCampaigns(campaigns.filter(record => !isCampaignArchived(record) && !isPlaceholder(record)));
  const linked = groups.filter(group => salesforce.ids[group.key]).length;
  document.querySelector("#settings-salesforce-status").textContent = `${linked} of ${groups.length} campaign${groups.length === 1 ? "" : "s"} linked to an opportunity. Add an ID with Edit campaign; IDs in billing files and IO file names are picked up on their own. Links open through Salesforce’s login unless you enter your Salesforce address.`;
  const input = document.querySelector("#settings-salesforce-domain");
  if (document.activeElement !== input) input.value = salesforce.domain;
}
document.querySelector("#settings-salesforce-domain").addEventListener("change", event => {
  salesforce = writeSalesforce(localStorage, { ...salesforce, domain: cleanDomain(event.target.value) });
  event.target.value = salesforce.domain;
  renderCampaigns(document.querySelector("#client-filter").value);
});

// --- Reporting packs: each client's numbers saved on a schedule for a ChatGPT task to turn into insights and an email ---
function todayLocal() { const now = new Date(); return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10); }
function reportingSchedule(client) { return (reporting.clients ||= {})[client] ||= { cadence: "off", weekday: 1, monthDay: 1, window: "7", note: "" }; }
function saveReporting() { reporting = writeReporting(localStorage, reporting); }
let pendingPacks = [];

async function clientPack(client) {
  const records = campaigns.filter(record => record.client === client && !isCampaignArchived(record) && !isPlaceholder(record) && ["live", "completed"].includes(dashboardFlightStatus(record)))
    .filter(record => dashboardFlightStatus(record) === "live" || (record.endDate && record.endDate >= addDaysIso(todayLocal(), -14)));
  const alerts = unacknowledgedAlerts(evaluateAlerts(records), acknowledgedAlertIds);
  const open = todos.filter(item => item.client === client && isOpen(item));
  // The DCM and DSP rows behind each line, far enough back for a full month against the month before.
  const from = addDaysIso(todayLocal(), -70);
  const names = records.map(record => record.name);
  const rawRows = (await Promise.all(["CM360", "DSP"].map(source => readRawRows(indexedDB, source, names, from, todayLocal()).catch(() => [])))).flat();
  return buildReportingPack({ client, records, totals: campaignTotals, alerts, todos: open, today: todayLocal(), schedule: reportingSchedule(client), kpiTolerance: alertRules.kpiTolerance, rawRows });
}
function addDaysIso(day, count) { return new Date(Date.parse(`${day}T00:00:00Z`) + count * 86_400_000).toISOString().slice(0, 10); }

/** Saves a client's pack into "Reporting packs" in the morning brief folder. Asking for write access needs a click. */
async function savePack(client, { ask = false } = {}) {
  if (!todoFolder) throw new Error("Connect your morning brief folder on the Automation page first.");
  let permission = await todoFolder.queryPermission({ mode: "readwrite" });
  if (permission !== "granted" && ask) permission = await todoFolder.requestPermission({ mode: "readwrite" });
  if (permission !== "granted") return false;
  const folder = await todoFolder.getDirectoryHandle(PACK_FOLDER, { create: true });
  const pack = await clientPack(client);
  const names = packFileNames(client, todayLocal());
  for (const [name, text] of [[names.markdown, pack.markdown], [names.csv, pack.csv]]) {
    const writable = await (await folder.getFileHandle(name, { create: true })).createWritable();
    await writable.write(text);
    await writable.close();
  }
  const schedule = reportingSchedule(client);
  schedule.lastWritten = todayLocal();
  schedule.lastFile = names.markdown;
  saveReporting();
  return true;
}

/** Saves every pack that's due; those that need Chrome's permission wait behind a one-click chip. */
async function writeDuePacks({ ask = false } = {}) {
  await deliveryReady;
  const due = Object.entries(reporting.clients || {}).filter(([client, schedule]) => isPackDue(schedule, todayLocal()) && campaigns.some(record => record.client === client)).map(([client]) => client);
  pendingPacks = [];
  const saved = [];
  for (const client of due) {
    try { if (await savePack(client, { ask })) saved.push(client); else pendingPacks.push(client); } catch { pendingPacks.push(client); }
  }
  if (saved.length) showToast("Reporting packs saved", `${saved.join(", ")} ${saved.length === 1 ? "is" : "are"} ready for ChatGPT in “${PACK_FOLDER}”.`);
  const chip = document.querySelector("#reporting-pending-chip");
  chip.hidden = !pendingPacks.length || !todoFolder;
  chip.textContent = `Save ${pendingPacks.length} reporting pack${pendingPacks.length === 1 ? "" : "s"}`;
  renderClientReporting();
}
document.querySelector("#reporting-pending-chip").addEventListener("click", () => writeDuePacks({ ask: true }));

// --- Dashboard for ChatGPT: everything on the dashboard, kept current in the morning brief folder ---
// State lives on the function so saves during startup (before this part of the file runs) can still schedule a write.
function snapshotStore() { return (snapshotStore.state ||= { timer: null, at: null, needsClick: false, error: "", lastBody: "" }); }
/** Writes the snapshot a few seconds after the last change, so a burst of saves writes once. */
function scheduleSnapshot() {
  const state = snapshotStore();
  clearTimeout(state.timer);
  state.timer = setTimeout(() => writeSnapshot().catch(() => {}), 4000);
}
const shortLine = name => String(name).includes(" — ") ? String(name).split(" — ").slice(1).join(" — ") : String(name);

/** What the dashboard shows now, gathered for the ChatGPT files. */
function snapshotData() {
  const today = todayLocal();
  const records = campaigns.filter(record => !isCampaignArchived(record) && !isPlaceholder(record));
  const clients = orderClients([...new Set(records.map(record => record.client))], readClientOrder(localStorage));
  const alerts = unacknowledgedAlerts(evaluateAlerts(records), acknowledgedAlertIds);
  const status = statusRows();
  const months = [today.slice(0, 7), previousMonth()];
  const through = record => source => Object.keys(record.thirdPartyDelivery?.[source] || {}).sort().at(-1) || "";
  const goalOf = record => String(record.target || "").replace(/^target\s*/i, "") || "—";
  const lines = [];
  const clientData = clients.map(client => {
    const mine = records.filter(record => record.client === client);
    const groups = groupCampaigns(mine);
    const campaignRows = groups.map(group => {
      const totals = campaignTotals[group.key] || null;
      const metrics = computeMetrics(group.records, { totals, asOf: new Date() });
      const watch = kpiWatch(group.records, { tolerance: alertRules.kpiTolerance });
      const starts = group.records.map(record => record.startDate).filter(Boolean).sort();
      const ends = group.records.map(record => record.endDate).filter(Boolean).sort();
      return {
        name: group.name, status: campaignStatus[group.key] || group.status, flight: starts.length ? `${totals?.startDate || starts[0]} to ${totals?.endDate || ends.at(-1)}` : "—",
        budget: metrics.budget, spend: metrics.spend, pacing: metrics.pacing, kpi: metrics.kpi || "—", goal: goalOf(group.records[0]),
        goalStatus: watch.off.length ? "off" : watch.near.length ? "close" : watch.on.length ? "on" : watch.noData.length ? "no data" : "no goal",
        addedValue: Boolean(totals?.noCost), impressionGoal: totals?.impressionGoal
      };
    });
    for (const record of mine) {
      const metrics = computeMetrics([record]);
      const watch = kpiWatch([record], { tolerance: alertRules.kpiTolerance });
      const item = [...watch.off, ...watch.near, ...watch.on][0];
      lines.push({
        client, campaign: campaignGroupName(record), line: shortLine(record.name), status: dashboardFlightStatus(record), flight_start: record.startDate || "", flight_end: record.endDate || "",
        budget: record.budget ?? "", billable_spend: metrics.spend ?? "", media_spend: resolveSpend(record, "media") ?? "", impressions: metrics.impressions ?? "", clicks: metrics.clicks ?? "",
        ctr_percent: Number.isFinite(metrics.ctr) ? metrics.ctr.toFixed(3) : "", conversions: metrics.conversions ?? "", revenue: metrics.revenue ?? "", video_completions: metrics.videoCompletions ?? "",
        vcr_percent: Number.isFinite(metrics.vcr) ? metrics.vcr.toFixed(1) : "", kpi: record.kpi || "", kpi_value: item?.formatted || "", kpi_goal: goalOf(record) === "—" ? "" : goalOf(record),
        kpi_vs_goal: item ? (watch.off.length ? "off" : watch.near.length ? "close" : "on") : "", pacing_percent: Number.isFinite(metrics.pacing) ? metrics.pacing.toFixed(1) : "",
        data_through: record.dataAsOf || "", dcm_through: through(record)("CM360"), dsp_through: through(record)("DSP")
      });
    }
    const config = billing[client];
    const billingMonths = config?.rows?.length ? months.map(month => {
      const result = billingResult(client, month);
      const entry = config.history?.[month];
      return {
        month, label: monthLabel(month), status: billingStatusText(result), total: result.total, billedOnFile: entry ? entry.total ?? null : null,
        rows: result.rows.map(item => {
          const quantityOf = detail => Math.round(item.row.rateType === "cpv" ? detail.totals.videoCompletions || 0 : detail.totals.impressions || 0);
          const lastOfRow = result.rows.filter(other => other.row.id === item.row.id).at(-1) === item;
          const check = result.running && !item.quantity ? "Nothing in yet this month" : [item.missingDays.length ? `Missing ${dayList(item.missingDays)}` : "", item.pendingDays?.length ? `Data through ${item.through}; ${dayList(item.pendingDays)} not in yet` : "", item.noDataLines?.length ? `No DCM or DSP days for ${listLines(item.noDataLines)}` : "", item.reviewed ? "Gaps marked as fine" : ""].filter(Boolean).join("; ") || "OK";
          return {
            lineItem: item.row.lineName || item.row.campaignName || "—", period: item.period.label || `${item.period.from} to ${item.period.to}`, source: BILLING_SOURCES[item.source] || item.source || "—",
            rateType: item.row.rateType, rate: item.rate, quantity: item.quantity, billable: item.billable, billed: lastOfRow && entry?.rows && item.row.id in entry.rows ? Number(entry.rows[item.row.id]) : null,
            data: item.through ? `through ${item.through}` : "", check,
            lines: (item.lineDetails || []).map(detail => ({ name: shortLine(detail.name), source: detail.source ? BILLING_SOURCES[detail.source] : "—", quantity: quantityOf(detail), billable: Number.isFinite(detail.billable) ? Math.round(detail.billable * 100) / 100 : null, data: detail.noData ? "No DCM or DSP days" : `${detail.from} to ${detail.through}, ${detail.days} days${detail.missing.length ? `, missing ${dayList(detail.missing)}` : ""}` }))
          };
        })
      };
    }) : [];
    const kept = status.filter(row => row.client === client);
    return {
      client, dataThrough: mine.map(record => record.dataAsOf).filter(Boolean).sort().at(-1) || null, campaigns: campaignRows,
      alerts: alerts.filter(alert => alert.campaign?.client === client).map(alert => ({ severity: alert.severity, title: ALERT_TYPES[alert.type]?.label || alert.title, line: shortLine(alert.campaign?.name || ""), detail: alert.detail || "" })),
      todos: todos.filter(item => item.client === client && isOpen(item)).map(item => ({ text: item.text, due: item.due, urgent: item.tag === "urgent" })),
      status: kept.map(row => ({ name: row.name, track: row.track, performance: row.performance, notes: row.notes, cadence: row.cadence, reportName: row.reportName })),
      billing: billingMonths
    };
  });
  const live = records.filter(record => dashboardFlightStatus(record) === "live");
  const units = budgetUnits(live, campaignTotals);
  const weekAgo = new Date(Date.now() - 7 * 864e5).toISOString();
  return {
    today,
    portfolio: { clients: clients.length, liveCampaigns: new Set(live.map(groupKey)).size, spend: live.reduce((sum, record) => sum + (resolveSpend(record, "billing") || 0), 0), budget: unitsBudget(units), pacing: unitsPacing(units, new Date()), alerts: alerts.length },
    clients: clientData,
    lines,
    uploads: uploadTrail.filter(entry => entry.at >= weekAgo).map(entry => ({ at: new Date(entry.at).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }), fileName: entry.fileName, kind: TRAIL_KINDS[entry.kind] || entry.kind, clients: entry.clients.join(", "), result: [entry.status, entry.detail].filter(Boolean).join(" · ") }))
  };
}

/** Writes the four ChatGPT files into "Dashboard for ChatGPT". Skips the write when nothing has changed. */
async function writeSnapshot({ ask = false } = {}) {
  const state = snapshotStore();
  if (!todoFolder) { state.error = ""; renderSnapshotStatus(); return false; }
  await deliveryReady;
  try {
    let permission = await todoFolder.queryPermission({ mode: "readwrite" }).catch(() => "prompt");
    if (permission !== "granted" && ask) permission = await todoFolder.requestPermission({ mode: "readwrite" }).catch(() => "prompt");
    state.needsClick = permission !== "granted";
    if (state.needsClick) { renderSnapshotStatus(); return false; }
    const data = snapshotData();
    const linesCsv = buildLinesCsv(data.lines);
    const billingCsv = buildBillingCsv(data.clients);
    const body = buildSnapshotMarkdown({ ...data, generatedAt: "" }) + linesCsv + billingCsv;
    if (body !== state.lastBody || ask) {
      const generatedAt = new Date().toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
      const folder = await todoFolder.getDirectoryHandle(SNAPSHOT_FOLDER, { create: true });
      for (const [name, text] of [[SNAPSHOT_FILES.guide, buildGuide()], [SNAPSHOT_FILES.summary, buildSnapshotMarkdown({ ...data, generatedAt })], [SNAPSHOT_FILES.lines, linesCsv], [SNAPSHOT_FILES.billing, billingCsv]]) {
        const writable = await (await folder.getFileHandle(name, { create: true })).createWritable();
        await writable.write(text);
        await writable.close();
      }
      state.lastBody = body;
      state.at = new Date();
    }
    state.error = "";
  } catch (error) {
    state.error = error?.message || String(error);
  }
  renderSnapshotStatus();
  return !state.error;
}

function renderSnapshotStatus() {
  const detail = document.querySelector("#snapshot-detail");
  if (!detail) return;
  const state = snapshotStore();
  const folder = todoFolder?.name;
  stepStatus("snapshot", !todoFolder ? "todo" : state.needsClick || state.error ? "warn" : state.at ? "done" : "todo");
  detail.textContent = !todoFolder ? "Connect your morning brief folder above first. The files go inside it."
    : state.error ? `Couldn’t write the files: ${state.error}. Click Update now to try again.`
    : state.needsClick ? "Chrome needs your OK to save files in the folder this visit. Click Update now and choose Allow."
    : state.at ? `Up to date · last written ${state.at.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })} in “${folder}” › “${SNAPSHOT_FOLDER}”. It rewrites itself when the data changes.`
    : `Saves to “${folder}” › “${SNAPSHOT_FOLDER}” as soon as Chrome allows it.`;
  // The client list follows the dashboard; the choice is kept while you copy one project's prompt after another.
  const picker = document.querySelector("#snapshot-client");
  const clients = orderClients([...new Set(campaigns.filter(record => !isCampaignArchived(record) && !isPlaceholder(record)).map(record => record.client))], readClientOrder(localStorage));
  const chosen = clients.includes(picker.value) ? picker.value : "";
  picker.innerHTML = `<option value="">All clients (one project for everything)</option>${clients.map(client => `<option value="${escapeHtml(client)}"${client === chosen ? " selected" : ""}>${escapeHtml(client)}</option>`).join("")}`;
  picker.value = chosen;
  document.querySelector("#snapshot-prompt-preview").textContent = buildChatGptPrompt({ folder: folder || "my morning brief folder", client: chosen });
  stepStatus("snapshotgpt", state.at ? "done" : "todo");
}
document.querySelector("#snapshot-update")?.addEventListener("click", () => writeSnapshot({ ask: true }).then(ok => { if (ok) showToast("ChatGPT files updated", `Saved in “${SNAPSHOT_FOLDER}”. ChatGPT reads them next time you ask.`); }));
document.querySelector("#snapshot-copy-prompt")?.addEventListener("click", async () => {
  const client = document.querySelector("#snapshot-client")?.value || "";
  try { await navigator.clipboard.writeText(buildChatGptPrompt({ folder: todoFolder?.name || "my morning brief folder", client })); showToast("Prompt copied", client ? `Paste it into the ${client} project’s instructions in ChatGPT.` : "Paste it into your ChatGPT project’s instructions, or start a chat with it."); }
  catch { showToast("Copy it by hand", "Your browser blocked copying. Select the prompt under “See the prompt” and copy it."); }
});
// Opening the list refreshes it, so a client added since the page was drawn is there.
document.querySelector("#snapshot-client")?.addEventListener("focus", () => renderSnapshotStatus());
document.querySelector("#snapshot-client")?.addEventListener("change", event => {
  document.querySelector("#snapshot-prompt-preview").textContent = buildChatGptPrompt({ folder: todoFolder?.name || "my morning brief folder", client: event.target.value });
});
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") scheduleSnapshot(); });
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && todoFolder) writeDuePacks(); });

function renderClientReporting() {
  const panel = document.querySelector("#client-reporting");
  panel.hidden = !clientScope;
  if (!clientScope) return;
  const schedule = reportingSchedule(clientScope);
  const option = (value, label, selected) => `<option value="${value}"${String(value) === String(selected) ? " selected" : ""}>${escapeHtml(label)}</option>`;
  const fields = document.querySelector("#reporting-fields");
  if (!fields.contains(document.activeElement)) fields.innerHTML = `
    <label>Schedule<select data-reporting="cadence">${Object.entries(CADENCES).map(([value, label]) => option(value, label, schedule.cadence)).join("")}</select></label>
    ${["weekly", "biweekly"].includes(schedule.cadence) ? `<label>Day<select data-reporting="weekday">${[1, 2, 3, 4, 5, 6, 0].map(day => option(day, weekdayName(day), schedule.weekday)).join("")}</select></label>` : ""}
    ${schedule.cadence === "monthly" ? `<label>Day of the month<select data-reporting="monthDay">${Array.from({ length: 28 }, (_, index) => option(index + 1, String(index + 1), schedule.monthDay)).join("")}</select></label>` : ""}
    <label>Compare<select data-reporting="window">${Object.entries(REPORT_WINDOWS).map(([value, label]) => option(value, label, schedule.window || "7")).join("")}</select></label>
    <label class="wide">Notes for ChatGPT<textarea data-reporting="note" rows="2" placeholder="Like: trim the YouTube lines, lead with CPA, the email goes to Brad.">${escapeHtml(schedule.note || "")}</textarea></label>`;
  const due = lastDueDate(schedule, todayLocal());
  document.querySelector("#reporting-status").textContent = schedule.cadence === "off" ? "No schedule. Save a pack now any time, or pick a schedule." : `${schedule.lastWritten ? `Last saved ${shortDate(schedule.lastWritten)}${schedule.lastFile ? ` as ${schedule.lastFile}` : ""}. ` : ""}${isPackDue(schedule, todayLocal()) ? `Due ${due ? shortDate(due) : "now"}${todoFolder ? "" : "; connect your morning brief folder on the Automation page to save it"}.` : "Up to date."}`;
}
document.querySelector("#client-reporting").addEventListener("change", event => {
  const field = event.target.closest("[data-reporting]");
  if (!field || !clientScope) return;
  const schedule = reportingSchedule(clientScope);
  const key = field.dataset.reporting;
  schedule[key] = ["weekday", "monthDay"].includes(key) ? Number(field.value) : field.value;
  if (key === "cadence") schedule.since = todayLocal();
  saveReporting();
  document.querySelector("#reporting-fields").innerHTML = "";
  document.activeElement?.blur?.();
  renderClientReporting();
});
document.querySelector("#reporting-save-now").addEventListener("click", async () => {
  if (!clientScope) return;
  try {
    if (await savePack(clientScope, { ask: true })) showToast("Reporting pack saved", `${clientScope}’s pack is in “${PACK_FOLDER}” in your morning brief folder.`);
    else showToast("Not saved", "Chrome didn’t allow saving to the folder. Use Download instead, or try again and choose Allow.");
  } catch (error) {
    showToast("Not saved", error.message);
  }
  renderClientReporting();
});
document.querySelector("#reporting-download").addEventListener("click", async () => {
  if (!clientScope) return;
  const pack = await clientPack(clientScope);
  const names = packFileNames(clientScope, todayLocal());
  for (const [name, text, type] of [[names.markdown, pack.markdown, "text/markdown"], [names.csv, pack.csv, "text/csv"]]) {
    const url = URL.createObjectURL(new Blob([text], { type: `${type};charset=utf-8` }));
    Object.assign(document.createElement("a"), { href: url, download: name }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
});

// --- The ChatGPT side: a few questions per client fill in the skill, its scheduled task, or an update to a skill you have ---
function promptAnswers(target = promptTarget) {
  const saved = reporting.prompts?.[target] || (target === "" ? reporting.prompt : null) || {};
  const schedule = target ? reportingSchedule(target) : {};
  return { ...DEFAULT_PROMPT_ANSWERS, signOff: localStorage.getItem("northstar-profile-name")?.split(/\s+/)[0] || "", skillName: defaultSkillName(target), window: schedule.window || "7", ...saved };
}
function promptOptions() { return { client: promptTarget, schedule: promptTarget ? reportingSchedule(promptTarget) : {}, folder: todoFolder?.name || "your morning brief folder", owner: localStorage.getItem("northstar-profile-name") || "me" }; }
function renderPromptBuilder() {
  const answers = promptAnswers();
  const form = document.querySelector("#prompt-builder");
  if (!form.contains(document.activeElement)) {
    const clients = trackedClients();
    if (promptTarget && !clients.includes(promptTarget)) promptTarget = "";
    document.querySelector("#prompt-client").innerHTML = `<option value="">All clients (one shared skill)</option>${clients.map(client => `<option${client === promptTarget ? " selected" : ""}>${escapeHtml(client)}</option>`).join("")}`;
    form.elements.window.innerHTML = Object.entries(REPORT_WINDOWS).map(([value, label]) => `<option value="${value}">${escapeHtml(label)}</option>`).join("");
    const checks = (id, name, options, chosen) => { document.querySelector(id).innerHTML = Object.entries(options).map(([key, label]) => `<label><input type="checkbox" name="${name}" value="${key}"${chosen.includes(key) ? " checked" : ""} /> ${escapeHtml(label)}</label>`).join(""); };
    checks("#prompt-includes", "includes", PROMPT_INCLUDES, answers.includes);
    checks("#prompt-breakdowns", "breakdowns", PROMPT_BREAKDOWNS, answers.breakdowns);
    checks("#prompt-outputs", "outputs", PROMPT_OUTPUTS, answers.outputs);
    for (const name of ["skillName", "window", "source", "declines", "tone", "insightCount", "subject", "greeting", "closing", "emailExample", "fileExample", "extraRules", "existingSkill", "signOff", "weekday", "time"]) form.elements[name].value = answers[name] ?? "";
    for (const name of ["attachExample", "privateNotes"]) form.elements[name].checked = Boolean(answers[name]);
  }
  const options = promptOptions();
  const adapter = buildAdapterPrompt(answers, options);
  document.querySelector("#reporting-skill-preview").textContent = buildSkillPrompt(answers, options);
  document.querySelector("#reporting-adapter-preview").textContent = adapter;
  document.querySelector("#reporting-adapter-details").hidden = !adapter;
  document.querySelector("#reporting-copy-adapter").hidden = !adapter;
  document.querySelector("#reporting-copy-skill").className = adapter ? "secondary-button" : "primary-button";
  document.querySelector("#reporting-prompt-preview").textContent = buildSchedulePrompt(answers, options);
  const scheduled = Object.values(reporting.clients || {}).filter(schedule => schedule.cadence && schedule.cadence !== "off").length;
  stepStatus("pfolder", todoFolder ? "done" : "todo");
  stepStatus("pschedule", scheduled ? "done" : "todo");
  stepStatus("pprompt", reporting.promptCopiedAt ? "done" : "todo");
  document.querySelector("#reporting-folder-detail").textContent = todoFolder ? `Packs go in “${todoFolder.name}/${PACK_FOLDER}”.` : "Connect your morning brief folder in the steps above first.";
  document.querySelector("#reporting-schedule-detail").textContent = scheduled ? `${scheduled} client${scheduled === 1 ? " has" : "s have"} a schedule.` : "No client has a schedule yet.";
}
document.querySelector("#prompt-builder").addEventListener("input", event => {
  const form = document.querySelector("#prompt-builder");
  if (event.target.name === "client") {
    promptTarget = event.target.value;
    document.activeElement.blur();
    renderPromptBuilder();
    return;
  }
  const checked = name => [...form.querySelectorAll(`input[name="${name}"]:checked`)].map(input => input.value);
  const value = name => form.elements[name].value;
  const answers = { skillName: value("skillName").trim(), window: value("window"), source: value("source"), declines: value("declines"), includes: checked("includes"), breakdowns: checked("breakdowns"), outputs: checked("outputs"), tone: value("tone"), insightCount: value("insightCount"), privateNotes: form.elements.privateNotes.checked, subject: value("subject").trim(), greeting: value("greeting").trim(), closing: value("closing").trim(), emailExample: value("emailExample"), fileExample: value("fileExample"), attachExample: form.elements.attachExample.checked, extraRules: value("extraRules"), existingSkill: value("existingSkill"), signOff: value("signOff").trim(), weekday: value("weekday") === "weekdays" ? "weekdays" : Number(value("weekday")), time: value("time") || "10:00" };
  reporting.prompts = { ...(reporting.prompts || {}), [promptTarget]: answers };
  // The comparison window is the client's: the pack and the skill use the same dates.
  if (promptTarget && event.target.name === "window") reportingSchedule(promptTarget).window = answers.window;
  saveReporting();
  renderPromptBuilder();
});
for (const [button, preview, label] of [["#reporting-copy-skill", "#reporting-skill-preview", "Skill prompt"], ["#reporting-copy-adapter", "#reporting-adapter-preview", "Update my skill prompt"], ["#reporting-copy-prompt", "#reporting-prompt-preview", "Schedule prompt"]]) {
  document.querySelector(button).addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(document.querySelector(preview).textContent);
      reporting.promptCopiedAt = new Date().toISOString();
      saveReporting();
      renderPromptBuilder();
      showToast(`${label} copied`, "Paste it into ChatGPT.");
    } catch {
      showToast("Couldn’t copy", "Open the preview and copy the text from there.");
    }
  });
}
