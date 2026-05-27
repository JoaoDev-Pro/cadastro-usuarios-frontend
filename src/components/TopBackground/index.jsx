import UsersImage from '../../assets/users.png'
import { Background, Title } from './styles.js'

function TopBackground({ children }) {
    return (
        <Background>
            <img src={UsersImage} alt="Users-Image" />
            {children && <Title>{children}</Title>}
        </Background>
        
    )
}

export default TopBackground