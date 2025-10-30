// ==========================
// Schemas (inner types)
// ==========================
export namespace Schemas {
    // Primitives & small helpers
    export type ImageSizeType = 'original' | 'thumbnail' | 'medium';
    export type ReactionValue = 0 | 1 | -1;

    // ---- Common small DTOs
    export type UserOutputDTO = {
        id: string;
        name: string;
    };

    export type ImageDto = {
        type: ImageSizeType;
        width: number;
        height: number;
        fileSize: number;
        url: string;
    };

    export type PlaylistImagesOutputDTO = {
        main?: ImageDto[]; // optional in some payloads
    };

    export type GetImagesOutput = {
        main?: ImageDto[];
    };

    export type GetTagOutput = {
        id: string;
        name: string;
    };

    export type AttachmentDto = {
        id: string;
        addedAt: string;       // ISO 8601
        updatedAt: string;     // ISO 8601
        version: number;
        url: string;
        contentType: string;
        originalName: string;
        fileSize: number;
    };

    // ---- Artists (for relationships/included)
    export type ArtistRelationship = {
        id: string;
        type: string;
    };

    export type ArtistsRelationship = {
        data: ArtistRelationship[];
    };

    export type TrackRelationships = {
        artists: ArtistsRelationship;
    };

    export type OmitTypeClass = {
        name: string;
    };

    export type IncludedArtistOutput = {
        id: string;
        type: string;
        attributes: OmitTypeClass;
    };

    export type GetArtistOutput = {
        id: string;
        name: string;
    };

    // ---- Pagination / Meta
    export type JsonApiMetaWithPagingAndCursor = {
        page: number;
        pageSize: number;
        totalCount: number | null;
        pagesCount: number | null;
        nextCursor: string | null;
    };

    export type JsonApiMeta = {
        totalCount: number;
    };

    // ==========================
    // Schemas used by /playlists/tracks (list)
    // ==========================
    export type TrackListItemOutputAttributes = {
        title: string;
        addedAt: string; // date-time
        likesCount: number;
        attachments: AttachmentDto[];
        images: GetImagesOutput;
        user: UserOutputDTO;
        currentUserReaction: ReactionValue; // 0 | 1 | -1
        isPublished: boolean;
        publishedAt?: string | null; // present in spec but not required
    };

    export type TrackListItemOutput = {
        id: string;
        type: string; // "tracks"
        attributes: TrackListItemOutputAttributes;
        relationships: TrackRelationships;
    };

    export type GetTrackListOutput = {
        data: TrackListItemOutput[];
        meta: JsonApiMetaWithPagingAndCursor;
        included: IncludedArtistOutput[];
    };

    export type GetTracksRequestPayload = {
        pageNumber?: number;                 // default 1, min 1
        pageSize?: number;                   // default 20, 1..20
        search?: string;
        sortBy?: 'publishedAt' | 'likesCount'; // default 'publishedAt'
        sortDirection?: 'asc' | 'desc';      // default 'desc'
        tagsIds?: string[];
        artistsIds?: string[];
        userId?: string;
        includeDrafts?: boolean;
        paginationType?: 'offset' | 'cursor'; // default 'offset'
        cursor?: string | null;              // only for keyset
    };

    // ==========================
    // Schemas used by /playlists/tracks/{trackId} (details)
    // ==========================
    export type TrackDetailsAttributes = {
        title: string;                // maxLength 100
        lyrics: string | null;        // maxLength 5000
        releaseDate: string | null;   // date-time
        addedAt: string;              // date-time
        updatedAt: string;            // date-time
        duration: number;             // seconds
        likesCount: number;
        dislikesCount: number;        // deprecated in spec but present
        attachments: AttachmentDto[];
        images: GetImagesOutput;
        tags: GetTagOutput[];
        artists: GetArtistOutput[];
        user: UserOutputDTO;
        isPublished: boolean;
        publishedAt: string | null;   // date-time
        currentUserReaction: ReactionValue;
    };

    export type TrackDetailsData = {
        id: string;
        type: string; // "tracks"
        attributes: TrackDetailsAttributes;
    };

    export type GetTrackDetailsOutput = {
        data: TrackDetailsData;
    };
}

// ===============================================
// Endpoint typings (requests/responses)
// ===============================================

// GET /playlists/tracks
export type TracksPublicController_getAllTracks = {
    /** Query string parameters */
    Query: Schemas.GetTracksRequestPayload;

    /** Successful response: 200 OK */
    Response: Schemas.GetTrackListOutput;

    /** Error: 400 Bad Request returns JsonApiErrorDocument in spec */
    Error400?: {
        errors: {
            status: string;
            code?: unknown;
            title?: string;
            detail?: string;
            source?: { pointer?: string; parameter?: string };
            meta?: Record<string, unknown>;
        }[];
        meta?: Record<string, unknown>;
    };
};

// GET /playlists/tracks/{trackId}
export type TracksPublicController_getTrackDetails = {
    /** Path params */
    PathParams: {
        trackId: string;
    };

    /** Successful response: 200 OK */
    Response: Schemas.GetTrackDetailsOutput;

    /** Not Found: 404 */
    Error404?: unknown;
};
