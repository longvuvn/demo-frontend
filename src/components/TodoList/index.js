import React from 'react'
import TodoItem from '../TodoItem'

export default function TodoList({ todos, deleteTodo, updateTodo, onEdit }) {

    return (
        <ul className='todo-list'>
            {
                todos?.map(todo => (
                    <TodoItem todo={todo} key={todo.id} deleteTodo={deleteTodo} updateTodo={updateTodo} onEdit={onEdit} />
                ))
            }
        </ul>
    )
}