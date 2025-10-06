import './styles.css'
export default function CartaoDestaque({imagem, titulo, descricao, mostrarBotao, imagemDireita}) {
    return (
        <div className='cartaoDestaque'>
         <div className={`simagem ${imagemDireita ? "direita" : ""}`}>
          <img src={imagem}/>
         </div>
         <div className='info'>
         <h1>{titulo}</h1>
         <p>{descricao}</p>
         </div>
         {mostrarBotao &&
           <button>Clique aqui</button>
        }
        </div>
    )
}