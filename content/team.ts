import type { Post } from "./types.ts";

/** The first person is shown as the lead trainer. The excerpt is their role. */
export const team: Post[] = [
  {
    slug: "juna-saru-magar",
    title: "Juna Saru Magar",
    excerpt: "Director, lead trainer and counsellor",
    image: "/images/juna-760.webp",
    html: `<p>Juna leads teaching at the Butwal branch. Her work with students brings practical caregiving skills and the emotional side of supporting older people into the same classroom.</p>`,
  },
  {
    slug: "sushan-kammu",
    title: "Sushan Kammu",
    excerpt: "Customer support",
    image: "/images/sushan-760.webp",
    html: `<p>Sushan helps students and their families with enquiries, enrolment and questions during training.</p>`,
  },
  {
    slug: "sudip-kumar-kammu",
    title: "Sudip Kumar Kammu",
    excerpt: "Head of management and business development",
    image: "/images/sudip-760.webp",
    html: `<p>Sudip oversees branch operations and develops relationships with care providers and other partners.</p>`,
  },
];
