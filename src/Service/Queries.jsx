import { gql } from '@apollo/client';

export const GET_CHARACTERS = gql`
  query GetCharacters($page: Int) {
    characters(page:$page) {
    info{
    next
    }
      results {
        id
        name
        status
        image
      }
    }
  }
`;


export const GET_CHARACTER_DETAILS = gql`
  query GetCharacterDetails($id: ID!) {
    characters(id: $id) {
      id
      name
      image
      episode {
        id
        name
      }
    }
  }
`;