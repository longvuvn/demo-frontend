import React from 'react'
import { useParams } from 'react-router-dom';

export default function User() {
    const { id } = useParams();
    return (
        <div>Đây là user có id là {id}</div>
    )
}
