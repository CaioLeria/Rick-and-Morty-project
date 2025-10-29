import {styled, createGlobalStyle} from 'styled-components';

export const Container = styled.div`
  width: 100%;
  min-height: 100vh;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  background-color: #2C2C2C;
  `
 export const H1 = styled.h1`
   color: #07F60F;
   font-size: 2rem;
   `
    export const H2 = styled.h2`
   color: #07F60F;
   font-size:  1rem;
   @media (min-width: 768px) {
     font-size:  1.5rem;
   }
   `
    export const H3 = styled.h3`
   color: #07F60F;
   font-size: 1.125rem;
   `
    export const Label = styled.label`
   color: #07F60F;
   font-size: 2.375rem;
   font-weight:bold;
   `
  export const StatusColor = {
    alive: '#07F60F',
    dead: '#FF1F1F',
    unknown: '#D3F607',
};
export const GlobalStyle = createGlobalStyle` 
* {
    box-sizing: border-box; 
}
  body, html, #root {
    margin: 0;
    padding: 0;
    width: 100%;
    min-height: 100vh;
    font-family:"Parkinsans", sans-serif;
    }
  a{
    text-decoration: none;
    color: #ffffff;
  }
`;