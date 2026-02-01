import { Link } from 'react-router-dom';
import { FaBell } from 'react-icons/fa';
import Container from './Container';
import styles from './Navbar.module.css';
import logo from '../../img/planurb_logo.png';
import UserMenu from './UserMenu';

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <Container>
        <Link to="/">
          <img src={logo} alt="PlanUrb" className={styles.logo_img} />
        </Link>
        <div className={styles.right_section}>
          <ul className={styles.list}>
            <li className={styles.item}>
              <Link to="/">Home</Link>
            </li>
            <li className={styles.item}>
              <Link to="/ocorrencias">Ocorrências</Link>
            </li>
            <li className={styles.item}>
              <Link to="/localizacao">Localização</Link>
            </li>
            <li className={styles.item}>
              <Link to="/dashboard">Dashboard</Link>
            </li>
          </ul>
          <div className={styles.user_area}>
            <FaBell className={styles.notification_icon} />
            <UserMenu />
          </div>
        </div>
      </Container>
    </nav>
  );
}

export default Navbar;
