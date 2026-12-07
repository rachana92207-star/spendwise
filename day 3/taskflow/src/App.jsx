import { useState } from "react"
import Header from "./components/Header"
import TaskItem from "./components/TaskItem"
import TaskForm from "./components/TaskForm"
const intialTasks = [
    {id:1,title:"Need to learn react", done:false},
    {id:2,title:"Need to go to College", done:true},
    {id:3,title:"Need to learn HTML", done:false},
    {id:4,title:"Need to learn JS", done:true},
    {id:5,title:"Need to learn Java", done:true},
  ]
const App = ()=>{
  const [tasks,setTasks] = useState(intialTasks);
  const toggleTask = (id)=>{
    console.log(id)
    setTasks(tasks.map((t)=>(t.id==id ? {...t,done:!t.done}:t)))
  }
  const deleteTask = (id)=>{
    setTasks(tasks.filter((t)=> t.id!==id))
  }
  const addTask = (title)=>{
    setTasks([...tasks,{id: new Date(),title:title, done:false}])
  }
  return(
    <>
    <Header title ='Task Flow' subtitle = "My First React Project"/>
      <main className="container">
        <TaskForm addForm={addTask} />
        <ul className="list">
          {
            tasks.map((t)=>{
              return(
                <TaskItem key={t.id} task={t} onToggle={toggleTask} onDelete={deleteTask}/>
              )
            })
          }
        </ul>
      </main>
    </>





  )
}
