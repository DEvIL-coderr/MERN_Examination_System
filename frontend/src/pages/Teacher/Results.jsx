import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";
import { toast } from "react-toastify";

export default function TeacherResults() {

  const [results, setResults] = useState([]);

  const [loading, setLoading] = useState(true);

  const [search,setSearch]=useState("");

const [filtered,setFiltered]=useState([]);

  useEffect(() => {

    fetchResults();

  }, []);

useEffect(() => {

  const keyword = search.toLowerCase();

  const data = results.filter((result) => {

    return (

      (result.student?.name || "")
        .toLowerCase()
        .includes(keyword)

      ||

      (result.exam?.subject?.name || "")
        .toLowerCase()
        .includes(keyword)

      ||

      (result.exam?.title || "")
        .toLowerCase()
        .includes(keyword)

    );

  });

  setFiltered(data);

}, [search, results]);

  const fetchResults = async () => {

    try {

      const res = await api.get("/results/teacher");

      setResults(res.data.results);

      setFiltered(res.data.results);

    }

    catch {

      toast.error("Failed to load results");

    }

    finally {

      setLoading(false);

    }

  };

  return (

    <DashboardLayout>

      <input

className="search-box"

placeholder="Search by Student, Subject or Exam"

value={search}

onChange={(e)=>setSearch(e.target.value)}

/>

      <div className="students-page">

        <div className="page-header">

          <h2>Teacher Results</h2>

        </div>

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

            filtered.map((result)=>(

              <tr key={result._id}>

                <td>

                  {result.student?.name}

                </td>

                <td>

                  {result.exam?.title}

                </td>

                <td>

                   {result.exam?.subject?.name}

                </td>

                <td>

                  {result.score} / {result.totalMarks}

                </td>

                <td>

                  {result.percentage}%

                </td>

                <td>

                  {result.status}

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