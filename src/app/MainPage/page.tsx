"use client";

import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import FoodModal from "./selectfoodsection";
import { useState } from "react";
import ReactDOM from "react-dom";
import Snowfall from "react-snowfall";
import React from "react";
import SaladSection from "./saladsection";
import Cartinfo from "./cartinfo";
import { User } from "lucide-react";
import { MapPin } from "lucide-react";
import { ShoppingCart } from "lucide-react";
import { ChevronRight } from "lucide-react";

type Food = {
  id: number;
  name: string;
  price: string;
  content: string;
  image: string;
};

const foods: Food[] = [
  {
    id: 1,
    name: "food1",
    price: "$12.99",
    content:
      "Fluffy pancakes stacked with fruits, cream, syrup, and powdered sugar.",
    image: "/foods/FoodImage.png",
  },
  {
    id: 2,
    name: "food2",
    price: "$12.99",
    content:
      "Fluffy pancakes stacked with fruits, cream, syrup, and powdered sugar.",
    image: "/foods/FoodImage1.png",
  },
  {
    id: 3,
    name: "food3",
    price: "$12.99",
    content:
      "Fluffy pancakes stacked with fruits, cream, syrup, and powdered sugar.",
    image: "/foods/FoodImage2.png",
  },
  {
    id: 4,
    name: "food4",
    price: "$12.99",
    content:
      "Fluffy pancakes stacked with fruits, cream, syrup, and powdered sugar.",
    image: "/foods/FoodImage3.png",
  },
  {
    id: 5,
    name: "food5",
    price: "$12.99",
    content:
      "Fluffy pancakes stacked with fruits, cream, syrup, and powdered sugar.",
    image: "/foods/FoodImage4.png",
  },
  {
    id: 6,
    name: "food6",
    price: "$12.99",
    content:
      "Fluffy pancakes stacked with fruits, cream, syrup, and powdered sugar.",
    image: "/foods/FoodImage5.png",
  },
];

export default function MainPage() {
  const router = useRouter();
  const [selectedFood, setSelectedFood] = useState<Food | null>(null);

  return (
    <div className="w-screen min-h-screen bg-black text-white">
      <div className="h-[70px] w-screen flex justify-between items-center pt-5 pl-20 pr-20">
        <img src="/Logohorizon.png" alt="logo" className="h-[44px] w-[146px]" />
        <div className="flex gap-5">
          <Button className="h-[36px] w-[251px] rounded-full flex justify-start bg-white">
            <div className="text-red-500 flex text-center gap-2">
              <MapPin className="text-red-500" />
              <p>Delivery address:</p>
              Add Location
              <ChevronRight />
            </div>
          </Button>
          <div className="bg-white rounded-full flex items-center ">
            <Cartinfo />
          </div>
          <Button
            variant="outline"
            className="rounded-full bg-red-500"
            size="icon"

            // onClick={() => router.push("/Signup")}
          >
            <User />
          </Button>
        </div>
      </div>
      <img
        src="/foodimage.png"
        alt="mainfood"
        className="w-screen pt-10 object-cover"
      />
      <div className="flex flex-col pt-20 bg-gray-700">
        <Button
          variant="link"
          className="text-2xl text-white-500 font-bold mb-6 flex mr-260"
        >
          Appetizers
        </Button>

        <div className="flex justify-center ">
          <div className="grid grid-cols-3 grid-rows-2 gap-6">
            {foods.map((food) => (
              <div
                key={food.id}
                className="relative rounded-xl shadow bg-white text-black p-3 w-[400px] h-[342px]"
              >
                <Button
                  variant="outline"
                  size="icon"
                  className="absolute right-4 top-4 rounded-full mt-40 mr-5"
                  onClick={() => setSelectedFood(food)}
                >
                  <Plus className="text-red-500" />
                </Button>

                <img
                  src={food.image}
                  alt={food.name}
                  className="rounded-lg w-[366px] h-[210px] object-cover"
                />

                <div className="flex items-center justify-between">
                  <h1 className="mt-2 text-2xl font-semibold text-red-500">
                    {food.name}
                  </h1>
                  <p className="mt-2 font-semibold">{food.price}</p>
                </div>

                <p className="mt-2 break-words">{food.content}</p>
              </div>
            ))}
          </div>
        </div>
        <SaladSection />
      </div>

      {selectedFood && (
        <FoodModal food={selectedFood} onClose={() => setSelectedFood(null)} />
      )}
      <Snowfall />
    </div>
  );
}
