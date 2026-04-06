import MatchCard from "./MatchCard";

type Props = {
  matches: number[][];
  teamMap: { [key: number]: string };
};

export default function RoundColumn({ matches, teamMap }: Props) {
  return (
    <div className="flex flex-col gap-12">
      {matches.map((m, i) => (
        <MatchCard
          key={i}
          teamA={m[0]}
          teamB={m[1]}
          teamMap={teamMap}
        />
      ))}
    </div>
  );
}

