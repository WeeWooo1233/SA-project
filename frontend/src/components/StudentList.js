import React from 'react';
import './StudentList.css';

const StudentList = ({ students, onEdit, onDelete }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="student-list">
      {students.map((student) => (
        <div key={student.id} className="student-card">
          <div className="student-info">
            <div className="student-header">
              <h3>
                {student.first_name} {student.last_name}
              </h3>
              <span className="student-id">ID: {student.student_id}</span>
            </div>
            <div className="student-details">
              <div className="detail-item">
                <span className="detail-label">Date of Birth:</span>
                <span className="detail-value">{formatDate(student.date_of_birth)}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Email:</span>
                <span className="detail-value">{student.email}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Phone:</span>
                <span className="detail-value">{student.phone}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Address:</span>
                <span className="detail-value">{student.address}</span>
              </div>
            </div>
          </div>
          <div className="student-actions">
            <button
              onClick={() => onEdit(student)}
              className="btn-edit"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(student.id)}
              className="btn-delete"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StudentList;

