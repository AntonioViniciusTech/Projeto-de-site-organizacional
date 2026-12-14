import nav from "../Components/nav"

export default function Usuario(params) {
  return (
    <>
      <nav className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
        
        {/* Sidebar Esquerda (Perfil do Usuário) */}
        <aside className="w-full md:w-80 bg-white border-r border-slate-200 p-6 flex flex-col items-center md:items-start text-center md:text-left shadow-sm">
          <div className="flex flex-col items-center md:items-start w-full">
            
            {/* Foto do Usuário */}
            <div className="w-24 h-24 rounded-full bg-slate-200 overflow-hidden mb-4 border-2 border-slate-300 flex items-center justify-center">
              <img src="" alt="Foto do usuário" className="w-full h-full object-cover" />
            </div>

            {/* Nome da Pessoa */}
            <h1 className="text-xl font-bold text-slate-800 mb-2">
              Nome da pessoa
            </h1>

            {/* Bio */}
            <p className="text-sm text-slate-600 leading-relaxed">
              Descreva sua Bio:  
            </p>

          </div>
        </aside>

        {/* Centro da Tela (Gerenciador de Tarefas) */}
        <main className="flex-1 flex flex-col items-center justify-center p-6 md:p-12">
          
          {/* Título e Subtítulo Adicionados no Topo */}
          <div className="w-full max-w-xl mb-6 text-center md:text-left">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight mb-1">
              Organização pessoal
            </h2>
            <p className="text-sm text-slate-500">
              Organize seu dia e acompanhe suas atividades
            </p>
          </div>

          <div className="w-full max-w-xl bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
            
            <h3 className="text-base font-semibold text-slate-800 mb-4">
              Tela de usuário
            </h3>

            {/* Input e Botão */}
            <div className="flex flex-col sm:flex-row gap-3">
              <input 
                type="text" 
                placeholder="Adicione uma nova tarefa..."
                className="flex-1 px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-700 placeholder-slate-400 text-sm"
              />
              <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors shadow-sm text-sm whitespace-nowrap">
                Adicionar tarefa
              </button>
            </div>


          </div>
            <div className="w-full max-w-xl bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200" >
      
        <h1>Lista de tarefas  </h1>
            </div>
        </main>

      </nav>
    </>
  )
}