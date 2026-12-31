
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";

function AddStudent({ onAdd }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    year: "1",
    gender: "",
    address: ""
  });

  const [error, setError] = useState("");

  const handleChange = e => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = e => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() ||
        !form.department || !form.year) {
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

    setError("");
    onAdd(form);
    navigate("/students");
  };

  return (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <h1>Add New Student</h1>
          <p>Enter the student information below.</p>
        </div>

        <Link to="/students" className="secondary-btn">
          <ArrowLeft size={17} /> Back to Students
        </Link>
      </div>

      <div className="content-card form-card">
        <div className="form-heading">
          <h3>Student Information</h3>
          <p>Fields marked with * are required.</p>
        </div>

        {error && <div className="form-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Full Name *</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter full name"
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="student@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
              />
            </div>

            <div className="form-group">
              <label>Department *</label>
              <select
                name="department"
                value={form.department}
                onChange={handleChange}
                required
              >
                <option value="">Select Department</option>
                <option value="Information Technology">
                  Information Technology
                </option>
                <option value="Computer Science">
                  Computer Science
                </option>
                <option value="Electronics and Communication">
                  Electronics and Communication
                </option>
                <option value="Electrical Engineering">
                  Electrical Engineering
                </option>
                <option value="Mechanical Engineering">
                  Mechanical Engineering
                </option>
                <option value="Civil Engineering">
                  Civil Engineering
                </option>
              </select>
            </div>

            <div className="form-group">
              <label>Academic Year *</label>
              <select
                name="year"
                value={form.year}
                onChange={handleChange}
                required
              >
                <option value="1">First Year</option>
                <option value="2">Second Year</option>
                <option value="3">Third Year</option>
                <option value="4">Fourth Year</option>
              </select>
            </div>

            <div className="form-group">
              <label>Gender</label>
              <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
              >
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
                placeholder="Enter student address"
                rows="4"
              />
            </div>
          </div>

          <div className="form-actions">
            <Link to="/students" className="secondary-btn">
              Cancel
            </Link>

            <button type="submit" className="primary-btn">
              <Save size={18} /> Save Student
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddStudent;
