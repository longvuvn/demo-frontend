import React from 'react'
import { useNavigate } from 'react-router-dom';

export default function Home() {
    const navigator = useNavigate();

    return (
        <>
            <div>Home</div>
            <button onClick={() => navigator("/dashboard")}>Go to Dashboard</button>
        </>
    )
}
