import React, { useEffect } from 'react'
import axios from 'axios'
const CreateTask = () => {
const addTask = async()=> {
    const respone = await axios.post("http://localhost:8080/tasks",{
        name:"New Task",
        done:true,
    })

    console.log(respone)
}

useEffect(()=> {
    addTask()
},[])
    
  return (
    <div>CreateTask</div>
  )
}

export default CreateTask