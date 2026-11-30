
import { useState } from "react";
import { Button } from "@/components/ui/button";

const destinations = [
  { name: "Goa", category: "Beach", budget: "₹8,000 - ₹12,000" },
  { name: "Manali", category: "Mountains", budget: "₹10,000 - ₹15,000" },
  { name: "Jaipur", category: "Culture", budget: "₹5,000 - ₹8,000" },
  { name: "Kerala", category: "Nature", budget: "₹12,000 - ₹18,000" },
  { name: "Lonavala", category: "Nature", budget: "₹3,000 - ₹6,000" },
  { name: "Andaman", category: "Beach", budget: "₹15,000 - ₹25,000" },
];

export default function Recommendations() {
  const [category, setCategory] = useState("All");
  const [favorites, setFavorites] = useState<string[]>([]);

  const filteredDestinations =
    category === "All"
      ? destinations
      : destinations.filter((item) => item.category === category);

  const toggleFavorite = (name: string) => {
    setFavorites((prev) =>
      prev.includes(name)
        ? prev.filter((item) => item !== name)
        : [...prev, name]
    );
  };

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          ✨ Personalized Travel Recommendations
        </h1>

        <p className="text-gray-600 mb-6">
          Discover destinations based on your interests and budget.
        </p>

        <div className="flex flex-wrap gap-3 mb-8">
          {["All", "Beach", "Mountains", "Culture", "Nature"].map((item) => (
            <Button
              key={item}
              variant={category === item ? "default" : "outline"}
              onClick={() => setCategory(item)}
            >
              {item}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDestinations.map((place) => (
            <div
              key={place.name}
              className="bg-white rounded-xl shadow-md p-6"
            >
              <h2 className="text-xl font-bold text-gray-900">
                {place.name}
              </h2>

              <p className="text-gray-600 mt-2">
                Category: {place.category}
              </p>

              <p className="font-semibold mt-3">
                Estimated Budget: {place.budget}
              </p>

              <div className="flex gap-3 mt-5">
                <Button onClick={() => toggleFavorite(place.name)}>
                  {favorites.includes(place.name) ? "❤️ Saved" : "♡ Save"}
                </Button>

                <Button
                  variant="outline"
                  onClick={() => alert(`You selected ${place.name}`)}
                >
                  Explore
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
