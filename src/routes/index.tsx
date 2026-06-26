import { createFileRoute } from "@tanstack/react-router";
import { P5Site } from "@/components/P5Site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "P5.DEV — Take Your Heart | Rebellious Portfolio" },
      { name: "description", content: "Independent designer & developer crafting rebellious digital experiences. Bold typography, sharp edges, motion with attitude." },
      { property: "og:title", content: "P5.DEV — Take Your Heart" },
      { property: "og:description", content: "Bold, anime-inspired portfolio with stylish menus, sharp panels, and cinematic motion." },
    ],
  }),
  component: Index,
});

function Index() {
  return <P5Site />;
}
