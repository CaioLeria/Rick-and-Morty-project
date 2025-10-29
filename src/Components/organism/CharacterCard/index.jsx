import {styled} from 'styled-components';
import * as GlobalStyle from '../../atoms/GlobalComponents';
import Status from '../../atoms/StatusStyle';
const CharacterCard = ({ character, onClick }) => {
  return (

    <Card onClick={onClick}> 
      <TextArea>
     <GlobalStyle.H3>{character.name}</GlobalStyle.H3>
     <Status
     character={character}
     />
     </TextArea>
      <Image src={character.image} alt={character.name} />
    </Card>
        )}
export default CharacterCard;

const TextArea = styled.div`
   width: 88%;
   margin:0.2rem;
   margin-bottom: 1rem;
   display: flex;
   justify-content:space-between;
   align-items: center;
  gap:0px;
  `
const Card = styled.div`
    width: 15rem;
    height: 20rem;
    background-color: #565656;
    border: 5px solid #07F60F;
    transition: all 0.20s;
    cursor: pointer;
    border-radius: 10px;
    display: flex;  
    flex-direction: column;
    justify-content: center;
    align-items: center;    
    margin: 2rem 2rem;
    box-shadow:0 0 15px rgba(0, 255, 0, 0.7), 
                0 0 5px rgba(0, 255, 0, 0.5); 
                &:hover {
    box-shadow: 0 0 25px rgba(0, 255, 0, 1), 
                0 0 10px rgba(0, 255, 0, 0.8);
  
    transform: scale(1.05); }
    @media (min-width: 768px) {
      width: 25rem;
     height: 28rem;
     padding:1rem;
    }
  `
  const Image = styled.img`
    width: 90%;
    border-radius: 5px;  
    @media (min-width: 768px) {
      width:90%;
    }
  `

