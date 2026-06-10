export default function GeekBarPulsePage() {
  const flavors = [
    "Banana Ice",
    "Berry Bliss",
    "Black Cherry",
    "Blue Razz Ice",
    "Blueberry Sour Raspberry",
    "Blueberry Watermelon",
    "California Cherry",
    "Cherry Bomb",
    "Coco Milk Ice",
    "Cool Mint",
    "Crazy Melon",
    "Dragon Melon",
    "Fcuking Fab",
    "Fuji Melon Ice",
    "Grape Ice",
    "Grape Lemon",
    "Juicy Peach Ice",
    "Kiwi Passion Fruit",
    "Mango Peach Watermelon",
    "Meta Moon",
    "Mexico Mango",
    "Miami Mint",
    "Mixed Berry Ice",
    "Nectarine Ice",
    "Peach Ice",
    "Peach Lemonade",
    "Pink Lemonade",
    "Punch",
    "Rainbow Candy",
    "Raspberry Watermelon",
    "Rising Sun",
    "Sour Apple Ice",
    "Sparkling Lemon Mint",
    "Strawberry Banana",
    "Strawberry Kiwi",
    "Strawberry Mango",
    "Strawberry Mango Ice",
    "Tobacco",
    "Tropical Rainbow Blast",
    "Watermelon Ice",
    "White Gummy Ice",
    "Blow Pop / B-Burst",
    "Grape Blow Pop",
    "OMG Blow Pop",
    "Sour Apple Blow Pop",
    "Frozen Blackberry FAB",
    "Frozen Cherry Apple",
    "Frozen Pina Colada",
    "Frozen Strawberry",
    "Frozen Watermelon",
    "Frozen White Grape",
    "Sour Blue Dust",
    "Sour Cranapple",
    "Sour Gush",
    "Sour Strawberry",
    "Sour Watermelon Drop",
    "Black Mintz",
    "Creamy Mintz",
    "Icey Mintz",
    "Pepper Mintz",
    "Stone Mintz",
    "Drop Sour Savers",
    "Orange Mint Savers",
    "Pineapple Savers",
    "Strawberry Savers",
    "Wild Berry Savers"
  ];

  return (
    <main className="min-h-screen bg-black text-white p-10">
      <a
        href="/geek-bar"
        className="inline-block mb-10 text-yellow-500 hover:text-yellow-400"
      >
        ← Back to Geek Bar
      </a>

      <h1 className="text-6xl font-black text-yellow-500 mb-4">
        Geek Bar Pulse 15000
      </h1>

      <p className="text-zinc-400 mb-12">
        Available Flavors • 15,000 Puffs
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
