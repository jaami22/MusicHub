export default function SongsPage() {
  return (
    <main className="p-10">
      <h1 className="text-4xl font-bold mb-6">
        Songs Collection
      </h1>

      <h2 className="text-2xl font-semibold mb-2">
        Happy Songs 😊
      </h2>

      <ul className="mb-6 ml-5 list-disc">
        <li>Darshana</li>
        <li>Onakka Munthiri</li>
      </ul>

      <h2 className="text-2xl font-semibold mb-2">
        Romance Songs ❤️
      </h2>

      <ul className="mb-6 ml-5 list-disc">
        <li>Malare</li>
        <li>Aaradhike</li>
      </ul>

      <h2 className="text-2xl font-semibold mb-2">
        Calm Songs 🌙
      </h2>

      <ul className="ml-5 list-disc">
        <li>Pavizha Mazha</li>
        <li>Uyiril Thodum</li>
      </ul>
    </main>
  );
}