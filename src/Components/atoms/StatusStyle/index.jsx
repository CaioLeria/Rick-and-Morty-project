import * as GlobalStyles from '../GlobalComponents';
import {styled} from 'styled-components';

const Status = ({character}) => {
  const statusColor = GlobalStyles.StatusColor[character.status.toLowerCase()];
 return (
    <StatusText $statusColor={statusColor}>
      {character.status}
    </StatusText>
  );
};

export default Status;

const StatusText = styled.span `
    font-size: 1rem;
    font-weight: lighter;
    color: ${(props) => props.$statusColor};
`
