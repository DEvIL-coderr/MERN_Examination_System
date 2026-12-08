import { useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";


export default function SubjectModal({

  isOpen,
  onClose,
  fetchSubjects,
  editSubject

}) {


  const [teachers,setTeachers] = useState([]);


  const [formData,setFormData] = useState({

    name:"",
    code:"",
    description:"",
    teacher:""

  });



  // Fetch teachers

  const fetchTeachers = async()=>{

    try{

      const res =
      await api.get("/admin/teachers");


      setTeachers(
        res.data.teachers
      );


    }
    catch(error){

      toast.error(
        "Failed to load teachers"
      );

    }

  };





  useEffect(()=>{


    fetchTeachers();



    if(editSubject){


      setFormData({

        name:editSubject.name,

        code:editSubject.code,

        description:
        editSubject.description || "",

        teacher:
        editSubject.teacher?._id || ""


      });


    }
    else{


      setFormData({

        name:"",

        code:"",

        description:"",

        teacher:""

      });


    }


  },[editSubject]);







  const handleChange=(e)=>{


    setFormData({

      ...formData,

      [e.target.name]:
      e.target.value

    });


  };







  const handleSubmit=async(e)=>{


    e.preventDefault();



    try{


      if(editSubject){



        await api.put(

          `/admin/subjects/${editSubject._id}`,

          formData

        );



        toast.success(
          "Subject updated successfully"
        );



      }
      else{



        await api.post(

          "/admin/subjects",

          formData

        );



        toast.success(
          "Subject created successfully"
        );


      }



      fetchSubjects();


      onClose();



    }
    catch(error){


      toast.error(

        error.response?.data?.message ||

        "Something went wrong"

      );


    }


  };





  if(!isOpen)
    return null;





return (


<div className="modal-overlay">



<div className="modal-box">



<h2>

{

editSubject

?

"Edit Subject"

:

"Add Subject"

}

</h2>





<form onSubmit={handleSubmit}>



<input

type="text"

name="name"

placeholder="Subject Name"

value={formData.name}

onChange={handleChange}

required

/>






<input

type="text"

name="code"

placeholder="Subject Code"

value={formData.code}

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

name="teacher"

value={formData.teacher}

onChange={handleChange}

required

>


<option value="">

Select Teacher

</option>



{

teachers.map((teacher)=>(


<option

key={teacher._id}

value={teacher._id}

>


{teacher.name}


</option>


))


}



</select>






<div className="modal-buttons">


<button

className="save-btn"

type="submit"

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