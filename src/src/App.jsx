import React, { useEffect, useMemo, useState } from "react";
import { createClient } from "@supabase/supabase-js";
 
const PROJECT_ID = "6cd27c11-e325-41d4-aa95-6175a3cde7bc";
 
const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
);
 
const today = () => new Date().toISOString().slice(0, 10);
 
const translations = {
  de: {
    project: "ROLLER PROJECT", who: "Wer arbeitet gerade?", chooseDeviceUser: "Wähle den Benutzer dieses Geräts.",
    switchUser: "Wechseln", myScooters: "Meine Roller", revenue: "Umsatz", active: "Aktiv", modelYear: "Baujahr",
    notProvided: "Nicht angegeben", purchase: "Ankauf", noScooter: "Noch kein Roller angelegt", addScooter: "+ Neuen Roller anlegen",
    newScooter: "Neuer Roller", manufacturer: "Hersteller", type: "Typ", purchasePriceEuro: "Ankaufspreis in Euro",
    saveScooter: "Roller speichern", cancel: "Abbrechen", currentProfit: "Aktueller Gewinn / Verlust",
    partsExpenses: "Ausgaben für Ersatz-/Verschleißteile", toolsExpenses: "Ausgaben für Investitionen/Werkzeuge",
    scooterPurchases: "Roller - Ankäufe", scooterRevenue: "Roller - Umsätze", inProgress: "In Arbeit", ready: "Fertig",
    sold: "Verkauft", overview: "Zur Übersicht", totalProgress: "Gesamtfortschritt", tasksDone: "Arbeiten erledigt",
    newTask: "Neue Arbeit", taskPlaceholder: "Was muss am Roller gemacht werden?", together: "Gemeinsam",
    add: "+ Hinzufügen", tasks: "Arbeiten", responsible: "Zuständig", createdBy: "erstellt von", open: "Offen",
    done: "✓ Erledigt", expenses: "Ausgaben", description: "Bezeichnung", amountEuro: "Betrag in Euro",
    category: "Kategorie", parts: "Ersatz-/Verschleißteil", tools: "Investition/Werkzeug", date: "Datum",
    addExpense: "+ Ausgabe hinzufügen", totalCosts: "Gesamtkosten", sale: "Verkauf", profitLoss: "Gewinn / Verlust",
    delete: "Löschen", scooterComplete: "✅ Roller ist zu 100 % fertig", plannedSalePrice: "Geplanter Verkaufspreis in Euro",
    markReady: "Als fertig / verkaufsbereit markieren", recordSale: "Roller als verkauft erfassen",
    plannedPrice: "Geplanter Verkaufspreis", saleDate: "Verkaufsdatum", finalSalePrice: "Finaler Verkaufspreis in Euro",
    completeSale: "Verkauf abschließen", soldCheck: "✅ Verkauft", exampleManufacturer: "z. B. Piaggio",
    exampleType: "z. B. Zip 50", exampleYear: "z. B. 2004", examplePrice: "z. B. 450",
    examplePart: "z. B. Vergaser", exampleAmount: "z. B. 39,90", exampleSale: "z. B. 1.250",
    fillScooter: "Bitte Hersteller und Typ ausfüllen.", fillExpense: "Bitte Bezeichnung und einen gültigen Betrag eingeben.",
    fillSale: "Bitte Verkaufsdatum und finalen Verkaufspreis eingeben."
  },
  en: {
    project: "SCOOTER PROJECT", who: "Who is working right now?", chooseDeviceUser: "Select the person using this device.",
    switchUser: "Switch", myScooters: "My Scooters", revenue: "Revenue", active: "Active", modelYear: "Model Year",
    notProvided: "Not provided", purchase: "Purchase", noScooter: "No scooter added yet", addScooter: "+ Add a New Scooter",
    newScooter: "New Scooter", manufacturer: "Manufacturer", type: "Model", purchasePriceEuro: "Purchase Price in Euros",
    saveScooter: "Save Scooter", cancel: "Cancel", currentProfit: "Current Profit / Loss",
    partsExpenses: "Replacement / Wear Parts Expenses", toolsExpenses: "Investment / Tool Expenses",
    scooterPurchases: "Scooter Purchases", scooterRevenue: "Scooter Revenue", inProgress: "In Progress", ready: "Ready for Sale",
    sold: "Sold", overview: "Back to Overview", totalProgress: "Overall Progress", tasksDone: "tasks completed",
    newTask: "New Task", taskPlaceholder: "What needs to be done on the scooter?", together: "Together",
    add: "+ Add", tasks: "Tasks", responsible: "Assigned to", createdBy: "created by", open: "Open",
    done: "✓ Completed", expenses: "Expenses", description: "Description", amountEuro: "Amount in Euros",
    category: "Category", parts: "Replacement / Wear Part", tools: "Investment / Tool", date: "Date",
    addExpense: "+ Add Expense", totalCosts: "Total Costs", sale: "Sale", profitLoss: "Profit / Loss",
    delete: "Delete", scooterComplete: "✅ Scooter is 100% complete", plannedSalePrice: "Planned Sale Price in Euros",
    markReady: "Mark as Complete / Ready for Sale", recordSale: "Record Scooter Sale",
    plannedPrice: "Planned Sale Price", saleDate: "Sale Date", finalSalePrice: "Final Sale Price in Euros",
    completeSale: "Complete Sale", soldCheck: "✅ Sold", exampleManufacturer: "e.g., Piaggio",
    exampleType: "e.g., Zip 50", exampleYear: "e.g., 2004", examplePrice: "e.g., 450",
    examplePart: "e.g., carburetor", exampleAmount: "e.g., 39.90", exampleSale: "e.g., 1,250",
    fillScooter: "Please enter the manufacturer and model.", fillExpense: "Please enter a description and a valid amount.",
    fillSale: "Please enter the sale date and final sale price."
  },
  fr: {
    project: "PROJET SCOOTER", who: "Qui travaille maintenant ?", chooseDeviceUser: "Sélectionne la personne qui utilise cet appareil.",
    switchUser: "Changer", myScooters: "Mes scooters", revenue: "Chiffre d'affaires", active: "Actif", modelYear: "Année",
    notProvided: "Non renseigné", purchase: "Achat", noScooter: "Aucun scooter ajouté", addScooter: "+ Ajouter un scooter",
    newScooter: "Nouveau scooter", manufacturer: "Constructeur", type: "Modèle", purchasePriceEuro: "Prix d'achat en euros",
    saveScooter: "Enregistrer le scooter", cancel: "Annuler", currentProfit: "Bénéfice / Perte actuel(le)",
    partsExpenses: "Dépenses de pièces de rechange / d'usure", toolsExpenses: "Dépenses d'investissements / d'outils",
    scooterPurchases: "Achats de scooters", scooterRevenue: "Ventes de scooters", inProgress: "En cours", ready: "Prêt à vendre",
    sold: "Vendu", overview: "Retour à l'aperçu", totalProgress: "Progression totale", tasksDone: "tâches terminées",
    newTask: "Nouvelle tâche", taskPlaceholder: "Que faut-il faire sur le scooter ?", together: "Ensemble",
    add: "+ Ajouter", tasks: "Tâches", responsible: "Responsable", createdBy: "créé par", open: "Ouvert",
    done: "✓ Terminé", expenses: "Dépenses", description: "Description", amountEuro: "Montant en euros",
    category: "Catégorie", parts: "Pièce de rechange / d'usure", tools: "Investissement / Outil", date: "Date",
    addExpense: "+ Ajouter une dépense", totalCosts: "Coûts totaux", sale: "Vente", profitLoss: "Bénéfice / Perte",
    delete: "Supprimer", scooterComplete: "✅ Le scooter est terminé à 100 %", plannedSalePrice: "Prix de vente prévu en euros",
    markReady: "Marquer comme terminé / prêt à vendre", recordSale: "Enregistrer la vente du scooter",
    plannedPrice: "Prix de vente prévu", saleDate: "Date de vente", finalSalePrice: "Prix de vente final en euros",
    completeSale: "Finaliser la vente", soldCheck: "✅ Vendu", exampleManufacturer: "p. ex. Piaggio",
    exampleType: "p. ex. Zip 50", exampleYear: "p. ex. 2004", examplePrice: "p. ex. 450",
    examplePart: "p. ex. carburateur", exampleAmount: "p. ex. 39,90", exampleSale: "p. ex. 1 250",
    fillScooter: "Merci de renseigner le constructeur et le modèle.", fillExpense: "Merci de saisir une description et un montant valide.",
    fillSale: "Merci de saisir la date de vente et le prix de vente final."
  }
};
 
 
export default function App() {
  const [language, setLanguage] = useState(() => localStorage.getItem("roller_language") || "de");
  const t = (key) => translations[language][key] || translations.de[key] || key;
 
  function changeLanguage(code) {
    localStorage.setItem("roller_language", code);
    setLanguage(code);
  }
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
      setError(t("fillScooter"));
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
      setError(t("fillExpense"));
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
      setError(t("fillSale"));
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
    new Intl.NumberFormat(language === "en" ? "en-US" : language === "fr" ? "fr-FR" : "de-DE", {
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
          <p style={styles.orange}>{t("project")}</p>
          <h1>{t("who")}</h1>
          <p style={styles.muted}>{t("chooseDeviceUser")}</p>
          <div style={styles.languageSelector}>
            {["de", "en", "fr"].map((code) => (
              <button key={code} style={language === code ? styles.languageActive : styles.languageButton} onClick={() => changeLanguage(code)}>
                {code === "de" ? "🇩🇪 DE" : code === "en" ? "🇺🇸 EN" : "🇫🇷 FR"}
              </button>
            ))}
          </div>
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
              <p style={styles.orange}>{t("project")}</p>
              <h1 style={styles.title}>
                {view === "scooters" ? t("myScooters") : t("revenue")}
              </h1>
              <p style={styles.muted}>{t("active")}: <strong>{user}</strong></p>
            </div>
            <div style={styles.headerActions}>
              <div style={styles.languageSelectorCompact}>
                {["de", "en", "fr"].map((code) => (
                  <button key={code} style={language === code ? styles.languageActiveSmall : styles.languageButtonSmall} onClick={() => changeLanguage(code)}>{code.toUpperCase()}</button>
                ))}
              </div>
              <button style={styles.smallButton} onClick={changeUser}>{t("switchUser")}</button>
            </div>
          </div>
 
          <div style={styles.nav}>
            <button
              style={view === "scooters" ? styles.navActive : styles.navButton}
              onClick={() => setView("scooters")}
            >
              🛵 {t("myScooters")}
            </button>
            <button
              style={view === "finance" ? styles.navActive : styles.navButton}
              onClick={() => setView("finance")}
            >
              💶 {t("revenue")}
            </button>
          </div>
 
          {error && <div style={styles.error}>{error}</div>}
 
          {view === "finance" ? (
            <>
              <div style={styles.financeHero}>
                <div style={styles.small}>{t("currentProfit")}</div>
                <div style={{
                  ...styles.bigMoney,
                  color: finance.profit >= 0 ? "#22c55e" : "#ef4444"
                }}>
                  {money(finance.profit)}
                </div>
              </div>
 
              <div style={styles.card}>
                <FinanceRow label={t("partsExpenses")} value={money(finance.parts)} />
                <FinanceRow label={t("toolsExpenses")} value={money(finance.tools)} />
                <FinanceRow label={t("scooterPurchases")} value={money(finance.purchases)} />
                <FinanceRow label={t("scooterRevenue")} value={money(finance.revenue)} emphasize />
              </div>
 
              <div style={styles.statsGrid}>
                <Stat label={t("inProgress")} value={scooters.filter(s => s.status === "in_progress").length} />
                <Stat label={t("ready")} value={scooters.filter(s => s.status === "ready").length} />
                <Stat label={t("sold")} value={scooters.filter(s => s.status === "sold").length} />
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
                        {t("modelYear")}: {scooter.construction_year || t("notProvided")}
                        {" · "}{statusText(scooter.status, t)}
                      </div>
                      <div style={styles.small}>
                        {t("purchase")}: {money(scooter.purchase_price)}
                      </div>
                    </div>
                    <span style={styles.arrow}>›</span>
                  </button>
                ))}
              </div>
 
              {!loading && scooters.length === 0 && (
                <div style={styles.emptyCard}>
                  <div style={styles.largeIcon}>🛵</div>
                  <h2>{t("noScooter")}</h2>
                </div>
              )}
 
              {!showScooterForm && (
                <button style={styles.primaryButton} onClick={() => setShowScooterForm(true)}>
                  {t("addScooter")}
                </button>
              )}
 
              {showScooterForm && (
                <div style={styles.card}>
                  <h2>{t("newScooter")}</h2>
                  <Field label={t("manufacturer")} value={manufacturer} setValue={setManufacturer} placeholder={t("exampleManufacturer")} />
                  <Field label={t("type")} value={model} setValue={setModel} placeholder={t("exampleType")} />
                  <Field label={t("modelYear")} value={constructionYear} setValue={setConstructionYear} type="number" placeholder={t("exampleYear")} />
                  <Field label={t("purchasePriceEuro")} value={purchasePrice} setValue={setPurchasePrice} type="number" placeholder={t("examplePrice")} />
                  <button style={styles.primaryButton} onClick={addScooter}>{t("saveScooter")}</button>
                  <button style={styles.secondaryButton} onClick={() => setShowScooterForm(false)}>{t("cancel")}</button>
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
            <p style={styles.orange}>{statusText(selectedScooter.status, t).toUpperCase()}</p>
            <h1 style={styles.title}>
              {selectedScooter.manufacturer} {selectedScooter.model}
            </h1>
            <p style={styles.muted}>
              {t("modelYear")}: {selectedScooter.construction_year || t("notProvided")}
              {" · "}Aktiv: <strong>{user}</strong>
            </p>
          </div>
          <button style={styles.smallButton} onClick={returnToOverview}>{t("overview")}</button>
        </div>
 
        {error && <div style={styles.error}>{error}</div>}
 
        <div style={styles.card}>
          <p style={styles.muted}>{t("totalProgress")}</p>
          <div style={styles.progressNumber}>{progress}%</div>
          <div style={styles.progressBackground}>
            <div style={{ ...styles.progressBar, width: `${progress}%` }} />
          </div>
          <p style={styles.small}>{completed} von {tasks.length} {t("tasksDone")}</p>
        </div>
 
        <h2>{t("newTask")}</h2>
        <div style={styles.card}>
          <input style={styles.input} value={newTask} onChange={(e) => setNewTask(e.target.value)} placeholder={t("taskPlaceholder")} />
          <select style={styles.input} value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)}>
            <option value="Gemeinsam">{t("together")}</option>
            <option value="Marcus">Marcus</option>
            <option value="Timo">Timo</option>
          </select>
          <button style={styles.primaryButton} onClick={addTask}>{t("add")}</button>
        </div>
 
        <h2>{t("tasks")}</h2>
        <div style={styles.taskList}>
          {tasks.map((task) => (
            <button key={task.id} style={styles.task} onClick={() => changeStatus(task)}>
              <div>
                <strong style={{ textDecoration: task.status === "done" ? "line-through" : "none" }}>
                  {task.title}
                </strong>
                <div style={styles.small}>{t("responsible")}: {task.assigned_to} · {t("createdBy")} {task.created_by}</div>
              </div>
              <span style={styles.status}>{taskStatusText(task.status, t)}</span>
            </button>
          ))}
        </div>
 
        <h2>{t("expenses")}</h2>
        <div style={styles.card}>
          <Field label={t("description")} value={expenseDescription} setValue={setExpenseDescription} placeholder={t("examplePart")} />
          <Field label={t("amountEuro")} value={expenseAmount} setValue={setExpenseAmount} type="number" placeholder={t("exampleAmount")} />
          <label style={styles.label}>{t("category")}</label>
          <select style={styles.input} value={expenseCategory} onChange={(e) => setExpenseCategory(e.target.value)}>
            <option value="parts">{t("parts")}</option>
            <option value="tools">{t("tools")}</option>
          </select>
          <Field label={t("date")} value={expenseDate} setValue={setExpenseDate} type="date" />
          <button style={styles.primaryButton} onClick={addExpense}>{t("addExpense")}</button>
        </div>
 
        <div style={styles.card}>
          <FinanceRow label={t("purchase")} value={money(selectedScooter.purchase_price)} />
          <FinanceRow label={t("parts")} value={money(currentParts)} />
          <FinanceRow label={t("tools")} value={money(currentTools)} />
          <FinanceRow label={t("totalCosts")} value={money(currentCosts)} emphasize />
          {selectedScooter.status === "sold" && (
            <>
              <FinanceRow label={t("sale")} value={money(selectedScooter.final_sale_price)} />
              <FinanceRow label={t("profitLoss")} value={money(currentProfit)} emphasize />
            </>
          )}
        </div>
 
        <div style={styles.expenseList}>
          {expenses.map((item) => (
            <div key={item.id} style={styles.expenseRow}>
              <div>
                <strong>{item.description}</strong>
                <div style={styles.small}>
                  {item.category === "parts" ? t("parts") : t("tools")}
                  {" · "}{item.expense_date}
                </div>
              </div>
              <div style={styles.expenseRight}>
                <strong>{money(item.amount)}</strong>
                <button style={styles.deleteButton} onClick={() => deleteExpense(item.id)}>{t("delete")}</button>
              </div>
            </div>
          ))}
        </div>
 
        {progress === 100 && selectedScooter.status === "in_progress" && (
          <div style={styles.saleCard}>
            <h2>{t("scooterComplete")}</h2>
            <Field label={t("plannedSalePrice")} value={plannedSalePrice} setValue={setPlannedSalePrice} type="number" placeholder={t("exampleSale")} />
            <button style={styles.primaryButton} onClick={saveReadyForSale}>{t("markReady")}</button>
          </div>
        )}
 
        {selectedScooter.status === "ready" && (
          <div style={styles.saleCard}>
            <h2>{t("recordSale")}</h2>
            <p style={styles.muted}>{t("plannedPrice")}: {money(selectedScooter.planned_sale_price)}</p>
            <Field label={t("saleDate")} value={saleDate} setValue={setSaleDate} type="date" />
            <Field label={t("finalSalePrice")} value={finalSalePrice} setValue={setFinalSalePrice} type="number" placeholder={t("exampleSale")} />
            <button style={styles.primaryButton} onClick={markAsSold}>{t("completeSale")}</button>
          </div>
        )}
 
        {selectedScooter.status === "sold" && (
          <div style={styles.soldCard}>
            <h2>{t("soldCheck")}</h2>
            <p>{t("saleDate")}: <strong>{selectedScooter.sale_date}</strong></p>
            <p>{t("finalSalePrice")}: <strong>{money(selectedScooter.final_sale_price)}</strong></p>
            <p>{t("profitLoss")}: <strong>{money(currentProfit)}</strong></p>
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
 
function statusText(status, t) {
  if (status === "sold") return t("sold");
  if (status === "ready") return t("ready");
  return t("inProgress");
}
 
function taskStatusText(status, t) {
  if (status === "done") return t("done");
  if (status === "in_progress") return t("inProgress");
  return t("open");
}
 
const styles = {
  languageSelector: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, margin: "18px 0" },
  languageSelectorCompact: { display: "flex", gap: 5, justifyContent: "flex-end", marginBottom: 8 },
  languageButton: { border: "1px solid #293548", borderRadius: 12, padding: 10, background: "#1d2735", color: "white", cursor: "pointer" },
  languageActive: { border: "1px solid #f97316", borderRadius: 12, padding: 10, background: "#f97316", color: "#111827", fontWeight: 800, cursor: "pointer" },
  languageButtonSmall: { border: "1px solid #293548", borderRadius: 8, padding: "5px 7px", background: "#151c27", color: "white", cursor: "pointer", fontSize: 11 },
  languageActiveSmall: { border: "1px solid #f97316", borderRadius: 8, padding: "5px 7px", background: "#f97316", color: "#111827", fontWeight: 800, cursor: "pointer", fontSize: 11 },
  headerActions: { display: "flex", flexDirection: "column", alignItems: "flex-end" },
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


/* BWL-UPGRADE: Diese Bausteine in die bestehende mehrsprachige App.jsx integrieren. */
 
// 1) Neue States direkt bei den anderen useState-Zeilen
const [cashTransactions, setCashTransactions] = useState([]);
const [cashType, setCashType] = useState("capital_in");
const [cashAmount, setCashAmount] = useState("");
const [cashDate, setCashDate] = useState(today());
const [cashNote, setCashNote] = useState("");
const [selectedMonth, setSelectedMonth] = useState(today().slice(0, 7));
 
// 2) Cashflow laden
async function loadCashTransactions() {
  if (!user) return;
  const { data, error } = await supabase
    .from("cash_transactions")
    .select("*")
    .eq("owner_name", user)
    .order("transaction_date", { ascending: false });
  if (error) { setError(error.message); return; }
  setCashTransactions(data || []);
}
 
// 3) refreshOverview erweitern
// bisher: await Promise.all([loadScooters(), loadAllExpenses()]);
// neu:
await Promise.all([loadScooters(), loadAllExpenses(), loadCashTransactions()]);
 
// 4) Einlage / Privatentnahme speichern
async function addCashTransaction() {
  const amount = Number.parseFloat(String(cashAmount).replace(",", "."));
  if (!cashDate || Number.isNaN(amount) || amount <= 0) {
    setError(t("cashValidation"));
    return;
  }
  const { error } = await supabase.from("cash_transactions").insert({
    owner_name: user,
    transaction_type: cashType,
    amount,
    transaction_date: cashDate,
    note: cashNote.trim() || null
  });
  if (error) { setError(error.message); return; }
  setCashAmount(""); setCashNote(""); setCashDate(today());
  await loadCashTransactions();
}
 
async function deleteCashTransaction(id) {
  const { error } = await supabase.from("cash_transactions").delete().eq("id", id);
  if (error) { setError(error.message); return; }
  await loadCashTransactions();
}
 
// 5) BWL-Kennzahlen: Werkzeuge NICHT in den Deckungsbeitrag je Roller rechnen
const scooterParts = expenses
  .filter((item) => item.category === "parts")
  .reduce((sum, item) => sum + Number(item.amount), 0);
const purchaseCost = Number(selectedScooter?.purchase_price || 0);
const saleRevenue = Number(selectedScooter?.final_sale_price || 0);
const contributionMargin = saleRevenue - purchaseCost - scooterParts;
const marginPct = saleRevenue > 0 ? (contributionMargin / saleRevenue) * 100 : 0;
 
// prominent im Roller anzeigen:
<div style={styles.businessCard}>
  <h2>{t("businessCase")}</h2>
  <FinanceRow label={t("purchase")} value={money(purchaseCost)} />
  <FinanceRow label={t("partsShort")} value={money(scooterParts)} />
  <FinanceRow label={t("sale")} value={selectedScooter.status === "sold" ? money(saleRevenue) : "—"} />
  <FinanceRow label={t("contributionMargin")} value={selectedScooter.status === "sold" ? money(contributionMargin) : "—"} emphasize />
  <FinanceRow label={t("margin")} value={selectedScooter.status === "sold" ? `${marginPct.toFixed(1)} %` : "—"} />
  <p style={styles.small}>{t("marginFormula")}</p>
</div>
 
// 6) Gesamt-Liquidität
const capitalIn = cashTransactions
  .filter(x => x.transaction_type === "capital_in")
  .reduce((s,x) => s + Number(x.amount), 0);
const privateWithdrawals = cashTransactions
  .filter(x => x.transaction_type === "private_withdrawal")
  .reduce((s,x) => s + Number(x.amount), 0);
const liquidity = capitalIn + finance.revenue - finance.purchases - finance.parts - finance.tools - privateWithdrawals;
 
// 7) Monatsauswertung
const monthScooters = scooters.filter(s => (s.sale_date || "").startsWith(selectedMonth));
const monthlyRevenue = monthScooters.reduce((s,x) => s + Number(x.final_sale_price || 0), 0);
const monthlyPurchases = scooters
  .filter(s => (s.created_at || "").startsWith(selectedMonth))
  .reduce((s,x) => s + Number(x.purchase_price || 0), 0);
const monthlyExpenses = allExpenses
  .filter(x => (x.expense_date || "").startsWith(selectedMonth))
  .reduce((s,x) => s + Number(x.amount || 0), 0);
const monthlyContribution = monthScooters.reduce((sum, scooter) => {
  const parts = allExpenses
    .filter(x => x.scooter_id === scooter.id && x.category === "parts")
    .reduce((s,x) => s + Number(x.amount), 0);
  return sum + Number(scooter.final_sale_price || 0) - Number(scooter.purchase_price || 0) - parts;
}, 0);
 
// 8) Drittes Hauptmenü ergänzen
<button
  style={view === "business" ? styles.navActive : styles.navButton}
  onClick={() => setView("business")}
>
  📊 {t("business")}
</button>
 
// nav style dann auf 3 Spalten ändern:
// gridTemplateColumns: "repeat(3, 1fr)"
 
// 9) Business-Ansicht für view === "business"
<div style={styles.card}>
  <h2>{t("liquidity")}</h2>
  <FinanceRow label={t("capitalIn")} value={money(capitalIn)} />
  <FinanceRow label={t("revenue")} value={money(finance.revenue)} />
  <FinanceRow label={t("totalOperatingOutflows")} value={money(finance.purchases + finance.parts + finance.tools)} />
  <FinanceRow label={t("privateWithdrawals")} value={money(privateWithdrawals)} />
  <FinanceRow label={t("availableCash")} value={money(liquidity)} emphasize />
</div>
 
<div style={styles.card}>
  <h2>{t("capitalAndWithdrawals")}</h2>
  <select style={styles.input} value={cashType} onChange={e => setCashType(e.target.value)}>
    <option value="capital_in">{t("capitalIn")}</option>
    <option value="private_withdrawal">{t("privateWithdrawal")}</option>
  </select>
  <Field label={t("amountEuro")} value={cashAmount} setValue={setCashAmount} type="number" />
  <Field label={t("date")} value={cashDate} setValue={setCashDate} type="date" />
  <Field label={t("note")} value={cashNote} setValue={setCashNote} />
  <button style={styles.primaryButton} onClick={addCashTransaction}>{t("saveEntry")}</button>
</div>
 
<div style={styles.card}>
  <h2>{t("monthlyReport")}</h2>
  <Field label={t("month")} value={selectedMonth} setValue={setSelectedMonth} type="month" />
  <FinanceRow label={t("monthlyRevenue")} value={money(monthlyRevenue)} />
  <FinanceRow label={t("monthlyPurchases")} value={money(monthlyPurchases)} />
  <FinanceRow label={t("monthlyExpenses")} value={money(monthlyExpenses)} />
  <FinanceRow label={t("monthlyContribution")} value={money(monthlyContribution)} emphasize />
  <FinanceRow label={t("scootersSold")} value={String(monthScooters.length)} />
</div>
 
{cashTransactions.map(item => (
  <div key={item.id} style={styles.expenseRow}>
    <div>
      <strong>{item.transaction_type === "capital_in" ? t("capitalIn") : t("privateWithdrawal")}</strong>
      <div style={styles.small}>{item.transaction_date}{item.note ? ` · ${item.note}` : ""}</div>
    </div>
    <div style={styles.expenseRight}>
      <strong>{item.transaction_type === "capital_in" ? "+" : "−"}{money(item.amount)}</strong>
      <button style={styles.deleteButton} onClick={() => deleteCashTransaction(item.id)}>{t("delete")}</button>
    </div>
  </div>
))}
 
// 10) Übersetzungen ergänzen
// DE
business: "BWL", businessCase: "Wirtschaftlichkeit", partsShort: "Teile", contributionMargin: "Deckungsbeitrag",
margin: "Marge", marginFormula: "Marge = Deckungsbeitrag ÷ Verkaufspreis", liquidity: "Liquidität",
capitalIn: "Einlage / Startkapital", privateWithdrawal: "Auszahlung aufs Privatkonto", privateWithdrawals: "Privatentnahmen",
capitalAndWithdrawals: "Einlagen & Privatentnahmen", availableCash: "Verfügbare Liquidität", totalOperatingOutflows: "Betriebliche Auszahlungen",
note: "Notiz", saveEntry: "Buchung speichern", monthlyReport: "Monatsauswertung", month: "Monat",
monthlyRevenue: "Umsatz im Monat", monthlyPurchases: "Roller-Ankäufe im Monat", monthlyExpenses: "Ausgaben im Monat",
monthlyContribution: "Deckungsbeitrag verkaufter Roller", scootersSold: "Verkaufte Roller", cashValidation: "Bitte Datum und einen gültigen Betrag eingeben."
 
// EN (US)
business: "Business", businessCase: "Unit Economics", partsShort: "Parts", contributionMargin: "Contribution Margin",
margin: "Margin", marginFormula: "Margin = Contribution Margin ÷ Sale Price", liquidity: "Cash Position",
capitalIn: "Owner Contribution / Starting Capital", privateWithdrawal: "Owner Draw", privateWithdrawals: "Owner Draws",
capitalAndWithdrawals: "Capital & Owner Draws", availableCash: "Available Cash", totalOperatingOutflows: "Operating Cash Outflows",
note: "Note", saveEntry: "Save Entry", monthlyReport: "Monthly Report", month: "Month",
monthlyRevenue: "Monthly Revenue", monthlyPurchases: "Monthly Scooter Purchases", monthlyExpenses: "Monthly Expenses",
monthlyContribution: "Contribution Margin from Scooters Sold", scootersSold: "Scooters Sold", cashValidation: "Please enter a date and a valid amount."
 
// FR
business: "Gestion", businessCase: "Rentabilité", partsShort: "Pièces", contributionMargin: "Marge contributive",
margin: "Taux de marge", marginFormula: "Taux de marge = Marge contributive ÷ Prix de vente", liquidity: "Trésorerie",
capitalIn: "Apport / Capital de départ", privateWithdrawal: "Prélèvement privé", privateWithdrawals: "Prélèvements privés",
capitalAndWithdrawals: "Apports & prélèvements privés", availableCash: "Trésorerie disponible", totalOperatingOutflows: "Décaissements d'exploitation",
note: "Note", saveEntry: "Enregistrer l'écriture", monthlyReport: "Rapport mensuel", month: "Mois",
monthlyRevenue: "Chiffre d'affaires mensuel", monthlyPurchases: "Achats de scooters du mois", monthlyExpenses: "Dépenses mensuelles",
monthlyContribution: "Marge contributive des scooters vendus", scootersSold: "Scooters vendus", cashValidation: "Merci de saisir une date et un montant valide."
 
// 11) zusätzlicher Style
businessCard: { background: "#111c17", border: "2px solid #22c55e", borderRadius: 24, padding: 20, marginBottom: 24 }

