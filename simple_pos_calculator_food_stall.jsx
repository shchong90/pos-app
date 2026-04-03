import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const menu = [
  { name: "Laksa", price: 8 },
  { name: "Mi Udang", price: 8 },
  { name: "Mi Sup", price: 7 },
  { name: "Mi Kicap", price: 7 },
  { name: "Popiah", price: 3.5 },
  { name: "Ice Kacang", price: 5.5 },
  { name: "Aiyu", price: 5.5 },
  { name: "Luo Han", price: 2 },
  { name: "Air Lemon", price: 3.5 },
];

export default function POSApp() {
  const [cart, setCart] = useState({});

  const addItem = (item) => {
    setCart((prev) => ({
      ...prev,
      [item.name]: (prev[item.name] || 0) + 1,
    }));
  };

  const removeItem = (item) => {
    setCart((prev) => ({
      ...prev,
      [item.name]: Math.max((prev[item.name] || 0) - 1, 0),
    }));
  };

  const getTotal = () => {
    return menu.reduce((total, item) => {
      return total + (cart[item.name] || 0) * item.price;
    }, 0);
  };

  const clearAll = () => setCart({});

  return (
    <div className="p-4 grid gap-4">
      <h1 className="text-xl font-bold">Food Stall POS</h1>

      <div className="grid grid-cols-2 gap-2">
        {menu.map((item) => (
          <Card key={item.name} className="rounded-2xl shadow">
            <CardContent className="p-3">
              <div className="font-semibold">{item.name}</div>
              <div className="text-sm">RM {item.price}</div>
              <div className="flex gap-2 mt-2">
                <Button onClick={() => removeItem(item)}>-</Button>
                <div>{cart[item.name] || 0}</div>
                <Button onClick={() => addItem(item)}>+</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="rounded-2xl shadow">
        <CardContent className="p-4">
          <div className="text-lg font-bold">Total: RM {getTotal().toFixed(2)}</div>
          <Button className="mt-2 w-full" onClick={clearAll}>
            Clear
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
