import { v4 as uuidv4 } from 'uuid';
import { useState } from "react"
import "./TodoHeader.scss"

function TodoHeader({ setTodoList }){


    const [todo, setTodo] = useState("")

    function handleTodo(){
        let createNewTodo = {
            id:uuidv4(),
            label:todo,
            isChecked:false,
        }
        setTodoList((prev)=>[createNewTodo, ...prev])
        setTodo("")
    }
    return (
        <header>
            <input value={todo} onChange={(e)=>{setTodo(e.target.value)}}></input>
            <button onClick={handleTodo}>Add</button>
        </header>
    )
}

export default TodoHeader