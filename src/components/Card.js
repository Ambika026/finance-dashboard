const Card = ({ title, value }) => (
  <div className="card">
    <h3>{title}</h3>
    <h2>₹ {value}</h2>
  </div>
);

export default Card;