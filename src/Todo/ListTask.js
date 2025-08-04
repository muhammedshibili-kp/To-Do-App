import React from 'react'

export const ListTask = ({ task, index, removeTask, editTask }) => {

  return (
    <div className='list-task'>
      <span className="task-text"><b>{task.title}</b></span>
      <div className="btn-group">
        <button onClick={() => editTask(index)} className='list-btn1'>Edit</button>
        <button onClick={() => { removeTask(index) }} className='list-btn2'>Delete</button>
      </div>
    </div>
  )
}
export default ListTask