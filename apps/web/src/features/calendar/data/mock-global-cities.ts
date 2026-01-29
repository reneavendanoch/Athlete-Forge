export interface GlobalCity {
    id: string;
    name: string;
    region: string;
    coordinates: [number, number]; // [lat, lng]
    tier: 'alpha' | 'beta' | 'gamma';
    importance: number; // 0-100
    eventsCount?: number;
}

export const GLOBAL_CITIES: GlobalCity[] = [
    // North America
    { id: 'nyc', name: "New York", region: "NA", coordinates: [40.7128, -74.0060], tier: "alpha", importance: 100 },
    { id: 'la', name: "Los Angeles", region: "NA", coordinates: [34.0522, -118.2437], tier: "alpha", importance: 95 },
    { id: 'chi', name: "Chicago", region: "NA", coordinates: [41.8781, -87.6298], tier: "beta", importance: 85 },
    { id: 'tor', name: "Toronto", region: "NA", coordinates: [43.6532, -79.3832], tier: "beta", importance: 80 },
    { id: 'mex', name: "Mexico City", region: "NA", coordinates: [19.4326, -99.1332], tier: "beta", importance: 85 },

    // South America
    { id: 'sao', name: "São Paulo", region: "SA", coordinates: [-23.5505, -46.6333], tier: "alpha", importance: 90 },
    { id: 'rio', name: "Rio de Janeiro", region: "SA", coordinates: [-22.9068, -43.1729], tier: "beta", importance: 85 },
    { id: 'bsas', name: "Buenos Aires", region: "SA", coordinates: [-34.6037, -58.3816], tier: "beta", importance: 85 },

    // Europe
    { id: 'lon', name: "London", region: "EU", coordinates: [51.5074, -0.1278], tier: "alpha", importance: 100 },
    { id: 'par', name: "Paris", region: "EU", coordinates: [48.8566, 2.3522], tier: "alpha", importance: 98 },
    { id: 'ber', name: "Berlin", region: "EU", coordinates: [52.5200, 13.4050], tier: "beta", importance: 88 },
    { id: 'mad', name: "Madrid", region: "EU", coordinates: [40.4168, -3.7038], tier: "beta", importance: 85 },
    { id: 'rom', name: "Rome", region: "EU", coordinates: [41.9028, 12.4964], tier: "beta", importance: 85 },

    // Asia
    { id: 'tok', name: "Tokyo", region: "AS", coordinates: [35.6762, 139.6503], tier: "alpha", importance: 100 },
    { id: 'bei', name: "Beijing", region: "AS", coordinates: [39.9042, 116.4074], tier: "alpha", importance: 95 },
    { id: 'sha', name: "Shanghai", region: "AS", coordinates: [31.2304, 121.4737], tier: "alpha", importance: 92 },
    { id: 'dub', name: "Dubai", region: "ME", coordinates: [25.2048, 55.2708], tier: "alpha", importance: 94 },
    { id: 'sin', name: "Singapore", region: "AS", coordinates: [1.3521, 103.8198], tier: "beta", importance: 90 },
    { id: 'seo', name: "Seoul", region: "AS", coordinates: [37.5665, 126.9780], tier: "beta", importance: 88 },
    { id: 'mum', name: "Mumbai", region: "AS", coordinates: [19.0760, 72.8777], tier: "beta", importance: 85 },

    // Oceania
    { id: 'syd', name: "Sydney", region: "OC", coordinates: [-33.8688, 151.2093], tier: "beta", importance: 90 },
    { id: 'mel', name: "Melbourne", region: "OC", coordinates: [-37.8136, 144.9631], tier: "beta", importance: 88 },

    // Africa
    { id: 'cpt', name: "Cape Town", region: "AF", coordinates: [-33.9249, 18.4241], tier: "beta", importance: 80 },
    { id: 'cai', name: "Cairo", region: "AF", coordinates: [30.0444, 31.2357], tier: "beta", importance: 82 },
    { id: 'lag', name: "Lagos", region: "AF", coordinates: [6.5244, 3.3792], tier: "beta", importance: 75 },
];
