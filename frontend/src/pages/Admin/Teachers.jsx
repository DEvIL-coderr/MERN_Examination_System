import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import TeacherModal from "../../components/TeacherModal";
import api from "../../services/api";
import { toast } from "react-toastify";

export default function Teachers() {

  const [teachers, setTeachers] = useState([]);

  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);

  const [editTeacher, setEditTeacher] = useState(null);

  const [search, setSearch] = useState("");


  // Fetch Teachers

  const fetchTeachers = async () => {

    try {

      const res = await api.get("/admin/teachers");

      setTeachers(res.data.teachers);

    } catch(error){

      toast.error("Failed to load teachers");

    }
    finally{

      setLoading(false);

    }

  };


  useEffect(()=>{

    fetchTeachers();

  },[]);



  // Delete Teacher

  const deleteTeacher = async(id)=>{

    const confirmDelete = window.confirm(
      "Delete this teacher?"
    );


    if(!confirmDelete) return;


    try{

      await api.delete(`/admin/teachers/${id}`);

      toast.success(
        "Teacher deleted successfully"
      );

      fetchTeachers();


    }catch(error){

      toast.error(
        "Delete failed"
      );

    }

  };



  // Search

  const filteredTeachers =
    teachers.filter((teacher)=>

      teacher.name
      .toLowerCase()
      .includes(search.toLowerCase())

      ||

      teacher.email
      .toLowerCase()
      .includes(search.toLowerCase())

    );



  return (

    <DashboardLayout>


      <div className="students-page">


        <div className="page-header">


          <h2>
            👨‍🏫 Teacher Management
          </h2>



          <button

            className="add-btn"

            onClick={()=>{

              setEditTeacher(null);

              setModalOpen(true);

            }}

          >

            + Add Teacher

          </button>


        </div>



        <input

          className="search-box"

          placeholder="Search Teacher..."

          value={search}

          onChange={(e)=>
            setSearch(e.target.value)
          }

        />



        {

        loading ?


        (

          <h3>
            Loading Teachers...
          </h3>

        )


        :


        (

        <table className="student-table">


          <thead>

            <tr>

              <th>Name</th>

              <th>Email</th>

              <th>Role</th>

              <th>Actions</th>


            </tr>


          </thead>



          <tbody>


          {

          filteredTeachers.map((teacher)=>(


          <tr key={teacher._id}>


            <td>
              {teacher.name}
            </td>


            <td>
              {teacher.email}
            </td>


            <td>
              {teacher.role}
            </td>


            <td>


              <button

              className="edit-btn"

              onClick={()=>{

                setEditTeacher(teacher);

                setModalOpen(true);

              }}

              >

              Edit

              </button>



              <button

              className="delete-btn"

              onClick={()=>
                deleteTeacher(teacher._id)
              }

              >

              Delete

              </button>



            </td>


          </tr>


          ))}


          </tbody>



        </table>

        )

        }



        <TeacherModal

          isOpen={modalOpen}

          onClose={()=>
            setModalOpen(false)
          }

          fetchTeachers={fetchTeachers}

          editTeacher={editTeacher}

        />



      </div>


    </DashboardLayout>

  );

}