import { React, useState } from "react";
import styles from "./Home.module.css";
import Search from "../components/Search";
import Home_article from "../components/Home_article";
import Icone from "../assets/Icone.png";

const Home = () => {
  //PAI
  const [childData, setChildData] = useState([]);

  //função de atualização de estado
  const handleChildData = (dataFromChild) => {
    setChildData(dataFromChild);
    console.log("Dados recebidos do filho:", dataFromChild);
  };

  return (
    <div className={styles.container_main}>
      <div className={styles.headerContainer}>
        <div className={styles.selection_container}>
          <Search onDataFromChild={handleChildData} />
        </div>
        
        <div className={styles.containerIcone}>
          {childData ? (
            ""
          ) : (
            <>
            <h1 className= {styles.titulo}>Talents <span className={styles.casa}>Home</span></h1>
            <img src={Icone} width={"150px"} className={styles.icone} />
            </>
          )}
        </div>

        {childData ? <Home_article dados={childData} /> : ""}
      </div>
    </div>
  );
};

export default Home;
