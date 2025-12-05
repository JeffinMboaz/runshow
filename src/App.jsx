import React, { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Favourites from './components/pages/Favourites'
import Search from './components/pages/Search'

function App() {
  const [favourites, setFavourites]=useState([])
  const addToFavourites=(show)=>{
    if(!favourites.some((fav)=>fav.id===show.id)){
      setFavourites([...favourites, show])
    }
  }
  const removeFromFavourites=(id)=>{
    setFavourites(favourites.filter((fav)=>fav.id !==id))
  } 
  return (
    <>
     <BrowserRouter>
     <Navbar/>
     <Routes>

      <Route path='/' element={< Favourites
      favourites={favourites}
      removeFromFavourites={removeFromFavourites}
      />} />
      <Route path='/search' element={<Search
      favourites={favourites}
      addToFavourites={addToFavourites}
      removeFromFavourites={removeFromFavourites}
      />} />

     </Routes>
     </BrowserRouter>
    </>
  )
}

export default App
