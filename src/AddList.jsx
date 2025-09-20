import { useState } from 'react'

function AddList({addTask}) {
    
    const [value, setValue] = useState("")
   
  return (
    <div className='addList'>
        <input type="text" onInput={(e)=>{setValue(e.target.value)}} value={value}/>
        <button onClick={()=>{setValue(""); addTask(value)} }>Add task</button>
    </div>
  )
}

export default AddList