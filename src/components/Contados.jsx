import React from 'react'
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import styles from './Contatos.module.css'
import InstagramIcon from '@mui/icons-material/Instagram';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import FacebookIcon from '@mui/icons-material/Facebook';


const Contados = ({ dados }) => {
  return (
    <ul className={styles.wrapper}>
      <li className={`${styles.whatsapp} ${styles.icon}`}>
        <span className={styles.tooltip}>Whatszapp</span>
        <a className= {styles.link} href={dados.watzapp} ><WhatsAppIcon sx={{ fontSize: 40 }} strokeWidth={3}/></a>
      </li>
      <li className={`${styles.instagram} ${styles.icon}`}>
        <span className={styles.tooltip}>Instagram</span>
        <a className= {styles.link} href={dados.instagram} ><InstagramIcon sx={{ fontSize: 40 }} strokeWidth={3}/></a>        
      </li>
      <li className={`${styles.email} ${styles.icon}`}>
        <span className={styles.tooltip}>Email</span>
        <a className= {styles.link} href={`mailto:${dados.email}`} ><MailOutlineIcon sx={{ fontSize: 40 }} strokeWidth={3}/></a>        
      </li>
      <li className={`${styles.facebook} ${styles.icon}`}>
        <span className={styles.tooltip}>Facebook</span>
        <a className= {styles.link} href={dados.facebook} ><FacebookIcon sx={{ fontSize: 40 }} strokeWidth={3}/></a>        
      </li>
        
        

    </ul>
  )
}

export default Contados