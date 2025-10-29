import React, { useState } from 'react'
import './TodoList.css'
export default function TodoList() {
    const [tasks, settasks]=useState([])
    const[newtask, setnewtask]=useState("")

    function handleinputchange(event){
         setnewtask(event.target.value)
    }
    function addtask(){
      const trimmed=newtask.trim()
       if(trimmed!==""){
        settasks([...tasks,trimmed])
        setnewtask("")
       }
    }
    function deletetask(index){
      const updatedtasks=tasks.filter((_,i)=> i !== index)
      settasks(updatedtasks)
    }
    function clearalltasks(){
      settasks([])
    }
  
  return (
    <div className='to-do-list'>
        <h1>TO-DO-LIST</h1>
        <div>
            <input type='text'
            placeholder='Enter a task..' value={newtask}
            onChange={handleinputchange}/>

            <button className='add-button'
            onClick={addtask}>
             ADD
            </button>

            <button className='clearb' onClick={clearalltasks}>
            CLEAR ALL
            </button>
             </div>
            <ol>
              {tasks.map((task,index)=>(
              <li className='llii' key={index}>
                <span className='text'>{task}</span>
                < input type='checkbox'></input>
                <button className='delete-button'
                onClick={()=>deletetask(index)}>
                  Delete
                </button>
              </li>
            ))}
            </ol>
      
    </div>
  );
}
