"use client";
// Client because it appears after a delay, can be dismissed, and watches the
// contact form and the docked bar through IntersectionObserver.
import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { CloseX } from "@/components/common/icons";
import { Squircle, SquircleLink, SQUIRCLE } from "@/components/ui/squircle";
import { BMC_URL, UPI_LINK } from "@/data/contact";
import { usePageCtaOnScreen } from "./usePageCtaOnScreen";
import UpiDialog from "./UpiDialog";

const BRAND_BUTTON =
  "flex h-11 min-w-0 items-center justify-center gap-2 px-2 text-sm font-medium tracking-[0.04em] whitespace-nowrap uppercase transition-[filter] duration-200 hover:brightness-95 active:translate-y-px";

/**
 * The one floating thing on the site, asked for by Nevil: a small card with
 * two ways to chip in, Google Pay (UPI) and Buy Me a Coffee, each in its own
 * brand colours because that is how people recognise them.
 *
 * It arrives shortly after load, so it is never part of the first paint, and it
 * is fixed, so it moves nothing. The x hides it for this page view only and
 * nothing is stored: the next page brings it back. The 404 hides it with a
 * `:has()` rule in globals.css. It steps aside for the
 * contact form, and on a phone it rides above the docked WhatsApp bar and drops
 * to the corner when that bar slides away. Not on the 404.
 */
const SupportCard = ({ qr }: { qr: string }) => {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [dismissedOn, setDismissedOn] = useState<string | null>(null);
  const [upiOpen, setUpiOpen] = useState(false);

  const formOnScreen = usePageCtaOnScreen("#contact", "0px 0px -20% 0px");
  const ctaOnScreen = usePageCtaOnScreen();
  const barHidden = ctaOnScreen || formOnScreen;

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), reduceMotion ? 300 : 700);
    return () => clearTimeout(timer);
  }, [reduceMotion]);

  const show = ready && dismissedOn !== pathname;

  const onUpiClick = (event: React.MouseEvent) => {
    // A phone follows the upi:// link to its app and gets the dialog as the
    // fallback. A computer has no app, so the link is held back for the QR.
    if (!window.matchMedia("(pointer: coarse)").matches) event.preventDefault();
    setUpiOpen(true);
  };

  return (
    <>
      <AnimatePresence>
        {show && (
          <motion.aside
            aria-label="Support this site"
            data-support-card
            inert={formOnScreen}
            className={`fixed left-3 z-40 w-[calc(100%-1.5rem)] transition-[bottom] duration-300 motion-reduce:transition-none sm:left-4 sm:w-[340px] md:bottom-6 md:left-6 ${
              barHidden ? "bottom-3" : "bottom-[calc(5.5rem+env(safe-area-inset-bottom))]"
            }`}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{
              opacity: formOnScreen ? 0 : 1,
              y: 0,
              pointerEvents: formOnScreen ? "none" : "auto",
            }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <Squircle
              cornerRadius={SQUIRCLE.card}
              borderWidth={1}
              fillClassName="bg-card"
              className="flex flex-col gap-3 bg-border p-3.5"
            >
              <div className="flex items-start gap-2">
                <div className="min-w-0 flex-1 pt-0.5 pl-0.5">
                  <p className="font-display text-base font-bold tracking-tight">
                    Like this site?
                  </p>
                  <p className="text-base leading-snug text-muted-foreground">
                    Tips keep my side projects going.
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Hide for now"
                  onClick={() => setDismissedOn(pathname)}
                  className="-m-2 flex size-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <CloseX className="size-5" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <SquircleLink
                  href={UPI_LINK}
                  onClick={onUpiClick}
                  className={`${BRAND_BUTTON} bg-white text-[#3c4043]`}
                >
                  <Image
                    src="/brand/gpay-mark.png"
                    alt=""
                    width={22}
                    height={22}
                    className="size-[22px] shrink-0"
                  />
                  <span className="truncate">Pay by UPI</span>
                </SquircleLink>
                <SquircleLink
                  href={BMC_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${BRAND_BUTTON} bg-[#FFDD00] text-[#0D0C22]`}
                >
                  <Image
                    src="/brand/bmc-cup-on-yellow.svg"
                    alt=""
                    width={14}
                    height={20}
                    unoptimized
                    className="h-5 w-3.5 shrink-0"
                  />
                  <span className="truncate">Buy a coffee</span>
                </SquircleLink>
              </div>
            </Squircle>
          </motion.aside>
        )}
      </AnimatePresence>
      <UpiDialog open={upiOpen} onOpenChange={setUpiOpen} qr={qr} />
    </>
  );
};

export default SupportCard;
