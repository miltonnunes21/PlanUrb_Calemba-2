import React, { useState } from 'react';
import { FaUser } from 'react-icons/fa';
import styles from './UserMenu.module.css';

function UserMenu() {
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const userName = "Usuário"; // Placeholder for logged-in user's name

  const toggleDropdown = () => {
    setDropdownVisible(!dropdownVisible);
  };

  return (
    <div className={styles.user_menu} onClick={toggleDropdown}>
      <div className={styles.user_info}>
        <FaUser />
        <span>Olá, {userName}</span>
      </div>
      {dropdownVisible && (
        <div className={styles.dropdown}>
          <button>Sair</button>
        </div>
      )}
    </div>
  );
}

export default UserMenu;
