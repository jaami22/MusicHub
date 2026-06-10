import Image from "next/image";
import SongCard from "@/components/SongCard";
import SongCard from "@/components/SongCard";
import { songs } from "@/data/songs";
export default function HomePage() {
  return (
    <main className="p-5">

      <h1 className="text-3xl font-bold mb-6">
        My Malayalam Music Collection
      </h1>
      <p className="mb-8">
        Discover songs based on different moods.
      </p>

      <h2 className="text-2xl font-semibold mb-4">
        Featured Songs
      </h2>


      <SongCard
        title="Malare"
        artist="Vijay Yesudas"
      />

      <SongCard
        title="Pavizha Mazha"
        artist="KS Harisankar"
      />

      <SongCard
        title="Aaradhike"
        artist="Sooraj Santhosh"
      />

    </main>
  );
}
   