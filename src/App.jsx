import CharacterList from './Pages/CharacterList.jsx';
import { GlobalStyle } from './Components/atoms/GlobalComponents';
import Footer from './Components/molecules/Footer';
import Header from './Components/molecules/Header';
import CharacterModal from './Pages/CharacterModal.jsx';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {

    return (
    
    <BrowserRouter> 
      <GlobalStyle/>
      <Header/>
      <Routes>
        
        <Route path="/" element={<CharacterList/>} />
        <Route path="/character/:id" element={
          <>
            <CharacterList/>
            <CharacterModal isRerouted={true} /> 
          </>
        } />

      </Routes>

      <Footer/> 
    </BrowserRouter>
  )
}

export default App;
