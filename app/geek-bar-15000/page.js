export default function GeekBar15000Page() {
  const flavors = [
    "B-Pop",
    "Blackberry B-Pop",
    "Blue Mint",
    "Blue Razz Ice",
    "Blueberry Sour Raspberry",
    "Sour Blue Dust",
    "Sour Gush",
    "Sour Straws",
    "Tropical Rainbow Blast",
    "White Gummy Ice",
    "Berry Trio Ice",
    "Blueberry Ice",
    "Coconut Milk Ice",
    "Colombian Coffee Ice",
    "Frozen Blackberry Fab",
    "Frozen Cherry Apple",
    "Frozen Pina Colada",
    "Frozen Strawberry",
    "Frozen Watermelon",
    "Frozen White Grape",
    "Guava Ice",
    "Juicy Peach Ice",
    "Sour Apple Ice",
    "Watermelon Ice",
    "Fcuking FAB",
    "Blueberry Fab",
    "Strawberry Fab",
    "Meta Moon",
    "Purple Haze",
    "Green Monster",
    "Apple Dragon Fruit",
    "Apple Kiwi",
    "Apple Peach",
    "Apple Sunrise",
    "Double Apple",
    "Bali",
    "Banana Coconut",
    "Berry Bliss",
    "Berry Bomb",
    "Blackberry Cherry",
    "California Cherry",
    "Cherry Bomb",
    "Crazy Melon",
    "Dragon Melon",
    "Golden Kiwi Lemon",
    "Grape Lemon",
    "Kiwi Passion Fruit",
    "Melon Twist",
    "Mexican Mango",
    "Nectarine",
    "Peach Mango Guava",
    "Raspberry Peach Lime",
    "Raspberry Watermelon",
    "Raspberry Zing",
    "Sour Cranapple",
    "Sour Strawberry",
    "Sour Watermelon Drop",
    "Strawberry Banana",
    "Strawberry Mango",
    "Strawberry Watermelon",
    "Watermelon Cantaloupe Strawberry",
    "Watermelon Cherry",
    "Watermelon Strawberry Coconut",
    "Amazon Lemonade",
    "Clear",
    "Coffee Tobacco",
    "Cool Mint",
    "Stone Mintz",
    "Miami Mint",
    "Orange Cream",
    "Orange Creamsicle",
    "Pink Lemonade",
    "Spooky Vanilla"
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
        Geek Bar Pulse 15000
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
