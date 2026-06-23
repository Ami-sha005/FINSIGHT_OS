function BenefitCalculator({
  income,
  schemeCount,
}) {

  const estimatedBenefit =
    schemeCount * 25000;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white">

      <h2 className="text-xl font-bold mb-4">
        Estimated Benefits
      </h2>

      <h3 className="text-3xl font-bold text-green-400">

        ₹{estimatedBenefit}

      </h3>

      <p className="mt-2 text-gray-400">
        Potential annual support
      </p>

    </div>
  );
}

export default BenefitCalculator;