import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BackLink from "@/components/common/BackLink";
import Badge from "@/components/common/Badge";
import Footer from "@/components/common/Footer";
import JsonLd from "@/components/common/JsonLd";
import Reveal from "@/components/common/Reveal";
import { ArrowRight } from "@/components/common/icons";
import CtaBlock from "@/components/cta/CtaBlock";
import WhatsAppButton from "@/components/cta/WhatsAppButton";
import ScrollProgress from "@/components/motion/ScrollProgress";
import Faq from "@/components/sections/Faq";
import Reviews from "@/components/sections/Reviews";
import { Button } from "@/components/ui/button";
import { faqNode, pageGraph, ref, ID } from "@/lib/schema";
import { absolute, pageMetadata } from "@/lib/seo";
import { CONTENT_DATES } from "@/data/updated";
import { serviceBySlug, services } from "@/data/services";
import { servicePages } from "@/data/service-pages";
import { publishedPosts } from "@/data/posts";
import { GetProjectsAPI } from "@/services/api";

export const revalidate = 86400;

type Params = { slug: string };

/** The illustrations are 1376 by 768, saved as the model returned them. */
const IMAGE = { width: 1376, height: 768 };

export const generateStaticParams = async () =>
  services.map((service) => ({ slug: service.slug }));

export const generateMetadata = async ({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> => {
  const { slug } = await params;
  const page = servicePages[slug];
  if (!page) return { title: "Not found", robots: { index: false } };

  return pageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: `/services/${slug}`,
    keywords: page.keywords,
  });
};

const ServicePage = async ({ params }: { params: Promise<Params> }) => {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  const page = servicePages[slug];
  if (!service || !page) notFound();

  const path = `/services/${slug}`;
  const allProjects = await GetProjectsAPI();
  const projects = page.projects
    .map((s) => allProjects.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const posts = page.posts
    .map((s) => publishedPosts.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const others = services.filter((s) => s.slug !== slug);

  return (
    <>
      <ScrollProgress />
      <JsonLd
        data={pageGraph(
          {
            path,
            name: page.heading,
            description: page.metaDescription,
            dateModified: CONTENT_DATES.services,
            breadcrumb: [
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
              { name: service.title, path },
            ],
          },
          [
            {
              "@type": "Service",
              "@id": `${absolute(path)}#service`,
              name: service.title,
              description: page.metaDescription,
              serviceType: service.serviceType,
              provider: ref(ID.service),
              areaServed: [
                { "@type": "AdministrativeArea", name: "Thrissur, Kerala" },
                { "@type": "Country", name: "India" },
              ],
              image: absolute(`/services/${slug}.jpg`),
              url: absolute(path),
            },
            faqNode(path, page.faqs),
          ],
        )}
      />

      <main className="mx-auto max-w-7xl px-6 pt-24 md:px-10 md:pt-28 lg:px-14">
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="flex flex-col items-start gap-6">
            <BackLink href="/services" label="Services" />
            <Reveal>
              <h1 className="font-display text-4xl leading-[1.05] font-bold tracking-tight md:text-5xl">
                {page.heading}
              </h1>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
                {page.intro}
              </p>
            </Reveal>
            <Reveal delay={0.1} className="w-full">
              <div className="flex w-full max-w-xl flex-col gap-3 sm:flex-row md:gap-4">
                <WhatsAppButton size="lg" message={page.whatsapp} />
                <Button asChild size="lg" className="w-full sm:w-auto">
                  <Link href="/projects">Projects</Link>
                </Button>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.14} className="w-full">
            <Image
              src={`/services/${slug}.jpg`}
              alt={page.imageAlt}
              width={IMAGE.width}
              height={IMAGE.height}
              sizes="(min-width: 1024px) 40vw, calc(100vw - 48px)"
              priority
              className="h-auto w-full rounded-2xl border border-border"
            />
          </Reveal>
        </div>
      </main>

      <section className="mx-auto max-w-7xl px-6 py-8 md:px-10 md:py-12 lg:px-14">
        <div className="flex flex-col gap-5 md:gap-7">
          <Reveal>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              What the job covers
            </h2>
          </Reveal>
          <div className="grid divide-y divide-border border-t border-b border-border md:grid-cols-2 md:divide-y-0">
            {page.covers.map((item) => (
              <div
                key={item.title}
                className="flex flex-col gap-2 py-6 md:border-b md:border-border md:odd:pr-8 md:even:pl-8"
              >
                <h3 className="font-display text-xl font-bold tracking-tight">
                  {item.title}
                </h3>
                <p className="text-base leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {page.stack.map((tool) => (
              <Badge key={tool} size="md">
                {tool}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      <Reviews />

      <section className="mx-auto max-w-7xl px-6 py-8 md:px-10 md:py-12 lg:px-14">
        <div className="flex flex-col gap-5 md:gap-7">
          <Reveal>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              How a project runs
            </h2>
          </Reveal>
          <ol className="grid divide-y divide-border border-t border-b border-border md:grid-cols-2 md:divide-y-0">
            {page.steps.map((step, i) => (
              <li
                key={step.title}
                className="flex flex-col gap-2 py-6 md:border-b md:border-border md:odd:pr-8 md:even:pl-8"
              >
                <h3 className="font-display text-xl font-bold tracking-tight">
                  {i + 1}. {step.title}
                </h3>
                <p className="text-base leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8 md:px-10 md:py-12 lg:px-14">
        <div className="flex flex-col gap-5">
          <Reveal>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              Who this is for
            </h2>
          </Reveal>
          <ul className="flex max-w-3xl list-disc flex-col gap-3 pl-6 text-lg leading-relaxed text-muted-foreground marker:text-accent">
            {page.forWho.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </section>

      {(projects.length > 0 || posts.length > 0) && (
        <section className="mx-auto max-w-7xl px-6 py-8 md:px-10 md:py-12 lg:px-14">
          <div className="grid gap-10 md:grid-cols-2 md:gap-16">
            {projects.length > 0 && (
              <div className="flex flex-col gap-4">
                <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                  Related work
                </h2>
                <ul className="flex flex-col divide-y divide-border border-t border-b border-border">
                  {projects.map((project) => (
                    <li key={project.slug}>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="group flex flex-col gap-1 py-4"
                      >
                        <span className="font-display text-xl font-bold tracking-tight group-hover:text-accent">
                          {project.title}
                        </span>
                        <span className="text-base leading-relaxed text-muted-foreground">
                          {project.tagline ?? project.description}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {posts.length > 0 && (
              <div className="flex flex-col gap-4">
                <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                  Written up
                </h2>
                <ul className="flex flex-col divide-y divide-border border-t border-b border-border">
                  {posts.map((post) => (
                    <li key={post.slug}>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="group flex flex-col gap-1 py-4"
                      >
                        <span className="font-display text-xl font-bold tracking-tight group-hover:text-accent">
                          {post.title}
                        </span>
                        <span className="text-base leading-relaxed text-muted-foreground">
                          {post.description}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      <Faq faqs={page.faqs} heading={`Questions about ${service.title.toLowerCase()}`} />

      <section className="mx-auto max-w-7xl px-6 py-8 md:px-10 md:py-12 lg:px-14">
        <div className="flex flex-col gap-5">
          <Reveal>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              Other services
            </h2>
          </Reveal>
          <ul className="flex flex-wrap gap-2">
            {others.map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/services/${other.slug}`}
                  className="flex items-center gap-2 rounded-full border border-border px-3 py-2 text-base text-muted-foreground transition-colors duration-300 hover:border-foreground hover:text-accent"
                >
                  {other.title}
                  <ArrowRight className="size-5 shrink-0" />
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/hire/thrissur"
                className="flex items-center gap-2 rounded-full border border-border px-3 py-2 text-base text-muted-foreground transition-colors duration-300 hover:border-foreground hover:text-accent"
              >
                Developer in Thrissur
                <ArrowRight className="size-5 shrink-0" />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <CtaBlock heading={`Need ${service.title.toLowerCase()}?`} message={page.whatsapp} />
      <Footer />
    </>
  );
};

export default ServicePage;
