function Card({ titulo, valor, cor }) {
  return (
    <div className={`card ${cor}`}>
      <h2>{titulo}</h2>
      <p>{valor}</p>
    </div>
  );
}

export default Card;