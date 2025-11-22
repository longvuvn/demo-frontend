import axios from 'axios';
import React, { useEffect, useState } from 'react'

export default function DemoAxios() {
    const [posts, setPosts] = useState([]);
    const [newPost, setNewPost] = useState({
        title: "",
        body: ""
    });

    const API_URL = "https://jsonplaceholder.typicode.com/posts";

    //get post
    const getPosts = async () => {
        const res = await axios.get(API_URL);
        setPosts([...posts, res.data]);
    }

    //create post
    const addPost = async () => {
        const res = await axios.post(API_URL, newPost);
        setNewPost([...posts, res.data]);
        setNewPost({ title: "", body: "" });
    }

    //update post
    const updatePost = async (id) => {
        const res = await axios.put(`${API_URL}/${id}`, {
            title: "update",
            body: "update"
        })
        setPosts(posts.map((post) => (post?.id === id ? { ...post, ...res.data } : post)));
    }


    const deletePost = async (id) => {
        const res = await axios.put(`${API_URL}/${id}`)
        setPosts(posts.filter((post) => post.id !== id));
    }
    useEffect(() => {
        getPosts();
    }, [])

    console.log(posts);
    return (
        <div>

            <input
                type='text'
                placeholder='title'
                value={newPost?.title}
                onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
            />
            <br />
            <input
                type='text'
                placeholder='Body'
                value={newPost?.body}
                onChange={(e) => setNewPost({ ...newPost, body: e.target.value })}
            />
            <br />
            <button onClick={addPost}>Them moi</button>
            <button onClick={() => updatePost(100)}>Update id = 100</button>
            <button onClick={() => deletePost(50)}>Delete id = 50</button>
        </div>
    )
}
