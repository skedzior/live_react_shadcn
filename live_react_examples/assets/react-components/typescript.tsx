import type { LiveProps } from "live_react";
import { Button } from "@/components/ui/button";

function MyButton({ title }: { title: string }) {
  return <Button variant="secondary">{title}</Button>;
}

export function Typescript(props: LiveProps) {
  console.log(props);

  return (
    <div className="flex flex-col space-y-4">
      <h1 className="text-lg font-semibold">Typescript</h1>
      <div>
        <MyButton title="I'm a typed button" />
      </div>
    </div>
  );
}
