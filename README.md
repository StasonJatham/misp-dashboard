# MISP Dashboard

A modern, responsive dashboard and user interface for [MISP](https://www.misp-project.org/) (Malware Information Sharing Platform), built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

- **Interactive Dashboard**: Real-time statistics, event trends, threat level distribution, and a global threat map.
- **Event Management**: View, create, edit, publish, and delete MISP events.
- **Attribute Explorer**: Advanced search and filtering for attributes (IOCs) with server-side pagination.
- **Feed Management**: Manage MISP feeds, toggle caching, and view status.
- **Data Visualization**: Charts and graphs powered by Recharts.
- **Modern UI**: Built with Shadcn UI for a clean, accessible, and consistent design.
- **GeoIP Integration**: Visualizes IP attributes on a world map.

## Screenshots

### Dashboard
![Dashboard](docs/dashboard.png)

### Feed Management
![Feed Management](docs/feeds.png)

### Attribute Explorer
![Attribute Explorer](docs/attributes.png)

### Global Search
![Global Search](docs/search.png)

The application features a powerful global search accessible via the sidebar or by pressing `Cmd+K` (Mac) or `Ctrl+K` (Windows/Linux). This allows you to instantly search across Events, Attributes, Objects, and Galaxies.

## Prerequisites

- **Node.js**: v18.17 or later.
- **MISP Instance**: Access to a running MISP instance (API URL and Auth Key).
- **GeoLite2 Databases**: (Optional) For the Threat Map feature.

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd misp-dashboard
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory and add your MISP configuration:

```env
NEXT_PUBLIC_MISP_API_URL=https://your-misp-instance.com
MISP_API_KEY=your_misp_api_key
MISP_IGNORE_SSL=true # Set to 'true' if using self-signed certificates in dev
```

### 4. Setup GeoIP (Optional)

To enable the Threat Map, place the MaxMind GeoLite2 databases in the `geolite/` directory:
- `geolite/GeoLite2-City.mmdb` (or `GeoLite2-City-2.mmdb`)
- `geolite/GeoLite2-Country.mmdb`

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the dashboard.

## Building for Production

To create an optimized production build:

```bash
npm run build
npm start
```

## Project Structure

- `/src/app`: Next.js App Router pages and layouts.
- `/src/components`: Reusable UI components (Shadcn UI) and feature-specific components.
- `/src/lib`: Utility functions, API client, and schemas.
- `/geolite`: Directory for MaxMind GeoIP databases.

## Technologies

- [Next.js 15](https://nextjs.org/)
- [React 19](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Shadcn UI](https://ui.shadcn.com/)
- [TanStack Table](https://tanstack.com/table/v8)
- [Recharts](https://recharts.org/)
- [Lucide React](https://lucide.dev/)
