import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { AyahRequest, MetadataRequest } from "../types";

interface ayahBody {
    ayahNumber: number;
    surahNumber: number;
}

export const api = createApi({
    reducerPath: "api",
    baseQuery: fetchBaseQuery({baseUrl: "http://192.168.1.100:5000"}),
    tagTypes: ["api"],
    endpoints: (builder) => ({
        getMetaData: builder.query<MetadataRequest, void>({
            query() {
                return {
                    url: "get",
                    method: "POST",
                    body: {
                        url: "http://api.alquran.cloud/v1/meta"
                    }
                }
            }
        }),
        getAyah: builder.query<AyahRequest, void>({
            query(Body) {
                const body = Body as unknown as ayahBody;
                return {
                    url: "get",
                    method: "POST",
                    body: {
                        url: `http://api.alquran.cloud/v1/ayah/${body.surahNumber}:${body.ayahNumber}/quran-tajweed`
                    }
                }
            }
        }),
        getAyahTranslation: builder.query<AyahRequest, void>({
            query(Body) {
                const body = Body as any;
                return {
                    url: "get",
                    method: "POST",
                    body: {
                        url: `http://api.alquran.cloud/v1/ayah/${body.surahNumber}:${body.ayahNumber}/${body.translation}`
                    }
                }
            }
        })
    })
});