

export default function TelaDeContato (){
    return(
    <>
    
    <div className=" bg-blue-400  h-screen flex  items-center  justify-center">

      <div className="bg-white w-4/5 h-150 rounded-xl p-13 flex-col gap-2" >
       <h1 className="font-bold ">Entrar em contato</h1>

       <p>Caso tenha se interessado nos meus serviços, entrar em contato via email. Veja abaixo os serviços disponiveis: </p>

     <ul>

<li>Desenvolvimento Web</li>
<li>Desenvolvimento de aplicativos</li>
<li>Especialista em Java</li>

  </ul>

      <input className="border-gg bg-orange-300 font-bold rounded-xl  p-2" type="text" placeholder="Digite seu email" />
      <input className="border-gg bg-orange-300 font-bold rounded-xl ml-2 p-2"  type="text" placeholder="Digite sua mensagem" />

      <button className=" w-20 h-10 bg-yellow-300 rounded-xl ml-2 ">Enviar</button>

      </div>
   

      <div>
        <img src="" alt="" />
      </div>


 </div>
    
    
    
    </>

 )

}