import portrait from "@/assets/telvin_portrait.jpg.asset.json";
import tower from "@/assets/castle_tower.jpg.asset.json";

/**
 * ✦ EDIT EVERYTHING PERSONAL HERE ✦
 * Images: put an import or URL in each field. Leave "" to show an elegant empty frame.
 * Letter: leave images.letter "" to show the words below, typeset as a letter.
 *         Put an image URL (png/jpg) or a PDF URL in images.letter to show that instead.
 * Songs:  title, artist, artwork and spotifyUrl are all editable.
 *         Leave spotifyUrl "" and the song shows "LINK SOON".
 */
export const birthday = {
  friendName: "Telvin",
  images: {
    castle: tower.url,
    friendPhoto: portrait.url,
    letter: "",
  },
  letterText: {
    salutation: "To Telvin,",
    paragraphs: [
      { text: "Some people enter our lives quietly, without knowing how much light they'll leave behind. And somehow, you became one of those people." },
      { text: "I don't know if I say it enough, but I'm genuinely glad that you're here, that I got to know you, and that I get to celebrate another year of your existence." },
      { text: "If I could wish something for you today, it would be a life filled with little moments that make you smile without a reason, dreams that slowly turn into reality, and people who make you feel as appreciated as you truly deserve to be." },
      { text: "I hope the world is gentle with you. I hope you never lose the things that make you who you are. And whenever life gets a little too dark, I hope you remember that even the longest nights eventually meet the stars." },
      { text: "May this new chapter bring you beautiful surprises, unforgettable memories, unexpected happiness, and countless reasons to keep looking forward." },
      { text: "Thank you for being you." },
      { text: "And if there's one thing I want you to remember from this little corner of the world I've created for you, it's this:" },
      { text: "Your existence is worth celebrating. Not just today, but every single day.", emphasis: true },
      { text: "Happy Birthday, Telvin.", emphasis: true },
      { text: "May the stars always find their way to you." },
    ] as { text: string; emphasis?: boolean }[],
    closing: "With lots of love and the warmest wishes,",
    signature: "amitida 🖤",
  },
  songs: [
    {
      title: "SADNESS～I know the reason for her sadness～ - Live Version",
      artist: "malice mizer",
      artwork: "https://image-cdn-ak.spotifycdn.com/image/ab67656300005f1f4d928a4cf2684ebdf6e5d855",
      spotifyUrl: "https://open.spotify.com/episode/3CvGGMuUItUgLoPOr6Yg5E?si=a8206d7a8f75428f",
    },
    {
      title: "BAROQUE",
      artist: "MALICE MIZEIR",
      artwork: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e029d517a282743e2923dc452f9",
      spotifyUrl: "https://open.spotify.com/track/7d5CRcgGttoU6vFeLxWyjF?si=13b6576c2bd64461",
    },
    {
      title: "AU REVOIR",
      artist: "MALICE MIZEIR",
      artwork: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02bd304fe57e0d7de18edf80b8",
      spotifyUrl: "https://open.spotify.com/track/0qiHaYfrVtuDTY5BUgfPah?si=efda4cc2fb9e4aae",
    },
    {
      title: "Exit Music (For A Film)",
      artist: "Radiohead",
      artwork: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02c8b444df094279e70d0ed856",
      spotifyUrl: "https://open.spotify.com/track/0z1o5L7HJx562xZSATcIpY?si=fc956704b5eb43d8",
    },
    {
      title: "Your Star",
      artist: "Evanescence",
      artwork: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e027b8aabae10ab5bbe7c7f11c5",
      spotifyUrl: "https://open.spotify.com/track/3m8zVJ3n1mWv1SfovpmKHr?si=f79209931dab41fe",
    },
    {
      title: "Oh Ana",
      artist: "Mother Mother",
      artwork: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e029334fc21964be25ec3179f0f",
      spotifyUrl: "https://open.spotify.com/track/1HOhw9h6IpSVpFPS6OzUu4?si=aba05ac5aaab471d",
    },
  ],
};

/** Turns https://open.spotify.com/track/ID?... into its official embed URL. */
export function spotifyEmbed(url: string): string | null {
  const m = url.match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?(track|album|playlist|episode)\/([A-Za-z0-9]+)/);
  return m ? `https://open.spotify.com/embed/${m[1]}/${m[2]}?theme=0` : null;
}
