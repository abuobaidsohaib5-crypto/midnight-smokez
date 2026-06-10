export default function GeekBarPage() {
  const flavors = [
    "Banana Taffy Freeze",
    "Blackberry Blueberry",
    "Blackberry B-Pop",
    "Blue Rancher",
    "Blue Razz Ice",
    "Cool Mint",
    "Grapefruit Refresher",
    "Lemon Heads",
    "Lime Berry Orange",
    "Miami Mint",
    "Orange Fcuking Fab",
    "Raspberry Peach Lime",
    "Sour Apple Ice",
    "Sour Fcuking Fab",
    "Sour Mango Pineapple",
    "Sour Straws",
    "Strawberry B-Pop",
    "Strawberry Colada",
    "Strawberry Watermelon",
    "Watermelon Ice",
    "White Peach Raspberry",
    "ATL Mint",
    "Orange Dragon",
    "Pink & Blue",
    "Strawberry Kiwi Ice",
    "Cola Slush",
    "Grape Slush",
    "Orange Slush",
    "Peach Perfect Slush",
    "Wild Cherry Slush",
    "Blueberry Jam",
    "Orange Jam",
    "Peach Jam",
    "Raspberry Jam",
    "Strawberry Jam",
    "Dualicious",
    "Orange Mint",
    "Pear of Thieves",
    "Pink Berry Lemonade",
    "Strawberry Dragon",
    "CreamyMintz",
    "PepperMintz"
  ];

  return (
    <main className="min-h-screen bg-black text-white p-10">
      <a
        href="/"
        className="inline-block mb-10 text-yellow-500 hover:text-yellow-400"
      >
        ← Back to Home
      </a>

      <h1 className="text-6xl font-black text-yellow-500 mb-4">
        Geek Bar Pulse X
      </h1>

      <p className="text-zinc-400 mb-12">
        Available Flavors
      </p>

      <div className="grid md:grid-cols-3 gap-4">
        {flavors.map((flavor) => (
          <div
            key={flavor}
            className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 hover:border-yellow-500/40 transition"
          >
            {flavor}
          </div>
        ))}
      </div>
    </main>
  );
}
