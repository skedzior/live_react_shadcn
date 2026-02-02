[![Github CI](https://github.com/mrdotb/live_react/workflows/Tests/badge.svg)](https://github.com/mrdotb/live_react/actions)
[![Hex.pm](https://img.shields.io/hexpm/v/live_react.svg)](https://hex.pm/packages/live_react)
[![Hexdocs.pm](https://img.shields.io/badge/docs-hexdocs.pm-purple)](https://hexdocs.pm/live_react)
[![GitHub](https://img.shields.io/github/stars/mrdotb/live_react?style=social)](https://github.com/mrdotb/live_react)

# LiveReact

React inside Phoenix LiveView.

![logo](https://github.com/mrdotb/live_react/blob/main/logo.svg?raw=true)

## Features

- ⚡ **End-To-End Reactivity** with LiveView
- 🔋 **Server-Side Rendered** (SSR) React
- 🦄 **Tailwind** Support
- 💀 **Dead View** Support
- 🐌 **Lazy-loading** React Components
- 🦥 **Slot** Interoperability
- 🔗 **Link Component** for LiveView Navigation
- 🚀 **Amazing DX** with Vite

## Resources

- [Demo](https://live-react-examples.fly.dev/simple)
- [HexDocs](https://hexdocs.pm/live_react)
- [HexPackage](https://hex.pm/packages/live_react)
- [Phoenix LiveView](https://github.com/phoenixframework/phoenix_live_view)
- [Installation](/guides/installation.md)
- [Deployment](/guides/deployment.md)
- [Development](/guides/development.md)
- [SSR](/guides/ssr.md)

## Example

Visit the [demo website](https://live-react-examples.fly.dev/simple) to see examples of what you can do with LiveReact.

You can also check out the [PhoenixAnalytics project](https://github.com/lalabuy948/PhoenixAnalytics) for a real-world example.

## Why LiveReact

Phoenix LiveView enables rich, real-time user experiences with server-rendered HTML.
It works by communicating any state changes through a websocket and updating the DOM in realtime.
You can get a really good user experience without ever needing to write any client side code.

LiveReact builds on top of Phoenix LiveView to allow for easy client side state management while still allowing for communication over the websocket.

## Installation

see [Installation](/guides/installation.md)

## shadcn/ui Integration

This branch (`shadcn`) includes a full [shadcn/ui](https://ui.shadcn.com/) integration in the example app, with dark mode support and Tailwind CSS v4.

### What's Included

- 9 shadcn/ui components: Button, Card, Label, Input, Badge, Separator, Slider, Tabs, Sonner (toasts)
- Dark mode with localStorage persistence and system preference detection
- Theme toggle component using lucide-react icons
- Tailwind CSS v4 with oklch color system and CSS custom properties
- TypeScript support throughout

### Adding shadcn/ui to Your LiveReact Project

After completing the standard [Installation](/guides/installation.md), follow these steps:

1. **Initialize shadcn/ui** in your `assets/` directory:

```bash
cd assets
npx shadcn@latest init
```

Select `new-york` style, `neutral` base color, and enable CSS variables. Set `rsc: false` since Phoenix LiveView doesn't use React Server Components.

2. **Configure path aliases** in `tsconfig.json`:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

And in `vite.config.js`:

```javascript
import path from "path";

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "."),
    },
  },
  // ... rest of config
});
```

3. **Install shadcn/ui dependencies**:

```bash
cd assets

# Core dependencies
npm install class-variance-authority clsx tailwind-merge lucide-react

# Animation support
npm install tailwind-animate tw-animate-css

# Add components as needed
npx shadcn@latest add button card input label
```

4. **Create the utility function** at `assets/lib/utils.ts`:

```typescript
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

5. **Set up dark mode** by adding a script to `root.html.heex` before the body renders:

```html
<script>
  (function () {
    var theme = localStorage.getItem("theme");
    if (theme === "dark" || (!theme && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      document.documentElement.classList.add("dark");
    }
  })();
</script>
```

6. **Add CSS variables** to your `assets/css/app.css` for light and dark themes. See the example app's `app.css` for the full set of oklch color tokens used by shadcn/ui components.

### Running the Example App

```bash
cd live_react_examples
mix setup
mix phx.server
```

Visit `http://localhost:4000` to see the shadcn/ui components in action with dark mode toggle.

## Roadmap 🎯

- [ ] `useLiveForm` - an utility to efforlessly use Ecto changesets & server-side validation, similar to HEEX
- [ ] Add support for Phoenix streams as props

## Credits

I was inspired by the following libraries:

- [LiveVue](https://github.com/Valian/live_vue)
- [LiveSvelte](https://github.com/woutdp/live_svelte)

I had a need for a similar library for React and so I created LiveReact 👍
