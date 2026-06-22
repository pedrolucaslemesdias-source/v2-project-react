import { useState } from 'react' // 1. PASSO IMPORTANTE: Importar o useState
import Logo from './Components/Logo'
import Cadastro from './Components/Cadastro'
import Formu from './Components/Formu'
import Armazenamento from './Armazenamento'
import './App.css'

function App() {
  // 2. Criamos o estado que vai guardar a lista de produtos cadastrados
  const [armazenar, setArmazenar] = useState([]);

  // 3. Criamos a função que recebe o novo produto do formulário e adiciona na lista
  function adicionarNovoProduto(novoProduto) {
    // Usamos o "spread operator" (...) para manter os produtos antigos e adicionar o novo
    setArmazenar([...armazenar, novoProduto]);
  }

  return (
    <>
       <Logo/>
        <h3>Requisitos</h3>
        <div>
          <hr />
          <Cadastro nome="chocolate" price="45,70" validade=" 01/07/2030" quantidade=" 5 barras no maximo"/>
          <hr />
          <Cadastro nome="Leite condensado" price="" validade="07/08/2027" quantidade=": 4"/>
          <hr />
       </div>

       {/* 4. Passamos a função de adicionar para o componente Formu */}
       <Formu adicionarproduto={adicionarNovoProduto} />

       {/* 5. Passamos o estado com a lista de produtos para o componente Armazenamento */}
       <Armazenamento armazenar={armazenar}/>
    </>
  )
}

export default App
