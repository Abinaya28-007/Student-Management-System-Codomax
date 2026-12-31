
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Pencil, Mail, Phone, MapPin, GraduationCap } from "lucide-react";

function StudentDetails({ students }) {
  const { id } = useParams();

  const student = students.find(s => String(s.id) === id);

  if (!student) {
    return (
      <div className="page-content">
        <h2>Student not found</h2>
        <Link to="/students" className="primary-btn">Back to Students</Link>
      </div>
    );
  }

  return (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <h1>Student Details</h1>
          <p>View complete student information.</p>
        </div>

        <Link to="/students" className="secondary-btn">
          <ArrowLeft size={17} /> Back
        </Link>
      </div>

      <div className="content-card profile-card">
        <div className="profile-banner">
          <div className="profile-avatar">
            {student.name.charAt(0).toUpperCase()}
          </div>
          <div className="profile-name">
            <h2>{student.name}</h2>
            <p>STU-{String(student.id).padStart(3, "0")}</p>
          </div>

          <Link
            to={`/students/edit/${student.id}`}
            className="primary-btn profile-edit"
          >
            <Pencil size={17} /> Edit Profile
          </Link>
        </div>

        <div className="details-section">
          <h3>Personal Information</h3>

          <div className="details-grid">
            <div className="detail-item">
              <Mail size={20} />
              <div>
                <small>Email Address</small>
                <strong>{student.email}</strong>
              </div>
            </div>

            <div className="detail-item">
              <Phone size={20} />
              <div>
                <small>Phone Number</small>
                <strong>{student.phone || "Not provided"}</strong>
              </div>
            </div>

            <div className="detail-item">
              <GraduationCap size={20} />
              <div>
                <small>Department</small>
                <strong>{student.department}</strong>
              </div>
            </div>

            <div className="detail-item">
              <GraduationCap size={20} />
              <div>
                <small>Academic Year</small>
                <strong>Year {student.year}</strong>
              </div>
            </div>

            <div className="detail-item">
              <div>
                <small>Gender</small>
                <strong>{student.gender || "Not provided"}</strong>
              </div>
            </div>

            <div className="detail-item">
              <MapPin size={20} />
              <div>
                <small>Address</small>
                <strong>{student.address || "Not provided"}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentDetails;
