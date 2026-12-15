import React, { useMemo, useState } from "react";
import * as XLSX from "xlsx";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

const euro = (n) => new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(Number(n || 0));
const num = (n) => Number(n || 0);
const inRange = (date, start, end) => !!date && date.slice(0, 10) >= start && date.slice(0, 10) <= end;
const scooterName = (s) => `${s?.manufacturer || ""} ${s?.model || ""}`.trim();
const labels = {
  de: { title: "Monats- & Zeitraumsauswertung", mode: "Auswahl", month: "Monat", range: "Zeitraum von – bis", year: "Gesamtjahr", from: "Von", to: "Bis", revenue: "Umsatz im Zeitraum", purchases: "Roller-Ankäufe im Zeitraum", expenses: "Ausgaben im Zeitraum", margin: "Deckungsbeitrag verkaufter Roller", sold: "Verkaufte Roller", excel: "Excel (.xlsx) exportieren", pdf: "PDF exportieren", note: "Der Deckungsbeitrag berücksichtigt den Ankaufspreis und sämtliche Ersatzteile der im Zeitraum verkauften Roller, auch wenn diese außerhalb des Zeitraums gekauft wurden. Die Exportlisten enthalten Einzelbuchungen.", invalid: "Bitte einen gültigen Zeitraum wählen.", tax: "Steuerauswertung", disclaimer: "Arbeitsauswertung, keine geprüfte Steuererklärung. Ankaufdatum basiert auf dem Anlagedatum des Rollers. Umsatzsteuer und Belegnummern werden nicht gesondert erfasst." },
  en: { title: "Monthly & period report", mode: "Selection", month: "Month", range: "Custom date range", year: "Full year", from: "From", to: "To", revenue: "Revenue in period", purchases: "Scooter purchases in period", expenses: "Expenses in period", margin: "Contribution margin on sold scooters", sold: "Scooters sold", excel: "Export Excel (.xlsx)", pdf: "Export PDF", note: "Contribution margin includes purchase cost and all replacement parts for scooters sold in the period, even when purchased outside the period. Exports include transaction details.", invalid: "Choose a valid date range.", tax: "Tax report", disclaimer: "Working report, not a certified tax return. Scooter purchase date uses the record creation date. VAT and receipt numbers are not separately recorded." },
  fr: { title: "Rapport mensuel et périodique", mode: "Sélection", month: "Mois", range: "Période personnalisée", year: "Année complète", from: "Du", to: "Au", revenue: "Chiffre d'affaires", purchases: "Achats de scooters", expenses: "Dépenses", margin: "Marge contributive des scooters vendus", sold: "Scooters vendus", excel: "Exporter Excel (.xlsx)", pdf: "Exporter PDF", note: "La marge inclut le coût d'achat et toutes les pièces des scooters vendus sur la période, même si ces achats sont antérieurs. Les exports contiennent les écritures détaillées.", invalid: "Sélectionnez une période valide.", tax: "Rapport fiscal", disclaimer: "Rapport de travail, non déclaration fiscale validée. La date d'achat correspond à la date de création du scooter. TVA et références de justificatifs non enregistrées séparément." }
};

export default function TaxReport({ scooters = [], allExpenses = [], generalExpenses = [], cashTransactions = [], language = "de", money = euro }) {
  const t = labels[language] || labels.de;
  const [mode, setMode] = useState("month");
  const [month, setMonth] = useState(() => new Date().toLocaleDateString("sv-SE").slice(0, 7));
  const [year, setYear] = useState(() => String(new Date().getFullYear()));
  const [from, setFrom] = useState(() => new Date().toLocaleDateString("sv-SE").slice(0, 7) + "-01");
  const [to, setTo] = useState(() => new Date().toLocaleDateString("sv-SE"));
  const dates = useMemo(() => {
    if (mode === "month") {
      if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) return null;
      const [y, m] = month.split("-").map(Number);
      return { start: `${month}-01`, end: `${month}-${String(new Date(y, m, 0).getDate()).padStart(2, "0")}` };
    }
    if (mode === "year") return /^\d{4}$/.test(year) ? { start: `${year}-01-01`, end: `${year}-12-31` } : null;
    return /^\d{4}-\d{2}-\d{2}$/.test(from) && /^\d{4}-\d{2}-\d{2}$/.test(to) && from <= to ? { start: from, end: to } : null;
  }, [mode, month, year, from, to]);
  const report = useMemo(() => {
    if (!dates) return null;
    const lookup = new Map(scooters.map(s => [String(s.id), s]));
    const rows = [];
    scooters.forEach(s => {
      if (s.status === "sold" && inRange(s.sale_date, dates.start, dates.end)) rows.push({ date: s.sale_date.slice(0, 10), type: "Verkauf", description: scooterName(s), scooter: scooterName(s), amount: num(s.final_sale_price), id: String(s.id) });
      // Existing schema has no dedicated purchase_date: created_at is the available proxy.
      if (inRange(s.created_at, dates.start, dates.end)) rows.push({ date: s.created_at.slice(0, 10), type: "Rollerankauf", description: scooterName(s), scooter: scooterName(s), amount: -num(s.purchase_price), id: String(s.id) });
    });
    allExpenses.forEach(e => {
      if (!inRange(e.expense_date, dates.start, dates.end)) return;
      const s = lookup.get(String(e.scooter_id));
      rows.push({ date: e.expense_date.slice(0, 10), type: e.category === "parts" ? "Ersatzteil" : "Werkzeug/Investition", description: e.description || "", scooter: scooterName(s), amount: -num(e.amount), id: String(e.id) });
    });
    generalExpenses.forEach(e => {
      if (inRange(e.expense_date, dates.start, dates.end)) rows.push({ date: e.expense_date.slice(0, 10), type: `Allgemein: ${e.category || "other"}`, description: e.description || "", scooter: "", amount: -num(e.amount), id: String(e.id) });
    });
    rows.sort((a, b) => a.date.localeCompare(b.date) || a.type.localeCompare(b.type));
    const sold = scooters.filter(s => s.status === "sold" && inRange(s.sale_date, dates.start, dates.end));
    const revenue = rows.filter(r => r.type === "Verkauf").reduce((sum, r) => sum + r.amount, 0);
    const purchases = -rows.filter(r => r.type === "Rollerankauf").reduce((sum, r) => sum + r.amount, 0);
    const expenses = -rows.filter(r => r.type !== "Verkauf" && r.type !== "Rollerankauf").reduce((sum, r) => sum + r.amount, 0);
    const margin = sold.reduce((sum, s) => {
      const parts = allExpenses.filter(e => String(e.scooter_id) === String(s.id) && e.category === "parts").reduce((a, e) => a + num(e.amount), 0);
      return sum + num(s.final_sale_price) - num(s.purchase_price) - parts;
    }, 0);
    const capital = cashTransactions.filter(c => inRange(c.transaction_date, dates.start, dates.end)).map(c => ({ date: c.transaction_date.slice(0, 10), type: c.transaction_type === "capital_in" ? "Privateinlage" : "Privatentnahme", description: c.note || "", scooter: "", amount: num(c.amount), id: String(c.id) }));
    return { rows, capital, sold, revenue, purchases, expenses, margin };
  }, [dates, scooters, allExpenses, generalExpenses, cashTransactions]);
  const summary = report ? [[t.revenue, report.revenue], [t.purchases, report.purchases], [t.expenses, report.expenses], [t.margin, report.margin], [t.sold, report.sold.length]] : [];
  const base = dates ? `Roller_Steuerauswertung_${dates.start}_${dates.end}` : "Roller_Steuerauswertung";
  const exportExcel = () => {
    if (!report || !dates) return;
    const wb = XLSX.utils.book_new();
    const overview = [[t.tax, `${dates.start} bis ${dates.end}`], [], ["Kennzahl", "Wert"], ...summary, [], [t.disclaimer]];
    const ws = XLSX.utils.aoa_to_sheet(overview);
    ws["!cols"] = [{ wch: 44 }, { wch: 25 }];
    [3, 4, 5, 6].forEach(i => { const c = ws[`B${i + 1}`]; if (c) { c.t = "n"; c.z = '#,##0.00 "€"'; } });
    XLSX.utils.book_append_sheet(wb, ws, "Übersicht");
    const detail = (entries) => XLSX.utils.json_to_sheet(entries.map(r => ({ Datum: r.date, Buchungsart: r.type, Beschreibung: r.description, Roller: r.scooter, "Betrag EUR (+/-)": r.amount, ID: r.id })));
    const d = detail(report.rows); d["!cols"] = [{ wch: 14 }, { wch: 24 }, { wch: 38 }, { wch: 30 }, { wch: 20 }, { wch: 40 }];
    XLSX.utils.book_append_sheet(wb, d, "Buchungen");
    XLSX.utils.book_append_sheet(wb, detail(report.capital), "Privatbuchungen");
    XLSX.writeFile(wb, `${base}.xlsx`);
  };
  const exportPdf = () => {
    if (!report || !dates) return;
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    doc.setFillColor(21, 28, 39); doc.rect(0, 0, 210, 37, "F");
    doc.setTextColor(255, 255, 255); doc.setFontSize(19); doc.text("ROLLER PROJECT", 14, 16);
    doc.setFontSize(11); doc.text(`Steuerauswertung | ${dates.start} bis ${dates.end}`, 14, 27);
    autoTable(doc, { startY: 44, head: [["Kennzahl", "Wert"]], body: summary.map(([k, v], i) => [k, i === 4 ? String(v) : euro(v)]), theme: "grid", headStyles: { fillColor: [249, 115, 22] }, styles: { fontSize: 10 }, columnStyles: { 1: { halign: "right" } } });
    let y = doc.lastAutoTable.finalY + 9;
    doc.setFontSize(12); doc.setTextColor(30, 41, 59); doc.text("Einzelbuchungen", 14, y);
    autoTable(doc, { startY: y + 4, head: [["Datum", "Art", "Beschreibung / Roller", "EUR"]], body: report.rows.map(r => [r.date, r.type, `${r.description}${r.scooter && r.description !== r.scooter ? ` / ${r.scooter}` : ""}`, euro(r.amount)]), theme: "striped", headStyles: { fillColor: [30, 41, 59] }, styles: { fontSize: 8, overflow: "linebreak" }, columnStyles: { 3: { halign: "right" } }, margin: { left: 14, right: 14 } });
    y = doc.lastAutoTable.finalY + 9;
    if (report.capital.length) {
      autoTable(doc, { startY: y, head: [["Datum", "Privateinlage / Privatentnahme", "EUR"]], body: report.capital.map(r => [r.date, `${r.type}: ${r.description}`, euro(r.amount)]), headStyles: { fillColor: [30, 41, 59] }, styles: { fontSize: 8 } });
      y = doc.lastAutoTable.finalY + 8;
    }
    if (y > 262) { doc.addPage(); y = 20; }
    doc.setFontSize(8); doc.setTextColor(100, 116, 139);
    const warning = doc.splitTextToSize(t.disclaimer, 180); doc.text(warning, 14, y);
    const pages = doc.getNumberOfPages();
    for (let i = 1; i <= pages; i++) { doc.setPage(i); doc.setFontSize(8); doc.text(`${i} / ${pages}`, 195, 289, { align: "right" }); }
    doc.save(`${base}.pdf`);
  };
  const input = { width: "100%", boxSizing: "border-box", padding: 13, borderRadius: 12, border: "1px solid #334155", background: "#1d2735", color: "white", fontSize: 15, margin: "6px 0 15px" };
  const button = { flex: 1, minWidth: 150, padding: 13, border: 0, borderRadius: 12, background: "#f97316", color: "#111827", fontWeight: 750, cursor: "pointer" };
  return <section style={{ background: "#151c27", border: "1px solid #293548", borderRadius: 24, padding: 20, marginBottom: 24 }}>
    <h2 style={{ marginTop: 0 }}>{t.title}</h2>
    <label style={{ fontSize: 13, fontWeight: 700 }}>{t.mode}</label>
    <select style={input} value={mode} onChange={e => setMode(e.target.value)}><option value="month">{t.month}</option><option value="range">{t.range}</option><option value="year">{t.year}</option></select>
    {mode === "month" && <><label>{t.month}</label><input aria-label={t.month} style={input} type="month" value={month} onChange={e => setMonth(e.target.value)} /></>}
    {mode === "range" && <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 12 }}><div><label>{t.from}</label><input aria-label={t.from} style={input} type="date" value={from} onChange={e => setFrom(e.target.value)} /></div><div><label>{t.to}</label><input aria-label={t.to} style={input} type="date" value={to} onChange={e => setTo(e.target.value)} /></div></div>}
    {mode === "year" && <><label>{t.year}</label><input aria-label={t.year} style={input} type="number" min="2000" max="2100" value={year} onChange={e => setYear(e.target.value)} /></>}
    {!report ? <p role="alert" style={{ color: "#fca5a5" }}>{t.invalid}</p> : <>
      {summary.map(([label, value], i) => <div key={label} style={{ display: "flex", justifyContent: "space-between", gap: 14, padding: "13px 0", borderBottom: "1px solid #293548", color: i === 3 ? "#f97316" : "white" }}><span>{label}</span><strong style={{ textAlign: "right" }}>{i === 4 ? value : money(value)}</strong></div>)}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 18 }}><button type="button" style={button} onClick={exportExcel}>{t.excel}</button><button type="button" style={{ ...button, background: "#e2e8f0" }} onClick={exportPdf}>{t.pdf}</button></div>
      <p style={{ color: "#94a3b8", fontSize: 12, lineHeight: 1.5 }}>{t.note}</p>
    </>}
  </section>;
}
