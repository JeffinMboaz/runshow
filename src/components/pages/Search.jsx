import React, { useState } from 'react'
import ShowCard from '../ShowCard'
import Sidebar from '../Sidebar'
function Search({
    addToFavourites,
    removeFromFavourites,
    favourites=[]
}) {

const[query, setQuery]=useState("")
const[result, setResult]=useState([])

const searchShow=async (e)=>{
    e.preventDefault()

    const res= await fetch(`https://api.tvmaze.com/search/shows?q=${query}`)
    const data= await res.json()

    setResult(data.map(i=>i.show))
    console.log(data)
 
}



    return (
        <div className='flex'>
<Sidebar favourites={favourites}/>
            <div className='p-6 w-full'>    
                
                <div className='m-auto mt-20'>
                    <form  onSubmit={searchShow}>
                        <input type='text'
                            className='border border-gray-400 p-2 rounded-l-md w-80 focus:outline-none'
                            placeholder='Search for shows'
                            value={ query}
                            onChange={ (e)=>setQuery(e.target.value)}   
                        />
                        <button type='submit' className='bg-blue-500 text-white p-2 rounded-r-md hover:bg-blue-600'>Search</button>
                    </form>
                </div>

                <div className=' flex flex-wrap justify-center mt-10'>
                  {result.map((show)=>(
                    <ShowCard key={show.id} show={show} 
                    isFav={favourites.some((fav)=>fav.id===show.id)}
                    onAdd={addToFavourites}
                    onRemove={removeFromFavourites}
                    />
                  ))}
                </div>
            </div>
        </div>
    )
}

export default Search
