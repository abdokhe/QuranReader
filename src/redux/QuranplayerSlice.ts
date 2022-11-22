import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface quranPlayerState {
  playingSurah: boolean;
  currentSurah: number;
  currentAyah: number;
}

const initialState: quranPlayerState = {
  playingSurah: false,
  currentSurah: 0,
  currentAyah: 0
}

export const quranPlayerSlice = createSlice({
  name: 'quranPlayer',
  initialState: initialState,
  reducers: {
    changeState: (state, action: PayloadAction<quranPlayerState>) => {
      state.playingSurah = action.payload.playingSurah;
      state.currentSurah = action.payload.currentSurah;
      state.currentAyah = action.payload.currentAyah;
    }
  },
})

// Action creators are generated for each case reducer function
export const { changeState } = quranPlayerSlice.actions;

export default quranPlayerSlice.reducer