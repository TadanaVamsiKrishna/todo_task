import React from 'react'
import { useState } from 'react'

function InputBox(props) {
  const [inputvalue, setInputValue] = useState("");
  const handleInput = (e) => {
    setInputValue(e.target.value)
  }
  const addTask = () => {
    props.addTask(inputvalue);
    setInputValue("");
  }
  return (
    <div>
      <div className='inputBox'>
        <input type='text' value={inputvalue} onChange={handleInput}/>
        <button onClick={addTask}>Add Task</button>
      </div>
    </div>
  )
}

export default InputBox;
