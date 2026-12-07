import { qrSvg } from "@/lib/qr";
import { UPI_LINK } from "@/data/contact";
import SupportCard from "./SupportCard";

/**
 * Server side half of the support card. The QR is drawn here at build time
 * and handed down as a string, so no QR library reaches the browser.
 */
const Support = async () => <SupportCard qr={await qrSvg(UPI_LINK)} />;

export default Support;
