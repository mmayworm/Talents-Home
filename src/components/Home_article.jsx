
import styles from "./Home_article.module.css";
import { useNavigate } from "react-router-dom";


const Home_article = ({ dados }) => {
  const navigate = useNavigate();
  const handleSaimaMais = (parametro) => {
    navigate("/saibaMais", { state: parametro });
  };
  

  return (
    <article className={styles.article_container}>
      
        {dados
          ? dados.map((dado) => (
              <>
                <div className={styles.article_presentation}>
                  <h1>{dado.name}</h1>
                  <h2>{dado.profissao}</h2>
                  <p>{dado.breve_descricao_apresentacao}</p>
                  <button className={styles.btn} onClick={()=>handleSaimaMais(dado)}>
                    Saiba mais
                  </button>
                </div>
                
                  <div className={styles.article_img}>
                    <img src={`${dado.email_id}.png`} />
                  </div>
                
              </>
            ))
          : ""}
          
      
    </article>
  );
};

export default Home_article;
