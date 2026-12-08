import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState(() => {
    return JSON.parse(localStorage.getItem("students")) || [];
  });

  const [form, setForm] = useState({
    name: "",
    roll: "",
    email: "",
    department: "",
    year: "",
  });

  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.roll.trim() || !form.email.trim() ||
        !form.department || !form.year) {
      alert("Please fill all fields!");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      alert("Enter a valid email address!");
      return;
    }

    if (editId !== null) {
      setStudents(students.map((student) =>
        student.id === editId ? { ...form, id: editId } : student
      ));
      setEditId(null);
    } else {
      if (students.some((student) => student.roll === form.roll.trim())) {
        alert("Roll number already exists!");
        return;
      }

      setStudents([...students, { ...form, id: Date.now(), roll: form.roll.trim() }]);
    }

    setForm({ name: "", roll: "", email: "", department: "", year: "" });
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      roll: student.roll,
      email: student.email,
      department: student.department,
      year: student.year,
    });
    setEditId(student.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      setStudents(students.filter((student) => student.id !== id));
    }
  };

  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.roll} ${student.department}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>StudentHub</h1>
          <p>Student Registration & Management System</p>
        </div>
        <span className="header-badge">ADMIN PANEL</span>
      </header>

      <main className="container">
        <section className="welcome">
          <div>
            <p className="eyebrow">STUDENT PORTAL</p>
            <h2>Manage Your Students</h2>
            <p>Add, update, search and manage student records easily.</p>
          </div>
          <div className="total-card">
            <span>Total Students</span>
            <strong>{students.length}</strong>
          </div>
        </section>

        <section className="form-card">
          <h2>{editId !== null ? "Update Student" : "Register New Student"}</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <label>
                Student Name
                <input name="name" placeholder="Enter full name" value={form.name}
                  onChange={handleChange} required />
              </label>

              <label>
                Roll Number
                <input name="roll" placeholder="Enter roll number" value={form.roll}
                  onChange={handleChange} required />
              </label>

              <label>
                Email Address
                <input name="email" type="email" placeholder="student@email.com"
                  value={form.email} onChange={handleChange} required />
              </label>

              <label>
                Department
                <select name="department" value={form.department}
                  onChange={handleChange} required>
                  <option value="">Select Department</option>
                  <option value="CSE">Computer Science (CSE)</option>
                  <option value="AIML">Artificial Intelligence (AIML)</option>
                  <option value="IT">Information Technology (IT)</option>
                  <option value="ECE">Electronics (ECE)</option>
                  <option value="EEE">Electrical (EEE)</option>
                </select>
              </label>

              <label>
                Academic Year
                <select name="year" value={form.year} onChange={handleChange} required>
                  <option value="">Select Year</option>
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year</option>
                </select>
              </label>
            </div>

            <div className="form-actions">
              <button type="submit" className="primary-btn">
                {editId !== null ? "Save Changes" : "+ Add Student"}
              </button>
              {editId !== null && (
                <button type="button" className="cancel-btn" onClick={() => {
                  setEditId(null);
                  setForm({ name: "", roll: "", email: "", department: "", year: "" });
                }}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="list-card">
          <div className="list-heading">
            <div>
              <h2>Student Records</h2>
              <p>View and manage registered students</p>
            </div>
            <input className="search" placeholder="Search students..."
              value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>

          {filteredStudents.length === 0 ? (
            <div className="empty">
              <h3>No students found</h3>
              <p>Add a student or try another search.</p>
            </div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Roll No.</th>
                    <th>Email</th>
                    <th>Department</th>
                    <th>Year</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((student) => (
                    <tr key={student.id}>
                      <td>{student.name}</td>
                      <td>{student.roll}</td>
                      <td>{student.email}</td>
                      <td><span className="department">{student.department}</span></td>
                      <td>{student.year}</td>
                      <td className="actions">
                        <button className="edit-btn" onClick={() => handleEdit(student)}>Edit</button>
                        <button className="delete-btn" onClick={() => handleDelete(student.id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <footer>StudentHub · Student Management System</footer>
      </main>
    </div>
  );
}

export default App;