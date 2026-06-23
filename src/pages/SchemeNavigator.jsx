import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import SchemeForm from "../components/SchemeForm";
import SchemeCard from "../components/SchemeCard";
import EligibilityScore from "../components/EligibilityScore";
import BenefitCalculator from "../components/BenefitCalculator";
import AIExplanationPanel from "../components/AIExplanationPanel";


function SchemeNavigator() {

  const [eligibilityScore, setEligibilityScore] =
  useState(0);
  const [age,setAge] = useState("");
  const [occupation,setOccupation] = useState("");
  const [income,setIncome] = useState("");

  const [schemes,setSchemes] = useState([]);

  const checkEligibility = () => {

    let eligible = [];

    if(Number(income) < 500000){

      eligible.push({
        name:"PM Jan Dhan Yojana",
        description:
        "Basic banking and financial inclusion scheme."
      });

      eligible.push({
        name:"Ayushman Bharat",
        description:
        "Health insurance coverage support."
      });

    }

    if(
      occupation.toLowerCase()
      .includes("student")
    ){

      eligible.push({
        name:"National Scholarship Portal",
        description:
        "Scholarships for students."
      });

    }

    if(
      occupation.toLowerCase()
      .includes("business")
    ){

      eligible.push({
        name:"PM Mudra Yojana",
        description:
        "Small business loans."
      });

    }

    let score = 0;

if (eligible.length >= 3) {
  score = 90;
}
else if (eligible.length === 2) {
  score = 75;
}
else if (eligible.length === 1) {
  score = 60;
}
else {
  score = 30;
}

setEligibilityScore(score);

    setSchemes(eligible);

  };

  return (
    <MainLayout>

      <h1 className="text-3xl font-bold text-white mb-8">
        Scheme Navigator
      </h1>

      <SchemeForm
        age={age}
        setAge={setAge}
        occupation={occupation}
        setOccupation={setOccupation}
        income={income}
        setIncome={setIncome}
        checkEligibility={checkEligibility}
      />

      {schemes.length > 0 && (

  <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">

    <EligibilityScore
      score={eligibilityScore}
    />

    <BenefitCalculator
      income={income}
      schemeCount={schemes.length}
    />

    <AIExplanationPanel
      occupation={occupation}
      income={income}
    />

  </div>

)}

      <div className="grid md:grid-cols-2 gap-6 mt-8">

        {schemes.map(
          (scheme,index)=>(
            <SchemeCard
              key={index}
              scheme={scheme}
            />
          )
        )}

      </div>

    </MainLayout>
  );
}

export default SchemeNavigator;