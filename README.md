# First Project Test2

## Install NextJS
```bash
pnpm create next-app@latest test
```

## Install Dependencies
```bash
pnpm i
```

## Install TauriApp
```bash
pnpm add -D @tauri-apps/cli@latest
```

## Initial
```bash
pnpm tauri init
```

## Test run Desktop Application Dev
```bash
pnpm tauri dev
```

## Build Desktop Application
root(project)/package.json(เพิ่มใน scripts)
```
"scripts": {
    "dev": "next dev",
    "start": "next start",
    "lint": "eslint",
    "build": "next build",
    "tauri": "tauri",
    "tauri:dev": "tauri dev",
    "tauri:build": "tauri build",
    "win": "pnpm build && pnpm tauri build --target x86_64-pc-windows-msvc",
    "win:installer": "pnpm build && pnpm tauri build --target x86_64-pc-windows-msvc --bundles msi"
}
```

root(project)/next.config.ts
```
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export'
}

module.exports = nextConfig
```

root(project)/src-tauri/tauri.conf.json
```
"identifier": "com.yourname.{ชื่อ Project}",
```
หมายเหตุ: {} เมื่อใช้งานจริงไม่ต้องใส่

## Test Build And Install Program
```bash
pnpm win:installer
```