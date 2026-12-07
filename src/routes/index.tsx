import { createFileRoute } from "@tanstack/react-router";
import { Story } from "@/components/story/Story";
import { birthday } from "@/config/birthday";

const title = `A Secret Birthday for ${birthday.friendName}`;
const description = "A mysterious invitation to a gothic castle at midnight. Enter, make a wish, and discover your surprise.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Story,
});
