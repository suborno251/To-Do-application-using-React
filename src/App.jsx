import { useEffect, useState } from 'react'
import './styles.css'
import NewToDoForm from './NewTodoForm'
import TodoItem from './todoItem'
import ToDoList from './todoList'

export default function App() {

  const [todos, setTodos] = useState(()=>{
    const LocalValue = localStorage.getItem('Item')
    if (LocalValue === null) return []

    return JSON.parse(LocalValue)
  })


  useEffect(()=>{
    localStorage.setItem('Item',JSON.stringify(todos))
  },[todos])


  function addTodo(title) {
    setTodos((currentTodos) => {
      return [
        ...currentTodos,
        {
          id: crypto.randomUUID(),
          title,
          completed: false
        }
      ]
    })
  }

  function toggleTodos(id, completed) {
    setTodos(currentTodos => {
      return currentTodos.map(todo => {
        if (todo.id === id) {
          return { ...todo, completed }
        }
        return todo
      })
    })
  }


  function deleteTodos(id) {
    setTodos(currentTodos => {

      return currentTodos.filter(todo => todo.id !== id)
    })
  }
  return (
    <>
      <NewToDoForm onSubmit={addTodo}/>
      <h1>To-Do List</h1>
      <ToDoList todo={todos} toggleTodos={toggleTodos} deleteTodos={deleteTodos}/>
    </>
  )
}