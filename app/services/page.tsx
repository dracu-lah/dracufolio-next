import Image from "next/image";
import Link from "next/link";
import BackLink from "@/components/common/BackLink";
import Footer from "@/components/common/Footer";
import JsonLd from "@/components/common/JsonLd";
import Reveal from "@/components/common/Reveal";
import { ArrowRight } from "@/components/common/icons";
import CtaBlock from "@/components/cta/CtaBlock";
import WhatsAppButton from "@/components/cta/WhatsAppButton";
import ScrollProgress from "@/components/motion/ScrollProgress";
import Faq from "@/components/sections/Faq";
import { Button } from "@/components/ui/button";
import { faqNode, pageGraph, ref, ID } from "@/lib/schema";
import { absolute, pageMetadata } from "@/lib/seo";
import { CONTENT_DATES } from "@/data/updated";
import { services } from "@/data/services";
import { servicePages } from "@/data/service-pages";
import { homeFaqs } from "@/data/faq";
import { primaryPhrases } from "@/data/keywords";
import { PHONE_DISPLAY } from "@/data/contact";

export const revalidate = 86400;

const title = "Web and App Developer Services in Thrissur";
const description = `Web apps, websites that rank, mobile apps, dashboards, Cloudflare deployment and speed fixes from a freelance developer in Thrissur. WhatsApp ${PHONE_DISPLAY}.`;

export const metadata = pageMetadata({
  title,
  description,
  path: "/services",
  keywords: primaryPhrases,
});

const ServicesPage = () => (
  <>
    <ScrollProgress />
    <JsonLd
      data={pageGraph(
        {
          path: "/services",
          name: "Services",
          description,
          dateModified: CONTENT_DATES.services,
          breadcrumb: [
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ],
        },
        [
          {
            "@type": "ItemList",
            "@id": `${absolute("/services")}#list`,
            itemListElement: services.map((service, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: absolute(`/services/${service.slug}`),
              name: service.title,
            })),
          },
          faqNode("/services", homeFaqs.slice(0, 5)),
        ],
      )}
    />

    <main className="mx-auto max-w-7xl px-6 pt-24 md:px-10 md:pt-28 lg:px-14">
      <div className="flex flex-col items-start gap-6">
        <BackLink />
        <Reveal>
          <h1 className="font-display text-4xl leading-[1.05] font-bold tracking-tight md:text-5xl">
            Freelance web and app developer services in Thrissur
          </h1>
        </Reveal>
        <Reveal delay={0.06}>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            I am Nevil Krishna K, a full stack developer in Thrissur, Kerala.
            These are the six jobs people hire me for, each with what it
            covers, how it runs and work I have already shipped. Projects are
            quoted one by one after a short call.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="w-full">
          <div className="flex w-full max-w-xl flex-col gap-3 sm:flex-row md:gap-4">
            <WhatsAppButton
              size="lg"
              message="Hi Nevil, I read your services page. I would like to talk about a project."
            />
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="/hire">Hire me</Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </main>

    <section className="mx-auto max-w-7xl px-6 py-8 md:px-10 md:py-12 lg:px-14">
      <ul className="grid gap-8 md:grid-cols-2 md:gap-10">
        {services.map((service) => {
          const page = servicePages[service.slug];
          return (
            <li key={service.slug}>
              <Reveal className="h-full">
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col gap-4"
                >
                  <Image
                    src={`/services/${service.slug}.jpg`}
                    alt={page.imageAlt}
                    width={1376}
                    height={768}
                    sizes="(min-width: 768px) 45vw, calc(100vw - 48px)"
                    className="h-auto w-full rounded-2xl border border-border"
                  />
                  <h2 className="font-display text-2xl font-bold tracking-tight group-hover:text-accent">
                    {service.title}
                  </h2>
                  <p className="text-base leading-relaxed text-muted-foreground">
                    {service.blurb}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-2 text-base font-medium text-foreground group-hover:text-accent">
                    What it covers
                    <ArrowRight className="size-5" />
                  </span>
                </Link>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>

    <Faq faqs={homeFaqs.slice(0, 5)} heading="Before you message" />
    <CtaBlock message="Hi Nevil, I read your services page. I would like to talk about a project." />
    <Footer />
  </>
);

export default ServicesPage;
