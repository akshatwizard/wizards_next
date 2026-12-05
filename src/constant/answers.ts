// Short, self-contained "quick answer" paragraphs for the top of city and
// city-service pages (SEO audit 2 Dec 2026: AI engines quote short factual
// blocks). Every fact here is already published on the site: founding, joint
// venture, 24+ years combined experience, 50+ projects, the Varanasi office and
// hours, social media from ₹15,000/month, ad budgets from about ₹10,000/month,
// no lock-in. Wizards Next has NO Hyderabad office: Hyderabad answers say so.
const PRICING =
    "Social media management starts from ₹15,000 a month, ad budgets are separate (usually from about ₹10,000 a month), and there is no lock-in contract."

export const VARANASI_ANSWER =
    "Wizards Next LLP is a digital marketing and web development agency in Varanasi, Uttar Pradesh. It was formed in June 2023 as a joint venture of JR Digital Marketing Services and Arushi Inforbit Solutions, with 24+ years of combined experience and 50+ projects across India. Services include social media, SEO and local SEO, Google and Meta ads, WhatsApp marketing, branding and websites. " +
    PRICING +
    " The office is in Mahmoorganj, Varanasi, open Monday to Saturday, 10am to 7pm IST."

export const HYDERABAD_ANSWER =
    "Wizards Next LLP serves clients in Hyderabad, Telangana remotely from its only office, in Varanasi, Uttar Pradesh. It has no Hyderabad office. Work for Hyderabad clients, including doctors and clinics, covers SEO, websites, social media and ads, coordinated over video calls and WhatsApp with shared monthly reporting. " +
    PRICING

export const varanasiServiceAnswer = (service: string) =>
    `For ${service} in Varanasi: Wizards Next LLP is a digital marketing and web development agency in Mahmoorganj, Varanasi, formed in June 2023 with 24+ years of combined experience and 50+ projects across India. ${PRICING} Call +91 80721 99651 to book a free exploration call, or visit the office Monday to Saturday, 10am to 7pm IST.`

export const hyderabadServiceAnswer = (service: string) =>
    `For ${service} for doctors and clinics in Hyderabad: Wizards Next LLP works remotely from its only office, in Varanasi, Uttar Pradesh. There is no Hyderabad office; calls, WhatsApp and shared monthly reports keep the work coordinated. ${PRICING}`
