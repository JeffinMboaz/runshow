import React from 'react'

function ShowCard({show, onAdd=()=>{}, onRemove=()=>{}, isFav}) {
    const trancate=(text,maxlength=100)=>{
        if(!text) return ""
        if(text.length<=maxlength) return text
        return text.slice(0,maxlength)+"..."
    }
  return (
    <>
      <div className=' flex flex-col border p-4 m-4 w-60'>
        <img src={show.image.medium} alt={show.name} 
        className='w-full h-60 object-cover'
        />
        <h2 className='font-bold'>{show.name}</h2>
        <p>{show.genres}</p>
        <p>{trancate(show.summary,100)} </p>
        
        {isFav ? (
          <button 
          className='bg-red-500 text-white mt-auto p-2 rounded-md hover:bg-red-600'
          onClick={()=>onRemove(show.id)}
          > Remove from Favourites</button>
        ) : (
          <button 
          className='bg-blue-500 text-white mt-auto p-2 rounded-md hover:bg-blue-600'
          onClick={()=>onAdd(show)}
          > Add to Favourites</button>
        )}
      </div>
     
    </>
  )
}

export default ShowCard
