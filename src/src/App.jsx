import React, { useState, useEffect } from "react";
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
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [assignedTo, setAssignedTo] = useState("Gemeinsam");
  const [error, setError] = useState("");

  async function loadTasks() {
    const { data, error } = await supabase
      .from("tasks")
      .select("*")
      .eq("project_id", PROJECT_ID)
      .order("created_at", { ascending: true });

    if (error) {
      setError(error.message);
      return;
    }

    setTasks(data || []);
  }

  useEffect(() => {
    loadTasks();
  }, []);

  function chooseUser(name) {
    localStorage.setItem("roller_user", name);
    setUser(name);
  }

  function changeUser() {
    localStorage.removeItem("roller_user");
    setUser("");
  }

  async function addTask() {
    if (!newTask.trim()) return;

    const { error } = await supabase.from("tasks").insert({
      project_id: PROJECT_ID,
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
    await loadTasks();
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

    await loadTasks();
  }

  if (!user) {
    return (
      <div style={styles.page}>
        <div style={styles.card}>
          <div style={styles.logo}>🔧</div>

          <p style={styles.orange}>ROLLER PROJECT</p>

          <h1>Wer arbeitet gerade?</h1>

          <p style={styles.muted}>
            Wähle den Benutzer dieses Geräts.
          </p>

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

          <p style={styles.small}>
            Kein Login erforderlich
          </p>
        </div>
      </div>
    );
  }

  const completed = tasks.filter(
    (task) => task.status === "done"
  ).length;

  const progress =
    tasks.length > 0
      ? Math.round((completed / tasks.length) * 100)
      : 0;

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <div>
            <p style={styles.orange}>GEMEINSAMES PROJEKT</p>
            <h1 style={{ margin: 0 }}>Timos Roller Project</h1>
            <p style={styles.muted}>
              Aktiv: <strong>{user}</strong>
            </p>
          </div>

          <button
            style={styles.smallButton}
            onClick={changeUser}
          >
            Wechseln
          </button>
        </div>

        <div style={styles.card}>
          <p style={styles.muted}>Gesamtfortschritt</p>

          <div style={styles.progressNumber}>
            {progress}%
          </div>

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

          <button
            style={styles.primaryButton}
            onClick={addTask}
          >
            + Hinzufügen
          </button>
        </div>

        {error && (
          <div style={styles.error}>
            {error}
          </div>
        )}

        <h2>Gemeinsame Arbeiten</h2>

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
                      task.status === "done"
                        ? "line-through"
                        : "none"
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

              <span>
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
          Auf eine Arbeit tippen:
          Offen → In Arbeit → Erledigt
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
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
  },

  container: {
    maxWidth: 600,
    margin: "0 auto"
  },

  card: {
    background: "#151c27",
    border: "1px solid #293548",
    borderRadius: 24,
    padding: 20,
    marginBottom: 24
  },

  logo: {
    fontSize: 36
  },

  orange: {
    color: "#f97316",
    fontSize: 12,
    fontWeight: 800,
    letterSpacing: 2
  },

  muted: {
    color: "#94a3b8"
  },

  small: {
    color: "#94a3b8",
    fontSize: 12,
    marginTop: 8
  },

  smallCenter: {
    color: "#94a3b8",
    fontSize: 12,
    textAlign: "center"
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
    gap: 16,
    marginBottom: 24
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

  input: {
    display: "block",
    width: "100%",
    boxSizing: "border-box",
    marginBottom: 10,
    padding: 14,
    border: "1px solid #293548",
    borderRadius: 14,
    background: "#1d2735",
    color: "white",
    fontSize: 16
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

  error: {
    background: "#451a1a",
    border: "1px solid #7f1d1d",
    color: "#fecaca",
    borderRadius: 14,
    padding: 14,
    marginBottom: 20
  }
};
