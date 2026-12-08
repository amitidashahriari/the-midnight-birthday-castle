import portrait from "@/assets/telvin_portrait.jpg.asset.json";

/**
 * ✦ EDIT EVERYTHING PERSONAL HERE ✦
 * Images: put an import or URL in each field. Leave "" to show an elegant empty frame.
 * Letter: an image URL (png/jpg) or a PDF URL.
 */
export const birthday = {
  friendName: "Telvin",
  images: {
    castle: "",
    cake: "",
    friendPhoto: portrait.url,
    letter: "",
  },
  songs: [
    { title: "Song title 1", artist: "Artist name", artwork: "", spotifyUrl: "" },
    { title: "Song title 2", artist: "Artist name", artwork: "", spotifyUrl: "" },
    { title: "Song title 3", artist: "Artist name", artwork: "", spotifyUrl: "" },
    { title: "Song title 4", artist: "Artist name", artwork: "", spotifyUrl: "" },
    { title: "Song title 5", artist: "Artist name", artwork: "", spotifyUrl: "" },
    { title: "Song title 6", artist: "Artist name", artwork: "", spotifyUrl: "" },
  ],
};

/** Turns https://open.spotify.com/track/ID?... into its official embed URL. */
export function spotifyEmbed(url: string): string | null {
  const m = url.match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?(track|album|playlist|episode)\/([A-Za-z0-9]+)/);
  return m ? `https://open.spotify.com/embed/${m[1]}/${m[2]}?theme=0` : null;
}
