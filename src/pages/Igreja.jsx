import React from "react";
import styles from "./Igreja.module.css";

const Igreja = () => {
  return (
    <div className={styles.containerIgreja}>
      <h1>Rising Up</h1>
      <h2 className={styles.reveal_effect}>
        Uma Igreja CRESCENDO em{" "}
        <span>
          <strong>R</strong>elacionamento,
        </span>{" "}
        <span>
          <strong>I</strong>nstrução{" "}
        </span>
        <span>
           e <strong>S</strong>obrenatural
        </span>
      </h2>
    </div>
  );
};

export default Igreja;
