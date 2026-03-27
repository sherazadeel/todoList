
const Todoitems = ({ todos, setTodos }) => {

  //filter todos that completed
  const finalTodos = todos.filter((todo) => todo.title);

  const handleCheckboxChange = (id) => {
    const updatedTodos = todos.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item
    );
    setTodos(updatedTodos);
  };

  const handleUpdate = (id) => {
    const itemToUpdate = todos.find((item) => item.id === id);
    const updatedValue = prompt("Enter the updated value", itemToUpdate.title); // default value set here

    if (updatedValue !== null) {
      const updatedTodos = todos.map((item) =>
        item.id === id ? { ...item, title: updatedValue } : item
      );
      setTodos(updatedTodos);
    }
  };


  const handleDelete = (id) => {

    const updatedTodos = todos.filter((item) => item.id !== id);
    setTodos(updatedTodos);

  }


  return (
    <>
      <div className='bg-white max-h-[350px] w-[850px] overflow-auto mt-10 rounded-md shadow-lg flex flex-col gap-2 '>
        {
          finalTodos.map((items, index) => (
            <div className='w-full h-14 flex items-center justify-between' key={index}>
              <div className='flex items-center gap-2 '>
                <input type="checkbox" className='ml-2' onChange={() => handleCheckboxChange(items.id)} />
                {items.completed ? (<strike><p className=' text-[18px]'>{items.title}</p></strike>) : (<p className=' text-[18px]'>{items.title}</p>)}
              </div>
              <div className='flex items-center gap-2'>
                <button onClick={() => handleUpdate(items.id, items.title)} className=' border px-4 py-[2px] rounded-md shadow-lg hover:bg-blue-600 hover:text-white text-[18px]'>Update</button>
                <button className='border mr-2 px-4 py-[2px] rounded-md shadow-lg hover:bg-red-600 hover:text-white text-[18px]' onClick={() => handleDelete(items.id)}>Delete</button>
              </div>
            </div>
          ))
        }
      </div>
    </>
  )
}

export default Todoitems
