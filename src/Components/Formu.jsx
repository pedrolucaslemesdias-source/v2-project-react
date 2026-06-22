import { useState } from "react";

function Formu({ adicionarproduto }) {
  const [product, setProduct] = useState("");
  const [quant, setQuant] = useState(""); // Começar vazio melhora o placeholder de número

  function salvarproduto(evento) {
    evento.preventDefault(); // 1. Corrigido o erro de digitação aqui

    if (!product || !quant) {
      alert("Preencha todos os campos!");
      return;
    }

    // 2. Cria o objeto com os nomes exatamente iguais aos que seu componente de lista espera
    const novoProduto = { 
      product: product, 
      quant: Number(quant) // Garante que a quantidade seja salva como número
    };

    // 3. Envia o novo produto para a função que veio por prop
    adicionarproduto(novoProduto);

    // 4. Limpa os campos do formulário após salvar
    setProduct("");
    setQuant("");
  }

  return (
    // 5. Envolvemos os campos em uma tag <form> para o botão submit funcionar
    <form onSubmit={salvarproduto}>
      <section>
        <input 
          type="text"
          value={product}
          placeholder="Nome do produto"
          onChange={(e) => setProduct(e.target.value)} 
        />
        <p>{product}</p>

        <input 
          type="number" 
          value={quant}
          placeholder="Informe a quant. ex: 10"
          onChange={(e) => setQuant(e.target.value)}
        />
        <p>{quant}</p>
        
        {/* 6. Corrigido o tipo para "submit" */}
        <button type="submit">Salvar</button>
      </section>
    </form>
  );
}

export default Formu;
