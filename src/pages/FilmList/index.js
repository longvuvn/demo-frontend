import React, { useEffect, useState } from 'react'
import { CardAPI } from '../../components/Card'
export default function FilmList() {
    const [films, setFilms] = useState([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then(res => res.json())
            .then(data => setFilms(data))
    }, [])
    return (
        <>

            {
                films?.map((film) => (
                    <CardAPI key={film?.id} film={film} />
                ))
            }

        </>
    )
}
