type SongCardProps = {
  title: string;
  artist: string;
};

export default function SongCard({
  title,
  artist,
}: SongCardProps) {
  return (
    <div className="border p-4 rounded-lg">
      <h3>{title}</h3>
      <p>{artist}</p>
    </div>
  );
}