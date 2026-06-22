function Cadastro (props){
  
    return( 
        <section>
         <p> Nome:{props.nome}</p>
         <p> preço {props.price}</p>
         <p> validade {props.validade}</p>
         <p>quantidade {props.quantidade}</p>
        </section>
    )

}export default Cadastro;