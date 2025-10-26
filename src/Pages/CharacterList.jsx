import Footer from '../Components/atoms/FooterTextStyle';
import * as GlobalStyle from '../Components/atoms/GlobalComponents';
import CharacterCard from '../Components/organism/CharacterCard';
import { GET_CHARACTERS } from '../Service/Queries';
import { useQuery } from '@apollo/client/react';
import {styled} from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState, useCallback } from 'react';



const CharacterList = () => {
  const navigate = useNavigate();
  const [isFetching, setIsFetching] = useState(false); 

  const { loading, error, data, fetchMore } = useQuery(GET_CHARACTERS, {
    variables: { page: 1 },
  });

  if (error) {
    console.error('Erro da API:', error);
    return (
      <Container>
        <p>Error loading characters...</p>
      </Container>
    );
  }

  const characters = data?.characters?.results || [];
  const nextPageIndex = data?.characters?.info?.next;
  
  const handleLoadMore = useCallback(() => {
    if (!nextPageIndex || isFetching) return; 
    setIsFetching(true); 
    
  
    fetchMore({
      variables: { page: nextPageIndex },
      updateQuery: (prev, { fetchMoreResult }) => {
        setIsFetching(false);

        if (!fetchMoreResult) return prev;

        return {
          characters: {
            ...fetchMoreResult.characters,
            results: [
              ...prev.characters.results,
              ...fetchMoreResult.characters.results,
            ],
          },
        };
      },
    }).catch(e => {
      console.error("Fail to load data", e);
      setIsFetching(false);
    });
  }, [nextPageIndex, isFetching, fetchMore]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollThreshold = 300; 

      if (
        window.innerHeight + window.scrollY >= 
        document.documentElement.scrollHeight - scrollThreshold
      ) {
        handleLoadMore();
      }
    };
    window.addEventListener('scroll', handleScroll);
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleLoadMore]);

  
  const handleCardClick = (id) => {
    console.log("Navigating to character ID:", id);
    //navigate(`/character/${id}`);
 };


  return (
    <GlobalStyle.Container>
    
      {characters.map((char) => (
        <CharacterCard 
          key={char.id} 
          character={char} 
          onClick={() => handleCardClick(char.id)} 
        />
      ))}

      {isFetching && nextPageIndex && (
        <LoadingIndicator>Loaging...</LoadingIndicator>
      )}

    </GlobalStyle.Container>
  );
};

export default CharacterList;

const LoadingIndicator = styled.div`
  width: 100%;
  text-align: center;
  padding: 20px 0;
  color: #07F60F;
  font-size: 1.2rem;
  font-weight: bold;
`;