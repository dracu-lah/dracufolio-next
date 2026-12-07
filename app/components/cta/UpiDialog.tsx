"use client";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Squircle, SquircleLink, SquircleButton, SQUIRCLE } from "@/components/ui/squircle";
import { CheckCircle, CopyIcon } from "@/components/common/icons";
import { UPI_ID, UPI_LINK } from "@/data/contact";

/**
 * The fallback for paying by UPI: the QR for a phone held next to the screen,
 * the ID to copy, and on a touch device a button that asks the phone for a UPI
 * app. A desktop has no app to answer a `upi://` link, so the QR leads there.
 */
const UpiDialog = ({
  open,
  onOpenChange,
  qr,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  qr: string;
}) => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // A blocked clipboard leaves the ID on screen to copy by hand.
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[calc(100%-1.5rem)] p-5 sm:max-w-sm sm:p-6">
        <div className="flex flex-col items-center gap-4 text-center">
          <DialogTitle className="font-display text-2xl font-bold tracking-tight">
            Pay by UPI
          </DialogTitle>
          <DialogDescription className="text-base leading-relaxed text-muted-foreground">
            Scan this with GPay, PhonePe, Paytm or any UPI app. Any amount
            helps.
          </DialogDescription>
          <SquircleLink
            href={UPI_LINK}
            className="hidden h-12 w-full items-center justify-center bg-accent px-5 text-sm font-medium tracking-[0.04em] text-accent-foreground uppercase transition-colors duration-200 hover:bg-accent-muted pointer-coarse:flex"
          >
            Open a UPI app
          </SquircleLink>
          <Squircle
            cornerRadius={SQUIRCLE.sm}
            role="img"
            aria-label="QR code for the UPI payment"
            className="size-52 bg-white p-3"
            dangerouslySetInnerHTML={{ __html: qr }}
          />
          <div className="flex w-full flex-col items-center gap-2">
            <code className="text-base break-all text-foreground">{UPI_ID}</code>
            <SquircleButton
              type="button"
              onClick={copy}
              borderWidth={1}
              fillClassName="bg-background transition-colors"
              className="flex h-12 w-full items-center justify-center gap-2.5 bg-border text-sm font-medium tracking-[0.04em] uppercase transition-colors duration-200 hover:bg-accent-edge [&>[data-fill]]:hover:bg-accent-tint"
            >
              {copied ? (
                <CheckCircle className="size-5" />
              ) : (
                <CopyIcon className="size-5" />
              )}
              <span aria-live="polite">{copied ? "Copied" : "Copy UPI ID"}</span>
            </SquircleButton>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default UpiDialog;
