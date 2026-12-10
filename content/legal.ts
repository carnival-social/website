// Legal copy shown in LegalModal (Welcome consent line + Settings).
//
// Keep this in step with what the app actually collects and retains, and with
// the store privacy / data-safety forms.

export const LEGAL_COMPANY_NAME = "Anupama Technologies Pvt Ltd";
export const LEGAL_CONTACT_EMAIL = "bharat@anupamatech.com";
export const LEGAL_EFFECTIVE_DATE = "17 November 2026";
export const LEGAL_MIN_AGE = 18;

export type LegalDocumentKey = "terms" | "privacy";

export type LegalSection = {
  heading: string;
  paragraphs: string[];
};

export type LegalDocument = {
  title: string;
  intro: string;
  sections: LegalSection[];
};

const APP = "Carnival";

export const LEGAL_DOCUMENTS: Record<LegalDocumentKey, LegalDocument> = {
  terms: {
    title: "Terms of Use",
    intro: `These Terms of Use govern your use of the ${APP} app (the "Service"), operated by ${LEGAL_COMPANY_NAME} ("we", "us"). By creating an account or using the Service you agree to these Terms. Effective ${LEGAL_EFFECTIVE_DATE}.`,
    sections: [
      {
        heading: "1. Eligibility",
        paragraphs: [
          `You must be at least ${LEGAL_MIN_AGE} years old to use ${APP}. By using the Service you confirm that you meet this requirement, that you are legally able to enter into this agreement, and that you are not prohibited from using the Service under any applicable law.`,
          "You may only create one account, and the information you give us (including your age) must be accurate.",
        ],
      },
      {
        heading: "2. Your account",
        paragraphs: [
          "You sign in with your phone number and a one-time code. You are responsible for activity on your account and for keeping your device and phone number secure. Tell us promptly if you believe your account has been accessed without permission.",
        ],
      },
      {
        heading: "3. How the Service works",
        paragraphs: [
          "The Wheel pairs you with other users nearby during its daily opening window. Mutual matches can chat in the app. Availability depends on your location, the time of day and how many people are using the Service, and we do not promise any number of matches or any particular outcome.",
        ],
      },
      {
        heading: "4. Your content",
        paragraphs: [
          "You keep ownership of the photos, text and other content you provide. You give us a worldwide, non-exclusive licence to host, store, display and transmit that content solely to operate and improve the Service, including showing it to other users.",
          "You are responsible for your content. You must have the right to share it, and it must not break these Terms or the law.",
        ],
      },
      {
        heading: "5. Acceptable use",
        paragraphs: [
          "You agree not to:",
          "• harass, abuse, threaten, stalk or discriminate against anyone;",
          "• post sexual content involving minors, nudity, violent or hateful content, or anything illegal;",
          "• impersonate another person or use someone else's photos;",
          "• ask other users for money, or use the Service for scams, spam or advertising;",
          "• collect other users' data, scrape the Service, or interfere with how it works;",
          "• use the Service for any commercial purpose, or if you are barred from doing so by law.",
        ],
      },
      {
        heading: "6. Safety",
        paragraphs: [
          "You are responsible for your own interactions with other users, online and offline. We do not run background checks and cannot guarantee anyone's identity or intentions. Take sensible precautions: meet in public places, tell a friend, and never share financial details.",
          "You can unmatch or report any user from their chat. We review reports and may remove content or suspend accounts, but we are not obliged to monitor the Service.",
        ],
      },
      {
        heading: "7. Paid features",
        paragraphs: [
          "Some features (such as Carnival Gold) may be offered for a fee. Prices, billing and renewal terms will be shown before you buy. Purchases made through the App Store or Google Play are processed by them and are subject to their terms and refund policies.",
        ],
      },
      {
        heading: "8. Suspension and termination",
        paragraphs: [
          "You can stop using the Service and delete your account at any time from Settings. We may suspend or terminate your access, with or without notice, if you break these Terms, if we are required to by law, or to protect other users or the Service.",
        ],
      },
      {
        heading: "9. Disclaimers",
        paragraphs: [
          'The Service is provided "as is" and "as available". To the fullest extent permitted by law, we disclaim all warranties, express or implied, including fitness for a particular purpose and uninterrupted or error-free operation.',
        ],
      },
      {
        heading: "10. Limitation of liability",
        paragraphs: [
          "To the fullest extent permitted by law, we are not liable for indirect, incidental or consequential losses, or for the conduct of any user. Our total liability to you for any claim relating to the Service is limited to the amount you paid us in the 12 months before the claim, or INR 1,000 if you paid nothing. Nothing in these Terms limits liability that cannot be limited by law.",
        ],
      },
      {
        heading: "11. Changes",
        paragraphs: [
          "We may update these Terms. If a change is material we will tell you in the app. Continuing to use the Service after a change means you accept the updated Terms.",
        ],
      },
      {
        heading: "12. Governing law",
        paragraphs: [
          "These Terms are governed by the laws of India. Courts at Gurugram, India have exclusive jurisdiction, subject to any mandatory consumer rights you have where you live.",
        ],
      },
      {
        heading: "13. Contact",
        paragraphs: [`Questions about these Terms: ${LEGAL_CONTACT_EMAIL}.`],
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    intro: `This policy explains what personal data ${LEGAL_COMPANY_NAME} ("we", "us") collects through the ${APP} app, why, and the choices you have. Effective ${LEGAL_EFFECTIVE_DATE}.`,
    sections: [
      {
        heading: "1. Data we collect",
        paragraphs: [
          "• Account data: your phone number.",
          "• Profile data you provide: name, date of birth, gender, orientation, bio, \"about you\" answers, interests, preferences and photos.",
          "• Location: your device's precise location when you use the Wheel, to find people near you and check whether the Wheel is available in your area. We store the last time you were in a covered area (not a location history) so we can send you reminders.",
          "• Messages and matches: the matches you form, the messages you send and receive, and read status.",
          "• Device data: a push notification token, app version, operating system and basic diagnostics.",
          "• Usage and crash data: product analytics events (for example sign-up, joining the Wheel, creating a match) and crash reports.",
          "• Reports and blocks you make, or that are made about you.",
        ],
      },
      {
        heading: "2. How we use it",
        paragraphs: [
          "• To create your account, verify your phone number and run the Service;",
          "• To match you with nearby people according to your preferences, and show your profile to them;",
          "• To deliver messages and notifications you have asked for;",
          "• To keep the Service safe: preventing fraud, handling reports, and enforcing our Terms;",
          "• To understand how the app is used and to fix crashes and improve it;",
          "• To meet legal obligations.",
        ],
      },
      {
        heading: "3. Who can see your information",
        paragraphs: [
          "Your profile (name, age, photos, bio, about-you answers and interests) is visible to people you are paired with on the Wheel and to your matches. We never show your phone number or exact location to other users.",
          "We do not sell your personal data.",
        ],
      },
      {
        heading: "4. Service providers",
        paragraphs: [
          "We use trusted providers to run the Service, acting on our instructions: cloud hosting and databases, SMS delivery for one-time codes, photo storage, push notification delivery (Expo, Apple and Google), analytics (Google Firebase Analytics) and crash reporting (Sentry). They may process data in countries other than your own.",
          "We may also disclose information when required by law or to protect the rights and safety of users and the Service.",
        ],
      },
      {
        heading: "5. Notifications",
        paragraphs: [
          "With your permission we send push notifications, such as new messages and a reminder shortly before the Wheel opens. You can turn them off in Settings or in your device settings.",
        ],
      },
      {
        heading: "6. Retention",
        paragraphs: [
          "We keep your data while your account is active. When you delete your account we permanently delete your profile, photos, matches, messages and push notification tokens.",
          "We keep a minimal record so we can keep people safe: your phone number, an internal account ID and the time of deletion, along with any reports made by or about you. This stops a reported person from being paired with the same user again, including if they sign up again with the same number, and lets us meet legal obligations. Backups are overwritten on a regular cycle.",
        ],
      },
      {
        heading: "7. Your choices and rights",
        paragraphs: [
          "You can view and edit your profile in the app, change notification settings, withdraw location access in your device settings, and delete your account from Settings. Depending on where you live, you may also have the right to access, correct, port or erase your data, or to object to some processing. Contact us at the address below to exercise these rights.",
        ],
      },
      {
        heading: "8. Security",
        paragraphs: [
          "We use technical and organisational measures to protect your data, including encrypted connections and secure token storage on your device. No system is perfectly secure, so we cannot guarantee absolute security.",
        ],
      },
      {
        heading: "9. Age limit",
        paragraphs: [
          `${APP} is for people aged ${LEGAL_MIN_AGE} and over. We do not knowingly collect data from anyone younger. If you believe a minor is using the Service, contact us and we will remove the account.`,
        ],
      },
      {
        heading: "10. Changes",
        paragraphs: [
          "We may update this policy and will tell you in the app about material changes.",
        ],
      },
      {
        heading: "11. Contact",
        paragraphs: [
          `${LEGAL_COMPANY_NAME} — ${LEGAL_CONTACT_EMAIL}`,
          "Grievance officer (India): Bharat Rajpal, bharat@anupamatech.com",
        ],
      },
    ],
  },
};
