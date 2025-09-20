import AddList from "./AddList";
import List from "./List";
import { useState } from "react";
import "./App.css"
let lastId = 3
function App() {
 
  const [tasks, setTasks] = useState(data)
  
  function changeChacked(task, done){
  setTasks(tasks.map((item)=>{
    if(task.id===item.id){
      return {...item, done: done}
    }
    else{
      return item
    }
  }))

}

function deletTask(task){
  setTasks(tasks.filter((item)=>{
return task.id !==item.id 
 
  }))

}
function addTask(newTask){
  setTasks([...tasks, {id: lastId+=1, title: newTask, done:false}])

}
  return (
    <div className="app">
      <h4>Add your tasks</h4>
      
      <AddList addTask={addTask}/>
      <hr />
      <List tasks={tasks} changeChacked={changeChacked} deletTask={deletTask}/> 
    </div>
  );
}
const data = [
  { id: 1, title: "Go to shopping", done: true },
  { id: 2, title: "Get children from school", done: false },
  { id: 3, title: "Do housework", done: false },
];

export default App;
