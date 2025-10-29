import FooterStyledText from '../../atoms/FooterTextStyle';
import {styled} from 'styled-components';

const Footer = () => {
  return (
    <FooterStyled>
     
     <FooterStyledText
       src="github-mark-white.svg"
       alt="GitHub Icon"
       link="https://github.com/CaioLeria"
       text="/CaioLeria"/>
       
       <FooterStyledText
       src="mail_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg"
       alt="Email Icon"
       link="mailto:caioleria2100@gmail.com"
       text="caioleria2100@gmail.com"/>
       
       <FooterStyledText
       src="mobile_hand_left_24dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg"
       alt="phone Icon"
       link="tel:+5511999621810"
       text="999621810"/>
       
    </FooterStyled>
  )}

  export default Footer;

  const FooterStyled = styled.footer`
    background-color: #000000;
    color: #FFFFFF;
    align-items: center;
    justify-content: space-between;
    display: flex;
    flex-direction:column;
    width: 100%;
    height: 8rem;
    padding: 1rem 2rem;
   @media (min-width: 768px) {
      flex-direction: row;
      margin-top: 0;
    }
    `;

