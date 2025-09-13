
import './App.css'
import ProjectDetails from './components/ProjectDetails/ProjectDetails'
import HomeScreen from './components/Screen/HomeScreen'
import { Route, Routes } from 'react-router-dom'

function App() {


  return (
    <>
    <div className="App">
      <Routes>
     <Route path='/' element={<HomeScreen/>}/>
      <Route path='/project/:id' element={<ProjectDetails/>}/>
      </Routes>
     

    </div>
   
    </>
  )
}

export default App
