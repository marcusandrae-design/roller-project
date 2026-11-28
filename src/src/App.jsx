
import React, { useEffect, useState } from "react"; 

import { createClient } from "@supabase/supabase-js"; 

  

const PROJECT_ID = "6cd27c11-e325-41d4-aa95-6175a3cde7bc"; 

  

const supabase = createClient( 

  import.meta.env.VITE_SUPABASE_URL, 

  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY 

); 

  

export default function App() { 

  const [user, setUser] = useState( 

    () => localStorage.getItem("roller_user") || "" 

  ); 

  

  const [scooters, setScooters] = useState([]); 

  const [selectedScooter, setSelectedScooter] = useState(null); 

  const [showScooterForm, setShowScooterForm] = useState(false); 

  

  const [manufacturer, setManufacturer] = useState(""); 

  const [model, setModel] = useState(""); 

  const [constructionYear, setConstructionYear] = useState(""); 

  const [purchasePrice, setPurchasePrice] = useState(""); 

  

  const [tasks, setTasks] = useState([]); 

  const [newTask, setNewTask] = useState(""); 

  const [assignedTo, setAssignedTo] = useState("Gemeinsam"); 

  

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

  

  async function loadTasks(scooterId) { 

    if (!scooterId) return; 

  

    setLoading(true); 

    setError(""); 

  

    const { data, error } = await supabase 

      .from("tasks") 

      .select("*") 

      .eq("project_id", PROJECT_ID) 

      .eq("scooter_id", scooterId) 

      .order("created_at", { ascending: true }); 

  

    setLoading(false); 

  

    if (error) { 

      setError(error.message); 

      return; 

    } 

  

    setTasks(data || []); 

  } 

  

  useEffect(() => { 

    if (user && !selectedScooter) { 

      loadScooters(); 

    } 

  }, [user, selectedScooter]); 

  

  useEffect(() => { 

    if (selectedScooter) { 

      loadTasks(selectedScooter.id); 

    } 

  }, [selectedScooter]); 

  

  function chooseUser(name) { 

    localStorage.setItem("roller_user", name); 

    setUser(name); 

    setSelectedScooter(null); 

    setError(""); 

  } 

  

  function changeUser() { 

    localStorage.removeItem("roller_user"); 

    setUser(""); 

    setSelectedScooter(null); 

    setScooters([]); 

    setTasks([]); 

    setError(""); 

  } 

  

  function returnToScooters() { 

    setSelectedScooter(null); 

    setTasks([]); 

    setNewTask(""); 

    setError(""); 

  } 

  

  async function addScooter() { 

    if (!manufacturer.trim() || !model.trim()) { 

      setError("Bitte Hersteller und Typ ausfüllen."); 

      return; 

    } 

  

    const year = constructionYear 

      ? Number.parseInt(constructionYear, 10) 

      : null; 

  

    const price = purchasePrice 

      ? Number.parseFloat(purchasePrice.replace(",", ".")) 

      : null; 

  

    setLoading(true); 

    setError(""); 

  

    const { data, error } = await supabase 

      .from("scooters") 

      .insert({ 

        owner_name: user, 

        manufacturer: manufacturer.trim(), 

        model: model.trim(), 

        construction_year: year, 

        purchase_price: price 

      }) 

      .select() 

      .single(); 

  

    setLoading(false); 

  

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

  

    if (data) { 

      setSelectedScooter(data); 

    } 

  } 

  

  async function addTask() { 

    if (!newTask.trim() || !selectedScooter) return; 

  

    setError(""); 

  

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

    let nextStatus = "open"; 

  

    if (task.status === "open") { 

      nextStatus = "in_progress"; 

    } else if (task.status === "in_progress") { 

      nextStatus = "done"; 

    } 

  

    const { error } = await supabase 

      .from("tasks") 

      .update({ 

        status: nextStatus, 

        completed_at: 

          nextStatus === "done" ? new Date().toISOString() : null 

      }) 

      .eq("id", task.id); 

  

    if (error) { 

      setError(error.message); 

      return; 

    } 

  

    await loadTasks(selectedScooter.id); 

  } 

  

  function formatPrice(price) { 

    if (price === null || price === undefined) { 

      return "Nicht angegeben"; 

    } 

  

    return new Intl.NumberFormat("de-DE", { 

      style: "currency", 

      currency: "EUR" 

    }).format(Number(price)); 

  } 

  

  if (!user) { 

    return ( 

      <div style={styles.page}> 

        <div style={styles.selectionCard}> 

          <div style={styles.logo}>🔧</div> 

          <p style={styles.orange}>ROLLER PROJECT</p> 

          <h1>Wer arbeitet gerade?</h1> 

          <p style={styles.muted}>Wähle den Benutzer dieses Geräts.</p> 

  

          <button 

            style={styles.primaryButton} 

            onClick={() => chooseUser("Marcus")} 

          > 

            Marcus 

          </button> 

  

          <button 

            style={styles.secondaryButton} 

            onClick={() => chooseUser("Timo")} 

          > 

            Timo 

          </button> 

  

          <p style={styles.small}>Kein Login erforderlich</p> 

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

              <h1 style={styles.title}>Meine Roller</h1> 

              <p style={styles.muted}> 

                Aktiv: <strong>{user}</strong> 

              </p> 

            </div> 

  

            <button style={styles.smallButton} onClick={changeUser}> 

              Wechseln 

            </button> 

          </div> 

  

          {error && <div style={styles.error}>{error}</div>} 

  

          <div style={styles.scooterList}> 

            {scooters.map((scooter) => ( 

              <button 

                key={scooter.id} 

                style={styles.scooterCard} 

                onClick={() => setSelectedScooter(scooter)} 

              > 

                <div style={styles.scooterIcon}>🛵</div> 

  

                <div style={styles.scooterInformation}> 

                  <strong style={styles.scooterTitle}> 

                    {scooter.manufacturer} {scooter.model} 

                  </strong> 

  

                  <div style={styles.small}> 

                    Baujahr: {scooter.construction_year || "Nicht angegeben"} 

                  </div> 

  

                  <div style={styles.small}> 

                    Ankaufspreis: {formatPrice(scooter.purchase_price)} 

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

              <p style={styles.muted}>Lege deinen ersten Roller an.</p> 

            </div> 

          )} 

  

          {!showScooterForm && ( 

            <button 

              style={styles.primaryButton} 

              onClick={() => setShowScooterForm(true)} 

            > 

              + Neuen Roller anlegen 

            </button> 

          )} 

  

          {showScooterForm && ( 

            <div style={styles.card}> 

              <h2>Neuer Roller</h2> 

  

              <label style={styles.label}>Hersteller</label> 

              <input 

                style={styles.input} 

                value={manufacturer} 

                onChange={(e) => setManufacturer(e.target.value)} 

                placeholder="z. B. Piaggio" 

              /> 

  

              <label style={styles.label}>Typ</label> 

              <input 

                style={styles.input} 

                value={model} 

                onChange={(e) => setModel(e.target.value)} 

                placeholder="z. B. Zip 50" 

              /> 

  

              <label style={styles.label}>Baujahr</label> 

              <input 

                style={styles.input} 

                type="number" 

                value={constructionYear} 

                onChange={(e) => setConstructionYear(e.target.value)} 

                placeholder="z. B. 2004" 

              /> 

  

              <label style={styles.label}>Ankaufspreis in Euro</label> 

              <input 

                style={styles.input} 

                type="number" 

                value={purchasePrice} 

                onChange={(e) => setPurchasePrice(e.target.value)} 

                placeholder="z. B. 450" 

              /> 

  

              <button style={styles.primaryButton} onClick={addScooter}> 

                Roller speichern 

              </button> 

  

              <button 

                style={styles.secondaryButton} 

                onClick={() => setShowScooterForm(false)} 

              > 

                Abbrechen 

              </button> 

            </div> 

          )} 

        </div> 

      </div> 

    ); 

  } 

  

  const completed = tasks.filter((task) => task.status === "done").length; 

  const progress = 

    tasks.length > 0 ? Math.round((completed / tasks.length) * 100) : 0; 

  

  return ( 

    <div style={styles.page}> 

      <div style={styles.container}> 

        <div style={styles.header}> 

          <div> 

            <p style={styles.orange}>AUSGEWÄHLTER ROLLER</p> 

            <h1 style={styles.title}> 

              {selectedScooter.manufacturer} {selectedScooter.model} 

            </h1> 

            <p style={styles.muted}> 

              Baujahr: {selectedScooter.construction_year || "Nicht angegeben"} 

              {" · "} 

              Aktiv: <strong>{user}</strong> 

            </p> 

          </div> 

  

          <button style={styles.smallButton} onClick={returnToScooters}> 

            Roller wechseln 

          </button> 

        </div> 

  

        <div style={styles.card}> 

          <p style={styles.muted}>Gesamtfortschritt</p> 

          <div style={styles.progressNumber}>{progress}%</div> 

  

          <div style={styles.progressBackground}> 

            <div 

              style={{ 

                ...styles.progressBar, 

                width: `${progress}%` 

              }} 

            /> 

          </div> 

  

          <p style={styles.small}> 

            {completed} von {tasks.length} Arbeiten erledigt 

          </p> 

        </div> 

  

        <h2>Neue Arbeit</h2> 

  

        <div style={styles.card}> 

          <input 

            style={styles.input} 

            value={newTask} 

            onChange={(e) => setNewTask(e.target.value)} 

            placeholder="Was muss am Roller gemacht werden?" 

          /> 

  

          <select 

            style={styles.input} 

            value={assignedTo} 

            onChange={(e) => setAssignedTo(e.target.value)} 

          > 

            <option value="Gemeinsam">Gemeinsam</option> 

            <option value="Marcus">Marcus</option> 

            <option value="Timo">Timo</option> 

          </select> 

  

          <button style={styles.primaryButton} onClick={addTask}> 

            + Hinzufügen 

          </button> 

        </div> 

  

        {error && <div style={styles.error}>{error}</div>} 

  

        <h2>Arbeiten an diesem Roller</h2> 

  

        <div style={styles.taskList}> 

          {tasks.map((task) => ( 

            <button 

              key={task.id} 

              style={styles.task} 

              onClick={() => changeStatus(task)} 

            > 

              <div> 

                <strong 

                  style={{ 

                    textDecoration: 

                      task.status === "done" ? "line-through" : "none" 

                  }} 

                > 

                  {task.title} 

                </strong> 

  

                <div style={styles.small}> 

                  Zuständig: {task.assigned_to} 

                  {" · "} 

                  erstellt von {task.created_by} 

                </div> 

              </div> 

  

              <span style={styles.status}> 

                {task.status === "open" 

                  ? "Offen" 

                  : task.status === "in_progress" 

                  ? "In Arbeit" 

                  : "✓ Erledigt"} 

              </span> 

            </button> 

          ))} 

        </div> 

  

        <p style={styles.smallCenter}> 

          Auf eine Arbeit tippen: Offen → In Arbeit → Erledigt 

        </p> 

      </div> 

    </div> 

  ); 

} 

  

const styles = { 

  page: { 

    minHeight: "100vh", 

    background: "#0b1018", 

    color: "white", 

    padding: "24px 16px", 

    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' 

  }, 

  container: { 

    maxWidth: 600, 

    margin: "0 auto" 

  }, 

  selectionCard: { 

    maxWidth: 520, 

    margin: "80px auto 0", 

    background: "#151c27", 

    border: "1px solid #293548", 

    borderRadius: 24, 

    padding: 24 

  }, 

  card: { 

    background: "#151c27", 

    border: "1px solid #293548", 

    borderRadius: 24, 

    padding: 20, 

    marginBottom: 24 

  }, 

  emptyCard: { 

    background: "#151c27", 

    border: "1px dashed #3b4a60", 

    borderRadius: 20, 

    padding: 24, 

    marginBottom: 20, 

    textAlign: "center" 

  }, 

  logo: { fontSize: 36 }, 

  largeIcon: { fontSize: 44 }, 

  orange: { 

    color: "#f97316", 

    fontSize: 12, 

    fontWeight: 800, 

    letterSpacing: 2 

  }, 

  title: { margin: 0 }, 

  muted: { color: "#94a3b8" }, 

  small: { 

    color: "#94a3b8", 

    fontSize: 12, 

    marginTop: 8 

  }, 

  smallCenter: { 

    color: "#94a3b8", 

    fontSize: 12, 

    textAlign: "center", 

    marginTop: 20 

  }, 

  label: { 

    display: "block", 

    color: "#cbd5e1", 

    fontSize: 13, 

    fontWeight: 600, 

    marginBottom: 6 

  }, 

  primaryButton: { 

    width: "100%", 

    border: 0, 

    borderRadius: 14, 

    padding: 14, 

    marginTop: 10, 

    background: "#f97316", 

    color: "#111827", 

    fontWeight: 700, 

    fontSize: 16, 

    cursor: "pointer" 

  }, 

  secondaryButton: { 

    width: "100%", 

    border: "1px solid #293548", 

    borderRadius: 14, 

    padding: 14, 

    marginTop: 10, 

    background: "#1d2735", 

    color: "white", 

    fontWeight: 700, 

    cursor: "pointer" 

  }, 

  smallButton: { 

    border: "1px solid #293548", 

    borderRadius: 12, 

    padding: "10px 12px", 

    background: "#151c27", 

    color: "white", 

    cursor: "pointer" 

  }, 

  header: { 

    display: "flex", 

    justifyContent: "space-between", 

    alignItems: "flex-start", 

    gap: 16, 

    marginBottom: 24 

  }, 

  input: { 

    display: "block", 

    width: "100%", 

    boxSizing: "border-box", 

    marginBottom: 14, 

    padding: 14, 

    border: "1px solid #293548", 

    borderRadius: 14, 

    background: "#1d2735", 

    color: "white", 

    fontSize: 16 

  }, 

  scooterList: { 

    display: "grid", 

    gap: 12, 

    marginBottom: 20 

  }, 

  scooterCard: { 

    width: "100%", 

    display: "flex", 

    alignItems: "center", 

    gap: 14, 

    padding: 18, 

    textAlign: "left", 

    border: "1px solid #293548", 

    borderRadius: 18, 

    background: "#151c27", 

    color: "white", 

    cursor: "pointer" 

  }, 

  scooterIcon: { fontSize: 34 }, 

  scooterInformation: { flex: 1 }, 

  scooterTitle: { fontSize: 18 }, 

  arrow: { 

    color: "#f97316", 

    fontSize: 32 

  }, 

  progressNumber: { 

    fontSize: 40, 

    fontWeight: 800 

  }, 

  progressBackground: { 

    height: 9, 

    background: "#1d2735", 

    borderRadius: 99, 

    overflow: "hidden" 

  }, 

  progressBar: { 

    height: "100%", 

    background: "#f97316" 

  }, 

  taskList: { 

    display: "grid", 

    gap: 10 

  }, 

  task: { 

    width: "100%", 

    display: "flex", 

    justifyContent: "space-between", 

    alignItems: "center", 

    gap: 12, 

    padding: 16, 

    textAlign: "left", 

    border: "1px solid #293548", 

    borderRadius: 16, 

    background: "#151c27", 

    color: "white", 

    cursor: "pointer" 

  }, 

  status: { 

    color: "#f97316", 

    fontSize: 13, 

    fontWeight: 700 

  }, 

  error: { 

    background: "#451a1a", 

    border: "1px solid #7f1d1d", 

    color: "#fecaca", 

    borderRadius: 14, 

    padding: 14, 

    marginBottom: 20 

  } 

};
