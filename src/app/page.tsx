import Image from "next/image";
import SongCard from "@/components/SongCard";
import { songs } from "@/data/songs";
export default function HomePage() {
  return (
    <main className="p-10">

      <h1 className="text-4xl font-bold mb-4">
        My Malayalam Music Collection
      </h1>

      <p className="mb-8">
        Discover songs based on different moods.
      </p>

      <section>
        {songs.map((song) => (
          <SongCard
            key={song.id}
            title={song.title}
            artist={song.artist}
             mood={song.mood}
          />
        ))}
      </section>

    </main>
  );
}