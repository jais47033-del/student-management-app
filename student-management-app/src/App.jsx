import { useState, useEffect } from 'react';
import './App.css';

import StudentForm from './StudentForm';
import StudentTable from './StudentTable';

function App() {

  // Show or hide registration form
  const [showForm, setShowForm] = useState(false);

  // Store student details
  const [students, setStudents] = useState(() => {
    try {
      const savedStudents = localStorage.getItem('students');
      return savedStudents ? JSON.parse(savedStudents) : [];
    } catch {
      return [];
    }
  });

  // Search student
  const [search, setSearch] = useState('');

  // Identify student for editing
  const [editId, setEditId] = useState(null);

  // Student form data
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    phone: ''
  });

  // Save student details in LocalStorage
  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students));
  }, [students]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      department: '',
      phone: ''
    });

    setEditId(null);
    setShowForm(false);
  };

  // Add new student or update existing student
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId !== null) {

      setStudents((previousStudents) =>
        previousStudents.map((student) =>
          student.id === editId
            ? { ...student, ...formData }
            : student
        )
      );

      alert('Student Updated Successfully!');

    } else {

      const newStudent = {
        id: Date.now(),
        ...formData
      };

      setStudents((previousStudents) => [
        ...previousStudents,
        newStudent
      ]);

      alert('Student Registered Successfully!');
    }

    resetForm();
  };

  // Open form for editing
  const handleEdit = (student) => {

    setFormData({
      name: student.name,
      email: student.email,
      department: student.department,
      phone: student.phone
    });

    setEditId(student.id);
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Delete student
  const handleDelete = (id) => {

    const confirmDelete = window.confirm(
      'Are you sure you want to delete this student?'
    );

    if (confirmDelete) {

      setStudents((previousStudents) =>
        previousStudents.filter(
          (student) => student.id !== id
        )
      );

      alert('Student Deleted Successfully!');
    }
  };

  // Open registration form
  const handleAddStudent = () => {

    if (showForm && editId === null) {
      resetForm();
      return;
    }

    resetForm();
    setShowForm(true);
  };

  return (

    <div className="app">

      {/* Header */}

      <header className="header">

        <h1>🎓 Student Management System</h1>

        <p>Manage your student records easily</p>

      </header>


      <main className="container">

        {/* Dashboard Heading */}

        <div className="top-section">

          <div>

            <h2>Dashboard</h2>

            <p>
              Welcome to your student management dashboard!
            </p>

          </div>

          <button
            className="add-btn"
            onClick={handleAddStudent}
          >

            + Add Student

          </button>

        </div>


        {/* Total Students Card */}

        <div className="stats-card">

          <h3>Total Students</h3>

          <h1>{students.length}</h1>

        </div>


        {/* Student Registration Form */}

        {showForm && (

          <StudentForm

            formData={formData}

            handleChange={handleChange}

            handleSubmit={handleSubmit}

            editId={editId}

            onCancel={resetForm}

          />

        )}


        {/* Student Details Table */}

        <StudentTable

          students={students}

          onEdit={handleEdit}

          onDelete={handleDelete}

          search={search}

          onSearchChange={setSearch}

        />

      </main>

    </div>

  );
}

export default App;