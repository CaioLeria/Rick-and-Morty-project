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
        <ImageContent>
          <GlobalStyle.H2>{character.name}</GlobalStyle.H2>
          <Image src={character.image} alt={character.name} />
        </ImageContent>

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
  width: 20rem;
  height: auto;
  padding: 2rem;
  background-color: #565656;
  position: fixed;
  top: 0;
  left: 30;
  z-index: 1000;
  margin-top: 2rem;
@media (min-width:768px) {
  width: 50rem;
}
`;
const ContentArea = styled.div`
  display: flex;
  flex-direction:column;
  justify-content: space-between;
  gap: 2rem;
  @media (min-width: 768px) {
    flex-direction:row;
  }
`;
const Content = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
 @media (min-width:768px) {
  width: 50rem;
}`

const ImageContent = styled.div`
  display: flex;
  flex-direction:column;
  align-items: center;
  justify-content: space-between;
 @media (min-width:768px) {
  width: 50rem;
  justify-content: center;
}
`;
const Image = styled.img`
  width: 8rem;
  height: auto;
  border-radius: 8px;
@media (min-width:768px) {
  width: 100%;
  flex-direction: row;
}
`
