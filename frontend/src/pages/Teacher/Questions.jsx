import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";
import { toast } from "react-toastify";
import QuestionModal from "../../components/QuestionModal";

export default function Questions() {

  const { examId } = useParams();

  const [questions, setQuestions] = useState([]);

  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);

  const [editQuestion, setEditQuestion] = useState(null);

  const fetchQuestions = async () => {

    try {

      const res = await api.get(`/questions/${examId}`);

      setQuestions(res.data.questions);

    } catch {

      toast.error("Failed to load questions");

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {

    fetchQuestions();

  }, []);

  const deleteQuestion = async (id) => {

    if (!window.confirm("Delete this question?")) return;

    try {

      await api.delete(`/questions/${id}`);

      toast.success("Question deleted");

      fetchQuestions();

    } catch {

      toast.error("Delete failed");

    }

  };

  return (

    <DashboardLayout>

      <div className="students-page">

        <div className="page-header">

          <h2>Question Management</h2>

          <button
            className="add-btn"
            onClick={() => {

              setEditQuestion(null);

              setModalOpen(true);

            }}
          >
            + Add Question
          </button>

        </div>

        {

        loading ?

        <h3>Loading...</h3>

        :

        <table className="student-table">

          <thead>

            <tr>

              <th>Question</th>

              <th>Marks</th>

              <th>Actions</th>

            </tr>

          </thead>

          <tbody>

            {

            questions.map((question) => (

              <tr key={question._id}>

                <td>{question.questionText}</td>

                <td>{question.marks}</td>

                <td>

                  <button
                    className="edit-btn"
                    onClick={() => {

                      setEditQuestion(question);

                      setModalOpen(true);

                    }}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteQuestion(question._id)
                    }
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))

            }

          </tbody>

        </table>

        }

        <QuestionModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          fetchQuestions={fetchQuestions}
          editQuestion={editQuestion}
          examId={examId}
        />

      </div>

    </DashboardLayout>

  );

}