import {styled} from 'styled-components';

const EpisodesBox = ({ character }) => {
  if (!character || !character.episode || character.episode.length === 0) {
    return (
      <Box>
        <p>No episodes found for this character.</p>
      </Box>
    );
  }
    return (
    <Box>
      <EpisodeList>
    {character.episode.map((episode) => (
          <EpisodeName key={episode.id}>
            {episode.name}
          </EpisodeName>
        ))}
      </EpisodeList>
    </Box>
  )
}

export default EpisodesBox;

const Box = styled.div`
  background-color: #2C2C2C;
  border-radius: 2px;
  padding: 1rem;
  width: 25rem;
  height: 30rem;
  border: 2px solid #D3F607;
  overflow-y: auto;
  `
const EpisodeList = styled.ul`
  list-style-type: none;
  padding: 0;
  margin: 0.5rem;
  `
const EpisodeName = styled.li`
    color: #D3F607;
    margin-bottom: 0.5rem;
    `


