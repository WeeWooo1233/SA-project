import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { studentAPI } from '../services/api';
import StudentForm from './StudentForm';
import StudentList from './StudentList';
import './Homepage.css';

const Homepage = () => {
  const { logout, user } = useAuth();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await studentAPI.getAll();
      setStudents(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch students. Please try again.');
      console.error('Error fetching students:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddStudent = () => {
    setEditingStudent(null);
    setShowForm(true);
  };

  const handleEditStudent = (student) => {
    setEditingStudent(student);
    setShowForm(true);
  };

  const handleDeleteStudent = async (id) => {
    if (window.confirm('Are you sure you want to delete this student record?')) {
      try {
        await studentAPI.delete(id);
        setStudents(students.filter((student) => student.id !== id));
        setError('');
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to delete student.');
      }
    }
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingStudent(null);
  };

  const handleFormSubmit = async (studentData) => {
    try {
      if (editingStudent) {
        await studentAPI.update(editingStudent.id, studentData);
      } else {
        await studentAPI.create(studentData);
      }
      await fetchStudents();
      handleFormClose();
      setError('');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save student.');
      throw err;
    }
  };

  return (
    <div className="homepage">
      <header className="header">
        <div className="header-content">
          <h1>Student Record Management</h1>
          <div className="header-actions">
            <span className="user-info">Welcome, {user?.username}!</span>
            <button onClick={logout} className="btn-logout">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">
        {error && <div className="error-banner">{error}</div>}

        {loading ? (
          <div className="loading">Loading students...</div>
        ) : (
          <>
            {students.length === 0 && !showForm ? (
              <div className="empty-state">
                <p>No student records found.</p>
                <button onClick={handleAddStudent} className="btn-add">
                  Add First Student Record
                </button>
              </div>
            ) : (
              <>
                <div className="content-header">
                  <h2>Student Records ({students.length})</h2>
                  {!showForm && (
                    <button onClick={handleAddStudent} className="btn-add">
                      Add Student
                    </button>
                  )}
                </div>

                {showForm && (
                  <StudentForm
                    student={editingStudent}
                    onSubmit={handleFormSubmit}
                    onCancel={handleFormClose}
                  />
                )}

                {!showForm && (
                  <StudentList
                    students={students}
                    onEdit={handleEditStudent}
                    onDelete={handleDeleteStudent}
                  />
                )}
              </>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default Homepage;

