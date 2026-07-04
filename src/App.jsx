import { useState } from 'react'
// import './App.css'

function App() {

  const [todos, setTodos] = useState([])
  const[input, setInput] = useState("")

function add(){
  if(!input){
    alert("Please wirte task name")
    return
  }

  setInput("");
  // console.log("Adding todo..");
  const newtodo = {
    id: Date.now(),
    txt: input,
    isCompleted: false
  }
  
  setTodos([...todos, newtodo])
  
  console.log(newtodo);
}

function edit(){
  console.log("You click edit button");
}

const dlt = (id) => {
  setTodos(todos.filter(todo => todo.id !== id));
};

function edit(id) {
  const newText = prompt(
    "Edit your task:",
    todos.find(todo => todo.id === id).txt
  );

  if (!newText || newText.trim() === "") return;

  setTodos(
    todos.map(todo =>
      todo.id === id
        ? { ...todo, txt: newText }
        : todo
    )
  );
}

const handleClick = (e, id) => {
  console.log(id)
  setTodos(
      todos.map(todo => (todo.id === id) ? { ...todo, isCompleted: true } : todo))
}

return (
  <>
    <h1>Todo App</h1>
    <input type="text" name='todo' value={input} onChange={(e) => setInput(e.target.value)}/>
    <button onClick={add}>Add</button>

    <ul> 
      {todos.map(todo => (
        <div key={todo.id}  className="new">
          <li
            // key={todo.id} 
            style={{ textDecoration: todo.isCompleted ? "line-through" : "" }}
            onClick={(e) => handleClick(e, todo.id)}
            >
  
            {todo.txt}
          </li>
            <button id="edit"onClick={() => edit(todo.id)}>Edit</button>   
            <button id="dlt" onClick={() => dlt(todo.id)}>Delete</button>   

        </div>
      ))}
    </ul>
  </>
)
}

export default App