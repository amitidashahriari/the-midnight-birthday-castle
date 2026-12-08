import portrait from "@/assets/telvin_portrait.jpg.asset.json";

/**
 * ✦ EDIT EVERYTHING PERSONAL HERE ✦
 * Images: put an import or URL in each field. Leave "" to show an elegant empty frame.
 * Letter: leave images.letter "" to show the words below, typeset as a letter.
 *         Put an image URL (png/jpg) or a PDF URL in images.letter to show that instead.
 */
export const birthday = {
  friendName: "Telvin",
  images: {
    castle: "",
    cake: "",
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
