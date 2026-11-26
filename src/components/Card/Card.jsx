function Card({ titulo, descricao, children }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
      <h2 className="text-xl font-bold text-gray-800 mb-3">
        {titulo}
      </h2>

      <p className="text-gray-600 mb-4">
        {descricao}
      </p>

      {children}
    </div>
  );
}

export default Card;
