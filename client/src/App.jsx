
import { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import axios from "axios";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import AddStudent from "./pages/AddStudent";
import EditStudent from "./pages/EditStudent";
import StudentDetails from "./pages/StudentDetails";

const API_URL = "http://localhost:5000/api/students";

function AppContent() {
  const [students, setStudents] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch students from MySQL through Express API
  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(API_URL);

      setStudents(response.data.students);

    } catch (err) {
      console.error("Student Fetch Error:", err);

      setError(
        "Unable to fetch student data. Please check your backend server."
      );

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Temporary frontend handlers.
  // Database CRUD integration will be done later.

  const addStudent = student => {
    setStudents(prev => [
      ...prev,
      { ...student, id: Date.now() }
    ]);
  };

  const updateStudent = (id, updatedStudent) => {
    setStudents(prev =>
      prev.map(student =>
        student.id === Number(id)
          ? { ...student, ...updatedStudent }
          : student
      )
    );
  };

  const deleteStudent = id => {
    if (
      window.confirm(
        "Are you sure you want to delete this student?"
      )
    ) {
      setStudents(prev =>
        prev.filter(student => student.id !== Number(id))
      );
    }
  };

  return (
    <div className="app-layout">

      <Sidebar
        open={sidebarOpen}
        closeSidebar={() => setSidebarOpen(false)}
      />

      <div className="main-area">

        <Header
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main>

          {loading ? (
            <div className="page-content">
              <h2>Loading Students...</h2>
              <p>Please wait while we fetch data from MySQL.</p>
            </div>
          ) : error ? (
            <div className="page-content">
              <h2>Something went wrong</h2>
              <p>{error}</p>
              <button onClick={fetchStudents}>
                Try Again
              </button>
            </div>
          ) : (
            <Routes>

              <Route
                path="/"
                element={
                  <Dashboard students={students} />
                }
              />

              <Route
                path="/students"
                element={
                  <Students
                    students={students}
                    onDelete={deleteStudent}
                  />
                }
              />

              <Route
                path="/students/add"
                element={
                  <AddStudent onAdd={addStudent} />
                }
              />

              <Route
                path="/students/:id"
                element={
                  <StudentDetails students={students} />
                }
              />

              <Route
                path="/students/edit/:id"
                element={
                  <EditStudent
                    students={students}
                    onUpdate={updateStudent}
                  />
                }
              />

              <Route
                path="*"
                element={
                  <div className="page-content">
                    <h2>404 - Page Not Found</h2>
                  </div>
                }
              />

            </Routes>
          )}

        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
