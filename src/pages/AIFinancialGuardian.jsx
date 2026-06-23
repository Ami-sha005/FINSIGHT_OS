import MainLayout from "../layouts/MainLayout";

import GuardianScore from "../components/GuardianScore";
import RiskAlerts from "../components/RiskAlerts";
import SmartRecommendations from "../components/SmartRecommendations";
import FinancialFeed from "../components/FinancialFeed";
import { userFinancialData } from "../data/userFinancialData";
import FutureRiskPrediction from "../components/FutureRiskPrediction";
import { userGoals } from "../data/userGoals";
import GoalRiskAnalyzer from "../components/GoalRiskAnalyzer";

function AIFinancialGuardian() {

  const income =
  userFinancialData.totalIncome;

const expenses =
  userFinancialData.totalExpense;

const savings =
  userFinancialData.savings;

const monthlySavings =
  savings;

const savingsRate =
  (savings / income) * 100;

let guardianScore = 0;

if (savingsRate >= 30)
{
  guardianScore = 90;
}
else if (savingsRate >= 20)
{
  guardianScore = 75;
}
else if (savingsRate >= 10)
{
  guardianScore = 60;
}
else
{
  guardianScore = 40;
}

  const alerts = [];

    if (expenses > income * 0.8)
    {
    alerts.push(
    "High spending ratio detected"
    );
    }

    if (savings < expenses * 3)
    {
    alerts.push(
    "Emergency fund is insufficient"
    );
    }

    if (savingsRate < 20)
    {
    alerts.push(
    "Savings rate below target"
    );
    }

    const recommendations = [];

    if (savingsRate < 20)
    {
    recommendations.push(
    "Increase monthly savings"
    );
    }

    if (expenses > income * 0.8)
    {
    recommendations.push(
    "Reduce discretionary spending"
    );
    }

    if (savings < expenses * 6)
    {
    recommendations.push(
    "Build six-month emergency fund"
    );
    }

    recommendations.push(
    "Review investment opportunities"
    );

  return (

    <MainLayout>

      <h1 className="text-3xl font-bold text-white mb-8">
        AI Financial Guardian
      </h1>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        <GuardianScore
          score={guardianScore}
        />

        <RiskAlerts
          alerts={alerts}
        />

      </div>

      <div className="mt-8">

        <SmartRecommendations
          recommendations={recommendations}
        />

      </div>

      <div className="mt-8">

        <FinancialFeed />

      </div>

      <div className="mt-8">

      <FutureRiskPrediction
        income={income}
        expenses={expenses}
      />

       </div>

       <div className="mt-8">

         <GoalRiskAnalyzer
           goals={userGoals}
           monthlySavings={monthlySavings}
         />

       </div>

    </MainLayout>

  );
}

export default AIFinancialGuardian;