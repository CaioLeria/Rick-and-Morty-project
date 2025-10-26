import {styled} from 'styled-components';
import React from 'react';

const CharacterCard = ({ character }) => {
  return (

    <Card>
     <h1>{character.name}</h1>
     <h3>{character.status}</h3>
      <Image src={character.image} alt={character.name} />
    </Card>
        )}
export default CharacterCard;

const Card = styled.div`
    width: 15rem;
    height: 20rem;
    border: 5px solid #07F60F;
    border-radius: 10px;
    display: flex;  
    flex-direction: column;
    justify-content: center;
    align-items: center;    
    margin: 3rem;
    box-shadow:0 0 15px rgba(0, 255, 0, 0.7), 
                0 0 5px rgba(0, 255, 0, 0.5); 
  `
  const Image = styled.img`
    width: 90%;
    height: 10rem;
    border-radius: 5px;  
  `

