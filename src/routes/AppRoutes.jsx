import { Routes, Route } from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import WealthTracker from "../pages/WealthTracker";
import FutureMap from "../pages/FutureMap";
import SchemeNavigator from "../pages/SchemeNavigator";
import FraudLens from "../pages/FraudLens";
import InvestWise from "../pages/InvestWise";
import RiskProtector from "../pages/RiskProtector";
import AIFinancialGuardian from "../pages/AIFinancialGuardian";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/wealth-tracker" element={<WealthTracker />} />
      <Route path="/future-map" element={<FutureMap />} />
      <Route path="/scheme-navigator" element={<SchemeNavigator />} />
      <Route path="/fraud-lens" element={<FraudLens />} />
      <Route path="/invest-wise" element={<InvestWise />} />
      <Route path="/ai-financial-guardian" element={<AIFinancialGuardian />} />
      <Route path="/risk-protector" element={<RiskProtector />} />
    </Routes>
  );
}

export default AppRoutes;