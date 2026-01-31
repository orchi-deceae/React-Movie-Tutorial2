
import { createContext, useContext, useState, useEffect } from "react";

const movieContext = createContext()

export const useMovieContext = () => useContext(movieContext)

export const MovieProvider = ({children}) => {
    const [favourites, setFavourites] = useState([[]])

    useEffect(() => {
        const storedFavs = localStorage.getItem('favourites')
        
        if (storedFavs) setFavourites(JSON.parse(storedFavs))
    }, [])

    useEffect(() => {
        localStorage.setItem('favourites', JSON.stringify(favourites))
    }, [favourites])

    function addToFavourites(movie){
        setFavourites(prev => [...prev, movie])
    }

    function removeFromFavourites(movieId){
        setFavourites(prev => prev.filter(movie => movie.id !== movieId))
    }

    function isFavourite(movieId){
        return favourites.some(movie => movie.id === movieId)
    }

    const value = {
        favourites,
        addToFavourites,
        removeFromFavourites,
        isFavourite
    }

    return <movieContext.Provider value={value}>
        {children}
    </movieContext.Provider>
}