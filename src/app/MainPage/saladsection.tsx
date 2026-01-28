import { useState } from "react";
import { Button } from "@/app/components/ui/button";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import FoodModal from "./selectfoodsection";
import Snowfall from "react-snowfall";

type Salad = {
  id: number;
  name: string;
  content: string;
  image: string;
};

const salads: Salad[] = [
  {
    id: 1,
    name: "Salad 1",
    content:
      "Fluffy pancakes stacked with fruits, cream, syrup, and powdered sugar.",
    image: "/foods/saladimage1.png",
  },
  {
    id: 2,
    name: "Salad 2",
    content:
      "Fluffy pancakes stacked with fruits, cream, syrup, and powdered sugar.",
    image: "/foods/saladimage2.png",
  },
  {
    id: 3,
    name: "Salad 3",
    content:
      "Fluffy pancakes stacked with fruits, cream, syrup, and powdered sugar.",
    image: "/foods/saladimage3.png",
  },
];

export default function SaladSection() {
  const router = useRouter();
  const [selectedFood, setSelectedFood] = useState<Salad | null>(null);

  return (
    <div className="flex flex-col pt-20 bg-gray-700">
      <div className="w-screen min-h-screen text-white">
        <div className="flex items-center flex-col">
          <Button
            variant="link"
            className="text-2xl font-bold mb-6 self-start ml-40 text-white"
          >
            Salads
          </Button>
          <div className="grid grid-cols-3 gap-6">
            {salads.map((food) => (
              <div
                key={food.id}
                className="relative rounded-xl shadow bg-white text-black p-3 w-[400px] h-[342px]"
              >
                <Button
                  variant="outline"
                  size="icon"
                  className="absolute right-4 top-4 rounded-full"
                  onClick={() => setSelectedFood(food)}
                >
                  <Plus className="text-red-500" />
                </Button>

                <img
                  src={food.image}
                  alt={food.name}
                  className="rounded-lg w-full h-[210px] object-cover"
                />

                <h1 className="mt-2 text-2xl font-semibold text-red-500">
                  {food.name}
                </h1>

                <p className="mt-2 text-sm break-words">{food.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {selectedFood && (
        <FoodModal food={selectedFood} onClose={() => setSelectedFood(null)} />
      )}
      <Snowfall />
    </div>
  );
}
