export type Track = {
  id: string;
  title: string;
  artist: string;
  src: string;
};

/**
 * Supply audio files under /public/audio and set each `src`
 * (for example `/audio/birthday.mp3`). Leave `src` empty until then.
 * The first track is the birthday song; the rest follow after it ends.
 */
export const playlist: Track[] = [
  {
    id: "birthday",
    title: "Birthday song",
    artist: "",
    src: "",
  },
  {
    id: "song-2",
    title: "Song 2",
    artist: "",
    src: "",
  },
  {
    id: "song-3",
    title: "Song 3",
    artist: "",
    src: "",
  },
  {
    id: "song-4",
    title: "Song 4",
    artist: "",
    src: "",
  },
];
