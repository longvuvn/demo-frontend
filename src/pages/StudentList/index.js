import React from 'react'
import Header from '../../components/Header'
import Card from '../../components/Card'

export default function StudentList() {
    const students = [
        {
            id: 1,
            name: "Vũ",
            age: 21
        },
        {
            id: 2,
            name: "Quỳnh",
            age: 20
        }
    ];
    return (
        <>
            <Header title="Đây là Bùi Như Quỳnh" />
            {
                students.map((student) => (
                    <Card key={student?.id} student={student} />
                ))
            }
        </>
    )
}
