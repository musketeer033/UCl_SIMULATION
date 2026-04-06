export default function ProbabilityChart({ results }: any) {

  return (
    <div className="mt-6">
      <h2 className="text-xl mb-4 text-center">🏆 Win Probability</h2>

      {Object.entries(results).map(([team, prob]: any) => (
        <div key={team} className="mb-2">

          <div className="flex justify-between text-sm">
            <span>{team}</span>
            <span>{(prob * 100).toFixed(1)}%</span>
          </div>

          <div className="w-full bg-slate-700 h-2 rounded">
            <div
              className="bg-blue-500 h-2 rounded"
              style={{ width: `${prob * 100}%` }}
            />
          </div>

        </div>
      ))}
    </div>
  );
}
