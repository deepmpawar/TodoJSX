import React, { useState } from 'react'
import "./Todo.css"

const Todo = () => {
    const [task, setTask] = useState("")
    const [todos, setTodos] = useState([])

    const addTask = () => {
        if(task.trim() == ""){
            alert("Please enter a task first...")
            return
        }

        setTodos([...todos, {
            id: Date.now(),
            title: task,
            completed: false
        }] )
        setTask("")
    }

    const deleteTask = (id) => {
        setTodos(todos.filter(todo => todo.id !== id))
    }

    const completeTask = (id) => {
        setTodos(todos.map(todo => todo.id === id ? {...todo, completed: !todo.completed}: todo))
    }
  return (
    <div className='mainPage'>
        <h1 className='heading'>To-Do List</h1>
        <input className='taskInput' type="text" placeholder='Enter a TASK' value={task} onChange={(e)=>{setTask(e.target.value)}}/>
        <button className='AddBtn' onClick={addTask}>Add Task</button>
        <hr />
        {
            todos.map(todo => (
                <div key={todo.id}>
                    <span className='output' style={{textDecoration: todo.completed? "line-through" : "none"}}>
                        {todo.title}
                    </span>

                    <button className='completeBtn' onClick={() => completeTask(todo.id)}>
                        {todo.completed ? "Undo" : "Completed"}
                    </button>

                    <button className='deleteBtn' onClick={() => deleteTask(todo.id)}>Delete</button>
                </div>
             ) )
        }
    </div>
  )
}

export default Todo