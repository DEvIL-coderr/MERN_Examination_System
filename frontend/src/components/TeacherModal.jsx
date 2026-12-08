import { useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

export default function TeacherModal({
  isOpen,
  onClose,
  fetchTeachers,
  editTeacher,
}) {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });


  // Load data for edit mode
  useEffect(() => {

    if (editTeacher) {

      setFormData({
        name: editTeacher.name,
        email: editTeacher.email,
        password: "",
      });

    } else {

      setFormData({
        name: "",
        email: "",
        password: "",
      });

    }

  }, [editTeacher]);



  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };



  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      // UPDATE TEACHER
      if (editTeacher) {

        await api.put(
          `/admin/teachers/${editTeacher._id}`,
          {
            name: formData.name,
            email: formData.email,
          }
        );


        toast.success(
          "Teacher updated successfully"
        );


      } 

      // CREATE TEACHER
      else {

        await api.post(
          "/admin/teachers",
          formData
        );


        toast.success(
          "Teacher added successfully"
        );

      }


      fetchTeachers();

      onClose();


    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Something went wrong"
      );

    }

  };



  if (!isOpen) return null;



  return (

    <div className="modal-overlay">


      <div className="modal-box">


        <h2>
          {editTeacher ? "Edit Teacher" : "Add Teacher"}
        </h2>



        <form onSubmit={handleSubmit}>


          <input
            type="text"
            name="name"
            placeholder="Teacher Name"
            value={formData.name}
            onChange={handleChange}
            required
          />



          <input
            type="email"
            name="email"
            placeholder="Teacher Email"
            value={formData.email}
            onChange={handleChange}
            required
          />



          {!editTeacher && (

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


            <button
              type="submit"
              className="save-btn"
            >
              Save
            </button>



            <button
              type="button"
              className="cancel-btn"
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