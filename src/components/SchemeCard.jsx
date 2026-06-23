function SchemeCard({ scheme }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-white">

      <h2 className="text-xl font-bold">
        {scheme.name}
      </h2>

      <p className="mt-3 text-gray-300">
        {scheme.description}
      </p>

      <div className="mt-4 text-green-400">
        Eligible
      </div>

    </div>
  );
}

export default SchemeCard;