import React from 'react'
import styles from './Contatos.module.css'

const Contatos = () => {
  return (
    <div className={styles.container}>
<h1>Localização</h1>
    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3685.207788343595!2d-43.208604825059176!3d-22.533887724649716!
    2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x990852d722f607%3A0xcd933ae8f8bc2155!2sCasa%20de%20Portugal%
    20de%20Petr%C3%B3polis!5e0!3m2!1spt-BR!2sbr!4v1760445133234!5m2!1spt-BR!2sbr" width={"1920"} height={"200"} 
    allowfullscreen="" loading={"lazy"} referrerpolicy={"no-referrer-when-downgrade"}></iframe>
    </div>

    
  )
}

export default Contatos