import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddHabitForm({ habitData }) {
  const { habits, addHabit, deleteHabit, editHabit } = habitData;
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [frequency, setFrequency] = useState("");
  const [touched, setTouched] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [successMsg, setSuccessMsg] = useState("");

  const errors = {
    name: name.trim() === "" ? "Habit name is required." : "",
    category: category === "" ? "Please select a category." : "",
    frequency: frequency === "" ? "Please select a frequency." : "",
  };

  const isValid = !errors.name && !errors.category && !errors.frequency;

  function markTouched(field) {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }

  function resetForm() {
    setName("");
    setCategory("");
    setFrequency("");
    setTouched({});
    setEditingId(null);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!isValid) return;

    if (editingId) {
      editHabit(editingId, { name, category, frequency });
      setSuccessMsg("Habit updated!");
    } else {
      addHabit({ name, category, frequency });
      setSuccessMsg("Habit added successfully!");
    }

    resetForm();
    setTimeout(() => {
      setSuccessMsg("");
      navigate("/dashboard");
    }, 1000);
  }

  function startEdit(habit) {
    setEditingId(habit.id);
    setName(habit.name);
    setCategory(habit.category);
    setFrequency(habit.frequency);
    setTouched({});
  }

  return (
    <div className="add-habit-page">
      <h1>{editingId ? "Edit Habit" : "Add a New Habit"}</h1>

      {successMsg && <p className="success-msg">{successMsg}</p>}

      <form onSubmit={handleSubmit} className="habit-form">
        <div className="form-group">
          <label>Habit Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={() => markTouched("name")}
          />
          {touched.name && errors.name && (
            <span className="error">{errors.name}</span>
          )}
        </div>

        <div className="form-group">
          <label>Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            onBlur={() => markTouched("category")}
          >
            <option value="">Select category</option>
            <option value="Health">Health</option>
            <option value="Productivity">Productivity</option>
            <option value="Custom">Custom</option>
          </select>
          {touched.category && errors.category && (
            <span className="error">{errors.category}</span>
          )}
        </div>

        <div className="form-group">
          <label>Frequency</label>
          <select
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
            onBlur={() => markTouched("frequency")}
          >
            <option value="">Select frequency</option>
            <option value="Daily">Daily</option>
            <option value="Weekly">Weekly</option>
            <option value="Custom">Custom</option>
          </select>
          {touched.frequency && errors.frequency && (
            <span className="error">{errors.frequency}</span>
          )}
        </div>

        <button type="submit" disabled={!isValid}>
          {editingId ? "Update Habit" : "Add Habit"}
        </button>
        {editingId && (
          <button type="button" onClick={resetForm}>
            Cancel
          </button>
        )}
      </form>

      <h2>Your Habits</h2>
      <ul className="habit-list">
        {habits.map((h) => (
          <li key={h.id}>
            <strong>{h.name}</strong> — {h.category} — {h.frequency}
            <button onClick={() => startEdit(h)}>Edit</button>
            <button onClick={() => deleteHabit(h.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AddHabitForm;