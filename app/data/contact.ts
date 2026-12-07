/**
 * Every way to reach Nevil, in one file. Nothing else in the app hard codes a
 * phone number, an email address or a profile URL: they all read from here so a
 * change lands everywhere at once (site, schema, llms.txt, OG cards, resume).
 */

export const PHONE_E164 = "+919207932070";
export const PHONE_DISPLAY = "+91 92079 32070";
export const PHONE_TEL = `tel:${PHONE_E164}`;

export const EMAIL = "nevilkrishna@gmail.com";
export const EMAIL_MAILTO = `mailto:${EMAIL}`;

/** wa.me wants the number without the plus. */
const WA_NUMBER = PHONE_E164.replace("+", "");

const DEFAULT_WHATSAPP_MESSAGE =
  "Hi Nevil, I found your site. I would like to talk about a project.";

/**
 * A WhatsApp deep link with the first message already typed. Every CTA passes
 * its own message so the chat says where the person came from.
 */
export const whatsappUrl = (message: string = DEFAULT_WHATSAPP_MESSAGE) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;

export const WHATSAPP_URL = whatsappUrl();

/*
 * Each profile is a handle and a URL built from it, rather than two strings
 * that have to be changed together. The LinkedIn custom URL moved once
 * already and the contact list kept showing the old one for two commits,
 * because the URL lived here and the label people read did not.
 */
export const LINKEDIN_HANDLE = "nevilkrishnak";
export const LINKEDIN_URL = `https://www.linkedin.com/in/${LINKEDIN_HANDLE}/`;

export const GITHUB_HANDLE = "dracu-lah";
export const GITHUB_URL = `https://github.com/${GITHUB_HANDLE}`;
/** A repo under that account. The site links to a handful by name. */
export const githubRepo = (repo: string) => `${GITHUB_URL}/${repo}`;

export const X_HANDLE = "@nevilkrishnak";
export const X_URL = `https://x.com/${X_HANDLE.slice(1)}`;

export const YOUTUBE_HANDLE = "@nevilkrishnak4064";
export const YOUTUBE_URL = `https://www.youtube.com/${YOUTUBE_HANDLE}`;

export const SOURCE_URL = githubRepo("dracufolio-next");

/**
 * The Google Business Profile, by its CID. A CID URL is the one Maps link
 * that never changes: the short maps.app.goo.gl links carry tracking and the
 * full /place/ URLs change with the name and the map position.
 */
export const GOOGLE_MAPS_CID = "14537750488451498062";
export const GOOGLE_MAPS_URL = `https://www.google.com/maps?cid=${GOOGLE_MAPS_CID}`;
/**
 * Where a client is sent to leave a review. The proper short link
 * (g.page/r/.../review) only exists in the Business Profile dashboard; until
 * it is pasted here, the profile itself has a "Write a review" button.
 */
export const GOOGLE_REVIEW_URL = GOOGLE_MAPS_URL;

export const RESUME_PATH = "/appwrite/resume/Nevil-Krishna-Full-Stack-Developer-3-Years-Resume.pdf";
export const PORTRAIT_PATH = "/nevil-krishna-k.jpg";

export const LANGUAGES = ["Malayalam", "English", "Hindi", "Tamil"];
/** Schema.org language codes for knowsLanguage. */
export const LANGUAGE_CODES = ["ml", "en", "hi", "ta"];

export const LOCALITY = "Thrissur";
export const REGION = "Kerala";
export const REGION_CODE = "IN-KL";
export const COUNTRY = "India";
export const COUNTRY_CODE = "IN";
export const GEO = { latitude: 10.5276, longitude: 76.2144 };

/*
 * Ways to chip in. The UPI link is a real `upi://` link: a phone answers it by
 * opening GPay, PhonePe, Paytm or whichever UPI app is installed. The same
 * string is the QR in the support dialog, drawn at build time.
 */
export const UPI_ID = "nevilnicks4321@okaxis";
export const UPI_LINK = `upi://pay?pa=${UPI_ID}&pn=Nevil&cu=INR&tn=${encodeURIComponent("Support")}`;
export const BMC_URL = "https://buymeacoffee.com/nevil.dev";
