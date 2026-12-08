import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";
import { toast } from "react-toastify";

export default function StudentResults() {

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {

      const res = await api.get("/results/my-results");

      setResults(res.data.results);

    } catch (error) {

      toast.error("Failed to load results");

    } finally {

      setLoading(false);

    }
  };

  return (

    <DashboardLayout>

      <div className="students-page">

        <div className="page-header">
          <h2>📊 My Results</h2>
        </div>

        {

        loading ?

        <h3>Loading...</h3>

        :

        <table className="student-table">

          <thead>

            <tr>

              <th>Exam</th>
              <th>Subject</th>
              <th>Score</th>
              <th>Percentage</th>
              <th>Status</th>
              <th>Date</th>

            </tr>

          </thead>

          <tbody>

          {

          results.length===0 ?

          <tr>

            <td colSpan="6">
              No Results Found
            </td>

          </tr>

          :

          results.map((result)=>(

            <tr key={result._id}>

              <td>
                {result.exam?.title}
              </td>

              <td>
                {result.subject?.name}
              </td>

              <td>
                {result.score}/{result.totalMarks}
              </td>

              <td>
                {result.percentage}%
              </td>

              <td>

                <span
                  style={{
                    color:
                      result.status==="Pass"
                      ?"green"
                      :"red",
                    fontWeight:"bold"
                  }}
                >
                  {result.status}
                </span>

              </td>

              <td>

                {new Date(
                  result.createdAt
                ).toLocaleDateString()}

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