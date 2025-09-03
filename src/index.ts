import { ListaDeTarefas } from "./ListaDeTarefas";

const minhaLista = new ListaDeTarefas();

minhaLista.adicionarTarefa("Estudar TypeScript");
minhaLista.adicionarTarefa("Desenvolver um projeto");
minhaLista.adicionarTarefa("Revisar código");

const dataLimite = new Date();
dataLimite.setDate(dataLimite.getDate() + 15);
minhaLista.adicionarTarefaComDataLimite("Entregar relatório", dataLimite);

minhaLista.listarTarefas();

minhaLista.marcarTarefaComoConcluida(2);

minhaLista.removerTarefa(1);

minhaLista.listarTarefas();