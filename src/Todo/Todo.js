import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './Todo.css'
import AddTask from './AddTask'
import ListTask from './ListTask'
import React, { use, useState } from 'react'

function Todo() {
  const [tasks, setTask] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const addTask = (title) => {
    if (editingIndex !== null) {
      const updatedTasks = [...tasks];
      updatedTasks[editingIndex].title = title;
      setTask(updatedTasks);
      setEditingIndex(null);
    } else {
      const newTask = [...tasks, { title }];
      setTask(newTask);
    }
  };
  const removeTask = (index) => {
    const newTask = [...tasks];
    newTask.splice(index, 1);
    setTask(newTask)
  }
  const editTask = (index) => {
    setEditingIndex(index)
  }

  return (
    <>
      <div className='app'>
        <div className='todo'>
          <b> TODO APP </b>
        </div>
        <div className='add-list'>
          <div className='tasks'>

            <AddTask addTask={addTask}
              editingTask={editingIndex !== null ? tasks[editingIndex] : null} />
          </div>
          <div className='tasks'>
            {tasks.map((task, index) => (
              <ListTask task={task} removeTask={removeTask} index={index} key={index} editTask={editTask} />
            ))}

          </div>
        </div>    
      </div>
    </>
  );
}


export default Todo