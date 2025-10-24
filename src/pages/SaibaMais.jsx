import React from "react";
import { useLocation } from "react-router-dom";
import styles from "./saibaMais.module.css";
import Contatos from "../components/Contados";
import CardsDinamicos from "../components/CardsDinamicos";

const SaibaMais = () => {
  const location = useLocation();
  const dadosRecebidos = location.state;
  console.log(dadosRecebidos);
  return (
    <>
      <div className={styles.containerServicos}>
        <div className={styles.containerImagem}>
          <img src={`${dadosRecebidos.email}.png`} />
        </div>

        <CardsDinamicos dados={dadosRecebidos} />
      </div>
      <Contatos dados={dadosRecebidos} />
    </>
  );
};

export default SaibaMais;
