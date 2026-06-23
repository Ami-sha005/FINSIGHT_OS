import {
 PieChart,
 Pie,
 Cell,
 Tooltip,
 ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Food", value: 12000 },
  { name: "Rent", value: 15000 },
  { name: "Education", value: 5000 },
  { name: "Transport", value: 3000 },
  { name: "Entertainment", value: 4000 }
];

const COLORS = [
  "#2563eb",
  "#16a34a",
  "#dc2626",
  "#ca8a04",
  "#9333ea"
];

function ExpenseChart() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 h-[350px] text-white">

      <h2 className="text-xl font-bold mb-4 text-white">
        Expense Analytics
      </h2>

      <ResponsiveContainer width="100%" height="100%">
        <PieChart>

          <Pie
            data={data}
            dataKey="value"
            outerRadius={100}
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index]}
              />
            ))}
          </Pie>

          <Tooltip />

        </PieChart>
      </ResponsiveContainer>

    </div>
  );
}

export default ExpenseChart;