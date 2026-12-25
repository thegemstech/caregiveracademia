import type { MenuItem } from "./types.ts";

/** CMS → Theme & Layout. */
export const settings = {
  siteName: "Caregiver Academia Butwal",
  phoneNumber: "+977 9851431007",
  email: "caregiveracademiabutwal@gmail.com",
  address: "Mahadev Path, Kalikanagar-11, Butwal, Rupandehi, Nepal",
};

const verify = "https://crm.caregiveracademia.com/certificate";

/** CMS → Menu Management. The site adds every course under /courses by itself. */
export const menus: { name: string; location: string; items: MenuItem[] }[] = [
  {
    name: "Main menu",
    location: "HEADER",
    items: [
      { label: "Home", url: "/" },
      {
        label: "Courses",
        url: "/courses",
        children: [{ label: "Compare courses", url: "/courses" }],
      },
      { label: "Fees", url: "/fees" },
      { label: "Admissions", url: "/admissions" },
      {
        label: "About",
        url: "/about",
        children: [
          { label: "About the branch", url: "/about" },
          { label: "Meet the team", url: "/about#team" },
          { label: "Visit the campus", url: "/campus" },
        ],
      },
      {
        label: "Resources",
        url: "/guides",
        children: [
          { label: "Student guides", url: "/guides" },
          { label: "Frequently asked questions", url: "/faq" },
          { label: "Education counselling", url: "/education-consultant" },
          { label: "Career support", url: "/job-placement" },
          { label: "Verify certificate", url: verify },
        ],
      },
      { label: "Contact", url: "/contact" },
    ],
  },
  {
    name: "Legal links",
    location: "LEGAL",
    items: [
      { label: "Privacy", url: "/privacy" },
      { label: "Terms", url: "/terms" },
    ],
  },
];

/** CMS → Footer Management. */
export const footer = {
  heading: "Student resources",
  links: [
    { label: "Course fees", url: "/fees" },
    { label: "Admissions", url: "/admissions" },
    { label: "Student guides", url: "/guides" },
    { label: "FAQs", url: "/faq" },
    { label: "Verify certificate", url: verify },
    { label: "Visit campus", url: "/campus" },
  ],
  copyright: "Operated by National Aged Care And Research Consultants",
};
