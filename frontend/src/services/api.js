
const API_KEY = '8d604c538307edf0fa950ac490f783b3'
const BASE_URL = 'https://api.themoviedb.org/3'


export async function get_popular_movie() {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`)
    const data = await response.json()
    return data.results
}

export async function search_movie(query) {
    try {
        const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`)
        if (!response.ok) throw new Error('Network')
        const data = await response.json()
        return data.results
    }
    catch(e){
        console.log(`Error: ${e}`)
    }
}