import RoundColumn from "./RoundColumn";

type Props = {
  teams: number[];
  teamMap: { [key: number]: string };
  onBracket: (pairs: number[][]) => void;
};

export default function Bracket({ teams, onBracket }: Props) {

  const generate = () => {
    if (teams.length !== 16) return alert("Select 16 teams");

    const pairs: number[][] = [];

    for (let i = 0; i < teams.length; i += 2) {
      pairs.push([teams[i], teams[i + 1]]);
    }

    onBracket(pairs);
  };

  const roundOf16 = [];
  for (let i = 0; i < teams.length; i += 2) {
    roundOf16.push([teams[i], teams[i + 1]]);
  }

  // dummy structure for visualization
  const quarter = [[0,0],[0,0],[0,0],[0,0]];
  const semi = [[0,0],[0,0]];
  const final = [[0,0]];

  const teamMap: { [key: number]: string } = {};

  teams.forEach((t: any) => {
    teamMap[t.team_api_id] = t.team_long_name;
  });

  return (
    <div className="mt-10">

      <h2 className="text-center text-2xl mb-8">🏆 Tournament Bracket</h2>

      <div className="flex justify-center gap-24 overflow-x-auto">

        {/* Round of 16 */}
        <RoundColumn matches={roundOf16} teamMap={teamMap}/>

        {/* Quarter */}
        <RoundColumn matches={quarter} teamMap={teamMap}/>

        {/* Semi */}
        <RoundColumn matches={semi} teamMap={teamMap}/>

        {/* Final */}
        <RoundColumn matches={final} teamMap={teamMap}/>

      </div>

      <div className="text-center mt-8">
        <button
          onClick={generate}
          className="px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600"
        >
          Generate Tournament
        </button>
      </div>

    </div>
  );
}
