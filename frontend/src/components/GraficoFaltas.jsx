import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

function GraficoFaltas({ dados }) {
  return (
    <div className="grafico">

      <h2>Alunos com Mais Faltas</h2>

      <ResponsiveContainer
        width="100%"
        height={300}
      >
        <BarChart data={dados}>

          <XAxis dataKey="nome" />

          <YAxis />

          <Tooltip />

          <Bar dataKey="faltas" />

        </BarChart>
      </ResponsiveContainer>

    </div>
  );
}

export default GraficoFaltas;