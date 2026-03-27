import React from 'react'
import { useState } from 'react'

const Todosearch = ({ todos, setTodos }) => {
  const [searchTodo, setSearchTodo] = useState("");
  const handleSearch = () => {
    if (searchTodo.trim().length > 0) {
      setTodos((prevTodos) => [
        ...prevTodos,
        { id: todos.length, title: searchTodo, completed: false }
      ]
      )
      setSearchTodo("");
    }
    else {
      alert("Please enter a valid task");
    }

  }

  return (
    <>
      <h1 className='text-center font-extrabold mt-5 font-mono text-[50px]'>TodoList With Props</h1>
      <div className='flex justify-center items-center gap-2 mt-10 mb-10'>
        <input className='w-[700px] h-12 border px-6 text-[20px] rounded-sm outline-none shadow-lg' value={searchTodo} onChange={(e) => setSearchTodo(e.target.value)} type="text" placeholder="Search for a task ..." />
        <button className='border h-12 px-6 text-[20px] font-semibold hover:delay-100 hover:transition-all font-mono rounded-md shadow-lg hover:bg-red-600 hover:text-white' onClick={handleSearch} type="submit">Search</button>
      </div>
    </>
  )
}

export default Todosearch
