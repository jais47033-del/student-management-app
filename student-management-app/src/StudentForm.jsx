function StudentForm({
  formData,
  handleChange,
  handleSubmit,
  editId,
  onCancel
}) {

  return (
    <div className="student-section">

      <h2>
        {editId !== null
          ? 'Edit Student Details'
          : 'Student Registration'}
      </h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Enter Student Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="department"
          placeholder="Enter Department"
          value={formData.department}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Enter Phone Number"
          value={formData.phone}
          onChange={handleChange}
          pattern="[0-9]{10}"
          title="Enter a valid 10-digit phone number"
          required
        />

        <button type="submit" className="add-btn">
          {editId !== null
            ? 'Update Student'
            : 'Register Student'}
        </button>

        <button
          type="button"
          className="cancel-btn"
          onClick={onCancel}
        >
          Cancel
        </button>

      </form>

    </div>
  );
}

export default StudentForm;