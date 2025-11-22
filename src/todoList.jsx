import TodoItem from "./todoItem"

export default function ToDoList({ todo, toggleTodos, deleteTodos }) {
    return (
        <ul className='list'>
            {todo.length === 0 && "Empty Field"}
            {todo.map(element => {
                return (
                    <TodoItem 
                    {...element}
                    // id={element.id} 
                    // completed={element.completed} 
                    // title={element.title} 
                    key={element.id} 
                    toggleTodos={toggleTodos}
                    deleteTodos={deleteTodos}
                    />
                )
            })}
        </ul>
    )
}