import './styles/App.css'
import Favourites from './pages/Favourites'
import Home from './pages/Home'
import NavBar from './components/NavBar'
import { Route, Routes } from 'react-router-dom'
import { MovieProvider } from './contexts/MovieContext'

function App() {
  return (<>
    <MovieProvider>
        <NavBar></NavBar>
        <main className='main-content'>
            <Routes>
                <Route path='/' element={<Home></Home>}></Route>
                <Route path='/favourites' element={<Favourites></Favourites>}></Route>
            </Routes>
        </main>
    </MovieProvider>
</>)
}


export default App
