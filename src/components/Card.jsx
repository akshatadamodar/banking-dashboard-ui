function Card({ title, value, color }) {
  return (
    <div
      className="card"
      style={{ backgroundColor: color }}
    >
      <h3>{title}</h3>
      <h2>₹ {value}</h2>
    </div>
  );
}

export default Card;