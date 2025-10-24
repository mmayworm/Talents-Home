import React from "react";
import styles from './Footer2.module.css'

const Footer2 = () => {
  return (
    <footer>
      <p className={styles.copy_right}>
        © 2025 Talents Home. Todos os direitos reservados.
      </p>
      <p className={styles.developer_info}>
        Desenvolvido por: Marcos Maiworm
        <a href="seu-link-aqui.com" target="_blank">
          Marcos
        </a>
      </p>
    </footer>
  );
};

export default Footer2;
