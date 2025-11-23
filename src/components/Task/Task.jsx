import React, { useEffect, useState } from 'react'
import axios from 'axios'
const Task = () => {
const [tasks,setTasks] = useState([])
    const fetchTasks = async()=> {
        try {
           const response =  await axios.get("http://localhost:8080")
           const responseData = await response.data
           setTasks(responseData.tasks)
           console.log(responseData.tasks)
          

        }catch(err) {
            console.log(err)
        }

    }

    useEffect(()=> {
        fetchTasks()
    },[])
  return (
    <div>
        <h1>Task List</h1>
        <ul>
           
        {tasks.map((task)=>(<li>{task.name}</li>))}
        </ul>
    </div>
  )
}

export default Task