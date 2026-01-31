
import MovieCard from "../components/MovieCard"
import '../styles/Home.css'
import { useState, useEffect } from "react"
import { search_movie, get_popular_movie } from '../services/api'

function Home(){
    // useState reloads the page but remembers itself, but only except when page is reloaded
    const [searchQuery, setSearchQuery] = useState('');

    const [movies, setMovies] = useState([])
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function load_popular_movies() {
            try {
                const popularMovies = await get_popular_movie()
                setMovies(popularMovies)
            } catch(e){
                console.log(e)
                setError('Failed to load movies...')
            }
            finally{
                setLoading(false)
            } 
        }
        load_popular_movies()
    }, [])

    const handlesearch = async (self) => {
        self.preventDefault()
        if (!searchQuery.trim()) return
        if (loading) return
        
        setLoading(true)
        try {
            const searchMovie = await search_movie(searchQuery)
            setMovies(searchMovie)
            setError(null)
        }
        catch(e){
            console.log(e)
            setError("Failed to search movies...")
        }
        finally {
            setLoading(false)
        }
    }

    return(<>   
    <div className="home">
        <form onSubmit={handlesearch} className="search-form">
            <input
            type="text"
            placeholder="Search for movies..."
            className="search-input"
            value={searchQuery}
            onChange={(ev) => {setSearchQuery(ev.target.value)}}
            />

            <button type='submit' className="search-button">Search</button>
        </form>

        {error && <div className="error-message">{error}</div>}

        {
        loading ? 
        <div className="loading">Loading..</div>
        :
        <div className="movies-grid">
            {movies.map(movie => <MovieCard movie={movie} key={movie.id}/>)}
        </div>
        }

    </div>    
</>)
}

export default Home