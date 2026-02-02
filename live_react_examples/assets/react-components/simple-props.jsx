import { Badge } from "@/components/ui/badge";

export function SimpleProps({ user }) {
  return (
    <div className="space-y-2">
      <span>An example of how to pass a struct to React:</span>
      <Badge variant="outline" className="ml-2 font-mono">
        {JSON.stringify(user)}
      </Badge>
    </div>
  );
}
