
import { Link } from "react-router-dom";
import {
  Search,
  Eye,
  Pencil,
  Trash2,
  Plus,
  Download,
  FileSpreadsheet,
  FileText
} from "lucide-react";
import { useState } from "react";
import * as XLSX from "xlsx";

function Students({ students, onDelete }) {
  const [search, setSearch] = useState("");

  const filteredStudents = students.filter(student =>
    [
      student.name,
      student.email,
      student.department
    ].some(value =>
      String(value || "")
        .toLowerCase()
        .includes(search.toLowerCase())
    )
  );

  // Prepare export data
  const exportData = filteredStudents.map((student, index) => ({
    "S.No": index + 1,
    "Student ID": `STU-${String(student.id).padStart(3, "0")}`,
    "Name": student.name,
    "Email": student.email,
    "Phone": student.phone,
    "Department": student.department,
    "Year": `Year ${student.year}`,
    "Gender": student.gender,
    "Address": student.address
  }));

  // Export Excel
  const exportExcel = () => {
    if (exportData.length === 0) {
      alert("No student data available to export.");
      return;
    }

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Students"
    );

    XLSX.writeFile(workbook, "Student_Management_Data.xlsx");
  };

  // Export CSV
  const exportCSV = () => {
    if (exportData.length === 0) {
      alert("No student data available to export.");
      return;
    }

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const csv = XLSX.utils.sheet_to_csv(worksheet);

    const blob = new Blob(
      ["\uFEFF" + csv],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Student_Management_Data.csv";

    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page-content">

      <div className="page-heading">
        <div>
          <h1>Student Management</h1>
          <p>View and manage all registered students.</p>
        </div>

        <Link to="/students/add" className="primary-btn">
          <Plus size={18} /> Add Student
        </Link>
      </div>

      <div className="content-card">

        <div className="student-toolbar">
          <div>
            <h3>All Students</h3>
            <p>{filteredStudents.length} students found</p>
          </div>

          <div className="search-box">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search by name, email or department..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Export Buttons */}
        <div className="export-toolbar">

          <span className="export-label">
            <Download size={17} />
            Export Student Data:
          </span>

          <button
            className="export-btn excel-btn"
            onClick={exportExcel}
          >
            <FileSpreadsheet size={17} />
            Excel
          </button>

          <button
            className="export-btn csv-btn"
            onClick={exportCSV}
          >
            <FileText size={17} />
            CSV
          </button>

        </div>

        <div className="table-wrapper">
          <table>

            <thead>
              <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Year</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map(student => (
                <tr key={student.id}>

                  <td>
                    STU-{String(student.id).padStart(3, "0")}
                  </td>

                  <td>
                    <div className="student-cell">
                      <div className="student-avatar">
                        {student.name.charAt(0).toUpperCase()}
                      </div>

                      <strong>{student.name}</strong>
                    </div>
                  </td>

                  <td>{student.email}</td>
                  <td>{student.department}</td>

                  <td>
                    <span className="year-badge">
                      Year {student.year}
                    </span>
                  </td>

                  <td>{student.phone}</td>

                  <td>
                    <div className="action-buttons">

                      <Link
                        to={`/students/${student.id}`}
                        className="action-btn view"
                        title="View"
                      >
                        <Eye size={17} />
                      </Link>

                      <Link
                        to={`/students/edit/${student.id}`}
                        className="action-btn edit"
                        title="Edit"
                      >
                        <Pencil size={17} />
                      </Link>

                      <button
                        className="action-btn delete"
                        title="Delete"
                        onClick={() => onDelete(student.id)}
                      >
                        <Trash2 size={17} />
                      </button>

                    </div>
                  </td>

                </tr>
              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="7" className="empty-state">
                    No matching students found.
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

export default Students;
