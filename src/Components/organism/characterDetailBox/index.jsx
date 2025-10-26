import React from 'react';
import styled from 'styled-components';
import * as GlobalStyle from '../../atoms/GlobalComponents';
import BackButton from '../../atoms/BackButton';
import EpisodesBox from '../../molecules/EpisodesBox';

const CharacterDetailBox = ({ character, onClick }) => {
  if (!character) return null;

  const handleBoxClick = (e) => {
    e.stopPropagation();
  };


  return (
    <DetailBox onClick={handleBoxClick}>
      <BackButton onClick={onClick}/>
      <ContentArea>
        <Content>
          <GlobalStyle.H2>{character.name}</GlobalStyle.H2>
          <Image src={character.image} alt={character.name} />
        </Content>

        <Content>
          <GlobalStyle.H2>Episodes</GlobalStyle.H2>
          <EpisodesBox character={character} />
         
        </Content>
      </ContentArea>
    </DetailBox>
  );
};

export default CharacterDetailBox;

const DetailBox = styled.div`
  width: 50rem;
  height: auto;
  padding: 2rem;
  background-color: #565656;
   position: fixed;
  top: 0;
  left: 30;
  z-index: 1000;
  margin-top: 8rem;

`;
const ContentArea = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 2rem;
  margin-top: 2rem;
`;
const Content = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
 
`;
const Image = styled.img`
  max-width: 100%;
  height: auto;
  border-radius: 8px;
`
