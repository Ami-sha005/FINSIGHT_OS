function AIChat() {
  return (
    <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-5 text-white">

      <h2 className=" text-xl font-bold mb-4">
        AI Financial Guardian
      </h2>

      <div className="space-y-3">

        <div className="bg-slate-800 p-3 rounded-lg">
          💡 Savings increased by 12% this month.
        </div>

        <div className="bg-slate-800 p-3 rounded-lg">
          🎯 Education Goal is 80% complete.
        </div>

        <div className="bg-slate-800 p-3 rounded-lg">
          ⚠ Maintain emergency fund for 3 more months.
        </div>

      </div>

      <input
        type="text"
        placeholder="Ask your AI advisor..."
        className="w-full mt-6 bg-slate-900 border border-slate-700 rounded-xl p-3"
      />

    </div>
  );
}

export default AIChat;