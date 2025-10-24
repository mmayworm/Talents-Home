import { React, useState, useEffect } from 'react'
import styles from './Search.module.css'
import "bootstrap/dist/css/bootstrap.min.css";
import Loading from '../assets/loading.gif';

const Search = (props) => {
    const [search, setSearch] = useState('Desenvolvedor Web')  //pegando dados da escolha do select no front
    const [getProfessionsSelect, setGetProfessionsSelect] = useState('') //pegando as profissoes no banco de dados
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [localData, setLocalData] = useState('')  //pegando dados dos profissionais no banco de dados

    // const handleEnvio = () => {
    //     //Chame a função recebida via props
    //     onDataFromChild(localData)
    //     console.log('Função handleEnvio:' )
    // }
    props.onDataFromChild(localData)

    
    const handleSearch = (event) => {
        event.preventDefault()
        setSearch(event.target.value)
        console.log(search)
    }

    //Função pegar PROFISSIONAIS selecionados
    const fetchProfissinals = async () => {
        try {
            const response = await fetch('https://mmayworm.pythonanywhere.com/person/')
            if(!response.ok){
                throw new Error('Erro requizição get profissionals')
            }
            const jsonData = await response.json()
            const jsonProfissionals = jsonData.filter((person)=> person.profissao.includes(search))
            //setGetProfissionals(jsonProfissionals)
            setLocalData(jsonProfissionals)
            
            console.log(jsonProfissionals)
            // msgHome()
        } catch (error){
        setError (error)
    }finally{
        setLoading(false)
    }
    }   

    //pegando dados das PROFISSÕES selecionadas no select    
    const fetchProfessions = async ()=> {
        try {
            const response = await fetch('https://mmayworm.pythonanywhere.com/person/')
            if (!response.ok){
                throw new Error('Erro na requisição')
            }
            const jsonData = await response.json()
            const profissionals = jsonData.map(profissional=>profissional.profissao)
            console.log(jsonData)
            console.log(profissionals)
            const dadosSet = new Set(profissionals);
            const dadosTratados = [...dadosSet]
            
            setGetProfessionsSelect(dadosTratados)
            console.log(getProfessionsSelect)
            
        } catch (error) {
            setError(error)
        }finally{
            setLoading(false)
        }
    }
useEffect(()=>{
    fetchProfessions();
    // handleEnvio();
    
},[])

if (loading) return <a href="https://lordicon.com/">
    <img src={Loading} className={styles.imgLoading}/>
    </a>;
if (error) return <p>Erro: {error.message}</p>;

  return (
    <div className={styles.selectContainer}>
        <select  onChange={handleSearch}>
            {
                getProfessionsSelect.map(prof=>(
                    <option key={prof} className="rounded-pill">
                        {prof}
                    </option>
                ))
            }
        </select>
        <button className={styles.btn} onClick={fetchProfissinals}>
                    Pesquisar
                </button>
             
      </div>
  )
}

export default Search