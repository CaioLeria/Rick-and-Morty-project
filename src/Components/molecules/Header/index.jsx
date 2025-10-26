import styled from 'styled-components';
import * as GlobalStyles from '../../atoms/GlobalComponents';

const Header = () => {return (
    <HeaderContainer>
        <GlobalStyles.Label>Rick and Morty Characters</GlobalStyles.Label>
    </HeaderContainer>
)}

export default Header;

const HeaderContainer = styled.div `
background-color: #000000;
padding: 20px;
text-align: center;
`

