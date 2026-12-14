import React, { useEffect, useMemo, useState } from "react";  
 
import { createClient } from "@supabase/supabase-js";  
 
import PhotoManager from "./PhotoManager";  
 
   
 
const PROJECT_ID = "6cd27c11-e325-41d4-aa95-6175a3cde7bc"; 
const EDIT_PIN = "3103"; 
const BUSINESS_USERS = ["Marcus", "Timo"];  
 
const supabase = createClient(  
 
  import.meta.env.VITE_SUPABASE_URL,  
 
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY  
 
);  
 
const today = () => new Date().toISOString().slice(0, 10);  
 
   
 
const translations = {  
 
  de: {  
 
    project:"ROLLER PROJECT", who:"Wer arbeitet gerade?", chooseDeviceUser:"Wähle den Benutzer dieses Geräts.", switchUser:"Wechseln",  
 
    myScooters:"Meine Roller", revenue:"Umsatz", business:"BWL", dashboard:"Dashboard", timoStats:"Timos Statistik", completedTasks:"Aufgaben erledigt", completedScooters:"Roller fertiggestellt", languageTasks:"Tasks bearbeitet", badges:"Badges", mechanic1:"Mechanic Level 1", mechanic2:"Mechanic Level 2", firstSale:"First Sale", frenchMechanic:"Mécanicien", englishMechanic:"English Wrench", profitableScooter:"First profitable scooter", nextBadge:"Nächstes Ziel", active:"Aktiv", modelYear:"Baujahr", notProvided:"Nicht angegeben",  
 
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
 
    myScooters:"My Scooters", revenue:"Revenue", business:"Business", dashboard:"Dashboard", timoStats:"Timo’s Stats", completedTasks:"Tasks Completed", completedScooters:"Scooters Completed", languageTasks:"Tasks Completed", badges:"Badges", mechanic1:"Mechanic Level 1", mechanic2:"Mechanic Level 2", firstSale:"First Sale", frenchMechanic:"Mécanicien", englishMechanic:"English Wrench", profitableScooter:"First Profitable Scooter", nextBadge:"Next Goal", active:"Active", modelYear:"Model Year", notProvided:"Not provided",  
 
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
 
    myScooters:"Mes scooters", revenue:"Chiffre d'affaires", business:"Gestion", dashboard:"Tableau de bord", timoStats:"Statistiques de Timo", completedTasks:"Tâches terminées", completedScooters:"Scooters terminés", languageTasks:"Tâches réalisées", badges:"Badges", mechanic1:"Mechanic Level 1", mechanic2:"Mechanic Level 2", firstSale:"First Sale", frenchMechanic:"Mécanicien", englishMechanic:"English Wrench", profitableScooter:"First profitable scooter", nextBadge:"Prochain objectif", active:"Actif", modelYear:"Année", notProvided:"Non renseigné",  
 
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
 
   
 
export default function App() {  
 
  const [language,setLanguage]=useState(()=>localStorage.getItem("roller_language")||"de");  
 
  const t=(key)=>translations[language][key]||translations.de[key]||key;  
 
  const [user,setUser]=useState(()=>localStorage.getItem("roller_user")||"");  
 
  const [view,setView]=useState("scooters");  
 
  const [scooters,setScooters]=useState([]); const [selectedScooter,setSelectedScooter]=useState(null);  
 
  const [tasks,setTasks]=useState([]); const [allTasks,setAllTasks]=useState([]); const [expenses,setExpenses]=useState([]); const [allExpenses,setAllExpenses]=useState([]);  
 
  const [cashTransactions,setCashTransactions]=useState([]); 
  const [editingCashId,setEditingCashId]=useState(null); 
  const [editCashAmount,setEditCashAmount]=useState(""); 
  const [editCashDate,setEditCashDate]=useState(today()); 
  const [editCashNote,setEditCashNote]=useState(""); 
 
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
 
  const [error,setError]=useState(""); const [loading,setLoading]=useState(false);  
 
  const [coverPhotos,setCoverPhotos]=useState({}); 
  const [editingScooterTitle,setEditingScooterTitle]=useState(false); 
  const [editManufacturer,setEditManufacturer]=useState(""); 
  const [editingPurchasePrice,setEditingPurchasePrice]=useState(false);
  const [editPurchasePrice,setEditPurchasePrice]=useState("");
  const [generalExpenses,setGeneralExpenses]=useState([]);
  const [generalDescription,setGeneralDescription]=useState("");
  const [generalAmount,setGeneralAmount]=useState("");
  const [generalDate,setGeneralDate]=useState(today());
  const [generalCategory,setGeneralCategory]=useState("tools");
  const [editModel,setEditModel]=useState("");  
 
   
 
  function changeLanguage(code){localStorage.setItem("roller_language",code);setLanguage(code);}  
 
  async function loadScooters(){if(!user)return;setLoading(true);const {data,error}=await supabase.from("scooters").select("*").in("owner_name",BUSINESS_USERS).order("created_at",{ascending:true});setLoading(false);if(error)return setError(error.message);setScooters(data||[]);}  
 
  async function loadAllTasks(){if(!user)return;const {data,error}=await supabase.from("tasks").select("*, scooters!inner(owner_name)").in("scooters.owner_name",BUSINESS_USERS).eq("project_id",PROJECT_ID);if(error)return setError(error.message);setAllTasks(data||[]);}  
 
  async function loadAllExpenses(){if(!user)return;const {data,error}=await supabase.from("expenses").select("*, scooters!inner(owner_name)").in("scooters.owner_name",BUSINESS_USERS).order("expense_date",{ascending:false});if(error)return setError(error.message);setAllExpenses(data||[]);}  
 
  async function loadGeneralExpenses(){if(!user)return;const {data,error}=await supabase.from("general_expenses").select("*").eq("project_id",PROJECT_ID).order("expense_date",{ascending:false});if(error)return setError("Allgemeine Ausgaben: "+error.message);setGeneralExpenses(data||[]);}
  async function addGeneralExpense(){const amount=parseEuroAmount(generalAmount);if(!generalDescription.trim()||amount===null||amount<=0||!generalDate)return setError(validEuroMessage);const {error}=await supabase.from("general_expenses").insert({project_id:PROJECT_ID,created_by:user,category:generalCategory,description:generalDescription.trim(),amount,expense_date:generalDate});if(error)return setError(error.message);setGeneralDescription("");setGeneralAmount("");setError("");await loadGeneralExpenses();}
  async function deleteGeneralExpense(id){if(!verifyEditPin())return;if(!window.confirm("Allgemeine Ausgabe wirklich löschen?"))return;const {error}=await supabase.from("general_expenses").delete().eq("id",id).eq("project_id",PROJECT_ID);if(error)return setError(error.message);await loadGeneralExpenses();}
  async function loadCashTransactions(){if(!user)return;const {data,error}=await supabase.from("cash_transactions").select("*").in("owner_name",BUSINESS_USERS).order("transaction_date",{ascending:false});if(error)return setError(error.message);setCashTransactions(data||[]);}  
 
  async function loadTasks(id){const {data,error}=await supabase.from("tasks").select("*").eq("project_id",PROJECT_ID).eq("scooter_id",id).order("created_at",{ascending:true});if(error)return setError(error.message);setTasks(data||[]);}  
 
  async function loadExpenses(id){const {data,error}=await supabase.from("expenses").select("*").eq("scooter_id",id).order("expense_date",{ascending:false});if(error)return setError(error.message);setExpenses(data||[]);}  
 
  async function loadCoverPhotos(){if(!user)return;const ids=scooters.map(x=>x.id);if(!ids.length){setCoverPhotos({});return;}const {data,error}=await supabase.from("scooter_photos").select("scooter_id,public_url,is_cover,created_at").in("scooter_id",ids).order("is_cover",{ascending:false}).order("created_at",{ascending:true});if(error)return setError(error.message);const map={};(data||[]).forEach(photo=>{if(!map[photo.scooter_id]||photo.is_cover)map[photo.scooter_id]=photo.public_url;});setCoverPhotos(map);}  
 
  async function refreshOverview(){await Promise.all([loadScooters(),loadAllTasks(),loadAllExpenses(),loadCashTransactions(),loadGeneralExpenses()]);}  
 
  async function refreshScooter(id){await Promise.all([loadTasks(id),loadExpenses(id)]);}  
 
  useEffect(()=>{if(user&&!selectedScooter)refreshOverview();},[user,selectedScooter]);  
 
  useEffect(()=>{if(user&&scooters.length)loadCoverPhotos();if(!scooters.length)setCoverPhotos({});},[user,scooters]);  
 
  useEffect(()=>{if(selectedScooter){refreshScooter(selectedScooter.id);setPlannedSalePrice(selectedScooter.planned_sale_price||"");setSaleDate(selectedScooter.sale_date||today());setFinalSalePrice(selectedScooter.final_sale_price||"");}},[selectedScooter]);  
 
   
 
  const parseEuroAmount=(raw)=>{
    let v=String(raw??"").trim().replace(/\s|€/g,"");
    if(!v||!/^[0-9.,]+$/.test(v))return null;
    const c=v.lastIndexOf(","),d=v.lastIndexOf(".");
    if(c>=0&&d>=0){const sep=c>d?",":".";v=v.split(sep===","?".":",").join("").replace(sep,".");}
    else if(c>=0)v=v.replace(",",".");
    else if(/^\d{1,3}\.\d{3}$/.test(v))v=v.replace(".","");
    else if((v.match(/\./g)||[]).length>1){if(!/^\d{1,3}(\.\d{3})+$/.test(v))return null;v=v.replace(/\./g,"");}
    if(!/^\d+(\.\d{1,2})?$/.test(v))return null;
    const n=Number(v);return Number.isFinite(n)&&n>=0&&n<=9999?n:null;
  };
  const validEuroMessage="Bitte einen Betrag von 0 bis 9.999,00 € eingeben (maximal zwei Nachkommastellen).";
  function chooseUser(name){localStorage.setItem("roller_user",name);setUser(name);setView("scooters");}  
 
  function changeUser(){localStorage.removeItem("roller_user");setUser("");setSelectedScooter(null);setScooters([]);setTasks([]);setAllTasks([]);setExpenses([]);setAllExpenses([]);setCashTransactions([]);setGeneralExpenses([]);}  
 
  function returnToOverview(){setSelectedScooter(null);setTasks([]);setExpenses([]);setView("scooters");setError("");}  
 
  async function addScooter(){if(!manufacturer.trim()||!model.trim())return setError(t("fillScooter"));if(purchasePrice.trim()&&parseEuroAmount(purchasePrice)===null)return setError(validEuroMessage);const {data,error}=await supabase.from("scooters").insert({owner_name:user,manufacturer:manufacturer.trim(),model:model.trim(),construction_year:constructionYear?parseInt(constructionYear,10):null,purchase_price:purchasePrice.trim()?parseEuroAmount(purchasePrice):null,status:"in_progress"}).select().single();if(error)return setError(error.message);setManufacturer("");setModel("");setConstructionYear("");setPurchasePrice("");setShowScooterForm(false);await loadScooters();if(data)setSelectedScooter(data);}  
 
  function startEditScooterTitle(){setEditManufacturer(selectedScooter.manufacturer||"");setEditModel(selectedScooter.model||"");setEditingScooterTitle(true);setError("");} 
  function cancelEditScooterTitle(){setEditingScooterTitle(false);setEditManufacturer("");setEditModel("");} 
  async function saveScooterTitle(){if(!editManufacturer.trim()||!editModel.trim())return setError(t("fillScooter"));const {data,error}=await supabase.from("scooters").update({manufacturer:editManufacturer.trim(),model:editModel.trim()}).eq("id",selectedScooter.id).select().single();if(error)return setError(error.message);setSelectedScooter(data);cancelEditScooterTitle();await loadScooters();} 
  function startEditPurchasePrice(){if(!verifyEditPin())return;setEditPurchasePrice(String(selectedScooter.purchase_price??0));setEditingPurchasePrice(true);setError("");}
  function cancelEditPurchasePrice(){setEditingPurchasePrice(false);setEditPurchasePrice("");}
  async function savePurchasePrice(){const amount=parseEuroAmount(editPurchasePrice);if(amount===null)return setError(validEuroMessage);const {data,error}=await supabase.from("scooters").update({purchase_price:amount}).eq("id",selectedScooter.id).select().single();if(error)return setError(error.message);setSelectedScooter(data);setScooters(prev=>prev.map(x=>x.id===data.id?data:x));cancelEditPurchasePrice();await loadScooters();}
  async function deleteScooter(){ 
    if(!verifyEditPin())return; 
    const scooterId=selectedScooter.id; 
    const scooterName=`${selectedScooter.manufacturer} ${selectedScooter.model}`; 
    const confirmed=window.confirm(`Roller "${scooterName}" wirklich löschen?`); 
    if(!confirmed)return; 
    setError(""); 
 
    // Sofort aus der lokalen Oberfläche entfernen. Kein manueller Reload nötig. 
    const previousScooters=scooters; 
    setScooters(current=>current.filter(x=>x.id!==scooterId)); 
    setCoverPhotos(current=>{const next={...current};delete next[scooterId];return next;}); 
    setSelectedScooter(null); 
    setTasks([]); 
    setExpenses([]); 
    setView("scooters"); 
 
    const {error:photoError}=await supabase.from("scooter_photos").delete().eq("scooter_id",scooterId); 
    if(photoError){setScooters(previousScooters);return setError(`Fotos konnten nicht gelöscht werden: ${photoError.message}`);} 
 
    const {error:taskError}=await supabase.from("tasks").delete().eq("scooter_id",scooterId); 
    if(taskError){setScooters(previousScooters);return setError(`Aufgaben konnten nicht gelöscht werden: ${taskError.message}`);} 
 
    const {error:expenseError}=await supabase.from("expenses").delete().eq("scooter_id",scooterId); 
    if(expenseError){setScooters(previousScooters);return setError(`Ausgaben konnten nicht gelöscht werden: ${expenseError.message}`);} 
 
    const {data:deletedRows,error:scooterError}=await supabase.from("scooters").delete().eq("id",scooterId).select("id"); 
    if(scooterError){setScooters(previousScooters);return setError(`Roller konnte nicht gelöscht werden: ${scooterError.message}`);} 
    if(!deletedRows||deletedRows.length===0){setScooters(previousScooters);return setError("Der Roller wurde von Supabase nicht gelöscht. Bitte die DELETE/RLS-Policy der Tabelle scooters prüfen.");} 
 
    // Auch alle abgeleiteten lokalen Daten sofort bereinigen. 
    setAllTasks(current=>current.filter(x=>x.scooter_id!==scooterId)); 
    setAllExpenses(current=>current.filter(x=>x.scooter_id!==scooterId)); 
 
    // Serverzustand im Hintergrund synchronisieren. Die UI ist bereits aktuell. 
    await Promise.all([loadScooters(),loadAllTasks(),loadAllExpenses(),loadCashTransactions(),loadGeneralExpenses()]); 
  } 
 
  async function addTask(){if(!newTask.trim())return;const {error}=await supabase.from("tasks").insert({project_id:PROJECT_ID,scooter_id:selectedScooter.id,title:newTask.trim(),status:"open",assigned_to:assignedTo,created_by:user,task_language:language});if(error)return setError(error.message);setNewTask("");await Promise.all([loadTasks(selectedScooter.id),loadAllTasks()]);}  
 
  async function changeStatus(task){const next=task.status==="open"?"in_progress":task.status==="in_progress"?"done":"open";const {error}=await supabase.from("tasks").update({status:next,completed_at:next==="done"?new Date().toISOString():null,completed_by:next==="done"?user:null}).eq("id",task.id);if(error)return setError(error.message);await Promise.all([loadTasks(selectedScooter.id),loadAllTasks()]);}  
 
  async function addExpense(){const amount=parseEuroAmount(expenseAmount);if(!expenseDescription.trim()||amount===null)return setError(t("fillExpense"));const {error}=await supabase.from("expenses").insert({scooter_id:selectedScooter.id,category:expenseCategory,description:expenseDescription.trim(),amount,expense_date:expenseDate,created_by:user});if(error)return setError(error.message);setExpenseDescription("");setExpenseAmount("");await loadExpenses(selectedScooter.id);}  
 
  async function deleteExpense(id){const {error}=await supabase.from("expenses").delete().eq("id",id);if(error)return setError(error.message);await loadExpenses(selectedScooter.id);}  
 
  async function saveReadyForSale(){const price=String(plannedSalePrice).trim()?parseEuroAmount(plannedSalePrice):null;if(String(plannedSalePrice).trim()&&price===null)return setError(validEuroMessage);const {data,error}=await supabase.from("scooters").update({status:"ready",planned_sale_price:price}).eq("id",selectedScooter.id).select().single();if(error)return setError(error.message);setSelectedScooter(data);await loadScooters();}  
 
  async function markAsSold(){const price=parseEuroAmount(finalSalePrice);if(!saleDate||price===null)return setError(t("fillSale"));const {data,error}=await supabase.from("scooters").update({status:"sold",sale_date:saleDate,final_sale_price:price}).eq("id",selectedScooter.id).select().single();if(error)return setError(error.message);setSelectedScooter(data);await loadScooters();}  
 
  async function addCashTransaction(){const amount=parseEuroAmount(cashAmount);if(!cashDate||amount===null||amount<=0)return setError(t("cashValidation"));const {error}=await supabase.from("cash_transactions").insert({owner_name:user,transaction_type:cashType,amount,transaction_date:cashDate,note:cashNote.trim()||null});if(error)return setError(error.message);setCashAmount("");setCashNote("");await loadCashTransactions();}  
 
  function verifyEditPin(){if(!BUSINESS_USERS.includes(user)){setError("Dieser Benutzer darf Einlagen nicht ändern oder löschen.");return false;}const pin=window.prompt("Bitte den 4-stelligen PIN eingeben:");if(pin===null)return false;if(pin!==EDIT_PIN){setError("Falscher PIN. Die Änderung wurde nicht durchgeführt.");return false;}setError("");return true;} 
  function startEditCashTransaction(x){if(x.transaction_type!=="capital_in"||!verifyEditPin())return;setEditingCashId(x.id);setEditCashAmount(String(x.amount??""));setEditCashDate(x.transaction_date||today());setEditCashNote(x.note||"");} 
  function cancelEditCashTransaction(){setEditingCashId(null);setEditCashAmount("");setEditCashDate(today());setEditCashNote("");} 
  async function saveCashTransaction(id){const amount=parseEuroAmount(editCashAmount);if(!editCashDate||amount===null||amount<=0)return setError(t("cashValidation"));const {error}=await supabase.from("cash_transactions").update({amount,transaction_date:editCashDate,note:editCashNote.trim()||null}).eq("id",id).eq("transaction_type","capital_in");if(error)return setError(error.message);cancelEditCashTransaction();await loadCashTransactions();} 
  async function deleteCashTransaction(x){if(x.transaction_type==="capital_in"&&!verifyEditPin())return;const {error}=await supabase.from("cash_transactions").delete().eq("id",x.id);if(error)return setError(error.message);if(editingCashId===x.id)cancelEditCashTransaction();await loadCashTransactions();}  
 
   
 
  const money=(v)=>new Intl.NumberFormat(language==="en"?"en-US":language==="fr"?"fr-FR":"de-DE",{style:"currency",currency:"EUR"}).format(Number(v||0));  
 
  const completed=tasks.filter(x=>x.status==="done").length; const progress=tasks.length?Math.round(completed/tasks.length*100):0;  
 
  const currentParts=expenses.filter(x=>x.category==="parts").reduce((s,x)=>s+Number(x.amount),0);  
 
  const currentTools=expenses.filter(x=>x.category==="tools").reduce((s,x)=>s+Number(x.amount),0);  
 
  const purchaseCost=Number(selectedScooter?.purchase_price||0); const saleRevenue=Number(selectedScooter?.final_sale_price||0);  
 
  const contributionMargin=saleRevenue-purchaseCost-currentParts; const marginPct=saleRevenue>0?contributionMargin/saleRevenue*100:0;  
 
  const finance=useMemo(()=>{const general=generalExpenses.reduce((sum,x)=>sum+Number(x.amount||0),0);const parts=allExpenses.filter(x=>x.category==="parts").reduce((s,x)=>s+Number(x.amount),0);const tools=allExpenses.filter(x=>x.category==="tools").reduce((s,x)=>s+Number(x.amount),0);const purchases=scooters.reduce((s,x)=>s+Number(x.purchase_price||0),0);const revenue=scooters.reduce((s,x)=>s+Number(x.final_sale_price||0),0);return{parts,tools,general,purchases,revenue,profit:revenue-parts-tools-purchases-general};},[scooters,allExpenses,generalExpenses]);  
 
  const capitalIn=cashTransactions.filter(x=>x.transaction_type==="capital_in").reduce((s,x)=>s+Number(x.amount),0);  
 
  const privateWithdrawals=cashTransactions.filter(x=>x.transaction_type==="private_withdrawal").reduce((s,x)=>s+Number(x.amount),0);  
 
  const liquidity=capitalIn+finance.revenue-finance.purchases-finance.parts-finance.tools-finance.general-privateWithdrawals;  
 
  const monthScooters=scooters.filter(x=>(x.sale_date||"").startsWith(selectedMonth));  
 
  const monthlyRevenue=monthScooters.reduce((s,x)=>s+Number(x.final_sale_price||0),0);  
 
  const monthlyPurchases=scooters.filter(x=>(x.created_at||"").startsWith(selectedMonth)).reduce((s,x)=>s+Number(x.purchase_price||0),0);  
 
  const monthlyExpenses=allExpenses.filter(x=>(x.expense_date||"").startsWith(selectedMonth)).reduce((s,x)=>s+Number(x.amount||0),0)+generalExpenses.filter(x=>(x.expense_date||"").startsWith(selectedMonth)).reduce((s,x)=>s+Number(x.amount||0),0);  
 
  const monthlyContribution=monthScooters.reduce((sum,scooter)=>{const parts=allExpenses.filter(x=>x.scooter_id===scooter.id&&x.category==="parts").reduce((s,x)=>s+Number(x.amount),0);return sum+Number(scooter.final_sale_price||0)-Number(scooter.purchase_price||0)-parts;},0);  
 
  const userCompletedTasks=allTasks.filter(x=>x.status==="done"&&x.completed_by===user).length;  
 
  const userEnglishTasks=allTasks.filter(x=>x.status==="done"&&x.completed_by===user&&x.task_language==="en").length;  
 
  const userFrenchTasks=allTasks.filter(x=>x.status==="done"&&x.completed_by===user&&x.task_language==="fr").length;  
 
  const userCompletedScooters=scooters.filter(x=>x.owner_name===user&&(x.status==="ready"||x.status==="sold")).length;  
 
  const userRevenue=scooters.filter(x=>x.owner_name===user&&x.status==="sold").reduce((sum,x)=>sum+Number(x.final_sale_price||0),0);  
 
  const profitableSoldScooters=scooters.filter(scooter=>{if(scooter.owner_name!==user||scooter.status!=="sold")return false;const parts=allExpenses.filter(x=>x.scooter_id===scooter.id&&x.category==="parts").reduce((sum,x)=>sum+Number(x.amount),0);return Number(scooter.final_sale_price||0)-Number(scooter.purchase_price||0)-parts>0;}).length;  
 
  const earnedBadges=[  
 
    userCompletedTasks>=5&&{icon:"🔧",label:t("mechanic1")},  
 
    userCompletedTasks>=15&&{icon:"🛠️",label:t("mechanic2")},  
 
    scooters.some(x=>x.owner_name===user&&x.status==="sold")&&{icon:"💶",label:t("firstSale")},  
 
    userEnglishTasks>=5&&{icon:"🇺🇸",label:t("englishMechanic")},  
 
    userFrenchTasks>=5&&{icon:"🇫🇷",label:t("frenchMechanic")},  
 
    profitableSoldScooters>=1&&{icon:"🏆",label:t("profitableScooter")}  
 
  ].filter(Boolean);  
 
   
 
  if(!user)return <div style={styles.page}><div style={styles.selectionCard}><div style={styles.logo}>🔧</div><p style={styles.orange}>{t("project")}</p><h1>{t("who")}</h1><p style={styles.muted}>{t("chooseDeviceUser")}</p><LanguageButtons language={language} changeLanguage={changeLanguage}/><button style={styles.primaryButton} onClick={()=>chooseUser("Marcus")}>Marcus</button><button style={styles.secondaryButton} onClick={()=>chooseUser("Timo")}>Timo</button></div></div>;  
 
   
 
  if(!selectedScooter)return <div style={styles.page}><div style={styles.container}>  
 
    <div style={styles.header}><div><p style={styles.orange}>{t("project")}</p><h1 style={styles.title}>{view==="scooters"?t("myScooters"):view==="finance"?t("revenue"):view==="business"?t("business"):t("dashboard")}</h1><p style={styles.muted}>{t("active")}: <strong>{user}</strong></p></div><div style={styles.headerActions}><LanguageButtons compact language={language} changeLanguage={changeLanguage}/><button style={styles.smallButton} onClick={changeUser}>{t("switchUser")}</button></div></div>  
 
    <div style={styles.nav}><Nav active={view==="scooters"} onClick={()=>setView("scooters")}>🛵 {t("myScooters")}</Nav><Nav active={view==="finance"} onClick={()=>setView("finance")}>💶 {t("revenue")}</Nav><Nav active={view==="business"} onClick={()=>setView("business")}>📊 {t("business")}</Nav><Nav active={view==="dashboard"} onClick={()=>setView("dashboard")}>🏆 {t("dashboard")}</Nav></div>  
 
    {error&&<div style={styles.error}>{error}</div>}  
 
    {view==="finance"&&<><div style={styles.financeHero}><div style={styles.small}>{t("currentProfit")}</div><div style={{...styles.bigMoney,color:finance.profit>=0?"#22c55e":"#ef4444"}}>{money(finance.profit)}</div></div><div style={styles.card}><FinanceRow label={t("partsExpenses")} value={money(finance.parts)}/><FinanceRow label={t("toolsExpenses")} value={money(finance.tools)}/><FinanceRow label="Allgemeine Betriebsausgaben" value={money(finance.general)}/><FinanceRow label={t("scooterPurchases")} value={money(finance.purchases)}/><FinanceRow label={t("scooterRevenue")} value={money(finance.revenue)} emphasize/></div><div style={styles.statsGrid}><Stat label={t("inProgress")} value={scooters.filter(x=>x.status==="in_progress").length}/><Stat label={t("ready")} value={scooters.filter(x=>x.status==="ready").length}/><Stat label={t("sold")} value={scooters.filter(x=>x.status==="sold").length}/></div></>}  
 
    {view==="business"&&<><div style={styles.card}><h2>{t("liquidity")}</h2><FinanceRow label={t("capitalIn")} value={money(capitalIn)}/><FinanceRow label={t("revenue")} value={money(finance.revenue)}/><FinanceRow label={t("operatingOutflows")} value={money(finance.purchases+finance.parts+finance.tools+finance.general)}/><FinanceRow label={t("privateWithdrawals")} value={money(privateWithdrawals)}/><FinanceRow label={t("availableCash")} value={money(liquidity)} emphasize/></div><div style={styles.card}><h2>🧾 Allgemeine Betriebsausgaben</h2><p style={styles.small}>Ausgaben ohne Rollerzuordnung, z. B. Werkzeug, Werkstattmaterial oder Büromaterial. Werden in Gewinn, Liquidität und Monatsauswertung berücksichtigt.</p><Field label="Bezeichnung" value={generalDescription} setValue={setGeneralDescription} placeholder="z. B. Werkzeugkoffer"/><Field label="Betrag in Euro" value={generalAmount} setValue={setGeneralAmount} type="money"/><label style={styles.label}>Kategorie</label><select style={styles.input} value={generalCategory} onChange={e=>setGeneralCategory(e.target.value)}><option value="tools">Werkzeug / Investition</option><option value="consumables">Verbrauchsmaterial</option><option value="fees">Gebühren / Verwaltung</option><option value="other">Sonstiges</option></select><Field label="Datum" value={generalDate} setValue={setGeneralDate} type="date"/><button style={styles.primaryButton} onClick={addGeneralExpense}>+ Allgemeine Ausgabe speichern</button><FinanceRow label="Allgemeine Ausgaben gesamt" value={money(finance.general)} emphasize/><div style={styles.expenseList}>{generalExpenses.map(x=><div key={x.id} style={styles.expenseRow}><div><strong>{x.description}</strong><div style={styles.small}>{x.expense_date} · {x.category} · {x.created_by}</div></div><div style={styles.expenseRight}><strong>{money(x.amount)}</strong><button style={styles.deleteButton} onClick={()=>deleteGeneralExpense(x.id)}>Löschen (PIN)</button></div></div>)}</div></div><div style={styles.card}><h2>{t("capitalAndWithdrawals")}</h2><select style={styles.input} value={cashType} onChange={e=>setCashType(e.target.value)}><option value="capital_in">{t("capitalIn")}</option><option value="private_withdrawal">{t("privateWithdrawal")}</option></select><Field label={t("amountEuro")} value={cashAmount} setValue={setCashAmount} type="money"/><Field label={t("date")} value={cashDate} setValue={setCashDate} type="date"/><Field label={t("note")} value={cashNote} setValue={setCashNote}/><button style={styles.primaryButton} onClick={addCashTransaction}>{t("saveEntry")}</button></div><div style={styles.card}><h2>{t("monthlyReport")}</h2><Field label={t("month")} value={selectedMonth} setValue={setSelectedMonth} type="month"/><FinanceRow label={t("monthlyRevenue")} value={money(monthlyRevenue)}/><FinanceRow label={t("monthlyPurchases")} value={money(monthlyPurchases)}/><FinanceRow label={t("monthlyExpenses")} value={money(monthlyExpenses)}/><FinanceRow label={t("monthlyContribution")} value={money(monthlyContribution)} emphasize/><FinanceRow label={t("scootersSold")} value={String(monthScooters.length)}/></div><div style={styles.expenseList}>{cashTransactions.length===0&&<div style={styles.emptyCard}>{t("noEntries")}</div>}{cashTransactions.map(x=><div key={x.id} style={styles.expenseRow}>{editingCashId===x.id?<div style={{width:"100%"}}><strong>{t("capitalIn")} bearbeiten · {x.owner_name}</strong><Field label={t("amountEuro")} value={editCashAmount} setValue={setEditCashAmount} type="money"/><Field label={t("date")} value={editCashDate} setValue={setEditCashDate} type="date"/><Field label={t("note")} value={editCashNote} setValue={setEditCashNote}/><button style={styles.primaryButton} onClick={()=>saveCashTransaction(x.id)}>Speichern</button><button style={styles.secondaryButton} onClick={cancelEditCashTransaction}>{t("cancel")}</button></div>:<><div><strong>{x.transaction_type==="capital_in"?t("capitalIn"):t("privateWithdrawal")} · {x.owner_name}</strong><div style={styles.small}>{x.transaction_date}{x.note?` · ${x.note}`:""}</div></div><div style={styles.expenseRight}><strong>{x.transaction_type==="capital_in"?"+":"−"}{money(x.amount)}</strong>{BUSINESS_USERS.includes(user)&&x.transaction_type==="capital_in"&&<button style={{...styles.deleteButton,color:"#fb923c",fontWeight:700}} onClick={()=>startEditCashTransaction(x)}>Bearbeiten</button>}<button style={styles.deleteButton} onClick={()=>deleteCashTransaction(x)}>{t("delete")}</button></div></>}</div>)}</div></>}  
 
    {view==="dashboard"&&<><div style={styles.dashboardHero}><div><div style={styles.small}>{t("timoStats")}</div><div style={styles.dashboardName}>{user}</div></div><div style={styles.dashboardRevenue}>💰 {money(userRevenue)}</div></div><div style={styles.dashboardGrid}><DashboardStat icon="🔧" value={userCompletedTasks} label={t("completedTasks")}/><DashboardStat icon="🛵" value={userCompletedScooters} label={t("completedScooters")}/><DashboardStat icon="🇺🇸" value={userEnglishTasks} label={`EN ${t("languageTasks")}`}/><DashboardStat icon="🇫🇷" value={userFrenchTasks} label={`FR ${t("languageTasks")}`}/></div><div style={styles.card}><h2>🏅 {t("badges")}</h2><div style={styles.badgeGrid}>{earnedBadges.length?earnedBadges.map((badge,i)=><div key={i} style={styles.badge}><span style={styles.badgeIcon}>{badge.icon}</span><strong>{badge.label}</strong></div>):<div style={styles.muted}>{t("nextBadge")}: 🔧 {t("mechanic1")}</div>}</div></div><div style={styles.card}><div style={styles.small}>{t("nextBadge")}</div><div style={styles.goalRow}><span>🔧 {t("mechanic2")}</span><strong>{Math.min(userCompletedTasks,15)} / 15</strong></div><div style={styles.progressBackground}><div style={{...styles.progressBar,width:`${Math.min(100,userCompletedTasks/15*100)}%`}}/></div><div style={styles.goalRow}><span>🇫🇷 {t("frenchMechanic")}</span><strong>{Math.min(userFrenchTasks,5)} / 5</strong></div><div style={styles.progressBackground}><div style={{...styles.progressBar,width:`${Math.min(100,userFrenchTasks/5*100)}%`}}/></div></div><p style={styles.dashboardNote}>ℹ️ Sprachstatistiken zählen Aufgaben, die ab diesem Update auf EN oder FR erledigt und dabei von {user} abgeschlossen wurden.</p></>}  
 
    {view==="scooters"&&<><div style={styles.scooterList}>{scooters.map(x=><button key={x.id} style={styles.scooterCard} onClick={()=>setSelectedScooter(x)}>{coverPhotos[x.id]?<img src={coverPhotos[x.id]} alt={`${x.manufacturer} ${x.model}`} style={styles.scooterCover}/>:<div style={styles.scooterIcon}>🛵</div>}<div style={styles.scooterInformation}><strong style={styles.scooterTitle}>{x.manufacturer} {x.model}</strong><div style={styles.small}>{t("modelYear")}: {x.construction_year||t("notProvided")} · {statusText(x.status,t)} · {x.owner_name}</div><div style={styles.small}>{t("purchase")}: {money(x.purchase_price)}</div></div><span style={styles.arrow}>›</span></button>)}</div>{!loading&&scooters.length===0&&<div style={styles.emptyCard}><div style={styles.largeIcon}>🛵</div><h2>{t("noScooter")}</h2></div>}{!showScooterForm&&<button style={styles.primaryButton} onClick={()=>setShowScooterForm(true)}>{t("addScooter")}</button>}{showScooterForm&&<div style={styles.card}><h2>{t("newScooter")}</h2><Field label={t("manufacturer")} value={manufacturer} setValue={setManufacturer} placeholder={t("exampleManufacturer")}/><Field label={t("type")} value={model} setValue={setModel} placeholder={t("exampleType")}/><Field label={t("modelYear")} value={constructionYear} setValue={setConstructionYear} type="number"/><Field label={t("purchasePriceEuro")} value={purchasePrice} setValue={setPurchasePrice} type="money"/><button style={styles.primaryButton} onClick={addScooter}>{t("saveScooter")}</button><button style={styles.secondaryButton} onClick={()=>setShowScooterForm(false)}>{t("cancel")}</button></div>}</>}  
 
  </div></div>;  
 
   
 
  return <div style={styles.page}><div style={styles.container}>  
 
    <div style={styles.header}><div><p style={styles.orange}>{statusText(selectedScooter.status,t).toUpperCase()}</p>{editingScooterTitle?<div style={styles.card}><Field label={t("manufacturer")} value={editManufacturer} setValue={setEditManufacturer}/><Field label={t("type")} value={editModel} setValue={setEditModel}/><button style={styles.primaryButton} onClick={saveScooterTitle}>Titel speichern</button><button style={styles.secondaryButton} onClick={cancelEditScooterTitle}>{t("cancel")}</button></div>:<><h1 style={styles.title}>{selectedScooter.manufacturer} {selectedScooter.model}</h1><button style={{...styles.smallButton,marginTop:10}} onClick={startEditScooterTitle}>✏️ Titel bearbeiten</button></>}<p style={styles.muted}>{t("modelYear")}: {selectedScooter.construction_year||t("notProvided")} · Eigentümer: <strong>{selectedScooter.owner_name}</strong> · {t("active")}: <strong>{user}</strong></p></div><div><button style={styles.smallButton} onClick={returnToOverview}>{t("overview")}</button><button style={{...styles.smallButton,display:"block",marginTop:10,color:"#fca5a5",borderColor:"#7f1d1d"}} onClick={deleteScooter}>🗑️ Roller löschen</button></div></div>  
 
    {error&&<div style={styles.error}>{error}</div>}  
 
    <div style={styles.businessCard}><h2>{t("businessCase")}</h2><FinanceRow label={t("purchase")} value={money(purchaseCost)}/>{editingPurchasePrice?<div style={styles.card}><Field label={t("purchasePriceEuro")} value={editPurchasePrice} setValue={setEditPurchasePrice} type="money"/><button style={styles.primaryButton} onClick={savePurchasePrice}>Ankaufspreis speichern</button><button style={styles.secondaryButton} onClick={cancelEditPurchasePrice}>{t("cancel")}</button></div>:<button style={{...styles.smallButton,marginBottom:16}} onClick={startEditPurchasePrice}>✏️ Ankaufspreis bearbeiten (PIN)</button>}<FinanceRow label={t("partsShort")} value={money(currentParts)}/><FinanceRow label={t("sale")} value={selectedScooter.status==="sold"?money(saleRevenue):"—"}/><FinanceRow label={t("contributionMargin")} value={selectedScooter.status==="sold"?money(contributionMargin):"—"} emphasize/><FinanceRow label={t("margin")} value={selectedScooter.status==="sold"?`${marginPct.toFixed(1)} %`:"—"}/><p style={styles.small}>{t("marginFormula")}</p></div>  
 
    <div style={styles.card}><p style={styles.muted}>{t("totalProgress")}</p><div style={styles.progressNumber}>{progress}%</div><div style={styles.progressBackground}><div style={{...styles.progressBar,width:`${progress}%`}}/></div><p style={styles.small}>{completed} / {tasks.length} {t("tasksDone")}</p></div>  
 
    <h2>{t("newTask")}</h2><div style={styles.card}><input style={styles.input} value={newTask} onChange={e=>setNewTask(e.target.value)} placeholder={t("taskPlaceholder")}/><select style={styles.input} value={assignedTo} onChange={e=>setAssignedTo(e.target.value)}><option value="Gemeinsam">{t("together")}</option><option>Marcus</option><option>Timo</option></select><button style={styles.primaryButton} onClick={addTask}>{t("add")}</button></div>  
 
    <h2>{t("tasks")}</h2><div style={styles.taskList}>{tasks.map(x=><button key={x.id} style={styles.task} onClick={()=>changeStatus(x)}><div><strong style={{textDecoration:x.status==="done"?"line-through":"none"}}>{x.title}</strong><div style={styles.small}>{t("responsible")}: {x.assigned_to} · {t("createdBy")} {x.created_by}</div></div><span style={styles.status}>{taskStatusText(x.status,t)}</span></button>)}</div>  
 
    <h2>{t("expenses")}</h2><div style={styles.card}><Field label={t("description")} value={expenseDescription} setValue={setExpenseDescription}/><Field label={t("amountEuro")} value={expenseAmount} setValue={setExpenseAmount} type="money"/><label style={styles.label}>{t("category")}</label><select style={styles.input} value={expenseCategory} onChange={e=>setExpenseCategory(e.target.value)}><option value="parts">{t("parts")}</option><option value="tools">{t("tools")}</option></select><Field label={t("date")} value={expenseDate} setValue={setExpenseDate} type="date"/><button style={styles.primaryButton} onClick={addExpense}>{t("addExpense")}</button></div>  
 
    <div style={styles.card}><FinanceRow label={t("purchase")} value={money(purchaseCost)}/><FinanceRow label={t("parts")} value={money(currentParts)}/><FinanceRow label={t("tools")} value={money(currentTools)}/><FinanceRow label={t("totalCosts")} value={money(purchaseCost+currentParts+currentTools)} emphasize/></div>  
 
    <div style={styles.expenseList}>{expenses.map(x=><div key={x.id} style={styles.expenseRow}><div><strong>{x.description}</strong><div style={styles.small}>{x.category==="parts"?t("parts"):t("tools")} · {x.expense_date}</div></div><div style={styles.expenseRight}><strong>{money(x.amount)}</strong><button style={styles.deleteButton} onClick={()=>deleteExpense(x.id)}>{t("delete")}</button></div></div>)}</div>  
 
    {progress===100&&selectedScooter.status==="in_progress"&&<div style={styles.saleCard}><h2>{t("scooterComplete")}</h2><Field label={t("plannedSalePrice")} value={plannedSalePrice} setValue={setPlannedSalePrice} type="money"/><button style={styles.primaryButton} onClick={saveReadyForSale}>{t("markReady")}</button></div>}  
 
    {selectedScooter.status==="ready"&&<div style={styles.saleCard}><h2>{t("recordSale")}</h2><p style={styles.muted}>{t("plannedPrice")}: {money(selectedScooter.planned_sale_price)}</p><Field label={t("saleDate")} value={saleDate} setValue={setSaleDate} type="date"/><Field label={t("finalSalePrice")} value={finalSalePrice} setValue={setFinalSalePrice} type="money"/><button style={styles.primaryButton} onClick={markAsSold}>{t("completeSale")}</button></div>}  
 
    {selectedScooter.status==="sold"&&<div style={styles.soldCard}><h2>{t("soldCheck")}</h2><p>{t("saleDate")}: <strong>{selectedScooter.sale_date}</strong></p><p>{t("finalSalePrice")}: <strong>{money(saleRevenue)}</strong></p><p>{t("contributionMargin")}: <strong>{money(contributionMargin)}</strong></p><p>{t("margin")}: <strong>{marginPct.toFixed(1)} %</strong></p></div>}  
 
    <PhotoManager supabase={supabase} scooter={selectedScooter} tasks={tasks} user={user} language={language} onCoverChanged={loadCoverPhotos}/>  
 
  </div></div>;  
 
}  
 
   
 
function LanguageButtons({language,changeLanguage,compact=false}){return <div style={compact?styles.languageSelectorCompact:styles.languageSelector}>{["de","en","fr"].map(code=><button key={code} style={language===code?(compact?styles.languageActiveSmall:styles.languageActive):(compact?styles.languageButtonSmall:styles.languageButton)} onClick={()=>changeLanguage(code)}>{compact?code.toUpperCase():code==="de"?"🇩🇪 DE":code==="en"?"🇺🇸 EN":"🇫🇷 FR"}</button>)}</div>}  
 
function Nav({active,onClick,children}){return <button style={active?styles.navActive:styles.navButton} onClick={onClick}>{children}</button>}  
 
function Field({label,value,setValue,type="text",placeholder=""}){return <><label style={styles.label}>{label}</label><input style={styles.input} type={type==="money"?"text":type} inputMode={type==="money"?"decimal":undefined} value={value} onChange={e=>setValue(e.target.value)} placeholder={placeholder}/></>}  
 
function FinanceRow({label,value,emphasize=false}){return <div style={{...styles.financeRow,...(emphasize?styles.financeEmphasis:{})}}><span>{label}</span><strong>{value}</strong></div>}  
 
function DashboardStat({icon,value,label}){return <div style={styles.dashboardStat}><div style={styles.dashboardStatIcon}>{icon}</div><div style={styles.dashboardStatValue}>{value}</div><div style={styles.small}>{label}</div></div>}  
 
function Stat({label,value}){return <div style={styles.statCard}><div style={styles.statNumber}>{value}</div><div style={styles.small}>{label}</div></div>}  
 
function statusText(status,t){return status==="sold"?t("sold"):status==="ready"?t("ready"):t("inProgress")}  
 
function taskStatusText(status,t){return status==="done"?t("done"):status==="in_progress"?t("inProgress"):t("open")}  
 
   
 
const styles={  
 
  page:{minHeight:"100vh",background:"#0b1018",color:"white",padding:"24px 16px",fontFamily:'-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif'},container:{maxWidth:680,margin:"0 auto"},selectionCard:{maxWidth:520,margin:"80px auto 0",background:"#151c27",border:"1px solid #293548",borderRadius:24,padding:24},card:{background:"#151c27",border:"1px solid #293548",borderRadius:24,padding:20,marginBottom:24},businessCard:{background:"#111c17",border:"2px solid #22c55e",borderRadius:24,padding:20,marginBottom:24},saleCard:{background:"#17251b",border:"1px solid #22c55e",borderRadius:24,padding:20,marginTop:28},soldCard:{background:"#17251b",border:"2px solid #22c55e",borderRadius:24,padding:20,marginTop:28},emptyCard:{background:"#151c27",border:"1px dashed #3b4a60",borderRadius:20,padding:24,marginBottom:20,textAlign:"center"},logo:{fontSize:36},largeIcon:{fontSize:44},orange:{color:"#f97316",fontSize:12,fontWeight:800,letterSpacing:2},title:{margin:0},muted:{color:"#94a3b8"},small:{color:"#94a3b8",fontSize:12,marginTop:6},label:{display:"block",color:"#cbd5e1",fontSize:13,fontWeight:600,marginBottom:6},header:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:16,marginBottom:24},headerActions:{display:"flex",flexDirection:"column",alignItems:"flex-end"},nav:{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8,marginBottom:24},navButton:{border:"1px solid #293548",borderRadius:14,padding:12,background:"#151c27",color:"white",fontWeight:700,cursor:"pointer"},navActive:{border:"1px solid #f97316",borderRadius:14,padding:12,background:"#f97316",color:"#111827",fontWeight:800,cursor:"pointer"},primaryButton:{width:"100%",border:0,borderRadius:14,padding:14,marginTop:10,background:"#f97316",color:"#111827",fontWeight:700,fontSize:16,cursor:"pointer"},secondaryButton:{width:"100%",border:"1px solid #293548",borderRadius:14,padding:14,marginTop:10,background:"#1d2735",color:"white",fontWeight:700,cursor:"pointer"},smallButton:{border:"1px solid #293548",borderRadius:12,padding:"10px 12px",background:"#151c27",color:"white",cursor:"pointer"},input:{display:"block",width:"100%",boxSizing:"border-box",marginBottom:14,padding:14,border:"1px solid #293548",borderRadius:14,background:"#1d2735",color:"white",fontSize:16},scooterList:{display:"grid",gap:12,marginBottom:20},scooterCard:{width:"100%",display:"flex",alignItems:"center",gap:14,padding:18,textAlign:"left",border:"1px solid #293548",borderRadius:18,background:"#151c27",color:"white",cursor:"pointer"},scooterIcon:{fontSize:34},scooterInformation:{flex:1},scooterTitle:{fontSize:18},arrow:{color:"#f97316",fontSize:32},progressNumber:{fontSize:40,fontWeight:800},progressBackground:{height:9,background:"#1d2735",borderRadius:99,overflow:"hidden"},progressBar:{height:"100%",background:"#f97316"},taskList:{display:"grid",gap:10,marginBottom:28},task:{width:"100%",display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,padding:16,textAlign:"left",border:"1px solid #293548",borderRadius:16,background:"#151c27",color:"white",cursor:"pointer"},status:{color:"#f97316",fontSize:13,fontWeight:700},expenseList:{display:"grid",gap:10,marginBottom:28},expenseRow:{display:"flex",justifyContent:"space-between",gap:12,padding:16,border:"1px solid #293548",borderRadius:16,background:"#151c27"},expenseRight:{textAlign:"right"},deleteButton:{display:"block",marginTop:6,border:0,background:"transparent",color:"#fca5a5",cursor:"pointer"},dashboardHero:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:16,background:"linear-gradient(135deg,#151c27,#12251a)",border:"1px solid #22c55e",borderRadius:24,padding:22,marginBottom:16},dashboardName:{fontSize:28,fontWeight:800,marginTop:4},dashboardRevenue:{fontSize:24,fontWeight:800,color:"#22c55e"},dashboardGrid:{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:10,marginBottom:18},dashboardStat:{background:"#151c27",border:"1px solid #293548",borderRadius:18,padding:16,textAlign:"center"},dashboardStatIcon:{fontSize:28},dashboardStatValue:{fontSize:30,fontWeight:800,marginTop:6},badgeGrid:{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:10},badge:{display:"flex",alignItems:"center",gap:10,background:"#1d2735",border:"1px solid #293548",borderRadius:14,padding:12},badgeIcon:{fontSize:26},goalRow:{display:"flex",justifyContent:"space-between",gap:12,margin:"16px 0 7px"},dashboardNote:{color:"#94a3b8",fontSize:12,lineHeight:1.5},financeHero:{background:"#151c27",border:"1px solid #293548",borderRadius:24,padding:22,marginBottom:18},bigMoney:{fontSize:38,fontWeight:800,marginTop:8},financeRow:{display:"flex",justifyContent:"space-between",gap:20,padding:"14px 0",borderBottom:"1px solid #293548"},financeEmphasis:{fontSize:17,color:"#f97316"},statsGrid:{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10},statCard:{background:"#151c27",border:"1px solid #293548",borderRadius:16,padding:16,textAlign:"center"},statNumber:{fontSize:28,fontWeight:800},error:{background:"#451a1a",border:"1px solid #7f1d1d",color:"#fecaca",borderRadius:14,padding:14,marginBottom:20},languageSelector:{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,margin:"18px 0"},languageSelectorCompact:{display:"flex",gap:5,justifyContent:"flex-end",marginBottom:8},languageButton:{border:"1px solid #293548",borderRadius:12,padding:10,background:"#1d2735",color:"white",cursor:"pointer"},languageActive:{border:"1px solid #f97316",borderRadius:12,padding:10,background:"#f97316",color:"#111827",fontWeight:800,cursor:"pointer"},languageButtonSmall:{border:"1px solid #293548",borderRadius:8,padding:"5px 7px",background:"#151c27",color:"white",cursor:"pointer",fontSize:11},languageActiveSmall:{border:"1px solid #f97316",borderRadius:8,padding:"5px 7px",background:"#f97316",color:"#111827",fontWeight:800,cursor:"pointer",fontSize:11}  
 
};  
 
styles.scooterCover={width:72,height:72,objectFit:"cover",borderRadius:14,flexShrink:0};  
