type Props = {
  teamA: number;
  teamB: number;
  teamMap: { [key: number]: string };
};

export default function MatchCard({ teamA, teamB, teamMap }: Props) {
  return (
    <div className="bg-slate-800 p-4 rounded-xl shadow-lg w-56">

      <div className="py-1">
        {teamMap[teamA] || teamA}
      </div>

      <div className="border-t border-slate-600 my-1"></div>

      <div className="py-1">
        {teamMap[teamB] || teamB}
      </div>

    </div>
  );
}

