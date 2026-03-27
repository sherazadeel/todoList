import React from 'react'
import { useState } from 'react'
import Todosearch from './Todosearch'
import Todoitems from './Todoitems'

const Todolist = () => {
  const [todos, setTodos] = useState([
    { id: 1, title: null, completed: false },
  ])
  return (
    <div className=" flex flex-col items-center">
      <Todosearch todos={todos} setTodos={setTodos} />
      <Todoitems todos={todos} setTodos={setTodos} />
    </div>
  )
}

export default Todolist
