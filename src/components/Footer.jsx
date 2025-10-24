import React from "react";
import styles from "./Footer.module.css";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

const Footer = () => {
  return (
    <footer className={styles.site_footer}>
      <p className={styles.copy_right}>
        © 2025 Talents Home. Todos os direitos reservados.
      </p>
      <p>
        Criado por
        <span className={styles.autor}>Marcos Maiworm</span>
        <a
          a
          href="https://api.whatsapp.com/send?phone=5594981044353&text=Ol%C3%A1%2C%20vi%20seu%20contato%20na%20p%C3%A1gina%20Talents%20Home%20da%20igreja."
          target="_blank"
          rel="noopener noreferrer"
          className={styles.whatsapp_link}
        >
          <WhatsAppIcon />
        </a>
      </p>
    </footer>
  );
};

export default Footer;
