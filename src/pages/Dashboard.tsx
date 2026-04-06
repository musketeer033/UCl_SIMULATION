import { useState } from "react";
import TeamSelector from "../components/TeamSelector";
import Bracket from "../components/Bracket/Bracket";
import ProbabilityChart from "../components/charts/ProbabilityChart";
import { simulateTournament } from "../services/api";
const [teams, setTeams] = useState<number[]>([]);
const [teamMap, setTeamMap] = useState<{ [key: number]: string }>({});

export default function Dashboard() {

  const [teams, setTeams] = useState<number[]>([]);
  const [bracket, setBracket] = useState<number[][]>([]);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const runSimulation = async () => {
    if (bracket.length !== 8) {
      return alert("Generate bracket first");
    }

    setLoading(true);

    const res = await simulateTournament(bracket);

    setResults(res.data.winner_probabilities);
    setLoading(false);
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-black via-slate-900 to-slate-800 text-white">

      <h1 className="text-3xl font-bold text-center mb-6">
        ⚽ Champions League Simulator
      </h1>

      <TeamSelector
        onSelect={(selectedIds, fullTeams) => {
        setTeams(selectedIds);

        const map: any = {};
        fullTeams.forEach((t: any) => {
          map[t.team_api_id] = t.team_long_name;
        });

        setTeamMap(map);
      }}
/>

      <Bracket teams={teams} teamMap={teamMap} onBracket={setBracket} />

      <div className="text-center mt-6">
        <button
          onClick={runSimulation}
          className="px-6 py-3 bg-blue-500 rounded hover:bg-blue-600"
        >
          {loading ? "Simulating..." : "Run Simulation"}
        </button>
      </div>

      {results && <ProbabilityChart results={results} />}

    </div>
  );
}
