import React from 'react'
import InputBox from './InputBox';
import Lists from './Lists';
import { useState } from 'react'

function Todo() {
  //const [count, setCount] = useState(0)
  
  const [taskArr, setTaskArr] = useState([])
  
  const addTask = (inputvalue) => {
    const newTask = inputvalue;
    const newTaskArr = [...taskArr, newTask];
    setTaskArr(newTaskArr);
    
  }

  const handleDelete = (idx) => {
    const filteredTasks = taskArr.filter((task,cidx) => {
      return cidx != idx;
    })
    setTaskArr(filteredTasks);
  }
  return (
    <>
      <InputBox addTask={ addTask }></InputBox>
      <Lists taskArr={ taskArr } handleDelete={ handleDelete }></Lists>
      <button taskArr={ taskArr } handleDelete={ handleDelete }>Delete</button>
    </>
  )
}

export default Todo;
