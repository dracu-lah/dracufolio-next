import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { serviceBySlug, services } from "@/data/services";

export const alt = "Service by Nevil Krishna K, freelance developer";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export const generateStaticParams = async () =>
  services.map((service) => ({ slug: service.slug }));

const Image = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const service = serviceBySlug(slug);

  return ogImage({
    eyebrow: "Freelance developer, Thrissur, Kerala",
    title: service ? service.title : "Services",
    description: service ? service.blurb.split(". ")[0] : undefined,
  });
};

export default Image;
