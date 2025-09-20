import React from "react";
import { useState } from "react";
import { FaTrash } from 'react-icons/fa'
import { MdModeEdit } from "react-icons/md";
import { MdSaveAlt } from "react-icons/md";
function List({ tasks, changeChacked, deletTask }) {
  console.log(tasks);
  return (
    <ul className="list">
      {tasks.map((item) => {
        return (
          <li key={item.id}>
            <Task item={item} changeChacked={changeChacked}/>
            <button className="del" onClick={()=>{deletTask(item)}}><FaTrash/></button>
          </li>
        );
      })}
    </ul>
  );
}
function Task({ item, changeChacked}) {
  const [isEdit, setIsEdit] = useState(false);
  const [text, setText]= useState(item.title)
  return (
    <>
      {isEdit ? (
        <>
          <input type="checkbox"  checked={item.done} onChange={(e)=>{changeChacked(item, e.target.checked)}}/>
          <input type="text" value={text} onChange={(e)=>{setText(e.target.value)}}/>
          <button className="save" onClick={()=>{setIsEdit(false)}}><MdSaveAlt /></button>
        </>
      ) : (
        <>
          <input type="checkbox" checked={item.done} onChange={(e)=>{changeChacked(item, e.target.checked)}}/>
          <span>{text}</span>
          <button className="edit" onClick={()=>{setIsEdit(true)}}><MdModeEdit/></button>
        </>
      )}
    </>
  );
}

export default List;
