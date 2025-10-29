import * as GlobalStyle from '../Components/atoms/GlobalComponents';
import CharacterCard from '../Components/organisms/CharacterCard';
import { GET_CHARACTERS } from '../Service/Queries';
import { useQuery } from '@apollo/client/react'; 
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState, useCallback } from 'react';

const CharacterList = () => {
  const navigate = useNavigate();
  const [isFetching, setIsFetching] = useState(false); 
 
  const handleCardClick = (id) => {
    navigate(`/character/${id}`);
  };

  const { error, data, fetchMore } = useQuery(GET_CHARACTERS, {
    variables: { page: 1 },
  });

  
  if (error) {
    console.error('Erro da API:', error);
    return (
      <GlobalStyle.Container>
        <p>Oops we couldn't load the characters...</p>
      </GlobalStyle.Container>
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
      console.error("Fail to load more data", e);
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
        <LoadingIndicator>Loading...</LoadingIndicator>
      )}
    </GlobalStyle.Container>
  );
};

export default CharacterList;

const LoadingIndicator = styled.div`
  width: 100%;
  text-align: center;
  padding: 2rem 0;
  color: #07F60F;
  font-size: 1.2rem;
  font-weight: bold;
`;