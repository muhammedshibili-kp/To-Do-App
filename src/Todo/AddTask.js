import React, { useEffect, useState } from 'react'

const AddTask = ({ addTask, editingTask }) => {
  const [value, setValue] = useState("")

  useEffect(() => {
    if (editingTask) {
      setValue(editingTask.title)
    }
  }, [editingTask])

  const addItem = () => {
    if (value.trim() !== "") {
      addTask(value.trim())
      setValue("")
    } else {
      alert('Enter your Task')
    }
  }

  return (
    <div className='add-task'>
      <input
        className='input-text'
        type='text'
        placeholder='Enter your Task'
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      <button onClick={addItem} className='add-btn'>
        <b>Add</b>
      </button>
    </div>
  )
}

export default AddTask
