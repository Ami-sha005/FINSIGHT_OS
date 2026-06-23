function AIExplanationPanel({
  occupation,
  income,
}) {

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white">

      <h2 className="text-xl font-bold mb-5">
        AI Eligibility Analysis
      </h2>

      <p>
        Based on your occupation as
        <span className="text-blue-400">
          {" "} {occupation}
        </span>
        and annual income of
        <span className="text-green-400">
          {" "} ₹{income}
        </span>,
        you qualify for several financial
        assistance and welfare programs.
      </p>

      <div className="mt-4 bg-blue-600/20 border border-blue-500/20 p-4 rounded-xl">

        Recommendation:
        Apply for the highest-impact
        scheme first to maximize benefits.

      </div>

    </div>
  );
}

export default AIExplanationPanel;