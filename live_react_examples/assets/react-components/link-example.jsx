import { Link } from "live_react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function LinkExample({ currentPath = "/" }) {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">
          LiveReact Link Component Examples
        </h1>
        <p className="text-muted-foreground">
          Current path: <Badge variant="secondary">{currentPath}</Badge>
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Traditional Navigation (href)</CardTitle>
            <CardDescription>
              These links cause full page reloads, just like regular HTML links.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <Button asChild>
                <Link href="/simple">Go to Simple Page (href)</Link>
              </Button>
            </div>
            <div>
              <Button asChild>
                <Link href="/typescript">Go to TypeScript Page (href)</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>LiveView Patch (patch)</CardTitle>
            <CardDescription>
              Patch stays in the same LiveView process, calls handle_params.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <Button asChild variant="secondary" className="bg-green-600 text-white hover:bg-green-700">
                <Link patch="/link-demo?tab=basics">Patch to Basics Tab</Link>
              </Button>
            </div>
            <div>
              <Button asChild variant="secondary" className="bg-green-600 text-white hover:bg-green-700">
                <Link patch="/link-demo?tab=advanced">Patch to Advanced Tab</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>LiveView Navigate (navigate)</CardTitle>
            <CardDescription>
              Navigate to different LiveViews within the same live_session.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <Button asChild variant="outline">
                <Link navigate="/live-counter">Navigate to Counter</Link>
              </Button>
            </div>
            <div>
              <Button asChild variant="outline">
                <Link navigate="/context">Navigate to Context</Link>
              </Button>
            </div>
            <div>
              <Button asChild variant="outline">
                <Link navigate="/ssr">Navigate to SSR</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Replace History (replace)</CardTitle>
            <CardDescription>
              Replace browser history instead of adding new entries.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <Button asChild variant="destructive">
                <Link navigate="/flash-sonner" replace={true}>Replace to Flash Sonner</Link>
              </Button>
            </div>
            <div>
              <Button asChild variant="destructive">
                <Link patch="/link-demo?replaced=true" replace={true}>Replace with Patch</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-muted/50">
        <CardHeader>
          <CardTitle>Test Area</CardTitle>
          <CardDescription>
            Use your browser's back/forward buttons to test navigation behavior.
            Notice the difference between href (full reload), patch (same process),
            and navigate (new process) links.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link href="/">Home (href)</Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link navigate="/link-demo">Link Demo (navigate)</Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link navigate="/link-usage">Link Usage (navigate)</Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link patch="/link-demo?reset=true">Reset (patch)</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
