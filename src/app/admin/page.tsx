// "use client";

// import * as React from "react";
// import {
//   Sidebar,
//   SidebarContent,
//     SidebarProvider,
//   } from "@/components/ui/sidebar";
// import { Menu, Van } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { columns, Payment } from "./columns";
// import { DataTable } from "./data-table";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// async function getData(): Promise<Payment[]> {
//   return [
//     {
//       id: "728ed52f",
//       amount: 100,
//       status: "pending",
//       email: "m@example.com",
//       address: "BZD 15 khoroo",
//     },
//   ];
// }

// export default function AdminPage() {
//   const [data, setData] = React.useState<Payment[]>([]);
//   const [activeTab, setActiveTab] = React.useState<"cart" | "order" >("cart");

//   React.useEffect(() => {
//     getData().then(setData);
//   }, []);

//   return (
//     <SidebarProvider>
//       <div className="flex">
//         <Sidebar>
//           <div className="flex flex-col items-center gap-1 p-4">
//             <img src="/logo1.png" alt="Logo" className="w-10" />
//             <h1 className="font-bold">NomNom</h1>
//             <p className="text-sm text-muted-foreground">Swift delivery</p>
//           </div>

//           <SidebarContent className="gap-2 p-2">
//             <Button variant="secondary" className="gap-2">
//               <Menu size={18} />
//               Food menu
//             </Button>

//             <Button variant="ghost" className="gap-2">
//               <Van size={18} />
//               Order
//             </Button>
//           </SidebarContent>
//         </Sidebar>
//         <div className="*data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:ring-2 *data-[slot=avatar]:grayscale mt-5">
//           <Avatar>
//             <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
//             <AvatarFallback>CN</AvatarFallback>
//           </Avatar>
//         </div>
//         <main className="flex-1 container mx-auto py-10 w-screen mt-10 relative">
//           <DataTable columns={columns} data={data} />
//         </main>
//       </div>
//     </SidebarProvider>
//   );
// }

"use client";

import { Card } from "@/app/components/ui/card";
import { CreateFoodDialog } from "./_components/CreateFoodDialog";
import { useEffect, useState } from "react";
import { FoodCard } from "./_components/FoodCard";
import { api } from "@/lib/axios";

type Food = {
  _id: string;
  name: string;
  price: number;
  image: string;
  ingredients: string;
  categoryIds: {
    _id: string;
    name: string;
  }[];
};

export default function AdminPage() {
  const [foods, setFoods] = useState<Food[]>([]);

  useEffect(() => {
    const getData = async () => {
      const { data } = await api.get<Food[]>("/foods");
      setFoods(data);
    };

    getData();
  }, []);

  return (
    <main className="flex-1 p-8">
      <Card className="grid grid-cols-5 gap-4 p-6">
        <CreateFoodDialog />

        {foods.map((food) => (
          <FoodCard
            key={food._id}
            id={food._id}
            name={food.name}
            price={food.price}
            ingredients={food.ingredients}
            image={food.image}
          />
        ))}
      </Card>
    </main>
  );
}
