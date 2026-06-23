function AIInsights({ insights }) {
  return (
    <div className="text-white bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl shadow p-5">

      <h2 className="text-xl font-bold mb-4">
        AI Insights
      </h2>

      {insights.map((item, index) => (
        <div
          key={index}
          className="border-b py-3"
        >
          {item}
        </div>
      ))}

    </div>
  );
}

export default AIInsights;