class AudioPlayer {
    audioContext;
    surahMeta;
    codecs;
    mediaSource;
    sourceBuffer;

    // https://cdn.islamic.network/quran/audio/64/ar.alafasy/262.mp3
    constructor(codecs: string = "audio/mp3", surah: number, ayah: number, maxAyah: number) {
        this.audioContext = new Audio();
        this.surahMeta = {
            surahNumber: surah,
            ayahNumber: ayah,
            maxAyahNumber: maxAyah
        }
        this.codecs = codecs;
        this.mediaSource = new MediaSource();
        this.audioContext.src = URL.createObjectURL(this.mediaSource);
        this.mediaSource.addEventListener("sourceopen", () => this.onSourceOpen);

        //console.log(this.readyState); // open
        this.sourceBuffer = this.mediaSource.addSourceBuffer(this.codecs);
    }

    private onSourceOpen () {
        const _this = this;
        this.sourceBuffer.addEventListener('updateend', function (_) {
            _this.mediaSource.endOfStream();
            //console.log(mediaSource.readyState); // ended
        });
    };

    public addAyahAudio(audioBytes: ArrayBuffer) {
        this.sourceBuffer.appendBuffer(audioBytes);
    }
}


export default AudioPlayer;