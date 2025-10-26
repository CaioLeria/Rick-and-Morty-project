import {styled} from 'styled-components';

const BackButton = ({ onClick }) => {
  return (
    <div onClick={onClick}>
        <BackIcon src='/arrow_back_24dp_1F1F1F 1.svg' alt='Back Button'></BackIcon>
    </div>
  );
};

export default BackButton;


const BackIcon = styled.img`
width: 3rem;
height: 3rem;
cursor: pointer;
`