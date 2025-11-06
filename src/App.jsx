import { useState } from "react"
import {add,remove,edit} from './slice'
import { useDispatch, useSelector } from "react-redux"





const App=()=>{
  const [text,setText]=useState('')
  const dispatch=useDispatch()
  const todos=useSelector((state)=>state.todoapp.value)
  return(
    <>
    <h1>TODO APP</h1>
    <input type="text"
    placeholder="enter the text"
    value={text}
    onChange={(e)=>setText(e.target.value)} />
    <button onClick={()=>{dispatch(add(text));
      setText('')
    }}>add</button>
    <ul>
      {todos.map((todo)=>(
        <li key={todo.id}>{todo.text}{''}
        <button onClick={()=>{dispatch(remove(todo.id))}}>delete</button>
        <button onClick={()=>{
          const newtext=prompt('edit todo',todo.text)
          if(newtext){dispatch(edit({id:todo.id,text:newtext}))}
        }}>EDIT</button>
         </li>
      ))}



    </ul>
    
    
    </>
  )
}

export default App