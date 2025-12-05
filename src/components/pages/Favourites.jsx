import React from 'react'
import ShowCard from '../ShowCard'
function Favourites({favourites=[],removeFromFavourites}) {
  return (
    <>
   
{
favourites.length ===0 ?(
    <p>No favourites shows yet. use the search page to add some</p>
):(
    <div className='flex flex-warp mt-4' >

{favourites.map((show)=>(
    <ShowCard key={show.id}
    show={show}
    isFav={true}
    onRemove={removeFromFavourites}
    />      
)
)}

    </div>
)
}
    </>
  )
}

export default Favourites
