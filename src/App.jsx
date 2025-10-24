//import './App.css'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
//import Home from './pages/Home'
import { Outlet } from 'react-router-dom'
import styles from './App.module.css'


function App() {
  

  return (
    <>
      <div className={styles.container_main}>
        <NavBar/>
        <Outlet/>
        <Footer/>
      </div>
    </>
  )
}

export default App
