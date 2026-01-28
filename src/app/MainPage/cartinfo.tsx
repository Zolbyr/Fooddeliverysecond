// import { Button } from "@/app/components/ui/button";
// import { Input } from "@/app/components/ui/input";
// import { Label } from "@/app/components/ui/label";
// import {
//   Sheet,
//   SheetClose,
//   SheetContent,
//   SheetDescription,
//   SheetFooter,
//   SheetHeader,
//   SheetTitle,
//   SheetTrigger,
// } from "@/app/components/ui/sheet";
// import { Textarea } from "@/app/components/ui/textarea";
// import { ShoppingCart } from "lucide-react";
// import { useState } from "react";

// type Foods = {
//   id: number;
//   name: string;
//   price: string;
//   content: string;
//   image: string;
// };

// export default function Cartinfo() {
//   return (
//     <Sheet>
//       <SheetTrigger asChild>
//         <Button className="rounded-full">
//           <ShoppingCart />
//         </Button>
//       </SheetTrigger>
//       <SheetContent>
//         <SheetHeader>
//           <SheetTitle className="flex gap-3">
//             <ShoppingCart />
//             Order detail
//           </SheetTitle>
//         </SheetHeader>
//         <div className="grid flex-1 auto-rows-min gap-6 px-4">
//           <div className="grid gap-3">
//             <Label htmlFor="sheet-demo-name">Name</Label>
//             <Input id="sheet-demo-name" defaultValue="Pedro Duarte" />
//           </div>
//           <div className="grid gap-3">
//             <Label htmlFor="sheet-demo-username">Username</Label>
//             <Input id="sheet-demo-username" defaultValue="@peduarte" />
//           </div>
//         </div>
//         <SheetFooter>
//           <Button type="submit">Save changes</Button>
//           <SheetClose asChild>
//             <Button variant="outline">Close</Button>
//           </SheetClose>
//         </SheetFooter>
//       </SheetContent>
//     </Sheet>
//   );
// }
