import { useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

export default function QuestionModal({
  isOpen,
  onClose,
  fetchQuestions,
  editQuestion,
  examId,
}) {

  const [formData, setFormData] = useState({
    questionText: "",
    option1: "",
    option2: "",
    option3: "",
    option4: "",
    correctAnswer: "",
    marks: 1,
  });

  useEffect(() => {

    if (editQuestion) {

      setFormData({
        questionText: editQuestion.questionText,
        option1: editQuestion.options?.[0] || "",
        option2: editQuestion.options?.[1] || "",
        option3: editQuestion.options?.[2] || "",
        option4: editQuestion.options?.[3] || "",
        correctAnswer: editQuestion.correctAnswer,
        marks: editQuestion.marks,
      });

    } else {

      setFormData({
        questionText: "",
        option1: "",
        option2: "",
        option3: "",
        option4: "",
        correctAnswer: "",
        marks: 1,
      });

    }

  }, [editQuestion]);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    const payload = {
      questionText: formData.questionText,
      options: [
        formData.option1,
        formData.option2,
        formData.option3,
        formData.option4,
      ],
      correctAnswer: formData.correctAnswer,
      marks: Number(formData.marks),
    };

    try {

      if (editQuestion) {

        await api.put(
          `/questions/${editQuestion._id}`,
          payload
        );

        toast.success("Question updated successfully");

      } else {

        await api.post(
          `/questions/${examId}`,
          payload
        );

        toast.success("Question added successfully");

      }

      fetchQuestions();

      onClose();

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Operation failed"
      );

    }

  };

  if (!isOpen) return null;

  return (

    <div className="modal-overlay">

      <div className="modal-box">

        <h2>
          {editQuestion ? "Edit Question" : "Add Question"}
        </h2>

        <form onSubmit={handleSubmit}>

          <textarea
            name="questionText"
            placeholder="Question"
            value={formData.questionText}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="option1"
            placeholder="Option A"
            value={formData.option1}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="option2"
            placeholder="Option B"
            value={formData.option2}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="option3"
            placeholder="Option C"
            value={formData.option3}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="option4"
            placeholder="Option D"
            value={formData.option4}
            onChange={handleChange}
            required
          />

          <select
            name="correctAnswer"
            value={formData.correctAnswer}
            onChange={handleChange}
            required
          >
            <option value="">Select Correct Answer</option>
            <option value={formData.option1}>Option A</option>
            <option value={formData.option2}>Option B</option>
            <option value={formData.option3}>Option C</option>
            <option value={formData.option4}>Option D</option>
          </select>

          <input
            type="number"
            name="marks"
            min="1"
            value={formData.marks}
            onChange={handleChange}
            required
          />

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