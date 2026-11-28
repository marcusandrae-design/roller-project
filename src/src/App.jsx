import React, { useEffect, useMemo, useState } from "react";
import { createClient } from "@supabase/supabase-js";
 
const PROJECT_ID = "6cd27c11-e325-41d4-aa95-6175a3cde7bc";
 
const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
);
 
const today = () => new Date().toISOString().slice(0, 10);
 
export default function App() {
  const [user, setUser] = useState(
    () => localStorage.getItem("roller_user") || ""
  );
  const [view, setView] = useState("scooters");
  const [scooters, setScooters] = useState([]);
  const [selectedScooter, setSelectedScooter] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [allExpenses, setAllExpenses] = useState([]);
  const [showScooterForm, setShowScooterForm] = useState(false);
  const [manufacturer, setManufacturer] = useState("");
  const [model, setModel] = useState("");
  const [constructionYear, setConstructionYear] = useState("");
  const [purchasePrice, setPurchasePrice] = useState("");
  const [newTask, setNewTask] = useState("");
  const [assignedTo, setAssignedTo] = useState("Gemeinsam");
  const [expenseDescription, setExpenseDescription] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");
  const [expenseCategory, setExpenseCategory] = useState("parts");
  const [expenseDate, setExpenseDate] = useState(today());
  const [plannedSalePrice, setPlannedSalePrice] = useState("");
  const [saleDate, setSaleDate] = useState(today());
  const [finalSalePrice, setFinalSalePrice] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
 
  async function loadScooters() {
    if (!user) return;
    setLoading(true);
    setError("");
 
    const { data, error } = await supabase
      .from("scooters")
      .select("*")
      .eq("owner_name", user)
      .order("created_at", { ascending: true });
 
    setLoading(false);
    if (error) {
      setError(error.message);
      return;
    }
    setScooters(data || []);
  }
 
  async function loadAllExpenses() {
    if (!user) return;
 
    const { data, error } = await supabase
      .from("expenses")
      .select("*, scooters!inner(owner_name)")
      .eq("scooters.owner_name", user)
      .order("expense_date", { ascending: false });
 
    if (error) {
      setError(error.message);
      return;
    }
    setAllExpenses(data || []);
  }
 
  async function loadTasks(scooterId) {
    const { data, error } = await supabase
      .from("tasks")
      .select("*")
      .eq("project_id", PROJECT_ID)
      .eq("scooter_id", scooterId)
      .order("created_at", { ascending: true });
 
    if (error) {
      setError(error.message);
      return;
    }
    setTasks(data || []);
  }
 
  async function loadExpenses(scooterId) {
    const { data, error } = await supabase
      .from("expenses")
      .select("*")
      .eq("scooter_id", scooterId)
      .order("expense_date", { ascending: false });
 
    if (error) {
      setError(error.message);
      return;
    }
    setExpenses(data || []);
  }
 
  async function refreshOverview() {
    await Promise.all([loadScooters(), loadAllExpenses()]);
  }
 
  async function refreshScooter(scooterId) {
    await Promise.all([loadTasks(scooterId), loadExpenses(scooterId)]);
  }
 
  useEffect(() => {
    if (user && !selectedScooter) refreshOverview();
  }, [user, selectedScooter]);
 
  useEffect(() => {
    if (selectedScooter) {
      refreshScooter(selectedScooter.id);
      setPlannedSalePrice(selectedScooter.planned_sale_price || "");
      setSaleDate(selectedScooter.sale_date || today());
      setFinalSalePrice(selectedScooter.final_sale_price || "");
    }
  }, [selectedScooter]);
 
  function chooseUser(name) {
    localStorage.setItem("roller_user", name);
    setUser(name);
    setView("scooters");
  }
 
  function changeUser() {
    localStorage.removeItem("roller_user");
    setUser("");
    setSelectedScooter(null);
    setScooters([]);
    setTasks([]);
    setExpenses([]);
    setAllExpenses([]);
  }
 
  function selectScooter(scooter) {
    setSelectedScooter(scooter);
    setError("");
  }
 
  function returnToOverview() {
    setSelectedScooter(null);
    setTasks([]);
    setExpenses([]);
    setNewTask("");
    setError("");
    setView("scooters");
  }
 
  async function addScooter() {
    if (!manufacturer.trim() || !model.trim()) {
      setError("Bitte Hersteller und Typ ausfüllen.");
      return;
    }
 
    const year = constructionYear ? Number.parseInt(constructionYear, 10) : null;
    const price = purchasePrice
      ? Number.parseFloat(purchasePrice.replace(",", "."))
      : null;
 
    const { data, error } = await supabase
      .from("scooters")
      .insert({
        owner_name: user,
        manufacturer: manufacturer.trim(),
        model: model.trim(),
        construction_year: year,
        purchase_price: price,
        status: "in_progress"
      })
      .select()
      .single();
 
    if (error) {
      setError(error.message);
      return;
    }
 
    setManufacturer("");
    setModel("");
    setConstructionYear("");
    setPurchasePrice("");
    setShowScooterForm(false);
    await loadScooters();
    if (data) selectScooter(data);
  }
 
  async function addTask() {
    if (!newTask.trim() || !selectedScooter) return;
 
    const { error } = await supabase.from("tasks").insert({
      project_id: PROJECT_ID,
      scooter_id: selectedScooter.id,
      title: newTask.trim(),
      status: "open",
      assigned_to: assignedTo,
      created_by: user
    });
 
    if (error) {
      setError(error.message);
      return;
    }
    setNewTask("");
    await loadTasks(selectedScooter.id);
  }
 
  async function changeStatus(task) {
    const nextStatus =
      task.status === "open"
        ? "in_progress"
        : task.status === "in_progress"
        ? "done"
        : "open";
 
    const { error } = await supabase
      .from("tasks")
      .update({
        status: nextStatus,
        completed_at: nextStatus === "done" ? new Date().toISOString() : null
      })
      .eq("id", task.id);
 
    if (error) {
      setError(error.message);
      return;
    }
    await loadTasks(selectedScooter.id);
  }
 
  async function addExpense() {
    const amount = Number.parseFloat(expenseAmount.replace(",", "."));
    if (!expenseDescription.trim() || Number.isNaN(amount) || amount < 0) {
      setError("Bitte Bezeichnung und einen gültigen Betrag eingeben.");
      return;
    }
 
    const { error } = await supabase.from("expenses").insert({
      scooter_id: selectedScooter.id,
      category: expenseCategory,
      description: expenseDescription.trim(),
      amount,
      expense_date: expenseDate,
      created_by: user
    });
 
    if (error) {
      setError(error.message);
      return;
    }
 
    setExpenseDescription("");
    setExpenseAmount("");
    setExpenseDate(today());
    await loadExpenses(selectedScooter.id);
  }
 
  async function deleteExpense(id) {
    const { error } = await supabase.from("expenses").delete().eq("id", id);
    if (error) {
      setError(error.message);
      return;
    }
    await loadExpenses(selectedScooter.id);
  }
 
  async function saveReadyForSale() {
    const price = plannedSalePrice
      ? Number.parseFloat(String(plannedSalePrice).replace(",", "."))
      : null;
 
    const { data, error } = await supabase
      .from("scooters")
      .update({ status: "ready", planned_sale_price: price })
      .eq("id", selectedScooter.id)
      .select()
      .single();
 
    if (error) {
      setError(error.message);
      return;
    }
    setSelectedScooter(data);
    await loadScooters();
  }
 
  async function markAsSold() {
    const price = Number.parseFloat(String(finalSalePrice).replace(",", "."));
    if (!saleDate || Number.isNaN(price) || price < 0) {
      setError("Bitte Verkaufsdatum und finalen Verkaufspreis eingeben.");
      return;
    }
 
    const { data, error } = await supabase
      .from("scooters")
      .update({
        status: "sold",
        sale_date: saleDate,
        final_sale_price: price
      })
      .eq("id", selectedScooter.id)
      .select()
      .single();
 
    if (error) {
      setError(error.message);
      return;
    }
    setSelectedScooter(data);
    await loadScooters();
  }
 
  const money = (value) =>
    new Intl.NumberFormat("de-DE", {
      style: "currency",
      currency: "EUR"
    }).format(Number(value || 0));
 
  const completed = tasks.filter((task) => task.status === "done").length;
  const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
  const currentParts = expenses
    .filter((item) => item.category === "parts")
    .reduce((sum, item) => sum + Number(item.amount), 0);
  const currentTools = expenses
    .filter((item) => item.category === "tools")
    .reduce((sum, item) => sum + Number(item.amount), 0);
  const currentCosts =
    Number(selectedScooter?.purchase_price || 0) + currentParts + currentTools;
  const currentProfit =
    Number(selectedScooter?.final_sale_price || 0) - currentCosts;
 
  const finance = useMemo(() => {
    const parts = allExpenses
      .filter((item) => item.category === "parts")
      .reduce((sum, item) => sum + Number(item.amount), 0);
    const tools = allExpenses
      .filter((item) => item.category === "tools")
      .reduce((sum, item) => sum + Number(item.amount), 0);
    const purchases = scooters.reduce(
      (sum, scooter) => sum + Number(scooter.purchase_price || 0),
      0
    );
    const revenue = scooters.reduce(
      (sum, scooter) => sum + Number(scooter.final_sale_price || 0),
      0
    );
    return {
      parts,
      tools,
      purchases,
      revenue,
      profit: revenue - parts - tools - purchases
    };
  }, [scooters, allExpenses]);
 
  if (!user) {
    return (
      <div style={styles.page}>
        <div style={styles.selectionCard}>
          <div style={styles.logo}>🔧</div>
          <p style={styles.orange}>ROLLER PROJECT</p>
          <h1>Wer arbeitet gerade?</h1>
          <p style={styles.muted}>Wähle den Benutzer dieses Geräts.</p>
          <button style={styles.primaryButton} onClick={() => chooseUser("Marcus")}>
            Marcus
          </button>
          <button style={styles.secondaryButton} onClick={() => chooseUser("Timo")}>
            Timo
          </button>
        </div>
      </div>
    );
  }
 
  if (!selectedScooter) {
    return (
      <div style={styles.page}>
        <div style={styles.container}>
          <div style={styles.header}>
            <div>
              <p style={styles.orange}>ROLLER PROJECT</p>
              <h1 style={styles.title}>
                {view === "scooters" ? "Meine Roller" : "Umsatz"}
              </h1>
              <p style={styles.muted}>Aktiv: <strong>{user}</strong></p>
            </div>
            <button style={styles.smallButton} onClick={changeUser}>Wechseln</button>
          </div>
 
          <div style={styles.nav}>
            <button
              style={view === "scooters" ? styles.navActive : styles.navButton}
              onClick={() => setView("scooters")}
            >
              🛵 Meine Roller
            </button>
            <button
              style={view === "finance" ? styles.navActive : styles.navButton}
              onClick={() => setView("finance")}
            >
              💶 Umsatz
            </button>
          </div>
 
          {error && <div style={styles.error}>{error}</div>}
 
          {view === "finance" ? (
            <>
              <div style={styles.financeHero}>
                <div style={styles.small}>Aktueller Gewinn / Verlust</div>
                <div style={{
                  ...styles.bigMoney,
                  color: finance.profit >= 0 ? "#22c55e" : "#ef4444"
                }}>
                  {money(finance.profit)}
                </div>
              </div>
 
              <div style={styles.card}>
                <FinanceRow label="Ausgaben für Ersatz-/Verschleißteile" value={money(finance.parts)} />
                <FinanceRow label="Ausgaben für Investitionen/Werkzeuge" value={money(finance.tools)} />
                <FinanceRow label="Roller - Ankäufe" value={money(finance.purchases)} />
                <FinanceRow label="Roller - Umsätze" value={money(finance.revenue)} emphasize />
              </div>
 
              <div style={styles.statsGrid}>
                <Stat label="In Arbeit" value={scooters.filter(s => s.status === "in_progress").length} />
                <Stat label="Fertig" value={scooters.filter(s => s.status === "ready").length} />
                <Stat label="Verkauft" value={scooters.filter(s => s.status === "sold").length} />
              </div>
            </>
          ) : (
            <>
              <div style={styles.scooterList}>
                {scooters.map((scooter) => (
                  <button
                    key={scooter.id}
                    style={styles.scooterCard}
                    onClick={() => selectScooter(scooter)}
                  >
                    <div style={styles.scooterIcon}>🛵</div>
                    <div style={styles.scooterInformation}>
                      <strong style={styles.scooterTitle}>
                        {scooter.manufacturer} {scooter.model}
                      </strong>
                      <div style={styles.small}>
                        Baujahr: {scooter.construction_year || "Nicht angegeben"}
                        {" · "}{statusText(scooter.status)}
                      </div>
                      <div style={styles.small}>
                        Ankauf: {money(scooter.purchase_price)}
                      </div>
                    </div>
                    <span style={styles.arrow}>›</span>
                  </button>
                ))}
              </div>
 
              {!loading && scooters.length === 0 && (
                <div style={styles.emptyCard}>
                  <div style={styles.largeIcon}>🛵</div>
                  <h2>Noch kein Roller angelegt</h2>
                </div>
              )}
 
              {!showScooterForm && (
                <button style={styles.primaryButton} onClick={() => setShowScooterForm(true)}>
                  + Neuen Roller anlegen
                </button>
              )}
 
              {showScooterForm && (
                <div style={styles.card}>
                  <h2>Neuer Roller</h2>
                  <Field label="Hersteller" value={manufacturer} setValue={setManufacturer} placeholder="z. B. Piaggio" />
                  <Field label="Typ" value={model} setValue={setModel} placeholder="z. B. Zip 50" />
                  <Field label="Baujahr" value={constructionYear} setValue={setConstructionYear} type="number" placeholder="z. B. 2004" />
                  <Field label="Ankaufspreis in Euro" value={purchasePrice} setValue={setPurchasePrice} type="number" placeholder="z. B. 450" />
                  <button style={styles.primaryButton} onClick={addScooter}>Roller speichern</button>
                  <button style={styles.secondaryButton} onClick={() => setShowScooterForm(false)}>Abbrechen</button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    );
  }
 
  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <div>
            <p style={styles.orange}>{statusText(selectedScooter.status).toUpperCase()}</p>
            <h1 style={styles.title}>
              {selectedScooter.manufacturer} {selectedScooter.model}
            </h1>
            <p style={styles.muted}>
              Baujahr: {selectedScooter.construction_year || "Nicht angegeben"}
              {" · "}Aktiv: <strong>{user}</strong>
            </p>
          </div>
          <button style={styles.smallButton} onClick={returnToOverview}>Zur Übersicht</button>
        </div>
 
        {error && <div style={styles.error}>{error}</div>}
 
        <div style={styles.card}>
          <p style={styles.muted}>Gesamtfortschritt</p>
          <div style={styles.progressNumber}>{progress}%</div>
          <div style={styles.progressBackground}>
            <div style={{ ...styles.progressBar, width: `${progress}%` }} />
          </div>
          <p style={styles.small}>{completed} von {tasks.length} Arbeiten erledigt</p>
        </div>
 
        <h2>Neue Arbeit</h2>
        <div style={styles.card}>
          <input style={styles.input} value={newTask} onChange={(e) => setNewTask(e.target.value)} placeholder="Was muss am Roller gemacht werden?" />
          <select style={styles.input} value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)}>
            <option value="Gemeinsam">Gemeinsam</option>
            <option value="Marcus">Marcus</option>
            <option value="Timo">Timo</option>
          </select>
          <button style={styles.primaryButton} onClick={addTask}>+ Hinzufügen</button>
        </div>
 
        <h2>Arbeiten</h2>
        <div style={styles.taskList}>
          {tasks.map((task) => (
            <button key={task.id} style={styles.task} onClick={() => changeStatus(task)}>
              <div>
                <strong style={{ textDecoration: task.status === "done" ? "line-through" : "none" }}>
                  {task.title}
                </strong>
                <div style={styles.small}>Zuständig: {task.assigned_to} · erstellt von {task.created_by}</div>
              </div>
              <span style={styles.status}>{taskStatusText(task.status)}</span>
            </button>
          ))}
        </div>
 
        <h2>Ausgaben</h2>
        <div style={styles.card}>
          <Field label="Bezeichnung" value={expenseDescription} setValue={setExpenseDescription} placeholder="z. B. Vergaser" />
          <Field label="Betrag in Euro" value={expenseAmount} setValue={setExpenseAmount} type="number" placeholder="z. B. 39,90" />
          <label style={styles.label}>Kategorie</label>
          <select style={styles.input} value={expenseCategory} onChange={(e) => setExpenseCategory(e.target.value)}>
            <option value="parts">Ersatz-/Verschleißteil</option>
            <option value="tools">Investition/Werkzeug</option>
          </select>
          <Field label="Datum" value={expenseDate} setValue={setExpenseDate} type="date" />
          <button style={styles.primaryButton} onClick={addExpense}>+ Ausgabe hinzufügen</button>
        </div>
 
        <div style={styles.card}>
          <FinanceRow label="Ankauf" value={money(selectedScooter.purchase_price)} />
          <FinanceRow label="Ersatz-/Verschleißteile" value={money(currentParts)} />
          <FinanceRow label="Investitionen/Werkzeuge" value={money(currentTools)} />
          <FinanceRow label="Gesamtkosten" value={money(currentCosts)} emphasize />
          {selectedScooter.status === "sold" && (
            <>
              <FinanceRow label="Verkauf" value={money(selectedScooter.final_sale_price)} />
              <FinanceRow label="Gewinn / Verlust" value={money(currentProfit)} emphasize />
            </>
          )}
        </div>
 
        <div style={styles.expenseList}>
          {expenses.map((item) => (
            <div key={item.id} style={styles.expenseRow}>
              <div>
                <strong>{item.description}</strong>
                <div style={styles.small}>
                  {item.category === "parts" ? "Ersatz-/Verschleißteil" : "Investition/Werkzeug"}
                  {" · "}{item.expense_date}
                </div>
              </div>
              <div style={styles.expenseRight}>
                <strong>{money(item.amount)}</strong>
                <button style={styles.deleteButton} onClick={() => deleteExpense(item.id)}>Löschen</button>
              </div>
            </div>
          ))}
        </div>
 
        {progress === 100 && selectedScooter.status === "in_progress" && (
          <div style={styles.saleCard}>
            <h2>✅ Roller ist zu 100 % fertig</h2>
            <Field label="Geplanter Verkaufspreis in Euro" value={plannedSalePrice} setValue={setPlannedSalePrice} type="number" placeholder="z. B. 1.250" />
            <button style={styles.primaryButton} onClick={saveReadyForSale}>Als fertig / verkaufsbereit markieren</button>
          </div>
        )}
 
        {selectedScooter.status === "ready" && (
          <div style={styles.saleCard}>
            <h2>Roller als verkauft erfassen</h2>
            <p style={styles.muted}>Geplanter Verkaufspreis: {money(selectedScooter.planned_sale_price)}</p>
            <Field label="Verkaufsdatum" value={saleDate} setValue={setSaleDate} type="date" />
            <Field label="Finaler Verkaufspreis in Euro" value={finalSalePrice} setValue={setFinalSalePrice} type="number" placeholder="z. B. 1.200" />
            <button style={styles.primaryButton} onClick={markAsSold}>Verkauf abschließen</button>
          </div>
        )}
 
        {selectedScooter.status === "sold" && (
          <div style={styles.soldCard}>
            <h2>✅ Verkauft</h2>
            <p>Verkaufsdatum: <strong>{selectedScooter.sale_date}</strong></p>
            <p>Finaler Verkaufspreis: <strong>{money(selectedScooter.final_sale_price)}</strong></p>
            <p>Gewinn / Verlust: <strong>{money(currentProfit)}</strong></p>
          </div>
        )}
      </div>
    </div>
  );
}
 
function Field({ label, value, setValue, type = "text", placeholder = "" }) {
  return (
    <>
      <label style={styles.label}>{label}</label>
      <input
        style={styles.input}
        type={type}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
      />
    </>
  );
}
 
function FinanceRow({ label, value, emphasize = false }) {
  return (
    <div style={{ ...styles.financeRow, ...(emphasize ? styles.financeEmphasis : {}) }}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
 
function Stat({ label, value }) {
  return (
    <div style={styles.statCard}>
      <div style={styles.statNumber}>{value}</div>
      <div style={styles.small}>{label}</div>
    </div>
  );
}
 
function statusText(status) {
  if (status === "sold") return "Verkauft";
  if (status === "ready") return "Fertig";
  return "In Arbeit";
}
 
function taskStatusText(status) {
  if (status === "done") return "✓ Erledigt";
  if (status === "in_progress") return "In Arbeit";
  return "Offen";
}
 
const styles = {
  page: { minHeight: "100vh", background: "#0b1018", color: "white", padding: "24px 16px", fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' },
  container: { maxWidth: 650, margin: "0 auto" },
  selectionCard: { maxWidth: 520, margin: "80px auto 0", background: "#151c27", border: "1px solid #293548", borderRadius: 24, padding: 24 },
  card: { background: "#151c27", border: "1px solid #293548", borderRadius: 24, padding: 20, marginBottom: 24 },
  saleCard: { background: "#17251b", border: "1px solid #22c55e", borderRadius: 24, padding: 20, marginTop: 28 },
  soldCard: { background: "#17251b", border: "2px solid #22c55e", borderRadius: 24, padding: 20, marginTop: 28 },
  emptyCard: { background: "#151c27", border: "1px dashed #3b4a60", borderRadius: 20, padding: 24, marginBottom: 20, textAlign: "center" },
  logo: { fontSize: 36 },
  largeIcon: { fontSize: 44 },
  orange: { color: "#f97316", fontSize: 12, fontWeight: 800, letterSpacing: 2 },
  title: { margin: 0 },
  muted: { color: "#94a3b8" },
  small: { color: "#94a3b8", fontSize: 12, marginTop: 6 },
  label: { display: "block", color: "#cbd5e1", fontSize: 13, fontWeight: 600, marginBottom: 6 },
  header: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, marginBottom: 24 },
  nav: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 24 },
  navButton: { border: "1px solid #293548", borderRadius: 14, padding: 14, background: "#151c27", color: "white", fontWeight: 700, cursor: "pointer" },
  navActive: { border: "1px solid #f97316", borderRadius: 14, padding: 14, background: "#f97316", color: "#111827", fontWeight: 800, cursor: "pointer" },
  primaryButton: { width: "100%", border: 0, borderRadius: 14, padding: 14, marginTop: 10, background: "#f97316", color: "#111827", fontWeight: 700, fontSize: 16, cursor: "pointer" },
  secondaryButton: { width: "100%", border: "1px solid #293548", borderRadius: 14, padding: 14, marginTop: 10, background: "#1d2735", color: "white", fontWeight: 700, cursor: "pointer" },
  smallButton: { border: "1px solid #293548", borderRadius: 12, padding: "10px 12px", background: "#151c27", color: "white", cursor: "pointer" },
  input: { display: "block", width: "100%", boxSizing: "border-box", marginBottom: 14, padding: 14, border: "1px solid #293548", borderRadius: 14, background: "#1d2735", color: "white", fontSize: 16 },
  scooterList: { display: "grid", gap: 12, marginBottom: 20 },
  scooterCard: { width: "100%", display: "flex", alignItems: "center", gap: 14, padding: 18, textAlign: "left", border: "1px solid #293548", borderRadius: 18, background: "#151c27", color: "white", cursor: "pointer" },
  scooterIcon: { fontSize: 34 },
  scooterInformation: { flex: 1 },
  scooterTitle: { fontSize: 18 },
  arrow: { color: "#f97316", fontSize: 32 },
  progressNumber: { fontSize: 40, fontWeight: 800 },
  progressBackground: { height: 9, background: "#1d2735", borderRadius: 99, overflow: "hidden" },
  progressBar: { height: "100%", background: "#f97316" },
  taskList: { display: "grid", gap: 10, marginBottom: 28 },
  task: { width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: 16, textAlign: "left", border: "1px solid #293548", borderRadius: 16, background: "#151c27", color: "white", cursor: "pointer" },
  status: { color: "#f97316", fontSize: 13, fontWeight: 700 },
  expenseList: { display: "grid", gap: 10, marginBottom: 28 },
  expenseRow: { display: "flex", justifyContent: "space-between", gap: 12, padding: 16, border: "1px solid #293548", borderRadius: 16, background: "#151c27" },
  expenseRight: { textAlign: "right" },
  deleteButton: { display: "block", marginTop: 6, border: 0, background: "transparent", color: "#fca5a5", cursor: "pointer" },
  financeHero: { background: "#151c27", border: "1px solid #293548", borderRadius: 24, padding: 22, marginBottom: 18 },
  bigMoney: { fontSize: 38, fontWeight: 800, marginTop: 8 },
  financeRow: { display: "flex", justifyContent: "space-between", gap: 20, padding: "14px 0", borderBottom: "1px solid #293548" },
  financeEmphasis: { fontSize: 17, color: "#f97316" },
  statsGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 },
  statCard: { background: "#151c27", border: "1px solid #293548", borderRadius: 16, padding: 16, textAlign: "center" },
  statNumber: { fontSize: 28, fontWeight: 800 },
  error: { background: "#451a1a", border: "1px solid #7f1d1d", color: "#fecaca", borderRadius: 14, padding: 14, marginBottom: 20 }
};
