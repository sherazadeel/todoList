
import Todosearch from "./components/Todosearch"
import Todoitems from "./components/Todoitems"
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Todolist from "./components/Todolist";



const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Todolist />
    },
    {
      path: "/todoItems",
      element: <Todoitems />
    }
  ])
  return (
    <div >
      <RouterProvider router={router} />
    </div>
  )
}

export default App
