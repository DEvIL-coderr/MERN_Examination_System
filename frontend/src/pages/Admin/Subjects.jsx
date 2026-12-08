import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import SubjectModal from "../../components/SubjectModal";
import api from "../../services/api";
import { toast } from "react-toastify";


export default function Subjects() {


  const [subjects,setSubjects] = useState([]);

  const [loading,setLoading] = useState(true);

  const [modalOpen,setModalOpen] = useState(false);

  const [editSubject,setEditSubject] = useState(null);

  const [search,setSearch] = useState("");




  const fetchSubjects = async()=>{

    try{

      const res = await api.get(
        "/admin/subjects"
      );

      setSubjects(res.data.subjects);


    }
    catch(error){

      toast.error(
        "Failed to load subjects"
      );

    }
    finally{

      setLoading(false);

    }

  };



  useEffect(()=>{

    fetchSubjects();

  },[]);





  const deleteSubject = async(id)=>{


    const confirmDelete =
    window.confirm(
      "Delete this subject?"
    );


    if(!confirmDelete)
      return;



    try{


      await api.delete(
        `/admin/subjects/${id}`
      );


      toast.success(
        "Subject deleted successfully"
      );


      fetchSubjects();


    }
    catch(error){

      toast.error(
        error.response?.data?.message ||
        "Delete failed"
      );

    }


  };






  const filteredSubjects =
  subjects.filter((subject)=>

    subject.name
    .toLowerCase()
    .includes(search.toLowerCase())


    ||

    subject.code
    .toLowerCase()
    .includes(search.toLowerCase())


  );





return (

<DashboardLayout>


<div className="students-page">



<div className="page-header">


<h2>
📚 Subject Management
</h2>



<button

className="add-btn"

onClick={()=>{

setEditSubject(null);

setModalOpen(true);

}}

>

+ Add Subject

</button>


</div>





<input

className="search-box"

placeholder="Search Subject..."

value={search}

onChange={(e)=>
setSearch(e.target.value)
}

/>





{

loading ?

<h3>
Loading Subjects...
</h3>


:


<table className="student-table">


<thead>

<tr>

<th>Name</th>

<th>Code</th>

<th>Teacher</th>

<th>Description</th>

<th>Actions</th>


</tr>

</thead>




<tbody>


{

filteredSubjects.length===0 ?


<tr>

<td colSpan="5">

No Subjects Found

</td>

</tr>


:


filteredSubjects.map((subject)=>(


<tr key={subject._id}>


<td>
{subject.name}
</td>


<td>
{subject.code}
</td>


<td>

{
subject.teacher
?
subject.teacher.name
:
"Not Assigned"
}

</td>


<td>

{subject.description}

</td>



<td>


<button

className="edit-btn"

onClick={()=>{

setEditSubject(subject);

setModalOpen(true);

}}

>

Edit

</button>



<button

className="delete-btn"

onClick={()=>deleteSubject(subject._id)}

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





<SubjectModal

isOpen={modalOpen}

onClose={()=>
setModalOpen(false)
}

fetchSubjects={fetchSubjects}

editSubject={editSubject}

/>




</div>


</DashboardLayout>


);


}