// App/actions.js
"use server";

import{prisma} from "@/lib/prisma"

// LEITURA: Busca todas as tarefas

export async function listarTarefas(params) {
    return prisma.tarefa.findMany(); 
    
}

// Registro: grava uma nova tarefa 

export async function salvarTarefa(titulo){
    await prisma.tarefa.create({data:{titulo}});
}