function FormAluno({
  nome,
  turma,
  setNome,
  setTurma,
  cadastrarAluno
}) {
  return (
    <div className="formulario">

      <h2>Cadastrar Aluno</h2>

      <form onSubmit={cadastrarAluno}>

        <input
          type="text"
          placeholder="Nome do aluno"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <input
          type="text"
          placeholder="Turma"
          value={turma}
          onChange={(e) => setTurma(e.target.value)}
        />

        <button type="submit">
          Cadastrar
        </button>

      </form>

    </div>
  );
}

export default FormAluno;