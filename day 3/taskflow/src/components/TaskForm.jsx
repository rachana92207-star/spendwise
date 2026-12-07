
import { useState } from "react"


const TaskForm = ({addForm}) => {
   const[task, setTask] = useState("");
   const handleSubmit = (e)=>{
        e.preventDefault();
        addForm(task.trim());


        setTask("");
   }
  return (
    <form onSubmit={(e)=>handleSubmit(e)} className="form">
        <input type="text" placeholder="New Task..." value={task}
        onChange={(e)=>setTask(e.target.value)}/>
        <button type="submit">add</button>
    </form>
  )
}


export default TaskForm;
