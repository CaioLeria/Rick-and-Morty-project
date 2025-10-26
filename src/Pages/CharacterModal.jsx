
import { GET_CHARACTER_DETAILS } from '../Service/Queries';
import { useQuery } from '@apollo/client/react';
import {styled} from 'styled-components';
import { useNavigate, useParams } from 'react-router-dom';

import CharacterDetailBox from '../Components/organism/characterDetailBox';

const CharacterDetails = () => {

  const navigate = useNavigate();
  const { id } = useParams();
    const {error, data, loading} = useQuery(GET_CHARACTER_DETAILS, {
    variables: { id: id },
  });

  const handleClose = () => {
    navigate(-1); 
  };

    if (error) {    
    console.error('Erro da API:', error);
    return (
      <div>
        <p>Error loading characters episodes...</p>
      </div>
    );

    }
    if (loading) return <div><p>Carregando detalhes do personagem...</p></div>;   
    
    const character = data?.character;

    return (
    <ModalContainer onClick={handleClose}>
        <CharacterDetailBox character={character} 
        onClick={handleClose}
        onMouseDown={(e) => e.stopPropagation()}
        />
    </ModalContainer>
  );
}
   
export default CharacterDetails;

const ModalContainer = styled.div`
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.70);
  display: flex;
  justify-content: center;
  align-items: center;
 position: fixed; 
  top: 0;        
  left: 0;         
  z-index: 9999;
  `