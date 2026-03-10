import { useState } from "react";
import "./App.css";


const App = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = (e) => {
     e.preventDefault();

     if(!title || !description) {
alert("Please fill all fields");
return;

}

const newTodo = {
id: Date.now(),
title,
description,
};

setTodos([...todos, newTodo]);
setTitle("");
setDescription("");
 };



const deleteTodo = (id) => {
setTodos(todos.filter((item) => item.id !== id));

};

const editTodo = (id) => {
const updatedTitle = prompt("Enter new title");
if(!updatedTitle) return;

setTodos(
todos.map((item) =>
item.id === id ? { ...item, title: updatedTitle } : item
)

);

};

return(
<div className="container">
<h1>Todo App</h1>

<form onSubmit={addTodo} className="form">
<input type="text" placeholder="Enter title" value={title} onChange={(e) => setTitle(e.target.value)}/>
<br />
<br />
<input type="text" placeholder="Enter description" value={description} onChange={(e) => setDescription(e.target.value)}/>
<br />
<br />
<button type="submit">Add Todo</button>
</form>
{todos.map((item) => (
<div key={item.id} className="todo-card">
<h3> {item.title} </h3>
<p> {item.description} </p>

<button className="delete-btn" onClick={() => deleteTodo(item.id)}>Delete</button>
<button className="edit-btn" onClick={() => editTodo(item.id)}>Edit</button>
</div>

))}

</div>
 );
 };
export default App;
