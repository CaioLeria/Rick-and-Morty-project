import * as GlobalStyle from '../Components/GlobalComponents';
import CharacterCard from '../Components/CharacterCard';
import { GET_CHARACTERS } from '../Service/Queries';
import { useQuery } from '@apollo/client/react';

const CharacterList = () => {
  const { loading, error, data } = useQuery(GET_CHARACTERS, {variables :{ page: 1 }});
  if (loading) return <p>Loading...</p>;
  if (error) {
    console.error("Erro da API:", error);
    return <p>Error loading characters</p>};

  const characters = data?.characters?.results || [];
  console.log(characters);

  return (
    <GlobalStyle.Container>
      {characters.map(char => (
        <CharacterCard
          key={char.id}
          character={char}
          onClick={() => console.log('Navegar para detalhes')}
        />
      ))}
    </GlobalStyle.Container>
  );
};

export default CharacterList;