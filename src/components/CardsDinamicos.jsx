import React from "react";
import styles from "./CardsDinamicos.module.css";

const CardsDinamicos = ({ dados }) => {
  return (
    <div className={styles.container}>
      {dados ? (
        <>
          <h1>{dados.name}</h1>
          <p>{dados.servicos_oferecidos}</p>
        </>
      ) : (
        ""
      )}
    </div>
  );
};

export default CardsDinamicos;
