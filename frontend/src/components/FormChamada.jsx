function FormChamada({
  alunos,
  alunoSelecionado,
  setAlunoSelecionado,
  disciplina,
  setDisciplina,
  status,
  setStatus,
  registrarFalta
}) {
  return (
    <div className="formulario">

      <h2>Registrar Chamada</h2>

      <form onSubmit={registrarFalta}>

        <select
          value={alunoSelecionado}
          onChange={(e) =>
            setAlunoSelecionado(e.target.value)
          }
        >
          <option value="">
            Selecione um aluno
          </option>

          {alunos.map((aluno) => (
            <option
              key={aluno.id}
              value={aluno.id}
            >
              {aluno.nome}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Disciplina"
          value={disciplina}
          onChange={(e) =>
            setDisciplina(e.target.value)
          }
        />

        <select
          value={status}
          onChange={(e) =>
            setStatus(e.target.value)
          }
        >
          <option value="FALTA">
            Falta
          </option>

          <option value="PRESENTE">
            Presente
          </option>
        </select>

        <button type="submit">
          Salvar Chamada
        </button>

      </form>

    </div>
  );
}

export default FormChamada;