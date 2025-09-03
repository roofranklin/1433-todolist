import { ListaDeTarefas } from "./ListaDeTarefas";

const minhaLista = new ListaDeTarefas();

minhaLista.adicionarTarefa("Estudar TypeScript");
minhaLista.adicionarTarefa("Desenvolver um projeto");
minhaLista.adicionarTarefa("Revisar código");

minhaLista.listarTarefas();

minhaLista.marcarTarefaComoConcluida(2);

minhaLista.removerTarefa(1);

minhaLista.listarTarefas();