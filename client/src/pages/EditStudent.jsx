
import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";

function EditStudent({ students, onUpdate }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const student = students.find(s => String(s.id) === id);

  const [form, setForm] = useState(() => ({
    name: student?.name || "",
    email: student?.email || "",
    phone: student?.phone || "",
    department: student?.department || "",
    year: String(student?.year || 1),
    gender: student?.gender || "",
    address: student?.address || ""
  }));

  const [error, setError] = useState("");

  if (!student) {
    return (
      <div className="page-content">
        <h2>Student not found</h2>
        <Link to="/students" className="primary-btn">
          Back to Students
        </Link>
      </div>
    );
  }

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.department) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (form.phone && !/^[0-9]{10,15}$/.test(form.phone)) {
      setError("Phone number must contain 10 to 15 digits.");
      return;
    }

    onUpdate(student.id, form);
    navigate(`/students/${student.id}`);
  };

  return (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <h1>Edit Student</h1>
          <p>Update student information.</p>
        </div>

        <Link to="/students" className="secondary-btn">
          <ArrowLeft size={17} /> Back
        </Link>
      </div>

      <div className="content-card form-card">
        <div className="form-heading">
          <h3>Update Information</h3>
          <p>Student ID: STU-{String(student.id).padStart(3, "0")}</p>
        </div>

        {error && <div className="form-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            {[
              ["name", "Full Name *", "text"],
              ["email", "Email Address *", "email"],
              ["phone", "Phone Number", "tel"]
            ].map(([name, label, type]) => (
              <div className="form-group" key={name}>
                <label>{label}</label>
                <input
                  type={type}
                  name={name}
                  value={form[name]}
                  onChange={handleChange}
                  required={name !== "phone"}
                />
              </div>
            ))}

            <div className="form-group">
              <label>Department *</label>
              <select name="department" value={form.department} onChange={handleChange}>
                <option value="">Select Department</option>
                <option value="Information Technology">Information Technology</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Electronics and Communication">Electronics and Communication</option>
                <option value="Electrical Engineering">Electrical Engineering</option>
                <option value="Mechanical Engineering">Mechanical Engineering</option>
                <option value="Civil Engineering">Civil Engineering</option>
              </select>
            </div>

            <div className="form-group">
              <label>Academic Year</label>
              <select name="year" value={form.year} onChange={handleChange}>
                <option value="1">First Year</option>
                <option value="2">Second Year</option>
                <option value="3">Third Year</option>
                <option value="4">Fourth Year</option>
              </select>
            </div>

            <div className="form-group">
              <label>Gender</label>
              <select name="gender" value={form.gender} onChange={handleChange}>
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group full-width">
              <label>Address</label>
              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                rows="4"
              />
            </div>
          </div>

          <div className="form-actions">
            <Link to="/students" className="secondary-btn">Cancel</Link>
            <button type="submit" className="primary-btn">
              <Save size={18} /> Update Student
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditStudent;
