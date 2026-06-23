import MainLayout from "../layouts/MainLayout";
import FinancialCard from "../components/FinancialCard";
import GoalProgress from "../components/GoalProgress";
import AIInsights from "../components/AIInsights";
import LiteracyWidget from "../components/LiteracyWidget";
import ExpenseChart from "../components/ExpenseChart";
import AIChat from "../components/AIChat";
import ProfileSnapshot from "../components/ProfileSnapshot";
import FraudLens from "./FraudLens";
import InvestWise from "./InvestWise";
import RiskProtector from "./RiskProtector";

import { dashboardData } from "../data/dashboardData";

import { motion } from "framer-motion";

function Dashboard() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <MainLayout>

        {/* Hero Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 text-white mb-8">
          <h1 className="text-4xl font-bold">
            Welcome to FINSIGHT OS
          </h1>

          <p className="mt-2 text-blue-100">
            Your Personal Financial Operating System
          </p>
        </div>

        {/* Dashboard Header */}
        <div className="mb-6">
          <h2 className="text-3xl text-white font-bold">
            Financial Command Center
          </h2>

          <p className="text-gray-400 mt-2">
            Monitor • Protect • Grow
          </p>
        </div>

        {/* Financial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">

          <FinancialCard
            title="Financial Score"
            value={dashboardData.financialScore}
          />

          <FinancialCard
            title="Savings"
            value={`₹${dashboardData.savings}`}
          />

          <FinancialCard
            title="Cash Flow"
            value={`₹${dashboardData.monthlyCashFlow}`}
          />

          <FinancialCard
            title="Debt Risk"
            value={dashboardData.debtRisk}
          />

          <FinancialCard
            title="Benefits"
            value={dashboardData.benefitsAvailable}
          />

        </div>

        {/* Expense Analytics + AI Guardian */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">

          <ExpenseChart />

          <AIChat />

        </div>

        {/* Goal Progress */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mt-8">

          <h2 className="text-xl text-white font-bold mb-5">
            Goal Progress
          </h2>

          {dashboardData.goals.map((goal, index) => (
            <GoalProgress
              key={index}
              goal={goal}
            />
          ))}

        </div>

        {/* AI Insights */}
        <div className="mt-8">
          <AIInsights
            insights={dashboardData.insights}
          />
        </div>

        {/* Profile Snapshot */}
        <div className="mt-8">
          <ProfileSnapshot />
        </div>

        {/* Learn Finance Hub */}
        <div className="mt-8">
          <LiteracyWidget />
        </div>

      </MainLayout>
    </motion.div>
  );
}

export default Dashboard;