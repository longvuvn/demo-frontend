import React, { useEffect, useState } from 'react'
import TodoList from '../../components/TodoList';

export default function TodoPage() {
    const [todos, setTodos] = useState([]);
    const [newTodo, setNewTodo] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [editValue, setEditValue] = useState("");

    useEffect(() => {
        const fetchTodos = async () => {
            setIsLoading(true);
            const res = await fetch('https://jsonplaceholder.typicode.com/todos');
            if (!res.ok) {
                console.error("Đã có lỗi xảy ra");
                setIsLoading(false);
                return;
            }
            const data = await res.json();
            setTodos(data);
            setIsLoading(false);
        };
        fetchTodos();
    }, []);


    const filteredData = todos.filter(item =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const addNewTodo = () => {
        if (newTodo.trim() === "") return;
        const newTask = {
            id: Date.now(),
            title: newTodo,
            completed: false
        };
        setTodos(prev => [...prev, newTask]);
        setNewTodo("");
    };

    const deleteTodo = (id) => {
        setTodos(prev => prev.filter(todo => todo.id !== id));
        if (editingId === id) {
            setEditingId(null);
            setEditValue("");
        }
    };

    const updateTodo = (id, changes) => {
        setTodos(prev => prev.map(todos => (todos.id === id ? { ...todos, ...changes } : todos)));
    };

    const startEdit = (todo) => {
        setEditingId(todo.id);
        setEditValue(todo.title);
    };

    const applyUpdate = () => {
        if (!editingId) return;
        updateTodo(editingId, { title: editValue });
        setEditingId(null);
        setEditValue("");
    };

    if (isLoading) {
        return <p>Loading...</p>;
    }

    return (
        <>
            <div>
                <input
                    type="text"
                    placeholder="Nhập task mới..."
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                />
                <button onClick={addNewTodo}>Add new</button>
            </div>

            <div>
                <input
                    type="text"
                    placeholder="Search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div>
                <input
                    type="text"
                    placeholder="Update"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                />
                <button onClick={applyUpdate} disabled={!editingId}>Update</button>
            </div>

            <TodoList
                todos={filteredData}
                deleteTodo={deleteTodo}
                onEdit={startEdit}
                updateTodo={updateTodo}
            />
        </>
    );
}
