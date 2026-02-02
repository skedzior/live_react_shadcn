import { useState } from "react";
import { useLiveReact } from "live_react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function Context({ count }: { count: number }) {
  const [amount, setAmount] = useState(1);
  const { pushEvent } = useLiveReact();

  return (
    <div className="flex flex-col justify-center items-center gap-4">
      <div className="flex flex-row items-center justify-center gap-10">
        <Button
          variant="destructive"
          onClick={() => pushEvent("set_count", { value: count - amount })}
        >
          -{amount}
        </Button>
        <span className="text-xl font-semibold">{count}</span>
        <Button
          variant="default"
          className="bg-green-600 hover:bg-green-700"
          onClick={() => pushEvent("set_count", { value: count + amount })}
        >
          +{amount}
        </Button>
      </div>
      <div className="flex items-center gap-2">
        <Label htmlFor="amount">Amount:</Label>
        <Input
          id="amount"
          onChange={(e) => setAmount(parseInt(e.target.value, 10))}
          type="number"
          className="w-24"
          value={amount}
          min="1"
        />
      </div>
    </div>
  );
}
