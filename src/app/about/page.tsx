export default function AboutPage() {
  return (
    <main className="p-10">
      <h1 className="text-4xl font-bold mb-4">
        About MusicHub
      </h1>

      <p>
        MusicHub is my personal Malayalam music collection.
      </p>

      <p className="mt-4">
        Songs are organized based on moods like:
      </p>

      <ul className="list-disc ml-8 mt-2">
        <li>Happy 😊</li>
        <li>Sad 😔</li>
        <li>Romance ❤️</li>
        <li>Revenge / Motivation 🔥</li>
        <li>Calm 🌙</li>
      </ul>
    </main>
  );
}