import { useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

export default function StudentModal({
  isOpen,
  onClose,
  fetchStudents,
  editStudent,
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    if (editStudent) {
      setFormData({
        name: editStudent.name,
        email: editStudent.email,
        password: "",
      });
    } else {
      setFormData({
        name: "",
        email: "",
        password: "",
      });
    }
  }, [editStudent]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editStudent) {
        await api.put(`/admin/students/${editStudent._id}`, {
          name: formData.name,
          email: formData.email,
        });

       toast.success("Student Updated Successfully");
      } else {
        await api.post("/admin/students", formData);

        toast.success("Student Added Successfully");
      }

      fetchStudents();

      onClose();

    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="modal-overlay">

      <div className="modal">

        <h2>

          {editStudent ? "Edit Student" : "Add Student"}

        </h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Student Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Student Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          {!editStudent && (

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />

          )}

          <div className="modal-buttons">

            <button type="submit">

              {editStudent ? "Update" : "Add"}

            </button>

            <button
              type="button"
              onClick={onClose}
            >
              Cancel
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}