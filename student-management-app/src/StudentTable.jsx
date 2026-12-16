function StudentTable({ students, onEdit, onDelete, search, onSearchChange }) {

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.email.toLowerCase().includes(search.toLowerCase()) ||
    student.department.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="student-section">

      <h2>Student Details</h2>

      <input
        type="text"
        placeholder="Search by name, email or department..."
        className="search-input"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <table>

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {filteredStudents.length === 0 ? (

            <tr>
              <td colSpan="6">No students found.</td>
            </tr>

          ) : (

            filteredStudents.map((student, index) => (

              <tr key={student.id}>

                <td>{index + 1}</td>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.department}</td>
                <td>{student.phone}</td>

                <td>
                  <button
                    className="edit-btn"
                    onClick={() => onEdit(student)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => onDelete(student.id)}
                  >
                    Delete
                  </button>
                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>
  );
}

export default StudentTable;