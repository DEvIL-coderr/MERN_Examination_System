import { useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

export default function ExamModal({
  isOpen,
  onClose,
  fetchExams,
  editExam,
}) {
  const [subjects, setSubjects] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    subject: "",
    duration: 60,
    startDate: "",
    endDate: "",
    status: "draft",
  });

  // Load subjects & edit data
  useEffect(() => {
    if (!isOpen) return;

    fetchSubjects();

   if (editExam) {
    setFormData({
      title: editExam.title,
      description: editExam.description,
      subject: editExam.subject?._id || editExam.subject,
      duration: editExam.duration,
      status: editExam.status,

      startDate: editExam.startDate
        ? new Date(editExam.startDate)
            .toISOString()
            .slice(0, 16)
        : "",

      endDate: editExam.endDate
        ? new Date(editExam.endDate)
            .toISOString()
            .slice(0, 16)
        : "",
        
        
          status: editExam.status || "draft",
      });
    } else {
      setFormData({
        title: "",
        description: "",
        subject: "",
        duration: 60,
        startDate: "",
        endDate: "",
        status: "draft",
      });
    }
  }, [isOpen, editExam]);

  // Fetch Subjects
  const fetchSubjects = async () => {
    try {
      const res = await api.get("/admin/subjects");

      setSubjects(res.data.subjects);
    } catch (error) {
      toast.error("Failed to load subjects");
    }
  };

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Save Exam
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editExam) {
        await api.put(
          `/exams/${editExam._id}`,
          formData
        );

        toast.success("Exam updated successfully");
      } else {
        await api.post(
          "/exams",
          formData
        );

        toast.success("Exam created successfully");
      }

      fetchExams();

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
          {editExam ? "Edit Exam" : "Create Exam"}
        </h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="title"
            placeholder="Exam Title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
          />

          <select
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
          >
            <option value="">
              Select Subject
            </option>

            {subjects.map((subject) => (
              <option
                key={subject._id}
                value={subject._id}
              >
                {subject.name}
              </option>
            ))}
          </select>

          <input
            type="number"
            name="duration"
            placeholder="Duration (Minutes)"
            value={formData.duration}
            onChange={handleChange}
            required
          />

          <input
            type="datetime-local"
            name="startDate"
            value={formData.startDate}
            onChange={handleChange}
            required
          />

          <input
            type="datetime-local"
            name="endDate"
            value={formData.endDate}
            onChange={handleChange}
            required
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="draft">
              Draft
            </option>

            <option value="published">
              Published
            </option>
          </select>

          <div className="modal-buttons">

            <button
              type="submit"
              className="save-btn"
            >
              {editExam ? "Update Exam" : "Create Exam"}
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