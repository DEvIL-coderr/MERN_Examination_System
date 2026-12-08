import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";
import { toast } from "react-toastify";

export default function Results() {

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {

      const res = await api.get("/results");

      setResults(res.data.results);

    } catch (error) {

      toast.error("Failed to load results");

    } finally {

      setLoading(false);

    }
  };

  const deleteResult = async (id) => {

    if (!window.confirm("Delete this result?")) return;

    try {

      await api.delete(`/results/${id}`);

      toast.success("Result deleted");

      fetchResults();

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Delete failed"
      );

    }
  };

  const filteredResults = results.filter((result) =>
    result.student?.name
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  return (

    <DashboardLayout>

      <div className="students-page">

        <div className="page-header">

          <h2>📊 Student Results</h2>

        </div>

        <input
          className="search-box"
          placeholder="Search Student..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        {

        loading ?

        <h3>Loading...</h3>

        :

        <table className="student-table">

          <thead>

            <tr>

              <th>Student</th>

              <th>Exam</th>

              <th>Subject</th>

              <th>Score</th>

              <th>Percentage</th>

              <th>Status</th>

              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {

            filteredResults.length === 0 ?

            <tr>

              <td colSpan="7">

                No Results Found

              </td>

            </tr>

            :

            filteredResults.map((result) => (

              <tr key={result._id}>

                <td>

                  <strong>

                    {result.student?.name}

                  </strong>

                  <br/>

                  <small>

                    {result.student?.email}

                  </small>

                </td>

                <td>

                  {result.exam?.title}

                </td>

                <td>

                  {result.subject?.name}

                </td>

                <td>

                  {result.score} / {result.totalMarks}

                </td>

                <td>

                  {result.percentage}%

                </td>

                <td>

                  <span
                    style={{
                      color:
                        result.status === "Pass"
                          ? "green"
                          : "red",
                      fontWeight: "bold",
                    }}
                  >
                    {result.status}
                  </span>

                </td>

                <td>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteResult(result._id)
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

      </div>

    </DashboardLayout>

  );

}