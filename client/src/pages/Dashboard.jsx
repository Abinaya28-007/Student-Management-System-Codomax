
import {
  Users,
  GraduationCap,
  Building2,
  UserCheck,
  ArrowRight
} from "lucide-react";

import { Link } from "react-router-dom";
import StatCard from "../components/StatCard";

function Dashboard({ students }) {
  const departments = [...new Set(students.map(s => s.department))];

  const currentYearStudents = students.filter(
    s => Number(s.year) === 3
  ).length;

  const stats = [
    {
      title: "Total Students",
      value: students.length,
      icon: Users,
      color: "blue",
      description: "Registered students"
    },
    {
      title: "Departments",
      value: departments.length,
      icon: Building2,
      color: "purple",
      description: "Active departments"
    },
    {
      title: "Third Year",
      value: currentYearStudents,
      icon: GraduationCap,
      color: "orange",
      description: "Year 3 students"
    },
    {
      title: "Female Students",
      value: students.filter(s => s.gender === "Female").length,
      icon: UserCheck,
      color: "green",
      description: "Registered female students"
    }
  ];

  return (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <h1>Dashboard Overview</h1>
          <p>Welcome back! Here's what's happening today.</p>
        </div>

        <Link to="/students/add" className="primary-btn">
          + Add Student
        </Link>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="content-card recent-card">
          <div className="card-heading">
            <div>
              <h3>Recent Students</h3>
              <p>Recently registered students</p>
            </div>

            <Link to="/students" className="view-all">
              View All <ArrowRight size={16} />
            </Link>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Department</th>
                  <th>Year</th>
                  <th>Email</th>
                </tr>
              </thead>

              <tbody>
                {students.slice(0, 5).map(student => (
                  <tr key={student.id}>
                    <td>
                      <div className="student-cell">
                        <div className="student-avatar">
                          {student.name.charAt(0).toUpperCase()}
                        </div>
                        <strong>{student.name}</strong>
                      </div>
                    </td>
                    <td>{student.department}</td>
                    <td>Year {student.year}</td>
                    <td>{student.email}</td>
                  </tr>
                ))}

                {students.length === 0 && (
                  <tr>
                    <td colSpan="4" className="empty-state">
                      No students registered yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="content-card department-card">
          <div className="card-heading">
            <div>
              <h3>Departments</h3>
              <p>Student distribution</p>
            </div>
          </div>

          {departments.length === 0 ? (
            <p className="empty-state">No department data available.</p>
          ) : (
            departments.map(department => {
              const count = students.filter(
                s => s.department === department
              ).length;

              const percentage = students.length
                ? (count / students.length) * 100
                : 0;

              return (
                <div className="department-item" key={department}>
                  <div className="department-info">
                    <span>{department}</span>
                    <strong>{count}</strong>
                  </div>

                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
