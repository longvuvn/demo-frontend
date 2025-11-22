import React, { useState } from 'react'
import './style.css'
export default function Card({ student }) {
    const [studentDetail, setStudentDetail] = useState(false);

    const getStudent = () => {
        setStudentDetail(prev => !prev)
    }
    return (
        <div className='card'>
            Name: {student?.name}<br />


            <button onClick={getStudent}>
                {
                    studentDetail ? "Ẩn đi" : "Hiện lên"
                }
            </button>
            {
                studentDetail && (
                    <>
                        ID: {student?.id}<br />
                        Age: {student?.age}
                    </>
                )
            }
        </div>
    )
}

export function CardAPI({ film }) {
    return (
        <div className='card'>
            ID: {film?.id}<br />
            Title: {film?.title}<br />
            Body: {film?.body}
        </div>
    );
}

