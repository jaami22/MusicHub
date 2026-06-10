type SongCardProps = {
  title: string;
  artist: string;
  mood: string;
};

export default function SongCard({
  title,
  artist,
  mood,
}: SongCardProps) {
  return (
    <div className="border rounded-lg p-4 shadow-sm">
      <h3 className="text-xl font-semibold">
        {title}
      </h3>

      <p className="text-gray-600">
        {artist}
      </p>

      <span className="text-sm text-blue-500">
        {mood}
      </span>
    </div>
  );
}