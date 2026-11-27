const tarefaService = require("../services/tarefaService");

// H01
async function listar(req, res) {
  const tarefas = await tarefaService.listarTarefas(req.query);
  res.status(200).json(tarefas);
}

// H02
async function buscarPorId(req, res) {
  const tarefa = await tarefaService.buscarTarefaPorId(req.params.id);
  if (!tarefa) {
    res.status(404).json({ erro: "Tarefa nao encontrada" });
    return;
  }
  res.status(200).json(tarefa);
}

// H03 + H06
async function criar(req, res) {
  const erro = tarefaService.validarTarefa(req.body, true);
  if (erro) {
    res.status(400).json({ erro: erro });
    return;
  }

  const novaTarefa = await tarefaService.criarTarefa(req.body);
  res.status(201).json(novaTarefa);
}

// H04 (PUT) + H06
async function atualizar(req, res) {
  const erro = tarefaService.validarTarefa(req.body, true);
  if (erro) {
    res.status(400).json({ erro: erro });
    return;
  }

  const tarefa = await tarefaService.atualizarTarefa(req.params.id, req.body);
  if (!tarefa) {
    res.status(404).json({ erro: "Tarefa nao encontrada" });
    return;
  }
  res.status(200).json(tarefa);
}

// H04 (PATCH) + H06
async function atualizarParcial(req, res) {
  const erro = tarefaService.validarTarefa(req.body, false);
  if (erro) {
    res.status(400).json({ erro: erro });
    return;
  }

  const tarefa = await tarefaService.atualizarParcialTarefa(
    req.params.id,
    req.body
  );
  if (!tarefa) {
    res.status(404).json({ erro: "Tarefa nao encontrada" });
    return;
  }
  res.status(200).json(tarefa);
}

// H05
async function deletar(req, res) {
  const apagou = await tarefaService.deletarTarefa(req.params.id);
  if (!apagou) {
    res.status(404).json({ erro: "Tarefa nao encontrada" });
    return;
  }
  res.status(204).send();
}

module.exports = {
  listar,
  buscarPorId,
  criar,
  atualizar,
  atualizarParcial,
  deletar,
};
