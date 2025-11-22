import React, { useState } from 'react'

export default function TodoItem({ todo, deleteTodo, onEdit }) {
    return (
        <li className='todo-item'>
            <label className='todo-label'>
                <input type="checkbox" checked={todo?.completed}></input>
                <span>{todo?.title}</span>
            </label>
            <label>
                <button onClick={() => deleteTodo(todo?.id)}>
                    Delete
                </button>
                <button onClick={() => onEdit(todo)}>
                    Edit
                </button>
            </label>
        </li >
    )
}