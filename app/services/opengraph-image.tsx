import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt = "Services by Nevil Krishna K, freelance developer in Thrissur";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

const Image = () =>
  ogImage({
    eyebrow: "Freelance developer, Thrissur, Kerala",
    title: "Services",
    description:
      "Web apps, websites that rank, mobile apps, dashboards, Cloudflare and performance fixes.",
  });

export default Image;
