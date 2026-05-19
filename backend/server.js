const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());

const alunosPath = path.join(__dirname, 'data', 'alunos.json');
const chamadasPath = path.join(__dirname, 'data', 'chamadas.json');

function lerArquivo(caminho) {
  if (!fs.existsSync(caminho)) {
    fs.writeFileSync(caminho, '[]');
  }

  const dados = fs.readFileSync(caminho, 'utf8');

  return JSON.parse(dados);
}

function salvarArquivo(caminho, dados) {
  fs.writeFileSync(
    caminho,
    JSON.stringify(dados, null, 2)
  );
}

app.get('/alunos', (req, res) => {
  const alunos = lerArquivo(alunosPath);

  res.json(alunos);
});

app.post('/alunos', (req, res) => {
  const alunos = lerArquivo(alunosPath);

  const novoAluno = {
    id: Date.now(),
    nome: req.body.nome,
    turma: req.body.turma
  };

  alunos.push(novoAluno);

  salvarArquivo(alunosPath, alunos);

  res.json(novoAluno);
});

app.get('/chamadas', (req, res) => {
  const chamadas = lerArquivo(chamadasPath);

  res.json(chamadas);
});

app.post('/chamadas', (req, res) => {
  const chamadas = lerArquivo(chamadasPath);

  const novaChamada = {
    id: Date.now(),
    alunoId: req.body.alunoId,
    alunoNome: req.body.alunoNome,
    disciplina: req.body.disciplina,
    data: req.body.data,
    status: req.body.status
  };

  chamadas.push(novaChamada);

  salvarArquivo(chamadasPath, chamadas);

  res.json(novaChamada);
});

app.get('/relatorio', (req, res) => {

  const chamadas =
    lerArquivo(chamadasPath);

  const faltas =
    chamadas.filter(
      chamada =>
        chamada.status === 'FALTA'
    );

  const alunos = {};
  const disciplinas = {};
  const dias = {};

  faltas.forEach((falta) => {

    alunos[falta.alunoNome] =
      (alunos[falta.alunoNome] || 0) + 1;

    disciplinas[falta.disciplina] =
      (disciplinas[falta.disciplina] || 0) + 1;

    const dia =
      new Date(falta.data)
      .toLocaleDateString(
        'pt-BR',
        {
          weekday: 'long'
        }
      );

    dias[dia] =
      (dias[dia] || 0) + 1;

  });

  res.json({
    alunos,
    disciplinas,
    dias
  });

});

app.listen(3000, () => {
  console.log(
    'Servidor rodando na porta 3000'
  );
});