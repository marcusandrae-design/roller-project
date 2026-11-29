import React, { useEffect, useMemo, useState } from "react"; 

import { createClient } from "@supabase/supabase-js"; 

import PhotoManager from "./PhotoManager"; 

  

const PROJECT_ID = "6cd27c11-e325-41d4-aa95-6175a3cde7bc"; 

const supabase = createClient( 

  import.meta.env.VITE_SUPABASE_URL, 

  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY 

); 

const today = () => new Date().toISOString().slice(0, 10); 

  

const translations = { 

  de: { 

    project:"ROLLER PROJECT", who:"Wer arbeitet gerade?", chooseDeviceUser:"Wähle den Benutzer dieses Geräts.", switchUser:"Wechseln", 

    myScooters:"Meine Roller", revenue:"Umsatz", business:"Finanzen", dashboard:"Dashboard", timoStats:"Timos Statistik", completedTasks:"Aufgaben erledigt", completedScooters:"Roller fertiggestellt", languageTasks:"Tasks bearbeitet", badges:"Badges", mechanic1:"Mechanic Level 1", mechanic2:"Mechanic Level 2", firstSale:"First Sale", frenchMechanic:"Mécanicien", englishMechanic:"English Wrench", profitableScooter:"First profitable scooter", nextBadge:"Nächstes Ziel", active:"Aktiv", modelYear:"Baujahr", notProvided:"Nicht angegeben", 

    purchase:"Ankauf", noScooter:"Noch kein Roller angelegt", addScooter:"+ Neuen Roller anlegen", newScooter:"Neuer Roller", 

    manufacturer:"Hersteller", type:"Typ", purchasePriceEuro:"Ankaufspreis in Euro", saveScooter:"Roller speichern", cancel:"Abbrechen", 

    currentProfit:"Aktueller Gewinn / Verlust", partsExpenses:"Ausgaben für Ersatz-/Verschleißteile", toolsExpenses:"Ausgaben für Investitionen/Werkzeuge", 

    scooterPurchases:"Roller - Ankäufe", scooterRevenue:"Roller - Umsätze", inProgress:"In Arbeit", ready:"Fertig", sold:"Verkauft", 

    overview:"Zur Übersicht", totalProgress:"Gesamtfortschritt", tasksDone:"Arbeiten erledigt", newTask:"Neue Arbeit", 

    taskPlaceholder:"Was muss am Roller gemacht werden?", together:"Gemeinsam", add:"+ Hinzufügen", tasks:"Arbeiten", responsible:"Zuständig", 

    createdBy:"erstellt von", open:"Offen", done:"✓ Erledigt", expenses:"Ausgaben", description:"Bezeichnung", amountEuro:"Betrag in Euro", 

    category:"Kategorie", parts:"Ersatz-/Verschleißteil", partsShort:"Teile", tools:"Investition/Werkzeug", date:"Datum", addExpense:"+ Ausgabe hinzufügen", 

    totalCosts:"Gesamtkosten", sale:"Verkauf", profitLoss:"Gewinn / Verlust", delete:"Löschen", scooterComplete:"✅ Roller ist zu 100 % fertig", 

    plannedSalePrice:"Geplanter Verkaufspreis in Euro", markReady:"Als fertig / verkaufsbereit markieren", recordSale:"Roller als verkauft erfassen", 

    plannedPrice:"Geplanter Verkaufspreis", saleDate:"Verkaufsdatum", finalSalePrice:"Finaler Verkaufspreis in Euro", completeSale:"Verkauf abschließen", 

    soldCheck:"✅ Verkauft", exampleManufacturer:"z. B. Piaggio", exampleType:"z. B. Zip 50", exampleYear:"z. B. 2004", examplePrice:"z. B. 450", 

    examplePart:"z. B. Vergaser", exampleAmount:"z. B. 39,90", exampleSale:"z. B. 1.250", fillScooter:"Bitte Hersteller und Typ ausfüllen.", 

    fillExpense:"Bitte Bezeichnung und einen gültigen Betrag eingeben.", fillSale:"Bitte Verkaufsdatum und finalen Verkaufspreis eingeben.", 

    businessCase:"Wirtschaftlichkeit", contributionMargin:"Deckungsbeitrag", margin:"Marge", marginFormula:"Marge = Deckungsbeitrag ÷ Verkaufspreis", 

    liquidity:"Liquidität", capitalIn:"Einlage / Startkapital", privateWithdrawal:"Auszahlung aufs Privatkonto", privateWithdrawals:"Privatentnahmen", 

    capitalAndWithdrawals:"Einlagen & Privatentnahmen", availableCash:"Verfügbare Liquidität", operatingOutflows:"Betriebliche Auszahlungen", 

    note:"Notiz", saveEntry:"Buchung speichern", monthlyReport:"Monatsauswertung", month:"Monat", monthlyRevenue:"Umsatz im Monat", 

    monthlyPurchases:"Roller-Ankäufe im Monat", monthlyExpenses:"Ausgaben im Monat", monthlyContribution:"Deckungsbeitrag verkaufter Roller", 

    scootersSold:"Verkaufte Roller", cashValidation:"Bitte Datum und einen gültigen Betrag eingeben.", noEntries:"Noch keine Buchungen vorhanden" 

  }, 

  en: { 

    project:"SCOOTER PROJECT", who:"Who is working right now?", chooseDeviceUser:"Select the person using this device.", switchUser:"Switch", 

    myScooters:"My Scooters", revenue:"Revenue", business:"Finances", dashboard:"Dashboard", timoStats:"Timo’s Stats", completedTasks:"Tasks Completed", completedScooters:"Scooters Completed", languageTasks:"Tasks Completed", badges:"Badges", mechanic1:"Mechanic Level 1", mechanic2:"Mechanic Level 2", firstSale:"First Sale", frenchMechanic:"Mécanicien", englishMechanic:"English Wrench", profitableScooter:"First Profitable Scooter", nextBadge:"Next Goal", active:"Active", modelYear:"Model Year", notProvided:"Not provided", 

    purchase:"Purchase", noScooter:"No scooter added yet", addScooter:"+ Add a New Scooter", newScooter:"New Scooter", manufacturer:"Manufacturer", 

    type:"Model", purchasePriceEuro:"Purchase Price in Euros", saveScooter:"Save Scooter", cancel:"Cancel", currentProfit:"Current Profit / Loss", 

    partsExpenses:"Replacement / Wear Parts Expenses", toolsExpenses:"Investment / Tool Expenses", scooterPurchases:"Scooter Purchases", 

    scooterRevenue:"Scooter Revenue", inProgress:"In Progress", ready:"Ready for Sale", sold:"Sold", overview:"Back to Overview", 

    totalProgress:"Overall Progress", tasksDone:"tasks completed", newTask:"New Task", taskPlaceholder:"What needs to be done on the scooter?", 

    together:"Together", add:"+ Add", tasks:"Tasks", responsible:"Assigned to", createdBy:"created by", open:"Open", done:"✓ Completed", 

    expenses:"Expenses", description:"Description", amountEuro:"Amount in Euros", category:"Category", parts:"Replacement / Wear Part", partsShort:"Parts", 

    tools:"Investment / Tool", date:"Date", addExpense:"+ Add Expense", totalCosts:"Total Costs", sale:"Sale", profitLoss:"Profit / Loss", 

    delete:"Delete", scooterComplete:"✅ Scooter is 100% complete", plannedSalePrice:"Planned Sale Price in Euros", 

    markReady:"Mark as Complete / Ready for Sale", recordSale:"Record Scooter Sale", plannedPrice:"Planned Sale Price", saleDate:"Sale Date", 

    finalSalePrice:"Final Sale Price in Euros", completeSale:"Complete Sale", soldCheck:"✅ Sold", exampleManufacturer:"e.g., Piaggio", 

    exampleType:"e.g., Zip 50", exampleYear:"e.g., 2004", examplePrice:"e.g., 450", examplePart:"e.g., carburetor", exampleAmount:"e.g., 39.90", 

    exampleSale:"e.g., 1,250", fillScooter:"Please enter the manufacturer and model.", fillExpense:"Please enter a description and a valid amount.", 

    fillSale:"Please enter the sale date and final sale price.", businessCase:"Unit Economics", contributionMargin:"Contribution Margin", margin:"Margin", 

    marginFormula:"Margin = Contribution Margin ÷ Sale Price", liquidity:"Cash Position", capitalIn:"Owner Contribution / Starting Capital", 

    privateWithdrawal:"Owner Draw", privateWithdrawals:"Owner Draws", capitalAndWithdrawals:"Capital & Owner Draws", availableCash:"Available Cash", 

    operatingOutflows:"Operating Cash Outflows", note:"Note", saveEntry:"Save Entry", monthlyReport:"Monthly Report", month:"Month", 

    monthlyRevenue:"Monthly Revenue", monthlyPurchases:"Monthly Scooter Purchases", monthlyExpenses:"Monthly Expenses", 

    monthlyContribution:"Contribution Margin from Scooters Sold", scootersSold:"Scooters Sold", cashValidation:"Please enter a date and a valid amount.", 

    noEntries:"No entries yet" 

  }, 

  fr: { 

    project:"PROJET SCOOTER", who:"Qui travaille maintenant ?", chooseDeviceUser:"Sélectionne la personne qui utilise cet appareil.", switchUser:"Changer", 

    myScooters:"Mes scooters", revenue:"Chiffre d'affaires", business:"Finances", dashboard:"Tableau de bord", timoStats:"Statistiques de Timo", completedTasks:"Tâches terminées", completedScooters:"Scooters terminés", languageTasks:"Tâches réalisées", badges:"Badges", mechanic1:"Mechanic Level 1", mechanic2:"Mechanic Level 2", firstSale:"First Sale", frenchMechanic:"Mécanicien", englishMechanic:"English Wrench", profitableScooter:"First profitable scooter", nextBadge:"Prochain objectif", active:"Actif", modelYear:"Année", notProvided:"Non renseigné", 

    purchase:"Achat", noScooter:"Aucun scooter ajouté", addScooter:"+ Ajouter un scooter", newScooter:"Nouveau scooter", manufacturer:"Constructeur", 

    type:"Modèle", purchasePriceEuro:"Prix d'achat en euros", saveScooter:"Enregistrer le scooter", cancel:"Annuler", 

    currentProfit:"Bénéfice / Perte actuel(le)", partsExpenses:"Dépenses de pièces de rechange / d'usure", 

    toolsExpenses:"Dépenses d'investissements / d'outils", scooterPurchases:"Achats de scooters", scooterRevenue:"Ventes de scooters", 

    inProgress:"En cours", ready:"Prêt à vendre", sold:"Vendu", overview:"Retour à l'aperçu", totalProgress:"Progression totale", 

    tasksDone:"tâches terminées", newTask:"Nouvelle tâche", taskPlaceholder:"Que faut-il faire sur le scooter ?", together:"Ensemble", 

    add:"+ Ajouter", tasks:"Tâches", responsible:"Responsable", createdBy:"créé par", open:"Ouvert", done:"✓ Terminé", expenses:"Dépenses", 

    description:"Description", amountEuro:"Montant en euros", category:"Catégorie", parts:"Pièce de rechange / d'usure", partsShort:"Pièces", 

    tools:"Investissement / Outil", date:"Date", addExpense:"+ Ajouter une dépense", totalCosts:"Coûts totaux", sale:"Vente", 

    profitLoss:"Bénéfice / Perte", delete:"Supprimer", scooterComplete:"✅ Le scooter est terminé à 100 %", 

    plannedSalePrice:"Prix de vente prévu en euros", markReady:"Marquer comme terminé / prêt à vendre", recordSale:"Enregistrer la vente du scooter", 

    plannedPrice:"Prix de vente prévu", saleDate:"Date de vente", finalSalePrice:"Prix de vente final en euros", completeSale:"Finaliser la vente", 

    soldCheck:"✅ Vendu", exampleManufacturer:"p. ex. Piaggio", exampleType:"p. ex. Zip 50", exampleYear:"p. ex. 2004", examplePrice:"p. ex. 450", 

    examplePart:"p. ex. carburateur", exampleAmount:"p. ex. 39,90", exampleSale:"p. ex. 1 250", 

    fillScooter:"Merci de renseigner le constructeur et le modèle.", fillExpense:"Merci de saisir une description et un montant valide.", 

    fillSale:"Merci de saisir la date de vente et le prix de vente final.", businessCase:"Rentabilité", contributionMargin:"Marge contributive", 

    margin:"Taux de marge", marginFormula:"Taux de marge = Marge contributive ÷ Prix de vente", liquidity:"Trésorerie", 

    capitalIn:"Apport / Capital de départ", privateWithdrawal:"Prélèvement privé", privateWithdrawals:"Prélèvements privés", 

    capitalAndWithdrawals:"Apports & prélèvements privés", availableCash:"Trésorerie disponible", operatingOutflows:"Décaissements d'exploitation", 

    note:"Note", saveEntry:"Enregistrer l'écriture", monthlyReport:"Rapport mensuel", month:"Mois", monthlyRevenue:"Chiffre d'affaires mensuel", 

    monthlyPurchases:"Achats de scooters du mois", monthlyExpenses:"Dépenses mensuelles", 

    monthlyContribution:"Marge contributive des scooters vendus", scootersSold:"Scooters vendus", 

    cashValidation:"Merci de saisir une date et un montant valide.", noEntries:"Aucune écriture" 

  } 

}; 

const homeLabels={de:{home:"Übersicht",scootersCount:"Roller",finance:"Finanzen",invested:"Investiert",current:"Aktuell",nextTaskLabel:"Nächste Arbeit",assignedToLabel:"Zuständig",noCurrentScooter:"Noch kein aktueller Roller",noOpenTask:"Keine offene Arbeit",marginShort:"Marge"},en:{home:"Overview",scootersCount:"Scooters",finance:"Finances",invested:"Invested",current:"Current",nextTaskLabel:"Next Task",assignedToLabel:"Assigned to",noCurrentScooter:"No current scooter",noOpenTask:"No open task",marginShort:"Margin"},fr:{home:"Aperçu",scootersCount:"Scooters",finance:"Finances",invested:"Investi",current:"Actuel",nextTaskLabel:"Prochaine tâche",assignedToLabel:"Responsable",noCurrentScooter:"Aucun scooter actuel",noOpenTask:"Aucune tâche ouverte",marginShort:"Marge"}}; 

const periodLabels={de:{period:"Zeitraum",year:"Jahr",quarter:"Quartal",month:"Monat",purchased:"Roller gekauft",sold:"Verkauft",revenue:"Umsatz",contribution:"Deckungsbeitrag",averageMargin:"Ø Marge",averageDays:"Ø Zeit bis Verkauf",averageContribution:"Ø Deckungsbeitrag/Roller",days:"Tage"},en:{period:"Period",year:"Year",quarter:"Quarter",month:"Month",purchased:"Scooters Purchased",sold:"Sold",revenue:"Revenue",contribution:"Contribution Margin",averageMargin:"Avg. Margin",averageDays:"Avg. Time to Sale",averageContribution:"Avg. Contribution Margin/Scooter",days:"Days"},fr:{period:"Période",year:"Année",quarter:"Trimestre",month:"Mois",purchased:"Scooters achetés",sold:"Vendus",revenue:"Chiffre d'affaires",contribution:"Marge contributive",averageMargin:"Marge moyenne",averageDays:"Délai moyen de vente",averageContribution:"Marge contributive moyenne/scooter",days:"Jours"}}; 

  

export default function App() { 

  const [language,setLanguage]=useState(()=>localStorage.getItem("roller_language")||"de"); 

  const t=(key)=>translations[language][key]||translations.de[key]||key; 

  const h=(key)=>homeLabels[language][key]||homeLabels.de[key]||key; 

  const p=(key)=>periodLabels[language][key]||periodLabels.de[key]||key; 

  const [user,setUser]=useState(()=>localStorage.getItem("roller_user")||""); 

  const [view,setView]=useState("home"); 

  const [scooters,setScooters]=useState([]); const [selectedScooter,setSelectedScooter]=useState(null); 

  const [tasks,setTasks]=useState([]); const [allTasks,setAllTasks]=useState([]); const [expenses,setExpenses]=useState([]); const [allExpenses,setAllExpenses]=useState([]); 

  const [cashTransactions,setCashTransactions]=useState([]); 

  const [showScooterForm,setShowScooterForm]=useState(false); 

  const [manufacturer,setManufacturer]=useState(""); const [model,setModel]=useState(""); 

  const [constructionYear,setConstructionYear]=useState(""); const [purchasePrice,setPurchasePrice]=useState(""); 

  const [newTask,setNewTask]=useState(""); const [assignedTo,setAssignedTo]=useState("Gemeinsam"); 

  const [expenseDescription,setExpenseDescription]=useState(""); const [expenseAmount,setExpenseAmount]=useState(""); 

  const [expenseCategory,setExpenseCategory]=useState("parts"); const [expenseDate,setExpenseDate]=useState(today()); 

  const [plannedSalePrice,setPlannedSalePrice]=useState(""); const [saleDate,setSaleDate]=useState(today()); 

  const [finalSalePrice,setFinalSalePrice]=useState(""); 

  const [cashType,setCashType]=useState("capital_in"); const [cashAmount,setCashAmount]=useState(""); 

  const [cashDate,setCashDate]=useState(today()); const [cashNote,setCashNote]=useState(""); 

  const [selectedMonth,setSelectedMonth]=useState(today().slice(0,7)); 

  const [reportMode,setReportMode]=useState("year"); 

  const [selectedYear,setSelectedYear]=useState(today().slice(0,4)); 

  const [selectedQuarter,setSelectedQuarter]=useState("1"); 

  const [error,setError]=useState(""); const [loading,setLoading]=useState(false); 

  const [coverPhotos,setCoverPhotos]=useState({}); 

  

  function changeLanguage(code){localStorage.setItem("roller_language",code);setLanguage(code);} 

  async function loadScooters(){if(!user)return;setLoading(true);const {data,error}=await supabase.from("scooters").select("*").eq("owner_name",user).order("created_at",{ascending:true});setLoading(false);if(error)return setError(error.message);setScooters(data||[]);} 

  async function loadAllTasks(){if(!user)return;const {data,error}=await supabase.from("tasks").select("*, scooters!inner(owner_name)").eq("scooters.owner_name",user).eq("project_id",PROJECT_ID);if(error)return setError(error.message);setAllTasks(data||[]);} 

  async function loadAllExpenses(){if(!user)return;const {data,error}=await supabase.from("expenses").select("*, scooters!inner(owner_name)").eq("scooters.owner_name",user).order("expense_date",{ascending:false});if(error)return setError(error.message);setAllExpenses(data||[]);} 

  async function loadCashTransactions(){if(!user)return;const {data,error}=await supabase.from("cash_transactions").select("*").eq("owner_name",user).order("transaction_date",{ascending:false});if(error)return setError(error.message);setCashTransactions(data||[]);} 

  async function loadTasks(id){const {data,error}=await supabase.from("tasks").select("*").eq("project_id",PROJECT_ID).eq("scooter_id",id).order("created_at",{ascending:true});if(error)return setError(error.message);setTasks(data||[]);} 

  async function loadExpenses(id){const {data,error}=await supabase.from("expenses").select("*").eq("scooter_id",id).order("expense_date",{ascending:false});if(error)return setError(error.message);setExpenses(data||[]);} 

  async function loadCoverPhotos(){if(!user)return;const ids=scooters.map(x=>x.id);if(!ids.length){setCoverPhotos({});return;}const {data,error}=await supabase.from("scooter_photos").select("scooter_id,public_url,is_cover,created_at").in("scooter_id",ids).order("is_cover",{ascending:false}).order("created_at",{ascending:true});if(error)return setError(error.message);const map={};(data||[]).forEach(photo=>{if(!map[photo.scooter_id]||photo.is_cover)map[photo.scooter_id]=photo.public_url;});setCoverPhotos(map);} 

  async function refreshOverview(){await Promise.all([loadScooters(),loadAllTasks(),loadAllExpenses(),loadCashTransactions()]);} 

  async function refreshScooter(id){await Promise.all([loadTasks(id),loadExpenses(id)]);} 

  useEffect(()=>{if(user&&!selectedScooter)refreshOverview();},[user,selectedScooter]); 

  useEffect(()=>{if(user&&scooters.length)loadCoverPhotos();if(!scooters.length)setCoverPhotos({});},[user,scooters]); 

  useEffect(()=>{if(selectedScooter){refreshScooter(selectedScooter.id);setPlannedSalePrice(selectedScooter.planned_sale_price||"");setSaleDate(selectedScooter.sale_date||today());setFinalSalePrice(selectedScooter.final_sale_price||"");}},[selectedScooter]); 

  

  function chooseUser(name){localStorage.setItem("roller_user",name);setUser(name);setView("home");} 

  function changeUser(){localStorage.removeItem("roller_user");setUser("");setSelectedScooter(null);setScooters([]);setTasks([]);setAllTasks([]);setExpenses([]);setAllExpenses([]);setCashTransactions([]);} 

  function returnToOverview(){setSelectedScooter(null);setTasks([]);setExpenses([]);setView("home");setError("");} 

  async function addScooter(){if(!manufacturer.trim()||!model.trim())return setError(t("fillScooter"));const {data,error}=await supabase.from("scooters").insert({owner_name:user,manufacturer:manufacturer.trim(),model:model.trim(),construction_year:constructionYear?parseInt(constructionYear,10):null,purchase_price:purchasePrice?parseFloat(purchasePrice.replace(",",".")):null,status:"in_progress"}).select().single();if(error)return setError(error.message);setManufacturer("");setModel("");setConstructionYear("");setPurchasePrice("");setShowScooterForm(false);await loadScooters();if(data)setSelectedScooter(data);} 

  async function addTask(){if(!newTask.trim())return;const {error}=await supabase.from("tasks").insert({project_id:PROJECT_ID,scooter_id:selectedScooter.id,title:newTask.trim(),status:"open",assigned_to:assignedTo,created_by:user,task_language:language});if(error)return setError(error.message);setNewTask("");await Promise.all([loadTasks(selectedScooter.id),loadAllTasks()]);} 

  async function changeStatus(task){const next=task.status==="open"?"in_progress":task.status==="in_progress"?"done":"open";const {error}=await supabase.from("tasks").update({status:next,completed_at:next==="done"?new Date().toISOString():null,completed_by:next==="done"?user:null}).eq("id",task.id);if(error)return setError(error.message);await Promise.all([loadTasks(selectedScooter.id),loadAllTasks()]);} 

  async function addExpense(){const amount=parseFloat(expenseAmount.replace(",","."));if(!expenseDescription.trim()||Number.isNaN(amount)||amount<0)return setError(t("fillExpense"));const {error}=await supabase.from("expenses").insert({scooter_id:selectedScooter.id,category:expenseCategory,description:expenseDescription.trim(),amount,expense_date:expenseDate,created_by:user});if(error)return setError(error.message);setExpenseDescription("");setExpenseAmount("");await loadExpenses(selectedScooter.id);} 

  async function deleteExpense(id){const {error}=await supabase.from("expenses").delete().eq("id",id);if(error)return setError(error.message);await loadExpenses(selectedScooter.id);} 

  async function saveReadyForSale(){const price=plannedSalePrice?parseFloat(String(plannedSalePrice).replace(",",".")):null;const {data,error}=await supabase.from("scooters").update({status:"ready",planned_sale_price:price}).eq("id",selectedScooter.id).select().single();if(error)return setError(error.message);setSelectedScooter(data);await loadScooters();} 

  async function markAsSold(){const price=parseFloat(String(finalSalePrice).replace(",","."));if(!saleDate||Number.isNaN(price)||price<0)return setError(t("fillSale"));const {data,error}=await supabase.from("scooters").update({status:"sold",sale_date:saleDate,final_sale_price:price}).eq("id",selectedScooter.id).select().single();if(error)return setError(error.message);setSelectedScooter(data);await loadScooters();} 

  async function addCashTransaction(){const amount=parseFloat(String(cashAmount).replace(",","."));if(!cashDate||Number.isNaN(amount)||amount<=0)return setError(t("cashValidation"));const {error}=await supabase.from("cash_transactions").insert({owner_name:user,transaction_type:cashType,amount,transaction_date:cashDate,note:cashNote.trim()||null});if(error)return setError(error.message);setCashAmount("");setCashNote("");await loadCashTransactions();} 

  async function deleteCashTransaction(id){const {error}=await supabase.from("cash_transactions").delete().eq("id",id);if(error)return setError(error.message);await loadCashTransactions();} 

  

  const money=(v)=>new Intl.NumberFormat(language==="en"?"en-US":language==="fr"?"fr-FR":"de-DE",{style:"currency",currency:"EUR"}).format(Number(v||0)); 

  const completed=tasks.filter(x=>x.status==="done").length; const progress=tasks.length?Math.round(completed/tasks.length*100):0; 

  const currentParts=expenses.filter(x=>x.category==="parts").reduce((s,x)=>s+Number(x.amount),0); 

  const currentTools=expenses.filter(x=>x.category==="tools").reduce((s,x)=>s+Number(x.amount),0); 

  const purchaseCost=Number(selectedScooter?.purchase_price||0); const saleRevenue=Number(selectedScooter?.final_sale_price||0); 

  const contributionMargin=saleRevenue-purchaseCost-currentParts; const marginPct=saleRevenue>0?contributionMargin/saleRevenue*100:0; 

  const finance=useMemo(()=>{const parts=allExpenses.filter(x=>x.category==="parts").reduce((s,x)=>s+Number(x.amount),0);const tools=allExpenses.filter(x=>x.category==="tools").reduce((s,x)=>s+Number(x.amount),0);const purchases=scooters.reduce((s,x)=>s+Number(x.purchase_price||0),0);const revenue=scooters.reduce((s,x)=>s+Number(x.final_sale_price||0),0);return{parts,tools,purchases,revenue,profit:revenue-parts-tools-purchases};},[scooters,allExpenses]); 

  const capitalIn=cashTransactions.filter(x=>x.transaction_type==="capital_in").reduce((s,x)=>s+Number(x.amount),0); 

  const privateWithdrawals=cashTransactions.filter(x=>x.transaction_type==="private_withdrawal").reduce((s,x)=>s+Number(x.amount),0); 

  const liquidity=capitalIn+finance.revenue-finance.purchases-finance.parts-finance.tools-privateWithdrawals; 

  const matchesReportPeriod=(dateValue)=>{const value=String(dateValue||"");if(reportMode==="month")return value.startsWith(selectedMonth);if(reportMode==="year")return value.startsWith(selectedYear);const date=new Date(value);if(Number.isNaN(date.getTime()))return false;const quarter=Math.floor(date.getMonth()/3)+1;return String(date.getFullYear())===selectedYear&&String(quarter)===selectedQuarter;}; 

  const reportPurchasedScooters=scooters.filter(x=>matchesReportPeriod(x.created_at)); 

  const reportSoldScooters=scooters.filter(x=>matchesReportPeriod(x.sale_date)); 

  const reportRevenue=reportSoldScooters.reduce((sum,x)=>sum+Number(x.final_sale_price||0),0); 

  const reportContribution=reportSoldScooters.reduce((sum,scooter)=>{const parts=allExpenses.filter(x=>x.scooter_id===scooter.id&&x.category==="parts").reduce((partSum,x)=>partSum+Number(x.amount),0);return sum+Number(scooter.final_sale_price||0)-Number(scooter.purchase_price||0)-parts;},0); 

  const reportAverageMargin=reportRevenue>0?reportContribution/reportRevenue*100:0; 

  const reportAverageContribution=reportSoldScooters.length?reportContribution/reportSoldScooters.length:0; 

  const reportSaleDays=reportSoldScooters.map(scooter=>{const start=new Date(scooter.created_at);const end=new Date(scooter.sale_date);return Math.max(0,Math.round((end-start)/86400000));}).filter(Number.isFinite); 

  const reportAverageDays=reportSaleDays.length?Math.round(reportSaleDays.reduce((sum,days)=>sum+days,0)/reportSaleDays.length):0; 

  const userCompletedTasks=allTasks.filter(x=>x.status==="done"&&x.completed_by===user).length; 

  const userEnglishTasks=allTasks.filter(x=>x.status==="done"&&x.completed_by===user&&x.task_language==="en").length; 

  const userFrenchTasks=allTasks.filter(x=>x.status==="done"&&x.completed_by===user&&x.task_language==="fr").length; 

  const userCompletedScooters=scooters.filter(x=>x.status==="ready"||x.status==="sold").length; 

  const userRevenue=scooters.filter(x=>x.status==="sold").reduce((sum,x)=>sum+Number(x.final_sale_price||0),0); 

  const profitableSoldScooters=scooters.filter(scooter=>{if(scooter.status!=="sold")return false;const parts=allExpenses.filter(x=>x.scooter_id===scooter.id&&x.category==="parts").reduce((sum,x)=>sum+Number(x.amount),0);return Number(scooter.final_sale_price||0)-Number(scooter.purchase_price||0)-parts>0;}).length; 

  const earnedBadges=[ 

    userCompletedTasks>=5&&{icon:"🔧",label:t("mechanic1")}, 

    userCompletedTasks>=15&&{icon:"🛠️",label:t("mechanic2")}, 

    scooters.some(x=>x.status==="sold")&&{icon:"💶",label:t("firstSale")}, 

    userEnglishTasks>=5&&{icon:"🇺🇸",label:t("englishMechanic")}, 

    userFrenchTasks>=5&&{icon:"🇫🇷",label:t("frenchMechanic")}, 

    profitableSoldScooters>=1&&{icon:"🏆",label:t("profitableScooter")} 

  ].filter(Boolean); 

  const scooterTaskStats=useMemo(()=>{const map={};scooters.forEach(scooter=>{const scooterTasks=allTasks.filter(task=>task.scooter_id===scooter.id);const done=scooterTasks.filter(task=>task.status==="done").length;map[scooter.id]={total:scooterTasks.length,done,progress:scooterTasks.length?Math.round(done/scooterTasks.length*100):0,nextTask:scooterTasks.find(task=>task.status==="in_progress")||scooterTasks.find(task=>task.status==="open")||null};});return map;},[scooters,allTasks]); 

  const currentScooter=scooters.find(scooter=>scooter.status==="in_progress")||scooters.find(scooter=>scooter.status==="ready")||scooters[0]||null; 

  const currentScooterStats=currentScooter?(scooterTaskStats[currentScooter.id]||{total:0,done:0,progress:0,nextTask:null}):null; 

  const totalInvested=finance.purchases+finance.parts+finance.tools; 

  const overallMargin=finance.revenue>0?finance.profit/finance.revenue*100:0; 

  

  if(!user)return <div style={styles.page}><div style={styles.selectionCard}><div style={styles.logo}>🔧</div><p style={styles.orange}>{t("project")}</p><h1>{t("who")}</h1><p style={styles.muted}>{t("chooseDeviceUser")}</p><LanguageButtons language={language} changeLanguage={changeLanguage}/><button style={styles.primaryButton} onClick={()=>chooseUser("Marcus")}>Marcus</button><button style={styles.secondaryButton} onClick={()=>chooseUser("Timo")}>Timo</button></div></div>; 

  

  if(!selectedScooter)return <div style={styles.page}><div style={styles.container}> 

    <div style={styles.header}><div><p style={styles.orange}>{t("project")}</p><h1 style={styles.title}>{view==="home"?h("home"):view==="scooters"?t("myScooters"):view==="finance"?t("revenue"):view==="business"?h("finance"):t("dashboard")}</h1><p style={styles.muted}>{t("active")}: <strong>{user}</strong></p></div><div style={styles.headerActions}><LanguageButtons compact language={language} changeLanguage={changeLanguage}/><button style={styles.smallButton} onClick={changeUser}>{t("switchUser")}</button></div></div> 

    <div style={styles.nav}><Nav active={view==="scooters"} onClick={()=>setView("scooters")}>🛵 {t("myScooters")}</Nav><Nav active={view==="finance"} onClick={()=>setView("finance")}>💶 {t("revenue")}</Nav><Nav active={view==="business"} onClick={()=>setView("business")}>📊 {h("finance")}</Nav><Nav active={view==="dashboard"} onClick={()=>setView("dashboard")}>🏆 {t("dashboard")}</Nav></div> 

    {error&&<div style={styles.error}>{error}</div>} 

    {view==="home"&&<><div style={styles.homeSection}><div style={styles.homeSectionTitle}>{scooters.length} {h("scootersCount")}</div><div style={styles.homeStatusGrid}><HomeMetric value={scooters.filter(x=>x.status==="in_progress").length} label={t("inProgress")}/><HomeMetric value={scooters.filter(x=>x.status==="ready").length} label={t("ready")}/><HomeMetric value={scooters.filter(x=>x.status==="sold").length} label={t("sold")}/></div></div><div style={styles.homeSection}><div style={styles.homeSectionTitle}>💶 {h("finance")}</div><FinanceRow label={t("revenue")} value={money(finance.revenue)}/><FinanceRow label={h("invested")} value={money(totalInvested)}/><FinanceRow label={t("profitLoss")} value={money(finance.profit)} emphasize/><FinanceRow label={h("marginShort")} value={`${overallMargin.toFixed(1)} %`}/></div><div style={styles.homeSection}><div style={styles.homeSectionTitle}>🛵 {h("current")}</div>{currentScooter?<button style={styles.currentScooterCard} onClick={()=>setSelectedScooter(currentScooter)}><div style={styles.currentScooterHeader}>{coverPhotos[currentScooter.id]?<img src={coverPhotos[currentScooter.id]} alt={`${currentScooter.manufacturer} ${currentScooter.model}`} style={styles.currentScooterImage}/>:<div style={styles.currentScooterEmoji}>🛵</div>}<div style={styles.currentScooterInfo}><strong style={styles.currentScooterTitle}>{currentScooter.manufacturer} {currentScooter.model}</strong><div style={styles.homeProgressValue}>{currentScooterStats.progress}%</div></div></div><div style={styles.homeProgressBackground}><div style={{...styles.homeProgressBar,width:`${currentScooterStats.progress}%`}}/></div><div style={styles.currentTaskBox}><div><span style={styles.currentTaskLabel}>{h("nextTaskLabel")}:</span> <strong>{currentScooterStats.nextTask?.title||h("noOpenTask")}</strong></div>{currentScooterStats.nextTask&&<div style={styles.currentTaskAssignee}>{h("assignedToLabel")}: {currentScooterStats.nextTask.assigned_to}</div>}</div></button>:<div style={styles.emptyCard}>{h("noCurrentScooter")}</div>}</div></>} 

    {view==="finance"&&<><div style={styles.financeHero}><div style={styles.small}>{t("currentProfit")}</div><div style={{...styles.bigMoney,color:finance.profit>=0?"#22c55e":"#ef4444"}}>{money(finance.profit)}</div></div><div style={styles.card}><FinanceRow label={t("partsExpenses")} value={money(finance.parts)}/><FinanceRow label={t("toolsExpenses")} value={money(finance.tools)}/><FinanceRow label={t("scooterPurchases")} value={money(finance.purchases)}/><FinanceRow label={t("scooterRevenue")} value={money(finance.revenue)} emphasize/></div><div style={styles.statsGrid}><Stat label={t("inProgress")} value={scooters.filter(x=>x.status==="in_progress").length}/><Stat label={t("ready")} value={scooters.filter(x=>x.status==="ready").length}/><Stat label={t("sold")} value={scooters.filter(x=>x.status==="sold").length}/></div></>} 

    {view==="business"&&<><div style={styles.card}><h2>{t("liquidity")}</h2><FinanceRow label={t("capitalIn")} value={money(capitalIn)}/><FinanceRow label={t("revenue")} value={money(finance.revenue)}/><FinanceRow label={t("operatingOutflows")} value={money(finance.purchases+finance.parts+finance.tools)}/><FinanceRow label={t("privateWithdrawals")} value={money(privateWithdrawals)}/><FinanceRow label={t("availableCash")} value={money(liquidity)} emphasize/></div><div style={styles.card}><h2>{t("capitalAndWithdrawals")}</h2><select style={styles.input} value={cashType} onChange={e=>setCashType(e.target.value)}><option value="capital_in">{t("capitalIn")}</option><option value="private_withdrawal">{t("privateWithdrawal")}</option></select><Field label={t("amountEuro")} value={cashAmount} setValue={setCashAmount} type="number"/><Field label={t("date")} value={cashDate} setValue={setCashDate} type="date"/><Field label={t("note")} value={cashNote} setValue={setCashNote}/><button style={styles.primaryButton} onClick={addCashTransaction}>{t("saveEntry")}</button></div><div style={styles.card}><h2>{p("period")}</h2><div style={styles.reportModeGrid}><button style={reportMode==="year"?styles.reportModeActive:styles.reportModeButton} onClick={()=>setReportMode("year")}>{p("year")}</button><button style={reportMode==="quarter"?styles.reportModeActive:styles.reportModeButton} onClick={()=>setReportMode("quarter")}>{p("quarter")}</button><button style={reportMode==="month"?styles.reportModeActive:styles.reportModeButton} onClick={()=>setReportMode("month")}>{p("month")}</button></div>{reportMode==="month"?<Field label={p("month")} value={selectedMonth} setValue={setSelectedMonth} type="month"/>:<><label style={styles.label}>{p("year")}</label><input style={styles.input} type="number" min="2000" max="2100" value={selectedYear} onChange={e=>setSelectedYear(e.target.value.slice(0,4))}/>{reportMode==="quarter"&&<><label style={styles.label}>{p("quarter")}</label><select style={styles.input} value={selectedQuarter} onChange={e=>setSelectedQuarter(e.target.value)}><option value="1">Q1</option><option value="2">Q2</option><option value="3">Q3</option><option value="4">Q4</option></select></>}</>}<div style={styles.reportGrid}><ReportMetric label={p("purchased")} value={String(reportPurchasedScooters.length)}/><ReportMetric label={p("sold")} value={String(reportSoldScooters.length)}/><ReportMetric label={p("revenue")} value={money(reportRevenue)}/><ReportMetric label={p("contribution")} value={money(reportContribution)} highlight/><ReportMetric label={p("averageMargin")} value={`${reportAverageMargin.toFixed(1)} %`}/><ReportMetric label={p("averageDays")} value={`${reportAverageDays} ${p("days")}`}/><ReportMetric label={p("averageContribution")} value={money(reportAverageContribution)}/></div></div><div style={styles.expenseList}>{cashTransactions.length===0&&<div style={styles.emptyCard}>{t("noEntries")}</div>}{cashTransactions.map(x=><div key={x.id} style={styles.expenseRow}><div><strong>{x.transaction_type==="capital_in"?t("capitalIn"):t("privateWithdrawal")}</strong><div style={styles.small}>{x.transaction_date}{x.note?` · ${x.note}`:""}</div></div><div style={styles.expenseRight}><strong>{x.transaction_type==="capital_in"?"+":"−"}{money(x.amount)}</strong><button style={styles.deleteButton} onClick={()=>deleteCashTransaction(x.id)}>{t("delete")}</button></div></div>)}</div></>} 

    {view==="dashboard"&&<><div style={styles.dashboardHero}><div><div style={styles.small}>{t("timoStats")}</div><div style={styles.dashboardName}>{user}</div></div><div style={styles.dashboardRevenue}>💰 {money(userRevenue)}</div></div><div style={styles.dashboardGrid}><DashboardStat icon="🔧" value={userCompletedTasks} label={t("completedTasks")}/><DashboardStat icon="🛵" value={userCompletedScooters} label={t("completedScooters")}/><DashboardStat icon="🇺🇸" value={userEnglishTasks} label={`EN ${t("languageTasks")}`}/><DashboardStat icon="🇫🇷" value={userFrenchTasks} label={`FR ${t("languageTasks")}`}/></div><div style={styles.card}><h2>🏅 {t("badges")}</h2><div style={styles.badgeGrid}>{earnedBadges.length?earnedBadges.map((badge,i)=><div key={i} style={styles.badge}><span style={styles.badgeIcon}>{badge.icon}</span><strong>{badge.label}</strong></div>):<div style={styles.muted}>{t("nextBadge")}: 🔧 {t("mechanic1")}</div>}</div></div><div style={styles.card}><div style={styles.small}>{t("nextBadge")}</div><div style={styles.goalRow}><span>🔧 {t("mechanic2")}</span><strong>{Math.min(userCompletedTasks,15)} / 15</strong></div><div style={styles.progressBackground}><div style={{...styles.progressBar,width:`${Math.min(100,userCompletedTasks/15*100)}%`}}/></div><div style={styles.goalRow}><span>🇫🇷 {t("frenchMechanic")}</span><strong>{Math.min(userFrenchTasks,5)} / 5</strong></div><div style={styles.progressBackground}><div style={{...styles.progressBar,width:`${Math.min(100,userFrenchTasks/5*100)}%`}}/></div></div><p style={styles.dashboardNote}>ℹ️ Sprachstatistiken zählen Aufgaben, die ab diesem Update auf EN oder FR erledigt und dabei von {user} abgeschlossen wurden.</p></>} 

    {view==="scooters"&&<><div style={styles.scooterList}>{scooters.map(x=><button key={x.id} style={styles.scooterCard} onClick={()=>setSelectedScooter(x)}>{coverPhotos[x.id]?<img src={coverPhotos[x.id]} alt={`${x.manufacturer} ${x.model}`} style={styles.scooterCover}/>:<div style={styles.scooterIcon}>🛵</div>}<div style={styles.scooterInformation}><strong style={styles.scooterTitle}>{x.manufacturer} {x.model}</strong><div style={styles.small}>{t("modelYear")}: {x.construction_year||t("notProvided")} · {statusText(x.status,t)}</div><div style={styles.small}>{t("purchase")}: {money(x.purchase_price)}</div></div><span style={styles.arrow}>›</span></button>)}</div>{!loading&&scooters.length===0&&<div style={styles.emptyCard}><div style={styles.largeIcon}>🛵</div><h2>{t("noScooter")}</h2></div>}{!showScooterForm&&<button style={styles.primaryButton} onClick={()=>setShowScooterForm(true)}>{t("addScooter")}</button>}{showScooterForm&&<div style={styles.card}><h2>{t("newScooter")}</h2><Field label={t("manufacturer")} value={manufacturer} setValue={setManufacturer} placeholder={t("exampleManufacturer")}/><Field label={t("type")} value={model} setValue={setModel} placeholder={t("exampleType")}/><Field label={t("modelYear")} value={constructionYear} setValue={setConstructionYear} type="number"/><Field label={t("purchasePriceEuro")} value={purchasePrice} setValue={setPurchasePrice} type="number"/><button style={styles.primaryButton} onClick={addScooter}>{t("saveScooter")}</button><button style={styles.secondaryButton} onClick={()=>setShowScooterForm(false)}>{t("cancel")}</button></div>}</>} 

  </div></div>; 

  

  return <div style={styles.page}><div style={styles.container}> 

    <div style={styles.header}><div><p style={styles.orange}>{statusText(selectedScooter.status,t).toUpperCase()}</p><h1 style={styles.title}>{selectedScooter.manufacturer} {selectedScooter.model}</h1><p style={styles.muted}>{t("modelYear")}: {selectedScooter.construction_year||t("notProvided")} · {t("active")}: <strong>{user}</strong></p></div><button style={styles.smallButton} onClick={returnToOverview}>{t("overview")}</button></div> 

    {error&&<div style={styles.error}>{error}</div>} 

    <div style={styles.businessCard}><h2>{t("businessCase")}</h2><FinanceRow label={t("purchase")} value={money(purchaseCost)}/><FinanceRow label={t("partsShort")} value={money(currentParts)}/><FinanceRow label={t("sale")} value={selectedScooter.status==="sold"?money(saleRevenue):"—"}/><FinanceRow label={t("contributionMargin")} value={selectedScooter.status==="sold"?money(contributionMargin):"—"} emphasize/><FinanceRow label={t("margin")} value={selectedScooter.status==="sold"?`${marginPct.toFixed(1)} %`:"—"}/><p style={styles.small}>{t("marginFormula")}</p></div> 

    <div style={styles.card}><p style={styles.muted}>{t("totalProgress")}</p><div style={styles.progressNumber}>{progress}%</div><div style={styles.progressBackground}><div style={{...styles.progressBar,width:`${progress}%`}}/></div><p style={styles.small}>{completed} / {tasks.length} {t("tasksDone")}</p></div> 

    <h2>{t("newTask")}</h2><div style={styles.card}><input style={styles.input} value={newTask} onChange={e=>setNewTask(e.target.value)} placeholder={t("taskPlaceholder")}/><select style={styles.input} value={assignedTo} onChange={e=>setAssignedTo(e.target.value)}><option value="Gemeinsam">{t("together")}</option><option>Marcus</option><option>Timo</option></select><button style={styles.primaryButton} onClick={addTask}>{t("add")}</button></div> 

    <h2>{t("tasks")}</h2><div style={styles.taskList}>{tasks.map(x=><button key={x.id} style={styles.task} onClick={()=>changeStatus(x)}><div><strong style={{textDecoration:x.status==="done"?"line-through":"none"}}>{x.title}</strong><div style={styles.small}>{t("responsible")}: {x.assigned_to} · {t("createdBy")} {x.created_by}</div></div><span style={styles.status}>{taskStatusText(x.status,t)}</span></button>)}</div> 

    <h2>{t("expenses")}</h2><div style={styles.card}><Field label={t("description")} value={expenseDescription} setValue={setExpenseDescription}/><Field label={t("amountEuro")} value={expenseAmount} setValue={setExpenseAmount} type="number"/><label style={styles.label}>{t("category")}</label><select style={styles.input} value={expenseCategory} onChange={e=>setExpenseCategory(e.target.value)}><option value="parts">{t("parts")}</option><option value="tools">{t("tools")}</option></select><Field label={t("date")} value={expenseDate} setValue={setExpenseDate} type="date"/><button style={styles.primaryButton} onClick={addExpense}>{t("addExpense")}</button></div> 

    <div style={styles.card}><FinanceRow label={t("purchase")} value={money(purchaseCost)}/><FinanceRow label={t("parts")} value={money(currentParts)}/><FinanceRow label={t("tools")} value={money(currentTools)}/><FinanceRow label={t("totalCosts")} value={money(purchaseCost+currentParts+currentTools)} emphasize/></div> 

    <div style={styles.expenseList}>{expenses.map(x=><div key={x.id} style={styles.expenseRow}><div><strong>{x.description}</strong><div style={styles.small}>{x.category==="parts"?t("parts"):t("tools")} · {x.expense_date}</div></div><div style={styles.expenseRight}><strong>{money(x.amount)}</strong><button style={styles.deleteButton} onClick={()=>deleteExpense(x.id)}>{t("delete")}</button></div></div>)}</div> 

    {progress===100&&selectedScooter.status==="in_progress"&&<div style={styles.saleCard}><h2>{t("scooterComplete")}</h2><Field label={t("plannedSalePrice")} value={plannedSalePrice} setValue={setPlannedSalePrice} type="number"/><button style={styles.primaryButton} onClick={saveReadyForSale}>{t("markReady")}</button></div>} 

    {selectedScooter.status==="ready"&&<div style={styles.saleCard}><h2>{t("recordSale")}</h2><p style={styles.muted}>{t("plannedPrice")}: {money(selectedScooter.planned_sale_price)}</p><Field label={t("saleDate")} value={saleDate} setValue={setSaleDate} type="date"/><Field label={t("finalSalePrice")} value={finalSalePrice} setValue={setFinalSalePrice} type="number"/><button style={styles.primaryButton} onClick={markAsSold}>{t("completeSale")}</button></div>} 

    {selectedScooter.status==="sold"&&<div style={styles.soldCard}><h2>{t("soldCheck")}</h2><p>{t("saleDate")}: <strong>{selectedScooter.sale_date}</strong></p><p>{t("finalSalePrice")}: <strong>{money(saleRevenue)}</strong></p><p>{t("contributionMargin")}: <strong>{money(contributionMargin)}</strong></p><p>{t("margin")}: <strong>{marginPct.toFixed(1)} %</strong></p></div>} 

    <PhotoManager supabase={supabase} scooter={selectedScooter} tasks={tasks} user={user} language={language} onCoverChanged={loadCoverPhotos}/> 

  </div></div>; 

} 

  

function LanguageButtons({language,changeLanguage,compact=false}){return <div style={compact?styles.languageSelectorCompact:styles.languageSelector}>{["de","en","fr"].map(code=><button key={code} style={language===code?(compact?styles.languageActiveSmall:styles.languageActive):(compact?styles.languageButtonSmall:styles.languageButton)} onClick={()=>changeLanguage(code)}>{compact?code.toUpperCase():code==="de"?"🇩🇪 DE":code==="en"?"🇺🇸 EN":"🇫🇷 FR"}</button>)}</div>} 

function Nav({active,onClick,children}){return <button style={active?styles.navActive:styles.navButton} onClick={onClick}>{children}</button>} 

function ReportMetric({label,value,highlight=false}){return <div style={{...styles.reportMetric,...(highlight?styles.reportMetricHighlight:{})}}><div style={styles.small}>{label}</div><strong style={styles.reportMetricValue}>{value}</strong></div>} 

function Field({label,value,setValue,type="text",placeholder=""}){return <><label style={styles.label}>{label}</label><input style={styles.input} type={type} value={value} onChange={e=>setValue(e.target.value)} placeholder={placeholder}/></>} 

function FinanceRow({label,value,emphasize=false}){return <div style={{...styles.financeRow,...(emphasize?styles.financeEmphasis:{})}}><span>{label}</span><strong>{value}</strong></div>} 

function HomeMetric({value,label}){return <div style={styles.homeMetric}><div style={styles.homeMetricValue}>{value}</div><div style={styles.small}>{label}</div></div>} 

function DashboardStat({icon,value,label}){return <div style={styles.dashboardStat}><div style={styles.dashboardStatIcon}>{icon}</div><div style={styles.dashboardStatValue}>{value}</div><div style={styles.small}>{label}</div></div>} 

function Stat({label,value}){return <div style={styles.statCard}><div style={styles.statNumber}>{value}</div><div style={styles.small}>{label}</div></div>} 

function statusText(status,t){return status==="sold"?t("sold"):status==="ready"?t("ready"):t("inProgress")} 

function taskStatusText(status,t){return status==="done"?t("done"):status==="in_progress"?t("inProgress"):t("open")} 

  

const styles={ 

  page:{minHeight:"100vh",background:"#0b1018",color:"white",padding:"24px 16px",fontFamily:'-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif'},container:{maxWidth:680,margin:"0 auto"},selectionCard:{maxWidth:520,margin:"80px auto 0",background:"#151c27",border:"1px solid #293548",borderRadius:24,padding:24},card:{background:"#151c27",border:"1px solid #293548",borderRadius:24,padding:20,marginBottom:24},businessCard:{background:"#111c17",border:"2px solid #22c55e",borderRadius:24,padding:20,marginBottom:24},saleCard:{background:"#17251b",border:"1px solid #22c55e",borderRadius:24,padding:20,marginTop:28},soldCard:{background:"#17251b",border:"2px solid #22c55e",borderRadius:24,padding:20,marginTop:28},emptyCard:{background:"#151c27",border:"1px dashed #3b4a60",borderRadius:20,padding:24,marginBottom:20,textAlign:"center"},logo:{fontSize:36},largeIcon:{fontSize:44},orange:{color:"#f97316",fontSize:12,fontWeight:800,letterSpacing:2},title:{margin:0},muted:{color:"#94a3b8"},small:{color:"#94a3b8",fontSize:12,marginTop:6},label:{display:"block",color:"#cbd5e1",fontSize:13,fontWeight:600,marginBottom:6},header:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:16,marginBottom:24},headerActions:{display:"flex",flexDirection:"column",alignItems:"flex-end"},nav:{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8,marginBottom:24},navButton:{border:"1px solid #293548",borderRadius:14,padding:12,background:"#151c27",color:"white",fontWeight:700,cursor:"pointer"},navActive:{border:"1px solid #f97316",borderRadius:14,padding:12,background:"#f97316",color:"#111827",fontWeight:800,cursor:"pointer"},primaryButton:{width:"100%",border:0,borderRadius:14,padding:14,marginTop:10,background:"#f97316",color:"#111827",fontWeight:700,fontSize:16,cursor:"pointer"},secondaryButton:{width:"100%",border:"1px solid #293548",borderRadius:14,padding:14,marginTop:10,background:"#1d2735",color:"white",fontWeight:700,cursor:"pointer"},smallButton:{border:"1px solid #293548",borderRadius:12,padding:"10px 12px",background:"#151c27",color:"white",cursor:"pointer"},input:{display:"block",width:"100%",boxSizing:"border-box",marginBottom:14,padding:14,border:"1px solid #293548",borderRadius:14,background:"#1d2735",color:"white",fontSize:16},scooterList:{display:"grid",gap:12,marginBottom:20},scooterCard:{width:"100%",display:"flex",alignItems:"center",gap:14,padding:18,textAlign:"left",border:"1px solid #293548",borderRadius:18,background:"#151c27",color:"white",cursor:"pointer"},scooterIcon:{fontSize:34},scooterInformation:{flex:1},scooterTitle:{fontSize:18},arrow:{color:"#f97316",fontSize:32},progressNumber:{fontSize:40,fontWeight:800},progressBackground:{height:9,background:"#1d2735",borderRadius:99,overflow:"hidden"},progressBar:{height:"100%",background:"#f97316"},taskList:{display:"grid",gap:10,marginBottom:28},task:{width:"100%",display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,padding:16,textAlign:"left",border:"1px solid #293548",borderRadius:16,background:"#151c27",color:"white",cursor:"pointer"},status:{color:"#f97316",fontSize:13,fontWeight:700},expenseList:{display:"grid",gap:10,marginBottom:28},expenseRow:{display:"flex",justifyContent:"space-between",gap:12,padding:16,border:"1px solid #293548",borderRadius:16,background:"#151c27"},expenseRight:{textAlign:"right"},deleteButton:{display:"block",marginTop:6,border:0,background:"transparent",color:"#fca5a5",cursor:"pointer"},dashboardHero:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:16,background:"linear-gradient(135deg,#151c27,#12251a)",border:"1px solid #22c55e",borderRadius:24,padding:22,marginBottom:16},dashboardName:{fontSize:28,fontWeight:800,marginTop:4},dashboardRevenue:{fontSize:24,fontWeight:800,color:"#22c55e"},dashboardGrid:{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:10,marginBottom:18},dashboardStat:{background:"#151c27",border:"1px solid #293548",borderRadius:18,padding:16,textAlign:"center"},dashboardStatIcon:{fontSize:28},dashboardStatValue:{fontSize:30,fontWeight:800,marginTop:6},badgeGrid:{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:10},badge:{display:"flex",alignItems:"center",gap:10,background:"#1d2735",border:"1px solid #293548",borderRadius:14,padding:12},badgeIcon:{fontSize:26},goalRow:{display:"flex",justifyContent:"space-between",gap:12,margin:"16px 0 7px"},dashboardNote:{color:"#94a3b8",fontSize:12,lineHeight:1.5},financeHero:{background:"#151c27",border:"1px solid #293548",borderRadius:24,padding:22,marginBottom:18},bigMoney:{fontSize:38,fontWeight:800,marginTop:8},financeRow:{display:"flex",justifyContent:"space-between",gap:20,padding:"14px 0",borderBottom:"1px solid #293548"},financeEmphasis:{fontSize:17,color:"#f97316"},statsGrid:{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10},statCard:{background:"#151c27",border:"1px solid #293548",borderRadius:16,padding:16,textAlign:"center"},statNumber:{fontSize:28,fontWeight:800},error:{background:"#451a1a",border:"1px solid #7f1d1d",color:"#fecaca",borderRadius:14,padding:14,marginBottom:20},languageSelector:{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,margin:"18px 0"},languageSelectorCompact:{display:"flex",gap:5,justifyContent:"flex-end",marginBottom:8},languageButton:{border:"1px solid #293548",borderRadius:12,padding:10,background:"#1d2735",color:"white",cursor:"pointer"},languageActive:{border:"1px solid #f97316",borderRadius:12,padding:10,background:"#f97316",color:"#111827",fontWeight:800,cursor:"pointer"},languageButtonSmall:{border:"1px solid #293548",borderRadius:8,padding:"5px 7px",background:"#151c27",color:"white",cursor:"pointer",fontSize:11},languageActiveSmall:{border:"1px solid #f97316",borderRadius:8,padding:"5px 7px",background:"#f97316",color:"#111827",fontWeight:800,cursor:"pointer",fontSize:11} 

}; 

styles.scooterCover={width:72,height:72,objectFit:"cover",borderRadius:14,flexShrink:0}; 

styles.homeSection={background:"#151c27",border:"1px solid #293548",borderRadius:22,padding:18,marginBottom:16}; 

styles.homeSectionTitle={fontSize:18,fontWeight:800,marginBottom:14}; 

styles.homeStatusGrid={display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8}; 

styles.homeMetric={background:"#1d2735",borderRadius:14,padding:12,textAlign:"center"}; 

styles.homeMetricValue={fontSize:28,fontWeight:800,color:"#f97316"}; 

styles.currentScooterCard={width:"100%",border:0,background:"transparent",color:"white",padding:0,textAlign:"left",cursor:"pointer"}; 

styles.currentScooterHeader={display:"flex",alignItems:"center",gap:14}; 

styles.currentScooterImage={width:72,height:72,objectFit:"cover",borderRadius:14,flexShrink:0}; 

styles.currentScooterEmoji={width:72,height:72,display:"grid",placeItems:"center",background:"#1d2735",borderRadius:14,fontSize:34,flexShrink:0}; 

styles.currentScooterInfo={flex:1}; 

styles.currentScooterTitle={fontSize:19}; 

styles.homeProgressValue={fontSize:28,fontWeight:800,color:"#f97316",marginTop:6}; 

styles.homeProgressBackground={height:10,background:"#293548",borderRadius:99,overflow:"hidden",margin:"14px 0"}; 

styles.homeProgressBar={height:"100%",background:"#f97316",borderRadius:99}; 

styles.currentTaskBox={background:"#1d2735",borderRadius:14,padding:13}; 

styles.currentTaskLabel={color:"#94a3b8"}; 

styles.currentTaskAssignee={color:"#94a3b8",fontSize:12,marginTop:6}; 

styles.reportModeGrid={display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,marginBottom:14}; 

styles.reportModeButton={border:"1px solid #293548",borderRadius:12,padding:11,background:"#1d2735",color:"white",fontWeight:700,cursor:"pointer"}; 

styles.reportModeActive={border:"1px solid #f97316",borderRadius:12,padding:11,background:"#f97316",color:"#111827",fontWeight:800,cursor:"pointer"}; 

styles.reportGrid={display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:10,marginTop:8}; 

styles.reportMetric={background:"#1d2735",border:"1px solid #293548",borderRadius:14,padding:13}; 

styles.reportMetricHighlight={border:"1px solid #22c55e",background:"#12251a"}; 

styles.reportMetricValue={display:"block",fontSize:19,marginTop:5}; 
