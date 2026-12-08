function Lista({ itens }) {
  return (
    <ul className="item-list">
      {itens.map((item, index) => (
        <li key={`${item}-${index}`}>{item}</li>
      ))}
    </ul>
  );
}

export default Lista;
