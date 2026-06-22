function Armazenamento({armazenar}){
    return(
  <div>
        <section className="lista">
      <h2>Animais Cadastrados</h2>

      {armazenar.map(( ) => (
        <div className="card" key={index}>
          <p>nome produto: {armazenar.product}</p>
          <p>quantidade: {armazenar.quant}</p>
        </div>
      ))}
    </section>

  </div>
    )
}export default Armazenamento;