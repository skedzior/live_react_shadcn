import { Card, CardContent } from "@/components/ui/card";

export function SSR({ text }) {
  return (
    <Card>
      <CardContent className="p-4">{text}</CardContent>
    </Card>
  );
}
