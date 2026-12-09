// Legal pages: DRAFTS FOR REVIEW. The owner checks them (ideally with a lawyer) and fills in
// the fields marked [to be completed]. Until then every page shows `draftNote`.

export const UPDATED = '9 December 2026';

/** Shown on top of every legal page until the texts have been reviewed. */
export const draftNote = 'Draft for review: this text has not yet been legally reviewed.';

export const OPERATOR = {
  // Legal name of the person or company that runs the apartments (as registered with AJPES).
  name: 'Soča Valley Hub [legal name of the operator: to be completed]',
  address: 'Brdo 24, 5230 Bovec, Slovenia',
  email: 'bizyakyan@gmail.com',
  phone: '+386 70 316 806',
  taxNo: '[tax number: to be completed]',
  registration: '[registration number in the register of accommodation providers: to be completed]',
};

const CONTACT = `${OPERATOR.email}, ${OPERATOR.phone}`;

export interface LegalDoc {
  title: string;
  intro?: string;
  sections: { h: string; p: string[] }[];
}

export type LegalId = 'privacy' | 'cookies' | 'terms' | 'legal-notice' | 'accessibility';

export const LEGAL_LINKS: { id: LegalId; label: string }[] = [
  { id: 'privacy', label: 'Privacy policy' },
  { id: 'cookies', label: 'Cookie policy' },
  { id: 'terms', label: 'Booking terms' },
  { id: 'legal-notice', label: 'Legal notice' },
  { id: 'accessibility', label: 'Accessibility' },
];

export const legal: Record<LegalId, LegalDoc> = {
  privacy: {
    title: 'Privacy policy',
    intro: 'We are a small family business. We collect only what we need to answer you, host you and meet our legal duties, and we never sell your data.',
    sections: [
      {
        h: 'Who is responsible',
        p: [`The controller of your personal data is ${OPERATOR.name}, ${OPERATOR.address}. Contact: ${CONTACT}.`],
      },
      {
        h: 'What we collect, why and on what basis',
        p: [
          'Contact and activity enquiry forms: your name, email, phone number (if given), travel dates, number of guests, the apartment or activity you are interested in and your message. We use them to answer you and prepare an offer. Legal basis: steps taken at your request before entering into a contract (Art. 6(1)(b) GDPR).',
          'Bookings: when you book through the booking calendar on this site (provided by Bentral) or through Booking.com or Airbnb, we receive your name, contact details, dates, number of guests and the price. We use them to carry out your stay. Legal basis: performance of a contract (Art. 6(1)(b) GDPR).',
          'Guest registration and tourist tax: Slovenian law requires accommodation providers to record and report the personal data of every guest (for example name, date of birth, nationality and the number of an identity document) and to charge tourist tax. Please bring a valid ID. Legal basis: legal obligation (Art. 6(1)(c) GDPR).',
          'E-bike rental and guest shop: if you rent an e-bike or order something by phone, message or email, we use your contact details and the details of your order to arrange it. Legal basis: Art. 6(1)(b) GDPR.',
          'Messages by phone, WhatsApp or email: whatever you send us, to reply. Legal basis: Art. 6(1)(b) or our legitimate interest in answering you (Art. 6(1)(f) GDPR).',
          'Server logs: our hosting provider automatically records technical data about each visit (IP address, time, pages requested, browser). They are needed to run the site securely. Legal basis: legitimate interest (Art. 6(1)(f) GDPR).',
        ],
      },
      {
        h: 'Who receives your data',
        p: [
          'Hostinger: hosting of this website.',
          'Formspree: delivers the messages from the forms on this site to our inbox.',
          'Bentral: booking engine and availability calendar on the booking pages.',
          'Activity partners (for example Aqua Tours, Soča Adventure and Everything Bovec): if you ask us to reserve an activity, we pass your name, contact details, date and number of people to the partner who guides it.',
          'Booking.com and Airbnb: if you book through them, they are independent controllers under their own privacy policies.',
          'Google (Gmail): our email account, where your messages arrive.',
          'Public authorities: the police and the municipality receive the guest registration and tourist tax data the law requires.',
          'Some photos on this site are loaded from external image servers (Booking.com, Unsplash and our image host). Your browser then shares your IP address with them, as with any website.',
          'Some of these providers may process data outside the EU (for example in the USA) on the basis of the EU standard contractual clauses or the EU-US Data Privacy Framework. We do not sell your data and do not use it for advertising.',
        ],
      },
      {
        h: 'How long we keep it',
        p: [
          'Enquiries that do not lead to a booking: up to 2 years after our last contact.',
          'Bookings, invoices and guest registration data: as long as Slovenian tax, accounting and residence registration law requires.',
          'Server logs: for the period set by our hosting provider, usually a few weeks.',
        ],
      },
      {
        h: 'Your rights',
        p: [
          `You have the right to access, correct and delete your data, to restrict or object to its processing, to data portability, and to withdraw consent at any time. Write to ${OPERATOR.email}; we reply within one month.`,
          'You can also complain to the Slovenian data protection authority, the Information Commissioner (www.ip-rs.si).',
        ],
      },
      {
        h: 'Security',
        p: ['The site is served only over an encrypted connection (HTTPS). Only we have access to your messages and booking data.'],
      },
      {
        h: 'Changes',
        p: ['We update this policy when the way we process data changes. The date at the top shows the current version.'],
      },
    ],
  },

  cookies: {
    title: 'Cookie policy',
    intro: 'This site does not use advertising or tracking cookies. We keep only what is needed for the site to work.',
    sections: [
      {
        h: 'Necessary storage',
        p: [
          'Your cookie choice (socavalley_cookie_consent): remembers what you chose in the cookie banner, so we do not ask again.',
          'Guest shop cart (jbizjak_cart): remembers the items you added to the cart.',
          'Both are stored only in your browser (local storage), contain no personal data and do not need consent.',
        ],
      },
      {
        h: 'Booking calendar',
        p: ['On the booking pages the calendar and booking form are loaded from Bentral (bentral.com) when you open the page. Bentral may set cookies that are technically needed to process your reservation.'],
      },
      {
        h: 'Analytics',
        p: ['We currently do not use analytics. If we add it, it will load only after you allow it in the cookie banner, and this page will list it.'],
      },
      {
        h: 'Links to other sites',
        p: ['Links to Google Maps, Booking.com, WhatsApp and our activity partners open their sites only when you click them. Their own cookie rules then apply.'],
      },
      {
        h: 'Changing your choice',
        p: ['You can change your choice at any time with "Cookie settings" at the bottom of every page.'],
      },
    ],
  },

  terms: {
    title: 'Booking terms',
    intro: 'These terms apply to stays in our apartments, e-bike rental and the guest shop. Anything agreed separately in your booking confirmation takes precedence.',
    sections: [
      { h: 'Host', p: [`${OPERATOR.name}, ${OPERATOR.address}. Contact: ${CONTACT}.`] },
      {
        h: 'Booking',
        p: [
          'An enquiry through the website is not binding. A booking is confirmed when you complete it in the booking calendar or when we confirm it to you in writing (email or message).',
          'Bookings made through Booking.com or Airbnb are subject to their terms and to the conditions shown on our listing there.',
        ],
      },
      {
        h: 'Prices and payment',
        p: [
          'Prices are in euros. The price that applies is the one shown when you book or stated in our confirmation.',
          'Tourist tax is charged per person per night as set by the municipality, unless it is already included in the price.',
          'The payment method and due date are stated when you book.',
        ],
      },
      {
        h: 'Cancellation',
        p: [
          'The cancellation conditions are shown when you book and in your booking confirmation. If you need to cancel or change dates, please tell us as soon as possible.',
          'Under EU consumer law there is no statutory right of withdrawal for accommodation booked for specific dates.',
        ],
      },
      {
        h: 'Check-in and your stay',
        p: [
          'Slovenian law requires us to register every guest, so please have a valid ID or passport ready at check-in.',
          'Check-in and check-out times and the lockbox details are sent with your confirmation.',
          'House rules: no smoking inside the apartments; pets only where the listing says they are allowed. Please treat the apartment as your own home and respect the neighbours\' quiet at night.',
          'The maximum number of guests is the one stated in the listing.',
          'Please report any damage right away. Guests are liable for damage they cause intentionally or through negligence.',
        ],
      },
      {
        h: 'E-bike rental',
        p: [
          'Renters must be able to ride safely, follow traffic rules and wear a helmet. Riding is at your own risk.',
          'Please return the e-bike in the condition you received it and report any damage or theft immediately. You are liable for damage or loss caused through negligence.',
        ],
      },
      {
        h: 'Guest shop',
        p: ['Products in the guest shop are ordered by contacting us. We confirm availability, price and delivery or pick-up before you pay.'],
      },
      {
        h: 'Liability',
        p: ['We are liable for providing the agreed services with due care. We are not liable for indirect damage, except in cases of intent or gross negligence. This does not limit your statutory rights as a consumer. Outdoor activities offered by our partners are their responsibility.'],
      },
      {
        h: 'Law and disputes',
        p: ['The law of the Republic of Slovenia applies. We will always try to solve any problem with you directly first. As a consumer you keep the protection given by the law of the country where you live.'],
      },
    ],
  },

  'legal-notice': {
    title: 'Legal notice',
    sections: [
      {
        h: 'Operator of this website',
        p: [OPERATOR.name, OPERATOR.address, `Email: ${OPERATOR.email}`, `Phone: ${OPERATOR.phone}`, `Tax number: ${OPERATOR.taxNo}`, OPERATOR.registration],
      },
      { h: 'Responsible for the content', p: [OPERATOR.name] },
      { h: 'Design and development', p: ['BZC Studio, bzcstudio.com'] },
      {
        h: 'Images',
        p: ['Photos of the apartments are our own. Some landscape photos are from Unsplash (unsplash.com) under the Unsplash licence.'],
      },
      {
        h: 'External links',
        p: ['We are not responsible for the content of external websites we link to. We check them when we add the link.'],
      },
    ],
  },

  accessibility: {
    title: 'Accessibility',
    intro: 'We want everyone to be able to plan a stay with us.',
    sections: [
      {
        h: 'What we do',
        p: [
          'The site works with a keyboard and screen readers, images have text descriptions, and text has sufficient contrast.',
          'If your device is set to reduce motion, the site turns off its scroll animations.',
        ],
      },
      {
        h: 'Known limitations',
        p: ['The 3D map of the valley is decorative; the same information about each apartment is available as text. The booking calendar is provided by Bentral and may not be fully accessible.'],
      },
      {
        h: 'Need help?',
        p: [`If something on the site does not work for you, call or write to us (${CONTACT}) and we will help you book directly. You can also tell us about the problem so we can fix it.`],
      },
      {
        h: 'About the apartments',
        p: ['If you have specific access needs (for example stairs or parking), ask us before booking and we will tell you honestly what each apartment offers.'],
      },
    ],
  },
};
