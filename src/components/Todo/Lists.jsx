import React from 'react'

function Lists(props) {
  const {taskArr, handleDelete} = props;
  
  return (
   <div className='List'>
      <ul>
        {taskArr.map((task,idx) => {
          return <li onClick={() => {
            //console.log(`Element with ${idx} is Deleted`);
            handleDelete(idx)
          }} key={idx}>{task}</li>
        })}
      </ul>
    </div> 
  )
}

export default Lists;
