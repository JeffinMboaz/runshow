import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
    return (
        <div className='bg-gray-900 text-white py-4 px-6 flex justify-between'>
            <h1 className='text-xl font-bold'>shows</h1>
            <div className=' space-x-6'>
                <Link to='/' className=' hover:text-blue-400'>Favourites</Link>
                <Link to='/search' className=' hover:text-blue-400'>search</Link>
            </div>
        </div>
    )
}

export default Navbar
