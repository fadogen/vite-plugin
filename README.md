# @fadogen/vite-plugin

Vite plugin that automatically configures HTTPS using Fadogen certificates.

## Installation

```bash
npm install -D @fadogen/vite-plugin
```

## Usage

```typescript
import { defineConfig } from "vite";
import fadogen from "@fadogen/vite-plugin";

export default defineConfig({
  plugins: [fadogen()],
});
```

The plugin will:

- Detect your project name from the current directory
- Find Fadogen certificates at `~/Library/Application Support/Fadogen/data/caddy/certificates/local/`
- Configure Vite with `host` and `https` options

## Requirements

- Fadogen must be installed and running on macOS
- Vite ^5.0.0
- Node.js >=20.19.0

## License

MIT
