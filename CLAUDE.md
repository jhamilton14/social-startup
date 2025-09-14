# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an Astro project using TypeScript with strict configuration. The project follows standard Astro conventions for a static site generator with component-based architecture.

## Development Commands

All commands use `pnpm` as the package manager:

- `pnpm install` - Install dependencies
- `pnpm dev` - Start development server at localhost:4321
- `pnpm build` - Build production site to ./dist/
- `pnpm preview` - Preview build locally
- `pnpm astro ...` - Run Astro CLI commands
- `pnpm astro -- --help` - Get Astro CLI help

## Architecture

- **Framework**: Astro with TypeScript (strict mode)
- **Package Manager**: pnpm
- **Structure**: Standard Astro project structure
  - `src/pages/` - Route-based pages (.astro files)
  - `src/layouts/` - Layout components
  - `src/components/` - Reusable components (.astro files)
  - `src/assets/` - Static assets
  - `public/` - Public static files served at root

## Key Files

- `astro.config.mjs` - Astro configuration (currently minimal)
- `tsconfig.json` - Extends Astro's strict TypeScript config
- `package.json` - Uses ES modules (`"type": "module"`)

## Development Notes

- Uses Astro's file-based routing system in `src/pages/`
- Components use `.astro` extension with frontmatter for logic
- TypeScript is configured with Astro's strict preset
- No additional linting or testing configuration detected