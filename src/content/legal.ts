/**
 * ALL legal / "Who we are" text lives here. To change wording, edit this file only.
 * Each page is shown at  yoursite.com/#<id>  (for example  /#privacypolicy).
 */
export type LegalSection = { heading?: string; paragraphs?: string[]; bullets?: string[] };
export type LegalPageData = {
  id: string;
  label: string; // text used for the footer link
  title: string;
  updated?: string;
  sections: LegalSection[];
  closing?: string; // bold line at the end
};

const CONTACT_BLOCK =
  "Zion (Sole Proprietorship) · Owner: Mohith Prathipati\nHyderabad, Telangana, India\nmohith.prathipati@gmail.com · +91 83282 39064";

export const LEGAL_PAGES: LegalPageData[] = [
  {
    id: "whoarewe",
    label: "Who we are",
    title: "Who we are",
    sections: [
      {
        paragraphs: [
          "At Zion, we're reimagining ride-hailing for India.",
          "We believe getting from one place to another should be fast, affordable, and sustainable, not dependent on endless discounts that vanish overnight.",
          "Our platform is built to serve three communities together:",
        ],
        bullets: [
          "Riders get affordable rides at lower fares.",
          "Drivers keep the full fare from every ride and pay one flat monthly subscription instead of per-ride commission.",
          "In time, brands will be able to reach an engaged audience through in-ride advertising.",
        ],
      },
      {
        paragraphs: [
          "Unlike traditional ride-hailing apps, Zion isn't just about rides. It's about building a model where everyone wins. By starting with fairer ride-hailing and growing towards in-vehicle advertising, we're building a system that keeps fares low, drivers happy, and, in the future, advertisers remembered.",
        ],
      },
      {
        heading: "Who runs Zion",
        paragraphs: ["Zion is a sole proprietorship owned by Mohith Prathipati, based in Hyderabad, Telangana, India."],
      },
    ],
    closing: "To make ride-hailing sustainable, engaging, and rewarding for everyone.",
  },
  {
    id: "privacypolicy",
    label: "Privacy Policy",
    title: "Privacy Policy",
    updated: "Last updated 22-09-25",
    sections: [
      {
        paragraphs: [
          "This Privacy Policy describes how Zion (a sole proprietorship owned by Mohith Prathipati) collects, uses, and protects your information when you use our website, mobile application, and related services. By using Zion, you agree to the terms of this Privacy Policy.",
        ],
      },
      {
        heading: "Information we collect",
        bullets: [
          "Personal information: name, phone number, email, profile photo.",
          "Ride information: pickup & drop locations, trip duration, payment method.",
          "Driver information: driving license, vehicle details, bank/payment info.",
          "Device information: device type, OS, app version, IP address.",
        ],
      },
      {
        heading: "How we use your information",
        bullets: [
          "Provide ride-hailing services and process payments.",
          "Connect riders with nearby drivers.",
          "Improve app performance and user experience.",
          "Send notifications, updates, and important service information.",
          "Comply with legal and regulatory requirements.",
        ],
      },
      {
        heading: "Sharing your information",
        bullets: [
          "Drivers and riders (only essential trip-related info).",
          "Payment providers (e.g. Razorpay) for processing payments.",
          "Government or law enforcement when legally required.",
        ],
      },
      {
        heading: "Data storage & security",
        paragraphs: [
          "Data is stored securely on Firebase (Google Cloud) and protected with industry-standard encryption. We take reasonable measures to prevent unauthorized access or misuse of your data.",
        ],
      },
      {
        heading: "Your rights",
        bullets: [
          "Access and update your personal data.",
          "Request deletion of your account and data.",
          "Opt out of non-essential communications.",
        ],
      },
      {
        heading: "Cookies & tracking",
        paragraphs: ["Our website and app may use cookies or similar technologies to enhance user experience and improve services."],
      },
      {
        heading: "Children's privacy",
        paragraphs: ["Zion is not directed to children under 18. We do not knowingly collect data from minors."],
      },
      {
        heading: "Changes to this policy",
        paragraphs: ['We may update this Privacy Policy from time to time. Updates will be posted on this page with a revised "last updated" date.'],
      },
      { heading: "Contact us", paragraphs: [CONTACT_BLOCK] },
    ],
  },
  {
    id: "termsofservice",
    label: "Terms of Service",
    title: "Terms of Service",
    updated: "Last updated 22-09-25",
    sections: [
      {
        paragraphs: [
          'Welcome to Zion, a ride-hailing service operated as a sole proprietorship by Mohith Prathipati ("Zion," "we," "our," or "us"). By accessing or using the Zion mobile application, website, or services (collectively, the "Services"), you agree to be bound by these Terms of Service. If you do not agree, please do not use our Services.',
        ],
      },
      {
        heading: "1. Use of Services",
        bullets: [
          "Zion connects riders with drivers for transportation services.",
          "You must be at least 18 years old to use the Services.",
          "You agree to provide accurate and up-to-date information when creating an account.",
          "Zion reserves the right to refuse or terminate service if terms are violated.",
        ],
      },
      {
        heading: "2. User Accounts",
        bullets: [
          "Riders and drivers must register using a valid mobile number and/or email.",
          "You are responsible for maintaining the confidentiality of your account.",
          "Any activity under your account is your responsibility.",
        ],
      },
      {
        heading: "3. Payments",
        bullets: [
          "All payments are processed securely through Razorpay or other approved payment gateways.",
          "Fares are calculated based on trip details (distance, time, location).",
          "Drivers may receive payments directly to their linked bank accounts.",
          "By booking a ride, you authorize Zion to process the applicable fare.",
        ],
      },
      {
        heading: "4. Driver Responsibilities",
        bullets: [
          "Drivers must hold a valid driving license and provide correct vehicle information.",
          "Drivers must comply with traffic laws and ensure rider safety.",
          "Zion is not responsible for disputes between riders and drivers but may mediate if required.",
        ],
      },
      {
        heading: "5. Rider Responsibilities",
        bullets: [
          "Riders must provide accurate pickup and drop-off details.",
          "Riders must treat drivers and vehicles respectfully.",
          "Cancellation fees may apply for last-minute cancellations.",
        ],
      },
      {
        heading: "6. Limitations of Liability",
        bullets: [
          "Zion is a technology platform connecting riders and drivers.",
          "We do not own vehicles or employ drivers. Drivers act as independent contractors.",
          "Zion is not liable for delays, accidents, personal injuries, or lost items during rides.",
        ],
      },
      {
        heading: "7. Prohibited Activities",
        bullets: [
          "Using Zion for unlawful or fraudulent purposes.",
          "Harassing, harming, or exploiting drivers or riders.",
          "Attempting to hack, reverse-engineer, or disrupt the Services.",
        ],
      },
      {
        heading: "8. Data & Privacy",
        paragraphs: ["Your personal data is handled as per our Privacy Policy. By using our Services, you consent to our data practices."],
      },
      {
        heading: "9. Termination",
        bullets: [
          "Zion may suspend or terminate your account if you violate these Terms.",
          "You may delete your account at any time by contacting support.",
        ],
      },
      {
        heading: "10. Changes to Terms",
        paragraphs: ["We may update these Terms of Service from time to time. Updates are effective immediately when posted."],
      },
      {
        heading: "11. Governing Law",
        paragraphs: ["These Terms are governed by the laws of India. Disputes are subject to the jurisdiction of the courts in Hyderabad, Telangana."],
      },
      { heading: "12. Contact Us", paragraphs: [CONTACT_BLOCK] },
    ],
  },
  {
    id: "cancellation-refunds",
    label: "Cancellations & Refunds",
    title: "Cancellations & Refunds",
    sections: [
      {
        paragraphs: [
          "At Zion, we strive to provide our riders with a seamless and affordable travel experience. We understand that plans may change, so here's how our policy works:",
        ],
      },
      {
        heading: "Ride Cancellations (Riders)",
        bullets: [
          "Riders may cancel a ride at any time before the driver has arrived at the pickup location.",
          "In certain cases, a nominal cancellation fee may apply to compensate the driver.",
          "Cancelling within 2 minutes of booking incurs no fee.",
        ],
      },
      {
        heading: "Ride Cancellations (Drivers)",
        bullets: [
          "Drivers are expected to honor accepted trips. Frequent cancellations may result in warnings, penalties, or suspension.",
          "If a driver cancels, riders are not charged any cancellation fee.",
        ],
      },
      {
        heading: "Refunds",
        bullets: [
          "If a ride is not completed due to driver cancellation, technical issues, or other valid reasons, any advance payment is refunded to your original payment method.",
          "Refunds typically process within 5–7 business days.",
          "No refunds are issued once a ride has been completed.",
        ],
      },
      {
        heading: "Disputes",
        paragraphs: [
          "In case of disputes related to fares, cancellations, or payments, riders may raise a ticket via Help & Support in the app. Each case is reviewed by our team, with refunds provided where applicable.",
        ],
      },
    ],
  },
];