export type LangCode = "tr" | "en" | "nl" | "de";
export type PlaceCategory = "sightseeing" | "food" | "dessert" | "drinks" | "photoSpot" | "shopping";
export interface Place {
    placeId: string;
    name: string;
    categories: PlaceCategory[];
    location: {
        lat: number;
        lng: number;
    };
    address: string;
    rating?: number;
    photoRefs: string[];
    appAverageRating?: number;
    tags: string[];
}
export interface PlaceGuide {
    placeId: string;
    lang: LangCode;
    title: string;
    narration: string;
    highlights?: string[];
    audioUrl?: string;
}
export interface GetPlaceGuideRequest {
    placeId: string;
    lang: LangCode;
}
export interface GetPlaceGuideResponse {
    guide: PlaceGuide;
    fromCache: boolean;
}
export interface SearchNearbyResponse {
    places: Place[];
    fromCache: boolean;
}
//# sourceMappingURL=index.d.ts.map