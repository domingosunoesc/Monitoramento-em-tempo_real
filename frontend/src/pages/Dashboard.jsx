import { useEffect, useState } from 'react';
import axios from 'axios';

import Header from '../components/Header';
import Card from '../components/Card';
import FormAluno from '../components/FormAluno';
import FormChamada from '../components/FormChamada';
import GraficoFaltas from '../components/GraficoFaltas';

function Dashboard() {

  const [nome, setNome] = useState('');
  const [turma, setTurma] = useState('');

  const [alunos, setAlunos] = useState([]);

  const [disciplina, setDisciplina] = useState('');
  const [status, setStatus] = useState('FALTA');

  const [alunoSelecionado, setAlunoSelecionado] =
    useState('');

  const [relatorio, setRelatorio] =
    useState(null);

  async function carregarAlunos() {

    try {

      const response =
        await axios.get(
          'http://localhost:3000/alunos'
        );

      setAlunos(response.data);

    } catch (error) {

      console.log(error);

    }
  }

  async function carregarRelatorio() {

    try {

      const response =
        await axios.get(
          'http://localhost:3000/relatorio'
        );

      setRelatorio(response.data);

    } catch (error) {

      console.log(error);

    }
  }

  useEffect(() => {

    carregarAlunos();
    carregarRelatorio();

  }, []);

  async function cadastrarAluno(e) {

    e.preventDefault();

    if (!nome || !turma) {

      alert('Preencha todos os campos');

      return;
    }

    try {

      await axios.post(
        'http://localhost:3000/alunos',
        {
          nome,
          turma
        }
      );

      setNome('');
      setTurma('');

      carregarAlunos();

      alert('Aluno cadastrado!');

    } catch (error) {

      console.log(error);

    }
  }

  async function registrarFalta(e) {

    e.preventDefault();

    if (
      !alunoSelecionado ||
      !disciplina
    ) {

      alert('Preencha todos os campos');

      return;
    }

    const aluno =
      alunos.find(
        aluno =>
          aluno.id == alunoSelecionado
      );

    try {

      await axios.post(
        'http://localhost:3000/chamadas',
        {
          alunoId: aluno.id,
          alunoNome: aluno.nome,
          disciplina,
          data: new Date(),
          status
        }
      );

      setDisciplina('');
      setStatus('FALTA');

      carregarRelatorio();

      alert('Chamada registrada!');

    } catch (error) {

      console.log(error);

    }
  }

  const graficoAlunos =
    relatorio
      ? Object.keys(
          relatorio.alunos
        ).map(nome => ({
          nome,
          faltas:
            relatorio.alunos[nome]
        }))
      : [];

  const totalFaltas =
    graficoAlunos.reduce(
      (acc, item) =>
        acc + item.faltas,
      0
    );

  return (

    <div className="container">

      <Header />

      <div className="cards">

        <Card
          titulo="Total de Alunos"
          valor={alunos.length}
          cor="azul"
        />

        <Card
          titulo="Total de Faltas"
          valor={totalFaltas}
          cor="vermelho"
        />

      </div>

      <FormAluno
        nome={nome}
        turma={turma}
        setNome={setNome}
        setTurma={setTurma}
        cadastrarAluno={cadastrarAluno}
      />

      <FormChamada
        alunos={alunos}
        alunoSelecionado={
          alunoSelecionado
        }
        setAlunoSelecionado={
          setAlunoSelecionado
        }
        disciplina={disciplina}
        setDisciplina={
          setDisciplina
        }
        status={status}
        setStatus={setStatus}
        registrarFalta={
          registrarFalta
        }
      />

      <GraficoFaltas
        dados={graficoAlunos}
      />

      <div className="formulario">

        <h2>Dias com Mais Faltas</h2>

        {
          relatorio &&
          Object.keys(relatorio.dias).map((dia) => (

            <div
              key={dia}
              className="dia-falta"
            >

              <strong>{dia}</strong>

              <span>
                {relatorio.dias[dia]} faltas
              </span>

            </div>

          ))
        }

      </div>

      <div className="formulario">

        <h2>Disciplinas com Mais Faltas</h2>

        {
          relatorio &&
          Object.keys(
            relatorio.disciplinas
          ).map((disciplina) => (

            <div
              key={disciplina}
              className="disciplina-falta"
            >

              <strong>
                {disciplina}
              </strong>

              <span>
                {
                  relatorio.disciplinas[
                    disciplina
                  ]
                } faltas
              </span>

            </div>

          ))
        }

      </div>

    </div>
  );
}

export default Dashboard;