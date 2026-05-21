#!/usr/bin/env node
import { readFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ExcelJS from "exceljs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const resultsPath = path.join(projectRoot, "test-results", "results.json");
const outputPath = path.join(projectRoot, "reports", "test-results.xlsx");

const STATUS_FILL = {
  passed: "FFE7F8EC",
  failed: "FFFCE6E6",
  flaky: "FFFFF4D6",
  skipped: "FFEEF1F5",
  timedOut: "FFFCE6E6",
  interrupted: "FFFCE6E6",
};

const STATUS_FONT = {
  passed: "FF14532D",
  failed: "FF7F1D1D",
  flaky: "FF7C2D12",
  skipped: "FF334155",
  timedOut: "FF7F1D1D",
  interrupted: "FF7F1D1D",
};

const HEADER_FILL = "FF1E293B";
const HEADER_FONT = "FFF8FAFC";

function ensureResultsExist() {
  if (!existsSync(resultsPath)) {
    console.error(
      `Could not find ${path.relative(projectRoot, resultsPath)}. Run \`npm run test:e2e\` first.`,
    );
    process.exit(1);
  }
}

function formatDuration(ms) {
  if (typeof ms !== "number" || Number.isNaN(ms)) return "";
  if (ms < 1000) return `${Math.round(ms)} ms`;
  const seconds = ms / 1000;
  if (seconds < 60) return `${seconds.toFixed(2)} s`;
  const minutes = Math.floor(seconds / 60);
  const remaining = seconds - minutes * 60;
  return `${minutes}m ${remaining.toFixed(1)}s`;
}

function flattenTests(report) {
  const rows = [];
  const suites = report.suites ?? [];

  function walk(suite, ancestry, fileTitle) {
    const suiteTitle = suite.title || "";
    const newAncestry = suiteTitle ? [...ancestry, suiteTitle] : ancestry;
    const file = suite.file || fileTitle || "";

    for (const spec of suite.specs ?? []) {
      for (const t of spec.tests ?? []) {
        const lastResult = (t.results ?? []).slice(-1)[0] ?? {};
        const status = (t.status || lastResult.status || "unknown").toString();
        const error = lastResult.error?.message ?? lastResult.errors?.[0]?.message ?? "";
        rows.push({
          file,
          suite: newAncestry.join(" › "),
          title: spec.title,
          project: t.projectName || "",
          status,
          durationMs: lastResult.duration ?? 0,
          retry: lastResult.retry ?? 0,
          startTime: lastResult.startTime || "",
          error: typeof error === "string" ? error.replace(/\u001b\[[0-9;]*m/g, "") : "",
        });
      }
    }

    for (const child of suite.suites ?? []) {
      walk(child, newAncestry, file);
    }
  }

  for (const suite of suites) {
    walk(suite, [], suite.file || "");
  }

  return rows;
}

function summarise(rows, report) {
  const stats = report.stats ?? {};
  const counts = rows.reduce(
    (acc, row) => {
      acc.total += 1;
      acc[row.status] = (acc[row.status] ?? 0) + 1;
      acc.duration += row.durationMs;
      return acc;
    },
    { total: 0, duration: 0 },
  );

  return {
    total: counts.total,
    passed: counts.passed ?? stats.expected ?? 0,
    failed: counts.failed ?? stats.unexpected ?? 0,
    flaky: counts.flaky ?? stats.flaky ?? 0,
    skipped: counts.skipped ?? stats.skipped ?? 0,
    timedOut: counts.timedOut ?? 0,
    interrupted: counts.interrupted ?? 0,
    durationMs: stats.duration ?? counts.duration,
    startTime: stats.startTime || "",
  };
}

function styleHeader(row) {
  row.font = { bold: true, color: { argb: HEADER_FONT }, size: 11 };
  row.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: HEADER_FILL },
  };
  row.alignment = { vertical: "middle", horizontal: "left" };
  row.height = 22;
}

function styleStatusCell(cell, status) {
  const fill = STATUS_FILL[status];
  const font = STATUS_FONT[status];
  if (fill) {
    cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: fill } };
  }
  if (font) {
    cell.font = { bold: true, color: { argb: font } };
  }
  cell.alignment = { vertical: "middle", horizontal: "center" };
}

function applyZebra(sheet, startRow, statusColIndex) {
  for (let r = startRow; r <= sheet.rowCount; r++) {
    if ((r - startRow) % 2 === 1) {
      const row = sheet.getRow(r);
      row.eachCell({ includeEmpty: true }, (cell, colNumber) => {
        if (colNumber === statusColIndex) return;
        if (!cell.fill || cell.fill.type !== "pattern") {
          cell.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: { argb: "FFF8FAFC" },
          };
        }
      });
    }
  }
}

function buildSummarySheet(workbook, summary, report) {
  const sheet = workbook.addWorksheet("Summary", {
    properties: { tabColor: { argb: "FF1E293B" } },
  });

  sheet.columns = [
    { key: "label", width: 28 },
    { key: "value", width: 50 },
  ];

  const titleRow = sheet.addRow(["Playwright E2E Test Report"]);
  sheet.mergeCells(titleRow.number, 1, titleRow.number, 2);
  titleRow.font = { bold: true, size: 18, color: { argb: "FF0F172A" } };
  titleRow.alignment = { vertical: "middle" };
  titleRow.height = 28;

  const generatedAt = new Date().toISOString();
  sheet.addRow(["Generated at", generatedAt]);
  if (summary.startTime) {
    sheet.addRow(["Run started at", summary.startTime]);
  }
  sheet.addRow(["Playwright version", report.config?.version ?? ""]);
  sheet.addRow([
    "Workers",
    report.config?.workers ?? report.config?.metadata?.actualWorkers ?? "",
  ]);
  sheet.addRow(["Projects", (report.config?.projects ?? []).map((p) => p.name).join(", ")]);
  sheet.addRow(["Total duration", formatDuration(summary.durationMs)]);

  sheet.addRow([]);
  const headerRow = sheet.addRow(["Metric", "Count"]);
  styleHeader(headerRow);

  const totalsBlock = [
    ["Total tests", summary.total],
    ["Passed", summary.passed],
    ["Failed", summary.failed],
    ["Flaky", summary.flaky],
    ["Skipped", summary.skipped],
    ["Timed out", summary.timedOut],
    ["Interrupted", summary.interrupted],
  ];

  for (const [label, value] of totalsBlock) {
    const row = sheet.addRow([label, value]);
    row.getCell(1).font = { bold: true, color: { argb: "FF334155" } };
    row.getCell(2).alignment = { horizontal: "right" };
  }

  const passRate =
    summary.total > 0 ? `${((summary.passed / summary.total) * 100).toFixed(1)}%` : "—";
  const passRow = sheet.addRow(["Pass rate", passRate]);
  passRow.getCell(1).font = { bold: true, color: { argb: "FF14532D" } };
  passRow.getCell(2).font = { bold: true, color: { argb: "FF14532D" } };
  passRow.getCell(2).alignment = { horizontal: "right" };

  sheet.views = [{ state: "frozen", ySplit: 1 }];
}

function buildTestsSheet(workbook, rows) {
  const sheet = workbook.addWorksheet("Tests", {
    properties: { tabColor: { argb: "FF0EA5E9" } },
  });

  const columns = [
    { header: "File", key: "file", width: 42 },
    { header: "Suite", key: "suite", width: 50 },
    { header: "Test", key: "title", width: 60 },
    { header: "Project", key: "project", width: 14 },
    { header: "Status", key: "status", width: 12 },
    { header: "Duration", key: "duration", width: 14 },
    { header: "Retry", key: "retry", width: 8 },
    { header: "Error", key: "error", width: 60 },
  ];

  sheet.columns = columns;
  styleHeader(sheet.getRow(1));

  const statusColIndex = columns.findIndex((c) => c.key === "status") + 1;

  for (const row of rows) {
    const added = sheet.addRow({
      file: row.file,
      suite: row.suite,
      title: row.title,
      project: row.project,
      status: row.status,
      duration: formatDuration(row.durationMs),
      retry: row.retry,
      error: row.error,
    });

    added.alignment = { vertical: "top", wrapText: true };
    styleStatusCell(added.getCell(statusColIndex), row.status);
  }

  sheet.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: columns.length } };
  sheet.views = [{ state: "frozen", ySplit: 1, xSplit: 0 }];

  applyZebra(sheet, 2, statusColIndex);
}

function buildSuitesSheet(workbook, rows) {
  const sheet = workbook.addWorksheet("By File", {
    properties: { tabColor: { argb: "FF22C55E" } },
  });

  const groups = new Map();
  for (const row of rows) {
    const key = row.file || "(unknown)";
    if (!groups.has(key)) {
      groups.set(key, { file: key, total: 0, passed: 0, failed: 0, skipped: 0, duration: 0 });
    }
    const g = groups.get(key);
    g.total += 1;
    g.duration += row.durationMs;
    if (row.status === "passed") g.passed += 1;
    else if (row.status === "failed" || row.status === "timedOut") g.failed += 1;
    else if (row.status === "skipped") g.skipped += 1;
  }

  sheet.columns = [
    { header: "File", key: "file", width: 50 },
    { header: "Total", key: "total", width: 10 },
    { header: "Passed", key: "passed", width: 10 },
    { header: "Failed", key: "failed", width: 10 },
    { header: "Skipped", key: "skipped", width: 10 },
    { header: "Pass rate", key: "passRate", width: 12 },
    { header: "Total duration", key: "duration", width: 16 },
  ];

  styleHeader(sheet.getRow(1));

  const sorted = [...groups.values()].sort((a, b) => a.file.localeCompare(b.file));
  for (const g of sorted) {
    const passRate = g.total > 0 ? `${((g.passed / g.total) * 100).toFixed(0)}%` : "—";
    const r = sheet.addRow({
      file: g.file,
      total: g.total,
      passed: g.passed,
      failed: g.failed,
      skipped: g.skipped,
      passRate,
      duration: formatDuration(g.duration),
    });
    r.alignment = { vertical: "middle" };
    if (g.failed > 0) {
      r.eachCell((cell) => {
        cell.font = { bold: true, color: { argb: "FF7F1D1D" } };
      });
    }
  }

  sheet.views = [{ state: "frozen", ySplit: 1 }];
  applyZebra(sheet, 2, -1);
}

async function main() {
  ensureResultsExist();
  const report = JSON.parse(await readFile(resultsPath, "utf8"));
  const rows = flattenTests(report);
  const summary = summarise(rows, report);

  const workbook = new ExcelJS.Workbook();
  workbook.creator = "Spanish Flashcards";
  workbook.created = new Date();

  buildSummarySheet(workbook, summary, report);
  buildTestsSheet(workbook, rows);
  buildSuitesSheet(workbook, rows);

  await mkdir(path.dirname(outputPath), { recursive: true });
  await workbook.xlsx.writeFile(outputPath);

  const relativeOutput = path.relative(projectRoot, outputPath);
  console.log(
    `Wrote ${rows.length} test rows to ${relativeOutput} ` +
      `(passed=${summary.passed}, failed=${summary.failed}, skipped=${summary.skipped})`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
