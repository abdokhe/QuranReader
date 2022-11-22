export enum surahType {
    Meccan = "mecca",
    Meddinian = "medina"
}

export interface AyahRequest {
    code: number,
    status: string,
    data: {
        number: number,
        text: string,
        edition: {
            identifier: string,
            language: string,
            name: string,
            englishName: string,
            format: string,
            type: string,
            direction: string
        },
        surah: {
            number: number,
            name: string,
            englishName: string,
            englishNameTranslation: string,
            numberOfAyahs: number,
            revelationType: surahType
        },
        numberInSurah: number,
        juz: number,
        manzil: number,
        page: number,
        ruku: number,
        hizbQuarter: number,
        sajda: boolean
    }
}

export interface MetadataRequest {
    code: number,
    status: string,
    data: {
        ayahs: {
            count: number
        },
        surahs: {
            count: number,
            references: {
                    number: number,
                    name: string,
                    englishName: string,
                    englishNameTranslation: string,
                    numberOfAyahs: number,
                    revelationType: surahType
            }[]
        },
        sajdas: {
            count: number,
            references: {
                surah: number,
                ayah: number,
                recommended: boolean,
                obligatory: boolean
            }[]
        },
        rukus: {
            count: number,
            references: {
                surah: number,
                ayah: number
            }[]
        },
        pages: {
            count: number,
            references: {
                surah: number,
                ayah: number
            }[]
        },
        manzils: {
            count: 7,
            references: {
                "surah": 1,
                "ayah": 1
            }[]
        },
        hizbQuarters: {
            count: number,
            references: {
                "surah": 1,
                "ayah": 1
            }[]
        },
        juzs: {
            count: number,
            references: {
                "surah": 1,
                "ayah": 1
            }[]
        }
    }
}
