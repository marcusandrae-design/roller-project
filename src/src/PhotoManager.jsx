import React, { useEffect, useState } from "react";
 
const labels = {
  de: {
    photos: "Fotos",
    upload: "Foto hochladen",
    photoType: "Fotoart",
    purchase: "Ankauf",
    repair: "Reparatur",
    finished: "Fertiger Roller",
    sale: "Verkauf",
    task: "Aufgabe",
    selectTask: "Aufgabe auswählen",
    caption: "Beschreibung",
    captionHint: "z. B. Zustand beim Kauf",
    choosePhoto: "Foto auswählen oder aufnehmen",
    uploading: "Wird hochgeladen ...",
    cover: "Titelbild",
    makeCover: "Als Titelbild",
    delete: "Löschen",
    noPhotos: "Noch keine Fotos vorhanden",
    fileTooLarge: "Das Foto darf maximal 8 MB groß sein.",
    wrongType: "Bitte ein Bild auswählen.",
    taskRequired: "Bitte eine Aufgabe auswählen.",
    uploadFailed: "Foto konnte nicht hochgeladen werden."
  },
  en: {
    photos: "Photos",
    upload: "Upload Photo",
    photoType: "Photo Type",
    purchase: "Purchase",
    repair: "Repair",
    finished: "Finished Scooter",
    sale: "Sale",
    task: "Task",
    selectTask: "Select a task",
    caption: "Description",
    captionHint: "e.g., condition at purchase",
    choosePhoto: "Choose or take a photo",
    uploading: "Uploading ...",
    cover: "Cover Photo",
    makeCover: "Set as Cover",
    delete: "Delete",
    noPhotos: "No photos yet",
    fileTooLarge: "The photo must be 8 MB or smaller.",
    wrongType: "Please select an image.",
    taskRequired: "Please select a task.",
    uploadFailed: "The photo could not be uploaded."
  },
  fr: {
    photos: "Photos",
    upload: "Ajouter une photo",
    photoType: "Type de photo",
    purchase: "Achat",
    repair: "Réparation",
    finished: "Scooter terminé",
    sale: "Vente",
    task: "Tâche",
    selectTask: "Sélectionner une tâche",
    caption: "Description",
    captionHint: "p. ex. état lors de l'achat",
    choosePhoto: "Choisir ou prendre une photo",
    uploading: "Téléchargement ...",
    cover: "Photo principale",
    makeCover: "Définir comme photo principale",
    delete: "Supprimer",
    noPhotos: "Aucune photo",
    fileTooLarge: "La photo ne doit pas dépasser 8 Mo.",
    wrongType: "Merci de sélectionner une image.",
    taskRequired: "Merci de sélectionner une tâche.",
    uploadFailed: "Impossible d'ajouter la photo."
  }
};
 
export default function PhotoManager({
  supabase,
  scooter,
  tasks,
  user,
  language,
  onCoverChanged
}) {
  const tr = labels[language] || labels.de;
  const [photos, setPhotos] = useState([]);
  const [photoType, setPhotoType] = useState("repair");
  const [taskId, setTaskId] = useState("");
  const [caption, setCaption] = useState("");
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
 
  async function loadPhotos() {
    const { data, error } = await supabase
      .from("scooter_photos")
      .select("*")
      .eq("scooter_id", scooter.id)
      .order("created_at", { ascending: false });
 
    if (error) {
      setError(error.message);
      return;
    }
 
    setPhotos(data || []);
  }
 
  useEffect(() => {
    loadPhotos();
  }, [scooter.id]);
 
  function safeFileName(name) {
    return name.toLowerCase().replace(/[^a-z0-9._-]/g, "-");
  }
 
  async function uploadPhoto() {
    setError("");
 
    if (!file || !file.type.startsWith("image/")) {
      setError(tr.wrongType);
      return;
    }
 
    if (file.size > 8 * 1024 * 1024) {
      setError(tr.fileTooLarge);
      return;
    }
 
    if (photoType === "task" && !taskId) {
      setError(tr.taskRequired);
      return;
    }
 
    setBusy(true);
 
    const path = `${user}/${scooter.id}/${Date.now()}-${safeFileName(file.name)}`;
 
    const { error: storageError } = await supabase.storage
      .from("scooter-photos")
      .upload(path, file, {
        cacheControl: "3600",
        upsert: false
      });
 
    if (storageError) {
      setBusy(false);
      setError(storageError.message);
      return;
    }
 
    const { data: urlData } = supabase.storage
      .from("scooter-photos")
      .getPublicUrl(path);
 
    const firstPhoto = photos.length === 0;
 
    const { error: dbError } = await supabase
      .from("scooter_photos")
      .insert({
        scooter_id: scooter.id,
        task_id: photoType === "task" ? taskId : null,
        photo_type: photoType,
        caption: caption.trim() || null,
        storage_path: path,
        public_url: urlData.publicUrl,
        is_cover: firstPhoto,
        uploaded_by: user
      });
 
    if (dbError) {
      await supabase.storage.from("scooter-photos").remove([path]);
      setBusy(false);
      setError(dbError.message || tr.uploadFailed);
      return;
    }
 
    setFile(null);
    setCaption("");
    setTaskId("");
    setBusy(false);
 
    await loadPhotos();
 
    if (firstPhoto && onCoverChanged) {
      await onCoverChanged();
    }
  }
 
  async function makeCover(photo) {
    setError("");
 
    const { error: clearError } = await supabase
      .from("scooter_photos")
      .update({ is_cover: false })
      .eq("scooter_id", scooter.id);
 
    if (clearError) {
      setError(clearError.message);
      return;
    }
 
    const { error } = await supabase
      .from("scooter_photos")
      .update({ is_cover: true })
      .eq("id", photo.id);
 
    if (error) {
      setError(error.message);
      return;
    }
 
    await loadPhotos();
 
    if (onCoverChanged) {
      await onCoverChanged();
    }
  }
 
  async function deletePhoto(photo) {
    if (!window.confirm(`${tr.delete}?`)) {
      return;
    }
 
    setError("");
 
    const { error: storageError } = await supabase.storage
      .from("scooter-photos")
      .remove([photo.storage_path]);
 
    if (storageError) {
      setError(storageError.message);
      return;
    }
 
    const { error } = await supabase
      .from("scooter_photos")
      .delete()
      .eq("id", photo.id);
 
    if (error) {
      setError(error.message);
      return;
    }
 
    await loadPhotos();
 
    if (photo.is_cover && onCoverChanged) {
      await onCoverChanged();
    }
  }
 
  return (
    <section style={styles.section}>
      <h2>{tr.photos}</h2>
 
      {error && <div style={styles.error}>{error}</div>}
 
      <div style={styles.form}>
        <label style={styles.label}>{tr.photoType}</label>
        <select
          style={styles.input}
          value={photoType}
          onChange={(e) => setPhotoType(e.target.value)}
        >
          <option value="purchase">{tr.purchase}</option>
          <option value="repair">{tr.repair}</option>
          <option value="finished">{tr.finished}</option>
          <option value="sale">{tr.sale}</option>
          <option value="task">{tr.task}</option>
        </select>
 
        {photoType === "task" && (
          <select
            style={styles.input}
            value={taskId}
            onChange={(e) => setTaskId(e.target.value)}
          >
            <option value="">{tr.selectTask}</option>
            {tasks.map((task) => (
              <option key={task.id} value={task.id}>
                {task.title}
              </option>
            ))}
          </select>
        )}
 
        <label style={styles.label}>{tr.caption}</label>
        <input
          style={styles.input}
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder={tr.captionHint}
        />
 
        <label style={styles.fileButton}>
          📷 {file ? file.name : tr.choosePhoto}
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            style={{ display: "none" }}
          />
        </label>
 
        <button
          style={styles.uploadButton}
          onClick={uploadPhoto}
          disabled={busy || !file}
        >
          {busy ? tr.uploading : tr.upload}
        </button>
      </div>
 
      {photos.length === 0 ? (
        <div style={styles.empty}>{tr.noPhotos}</div>
      ) : (
        <div style={styles.grid}>
          {photos.map((photo) => (
            <article key={photo.id} style={styles.photoCard}>
              <img
                src={photo.public_url}
                alt={photo.caption || tr.photos}
                style={styles.image}
              />
 
              <div style={styles.meta}>
                <strong>{tr[photo.photo_type] || photo.photo_type}</strong>
 
                {photo.is_cover && (
                  <span style={styles.cover}>★ {tr.cover}</span>
                )}
 
                {photo.caption && (
                  <div style={styles.caption}>{photo.caption}</div>
                )}
 
                <div style={styles.actions}>
                  {!photo.is_cover && (
                    <button
                      style={styles.secondary}
                      onClick={() => makeCover(photo)}
                    >
                      {tr.makeCover}
                    </button>
                  )}
 
                  <button
                    style={styles.delete}
                    onClick={() => deletePhoto(photo)}
                  >
                    {tr.delete}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
 
const styles = {
  section: {
    marginTop: 28
  },
  form: {
    background: "#151c27",
    border: "1px solid #293548",
    borderRadius: 24,
    padding: 20,
    marginBottom: 18
  },
  label: {
    display: "block",
    color: "#cbd5e1",
    fontSize: 13,
    fontWeight: 600,
    marginBottom: 6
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
  fileButton: {
    display: "block",
    padding: 14,
    border: "1px dashed #64748b",
    borderRadius: 14,
    background: "#1d2735",
    cursor: "pointer",
    marginBottom: 10
  },
  uploadButton: {
    width: "100%",
    border: 0,
    borderRadius: 14,
    padding: 14,
    background: "#f97316",
    color: "#111827",
    fontWeight: 800,
    cursor: "pointer"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
    gap: 12
  },
  photoCard: {
    background: "#151c27",
    border: "1px solid #293548",
    borderRadius: 18,
    overflow: "hidden"
  },
  image: {
    width: "100%",
    height: 190,
    objectFit: "cover",
    display: "block"
  },
  meta: {
    padding: 12
  },
  cover: {
    display: "inline-block",
    marginLeft: 8,
    color: "#f97316",
    fontSize: 12
  },
  caption: {
    color: "#cbd5e1",
    marginTop: 8
  },
  actions: {
    display: "flex",
    gap: 8,
    marginTop: 12
  },
  secondary: {
    flex: 1,
    border: "1px solid #293548",
    borderRadius: 10,
    padding: 8,
    background: "#1d2735",
    color: "white",
    cursor: "pointer"
  },
  delete: {
    border: 0,
    borderRadius: 10,
    padding: 8,
    background: "#451a1a",
    color: "#fecaca",
    cursor: "pointer"
  },
  empty: {
    background: "#151c27",
    border: "1px dashed #3b4a60",
    borderRadius: 18,
    padding: 22,
    color: "#94a3b8",
    textAlign: "center"
  },
  error: {
    background: "#451a1a",
    border: "1px solid #7f1d1d",
    color: "#fecaca",
    borderRadius: 14,
    padding: 12,
    marginBottom: 14
  }
};
