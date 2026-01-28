"use client";

import { Button } from "@/app/components/ui/button";

type Food = {
  id: number;
  name: string;
  price: string;
  content: string;
  image: string;
};

export default function FoodModal({
  food,
  onClose,
}: {
  food: Food;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl w-[700px] p-6 relative flex gap-6">
        <Button
          onClick={onClose}
          variant="ghost"
          className="absolute top-4 right-4 text-xl text-black"
        >
          ✕
        </Button>

        <img
          src={food.image}
          className="w-[377px] h-[364px] rounded-xl object-cover"
          alt={food.name}
        />

        <div className="flex flex-col justify-between w-1/2">
          <div>
            <h2 className="text-2xl font-semibold text-red-500">{food.name}</h2>
            <p className="text-gray-500 mt-2">{food.content}</p>
            ``
            <p className="mt-6 text-sm text-gray-400">Total price</p>
            <p className="text-2xl font-bold">{food.price}</p>
          </div>

          <div className="flex items-center gap-4 mt-6 text-black">
            <div className="flex items-center border rounded-full px-3">
              <button>-</button>
              <span className="px-4 text-black">1</span>
              <button>+</button>
            </div>

            <Button className="flex-1 bg-black text-white py-3 rounded-full">
              Add to cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
