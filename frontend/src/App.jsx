
import { useState } from "react";
import "./App.css";

const API_URL = "http://127.0.0.1:8000";

const emptyStudent = {
  gender: "",
  math_score: "",
  reading_score: "",
  writing_score: ""
};

function App() {

  // Which section should be displayed?
  const [activeView, setActiveView] = useState("");

  // Store all students
  const [students, setStudents] = useState([]);

  // Store form information
  const [formData, setFormData] = useState(emptyStudent);

  // Store student ID for update and delete
  const [studentId, setStudentId] = useState("");

  // Store messages
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  // Handle input changes
  function handleChange(event) {

    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }


  // GET: Display all students
  async function getStudents() {

    setLoading(true);
    setError("");
    setMessage("");

    try {

      const response = await fetch(`${API_URL}/get_all_students`);

      if (!response.ok) {
        throw new Error("Unable to get students");
      }

      const data = await response.json();

      setStudents(data);
      setActiveView("show");

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }
  }


  // POST: Create a new student
  async function addStudent(event) {

    event.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");

    const newStudent = {
      gender: formData.gender,
      math_score: Number(formData.math_score),
      reading_score: Number(formData.reading_score),
      writing_score: Number(formData.writing_score)
    };

    try {

      const response = await fetch(`${API_URL}/add_new_student`, {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(newStudent)

      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Unable to add student");
      }

      setMessage("Student added successfully!");

      setFormData(emptyStudent);

      await getStudents();

      setMessage("Student added successfully!");

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }
  }


  // Find existing student before updating
  async function loadStudentForUpdate() {

    setLoading(true);
    setError("");
    setMessage("");

    try {

      const response = await fetch(`${API_URL}/get_all_students`);

      const data = await response.json();

      if (!response.ok) {
        throw new Error("Unable to get students");
      }

      const student = data.find(
        (item) => item.id === Number(studentId)
      );

      if (!student) {
        throw new Error("Student not found");
      }

      setFormData({
        gender: student.gender,
        math_score: student.math_score,
        reading_score: student.reading_score,
        writing_score: student.writing_score
      });

      setMessage("Student found. You can now update the information.");

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }
  }


  // PUT: Update existing student
  async function updateStudent(event) {

    event.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");

    const updatedStudent = {
      gender: formData.gender,
      math_score: Number(formData.math_score),
      reading_score: Number(formData.reading_score),
      writing_score: Number(formData.writing_score)
    };

    try {

      const response = await fetch(
        `${API_URL}/update_students/${studentId}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify(updatedStudent)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Unable to update student");
      }

      setMessage("Student updated successfully!");

      setFormData(emptyStudent);
      setStudentId("");

      await getStudents();

      setMessage("Student updated successfully!");

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }
  }


  // DELETE: Remove student using ID
  async function deleteStudent(event) {

    event.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");

    try {

      const response = await fetch(
        `${API_URL}/delete_students/${studentId}`,
        {
          method: "DELETE"
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Unable to delete student");
      }

      setMessage("Student deleted successfully!");

      setStudentId("");

      await getStudents();

      setMessage("Student deleted successfully!");

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }
  }


  // Reset messages and form
  function openSection(section) {

    setActiveView(section);
    setMessage("");
    setError("");
    setFormData(emptyStudent);
    setStudentId("");

  }


  return (

    <div className="container">

      <h1>Student Management System</h1>

      <p className="subtitle">
        Manage Students Using CRUD Operations
      </p>


      {/* CRUD BUTTONS */}

      <div className="button-group">

        <button
          className="create-btn"
          onClick={() => openSection("create")}
        >
          Create Student
        </button>

        <button
          className="show-btn"
          onClick={getStudents}
        >
          Show Students
        </button>

        <button
          className="update-btn"
          onClick={() => openSection("update")}
        >
          Update Student
        </button>

        <button
          className="delete-btn"
          onClick={() => openSection("delete")}
        >
          Delete Student
        </button>

      </div>


      {/* MESSAGES */}

      {message && <p className="success">{message}</p>}

      {error && <p className="error">{error}</p>}


      {loading && <p className="loading">Please wait...</p>}


      {/* CREATE FORM */}

      {activeView === "create" && (

        <div className="form-container">

          <h2>Create New Student</h2>

          <form onSubmit={addStudent}>

            <label>Gender</label>

            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>


            <label>Math Score</label>

            <input
              type="number"
              name="math_score"
              placeholder="Enter math score"
              min="0"
              max="100"
              value={formData.math_score}
              onChange={handleChange}
              required
            />


            <label>Reading Score</label>

            <input
              type="number"
              name="reading_score"
              placeholder="Enter reading score"
              min="0"
              max="100"
              value={formData.reading_score}
              onChange={handleChange}
              required
            />


            <label>Writing Score</label>

            <input
              type="number"
              name="writing_score"
              placeholder="Enter writing score"
              min="0"
              max="100"
              value={formData.writing_score}
              onChange={handleChange}
              required
            />


            <button type="submit" disabled={loading}>
              Add Student
            </button>

          </form>

        </div>

      )}


      {/* UPDATE FORM */}

      {activeView === "update" && (

        <div className="form-container">

          <h2>Update Student</h2>

          <label>Enter Student ID</label>

          <input
            type="number"
            placeholder="Enter student ID"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            min="1"
          />

          <button
            type="button"
            onClick={loadStudentForUpdate}
            disabled={loading || !studentId}
          >
            Load Student
          </button>


          <form onSubmit={updateStudent}>

            <label>Gender</label>

            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>


            <label>Math Score</label>

            <input
              type="number"
              name="math_score"
              min="0"
              max="100"
              value={formData.math_score}
              onChange={handleChange}
              required
            />


            <label>Reading Score</label>

            <input
              type="number"
              name="reading_score"
              min="0"
              max="100"
              value={formData.reading_score}
              onChange={handleChange}
              required
            />


            <label>Writing Score</label>

            <input
              type="number"
              name="writing_score"
              min="0"
              max="100"
              value={formData.writing_score}
              onChange={handleChange}
              required
            />


            <button type="submit" disabled={loading || !formData.gender}>
              Update Student
            </button>

          </form>

        </div>

      )}


      {/* DELETE FORM */}

      {activeView === "delete" && (

        <div className="form-container">

          <h2>Delete Student</h2>

          <form onSubmit={deleteStudent}>

            <label>Enter Student ID</label>

            <input
              type="number"
              placeholder="Enter student ID"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              min="1"
              required
            />

            <button
              type="submit"
              className="delete-btn"
              disabled={loading}
            >
              Delete Student
            </button>

          </form>

        </div>

      )}


      {/* SHOW STUDENTS */}

      {activeView === "show" && (

        <div className="table-container">

          <h2>All Students</h2>

          <p>Total Students: {students.length}</p>

          <table>

            <thead>

              <tr>
                <th>ID</th>
                <th>Gender</th>
                <th>Math</th>
                <th>Reading</th>
                <th>Writing</th>
              </tr>

            </thead>

            <tbody>

              {students.map((student) => (

                <tr key={student.id}>

                  <td>{student.id}</td>
                  <td>{student.gender}</td>
                  <td>{student.math_score}</td>
                  <td>{student.reading_score}</td>
                  <td>{student.writing_score}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </div>

  );

}

export default App;
