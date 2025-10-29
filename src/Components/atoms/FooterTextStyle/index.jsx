
import {styled} from 'styled-components';
import { GlobalStyle } from '../GlobalComponents';

const Footer = (props) => {
  return (
    <TextArea>
      <IconStyle src={props.src} alt={props.alt}/>
      <Link href={props.link} target={'_blank'}>{props.text}</Link>
    </TextArea>
  )}

  export default Footer;

 const TextArea = styled.div`
 display: flex;
 gap:5px;
 
 ` 
 const Link = styled.a`
    color: #FFFFFF;
    text-decoration: none;
    font-size: 1.2rem;
    `   

const IconStyle = styled.img`
    color: #FFFFFF;
    margin: 0 10px;
    height: 1.2rem;
    width: 1.2rem
  `;    