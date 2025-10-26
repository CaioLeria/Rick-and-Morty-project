import CharacterList from './Pages/CharacterList.jsx' 
import { GlobalStyle } from './Components/atoms/GlobalComponents' 
import Footer from './Components/molecules/Footer' 
import Header from './Components/molecules/Header' 
import { BrowserRouter } from 'react-router-dom'
function App() {

  return (
    
    <>
    <BrowserRouter> 
      <GlobalStyle/>
      <Header/>
      <CharacterList/>
      <Footer/>
    </BrowserRouter>
      
    </>
  )
}

export default App
