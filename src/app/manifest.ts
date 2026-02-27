import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Madurai GreenRoutes',
    short_name: 'GreenRoutes',
    description: 'A Smart Waste Management App for Madurai',
    start_url: '/',
    display: 'standalone',
    background_color: '#e7f3e7',
    theme_color: '#2e7d32',
    icons: [
      {
        src: 'https://picsum.photos/seed/greenroutes-192/192/192',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: 'https://picsum.photos/seed/greenroutes-512/512/512',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  };
}
