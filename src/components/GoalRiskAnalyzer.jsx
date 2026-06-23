function GoalRiskAnalyzer({

  goals,

  monthlySavings,

}) {

  return (

    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white">

      <h2 className="text-xl font-bold mb-5">

        Goal Risk Analyzer

      </h2>

      <div className="space-y-4">

        {goals.map((goal,index)=>{

          const requiredMonthly =
            goal.targetAmount /
            (goal.years * 12);

          const atRisk =
            monthlySavings <
            requiredMonthly;

          return (

            <div
              key={index}
              className="bg-slate-800 p-4 rounded-xl"
            >

              <h3 className="font-bold">

                {goal.name}

              </h3>

              <p>

                Required Monthly:
                ₹{requiredMonthly.toFixed(0)}

              </p>

              <p>

                Current Savings:
                ₹{monthlySavings}

              </p>

              <p
                className={
                  atRisk
                  ? "text-red-400"
                  : "text-green-400"
                }
              >

                {atRisk
                  ? <>
                    ⚠ Goal At Risk

                    <p className="text-yellow-400 mt-2">

                    Estimated Delay:

                    {Math.ceil(
                    requiredMonthly /
                    monthlySavings
                    )} Years

                    </p>
                    </>
                  : "✅ On Track"
                }

              </p>

            </div>

          );

        })}

      </div>

    </div>
  );
}

export default GoalRiskAnalyzer;