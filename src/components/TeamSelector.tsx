import { useEffect, useState } from "react";
import axios from "axios";

type Team = {
  team_api_id: number;
  team_long_name: string;
};

type Props = {
  onSelect: (ids: number[], teams: Team[]) => void;
};

export default function TeamSelector({ onSelect }: Props) {
  const [teams, setTeams] = useState<Team[]>([]);
  const [selected, setSelected] = useState<number[]>([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/teams").then((res) => {
      setTeams(res.data);
    });
  }, []);

  const toggleTeam = (id: number) => {
    let updated;

    if (selected.includes(id)) {
      updated = selected.filter((t) => t !== id);
    } else {
      if (selected.length >= 16) return;
      updated = [...selected, id];
    }

    setSelected(updated);

    const selectedTeams = teams.filter((t) =>
      updated.includes(t.team_api_id)
    );

    onSelect(updated, selectedTeams);
  };

  return (
    <div className="mb-8">

      <h2 className="text-xl mb-4 text-center">
        Select 16 Teams ({selected.length}/16)
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">

        {teams.map((team) => (
          <div
            key={team.team_api_id}
            onClick={() => toggleTeam(team.team_api_id)}
            className={`cursor-pointer p-3 rounded-lg text-sm transition
              ${
                selected.includes(team.team_api_id)
                  ? "bg-blue-500 text-white"
                  : "bg-slate-700 hover:bg-slate-600"
              }
            `}
          >
            {team.team_long_name}
          </div>
        ))}

      </div>
    </div>
  );
}
