
import { useEffect, useState } from "react";
import {
  addStudent,
  deleteStudent,
  getStudents,
  updateStudent
} from "./api.js";

const emptyForm = {
  rollNo: "",
  name: "",
  age: "",
  branch: ""
};

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);

  async function refresh() {
    setLoading(true);
    try {
      setStudents(await getStudents());
      setMessage("");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  function change(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  }

  async function submit(event) {
    event.preventDefault();

    const student = {
      ...form,
      age: Number(form.age)
    };

    try {
      if (editingId) {
        await updateStudent(editingId, student);
        setMessage("Student updated successfully");
      } else {
        await addStudent(student);
        setMessage("Student added successfully");
      }

      setForm(emptyForm);
      setEditingId(null);
      await refresh();
    } catch (error) {
      setMessage(error.message);
    }
  }

  function editStudent(student) {
    setForm({
      rollNo: student.rollNo,
      name: student.name,
      age: String(student.age),
      branch: student.branch
    });

    setEditingId(student._id);
    setMessage("Editing student...");
  }

  function cancelEdit() {
    setForm(emptyForm);
    setEditingId(null);
    setMessage("");
  }

  async function remove(id) {
    try {
      await deleteStudent(id);
      setMessage("Student deleted successfully");
      await refresh();
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <main className="container">
      <h1>Student Management System</h1>
      <p className="subtitle">
        FSD Workshop-I · MERN Application
      </p>

      <form onSubmit={submit} className="student-form">
        <input
          name="rollNo"
          placeholder="Roll number"
          value={form.rollNo}
          onChange={change}
          required
        />

        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={change}
          required
        />

        <input
          name="age"
          type="number"
          min="0"
          placeholder="Age"
          value={form.age}
          onChange={change}
          required
        />

        <input
          name="branch"
          placeholder="Branch"
          value={form.branch}
          onChange={change}
          required
        />

        <button type="submit">
          {editingId ? "Update Student" : "Add Student"}
        </button>

        {editingId && (
          <button type="button" onClick={cancelEdit}>
            Cancel
          </button>
        )}
      </form>

      {message && (
        <p className="message" role="status">
          {message}
        </p>
      )}

      <section>
        <h2>Students</h2>

        {loading ? (
          <p>Loading...</p>
        ) : students.length === 0 ? (
          <p>No students found. Add the first record.</p>
        ) : (
          <ul className="student-list">
            {students.map(student => (
              <li key={student._id}>
                <span>
                  <strong>{student.rollNo}</strong> — {student.name} —
                  {` ${student.age} — ${student.branch}`}
                </span>

                <div>
                  <button
                    type="button"
                    onClick={() => editStudent(student)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="delete"
                    onClick={() => remove(student._id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
