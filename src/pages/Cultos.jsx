import React from 'react'
import styles from './Cultos.module.css'
import {
  FaHandsPraying,
  FaPersonPraying,
  FaBookBible,
  FaPeopleGroup,
  FaLocationDot,
} from "react-icons/fa6";


const Cultos = () => {
  
  return (
     <div className={styles.container}>
      <div className={styles.card}>
        <h2>⛪ Horários dos Cultos</h2>

        <div className={styles.item}>
          <FaHandsPraying className={styles.icon} />
          <div>
            <strong>Domingo</strong>
            <br />
            19h — Culto de Louvor e Adoração
          </div>
        </div>

        <div className={styles.item}>
          <FaPersonPraying className={styles.icon} />
          <div>
            <strong>Terça-feira</strong>
            <br />
            20h — Culto de Oração
          </div>
        </div>

        <div className={styles.item}>
          <FaBookBible className={styles.icon} />
          <div>
            <strong>Quinta-feira</strong>
            <br />
            20h — Estudo Bíblico
          </div>
        </div>

        <div className={styles.item}>
          <FaPeopleGroup className={styles.icon} />
          <div>
            <strong>Sábado</strong>
            <br />
            18h — Culto Jovem
          </div>
        </div>

        <p className={styles.endereco}>
          <FaLocationDot className={styles.iconLocal} />
          Rua Esperança, 120 - Centro
        </p>
      </div>
    </div>
  );
}

export default Cultos