import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";
import { toast } from "react-toastify";

export default function TakeExam() {

  const { examId } = useParams();

  const navigate = useNavigate();
const location = useLocation();

const duration =
  location.state?.duration || 60;

const examTitle =
  location.state?.title || "Online Exam";

const [timeLeft, setTimeLeft] = useState(
  duration * 60
);



  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);

  const [answers, setAnswers] = useState({});

  useEffect(() => {

    fetchQuestions();

  }, []);

  useEffect(() => {

  if (loading) return;

  if (timeLeft <= 0) {

    submitExam(true);

    return;

  }

  const timer = setInterval(() => {

    setTimeLeft((prev) => prev - 1);

  }, 1000);

  return () => clearInterval(timer);

}, [timeLeft, loading]);

  const fetchQuestions = async () => {

    try {

      const res = await api.get(`/questions/student/${examId}`);

      setQuestions(res.data.questions);

    } catch (error) {

      toast.error("Failed to load questions");

    } finally {

      setLoading(false);

    }

  };

  const handleChange = (questionId, option) => {

    setAnswers((prev) => ({
      ...prev,
      [questionId]: option,
    }));

  };

  const submitExam = async (auto = false) => {

   if (!auto) {

  const ok = window.confirm(
    "Submit Exam?"
  );

  if (!ok) return;

}

    try {

      const res = await api.post(
        `/questions/submit/${examId}`,
        {
          answers,
        }
      );

      toast.success(res.data.message);

      navigate("/student/results");

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Submission failed"
      );

    }

  };

  return (

    <DashboardLayout>

      <div className="students-page">


<div className="page-header">

  <div>

    <h2>{examTitle}</h2>

    <p>

      Duration : {duration} Minutes

    </p>

  </div>

  <h2 style={{ color: "red" }}>

    ⏰

    {Math.floor(timeLeft / 60)}

    :

    {(timeLeft % 60)
      .toString()
      .padStart(2, "0")}

  </h2>

</div>


        <h2>📝 Online Examination</h2>

        {

        loading ?

        <h3>Loading...</h3>

        :

        <>

        {

        questions.map((question,index)=>(

          <div
            key={question._id}
            className="question-card"
          >

            <h3>

              Q{index+1}. {question.questionText}

            </h3>

            {

            question.options.map((option,i)=>(

              <label
                key={i}
                className="option-item"
              >

                <input

                  type="radio"

                  name={question._id}

                  value={option}

                  checked={
                    answers[question._id]===option
                  }

                  onChange={()=>
                    handleChange(
                      question._id,
                      option
                    )
                  }

                />

                {option}

              </label>

            ))

            }

          </div>

        ))

        }

        <button
          className="save-btn"
          onClick={submitExam}
        >

          Submit Exam

        </button>

        </>

        }

      </div>

    </DashboardLayout>

  );

}