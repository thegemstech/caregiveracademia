import type { Post } from "./types.ts";

/** One post per course. "Course details" holds the facts shown on cards, tables and tools. */
export const courses: Post[] = [
  {
    slug: "aged-care",
    title: "Diploma in Aged Care Level 5",
    excerpt:
      "Support older adults with daily routines, mobility and companionship.",
    image: "/images/aged-care-760.webp",
    html: `<p>Choose this diploma if you want to specialise in helping older adults keep their routines, choices and independence.</p>
<h2>Course details</h2>
<ul>
<li><strong>Short name:</strong> Aged Care Level 5</li>
<li><strong>Type:</strong> General training</li>
<li><strong>Training hours:</strong> 900</li>
<li><strong>Fee (NPR):</strong> 180,000</li>
<li><strong>Related courses:</strong> Caregiving Level IV, PSW for Canada</li>
<li><strong>Photo description:</strong> A caregiver listens to an older woman at eye level.</li>
</ul>
<h2>What you’ll practise</h2>
<h3>Ageing and communication</h3>
<p>Explore how changes in hearing, memory or movement can affect a conversation. Practise giving someone time to answer and checking their preferences.</p>
<h3>Personal care and mobility</h3>
<p>Work through everyday situations such as getting dressed, moving between a bed and a chair, and assisting with meals while protecting privacy.</p>
<h3>Specialist care and fieldwork</h3>
<p>Study dementia awareness and comfort care, then practise observing changes and reporting them to a supervisor in a care setting.</p>
<h2>How practical training works</h2>
<h3>Classroom foundations</h3>
<p>Discuss what a person might want to do independently and when to offer help.</p>
<h3>Supervised practice</h3>
<p>Rehearse a daily routine with a partner and review how you explained each step.</p>
<h3>Field experience</h3>
<p>Apply those skills with supervision in an aged-care setting. Ask about the location and hours for your batch.</p>
<h2>Entry requirements</h2>
<p>The branch lists a minimum age of 18, a Class 10 (SEE) pass or equivalent, basic spoken English and fitness for practical care tasks.</p>
<h2>Course questions</h2>
<h3>How is this different from general caregiving?</h3>
<p>Level 5 devotes 900 hours to supporting older adults. The 774-hour Level IV course covers several life stages, including care for children and families.</p>
<h3>Does the course cover dementia?</h3>
<p>Yes. You study how changes in memory and behaviour affect communication and familiar routines.</p>
<h3>Where does field experience take place?</h3>
<p>The branch arranges supervised experience. Ask which facilities and travel arrangements apply to your batch.</p>`,
  },
  {
    slug: "caregiving-level-iv",
    title: "Diploma in Caregiving Level IV",
    excerpt:
      "Learn to care for children, new parents, adults and older people.",
    image: "/images/caregiving-level-iv-760.webp",
    html: `<p>A broad starting point if you want to care for people at different stages of life, from early childhood through older age.</p>
<h2>Course details</h2>
<ul>
<li><strong>Short name:</strong> Caregiving Level IV</li>
<li><strong>Type:</strong> General training</li>
<li><strong>Training hours:</strong> 774</li>
<li><strong>Fee (NPR):</strong> 150,000</li>
<li><strong>Related courses:</strong> Aged Care Level 5, Nursing Assistant (CNA)</li>
<li><strong>Photo description:</strong> An instructor guides a trainee holding an infant practice doll.</li>
</ul>
<h2>What you’ll practise</h2>
<h3>Foundations of care</h3>
<p>Learn about hygiene, nutrition, communication and first aid. Practise preparing a comfortable space and explaining support before you begin.</p>
<h3>Care for families and older adults</h3>
<p>Explore infant care, support after childbirth, home routines for adults with disabilities and the changing needs of older people.</p>
<h3>Field internship</h3>
<p>Practise everyday tasks under supervision and learn to share observations with families and care teams.</p>
<h2>Care across different stages of life</h2>
<h3>Children and families</h3>
<p>Consider a child’s safety during play and the practical needs of a parent after childbirth.</p>
<h3>Adults at home</h3>
<p>Plan support around the routines of a person recovering at home.</p>
<h3>Older adults</h3>
<p>Adapt personal care and companionship to a person’s mobility and preferences.</p>
<h2>Entry requirements</h2>
<p>The branch lists a minimum age of 18, a Class 10 (SEE) pass or equivalent, basic spoken English and fitness for practical care tasks.</p>
<h2>Course questions</h2>
<h3>Should I choose Level IV or Level 5?</h3>
<p>Choose Level IV for a wider range of family care situations. Level 5 focuses on older adults and includes more training hours.</p>
<h3>Will I work with an instructor?</h3>
<p>Yes. Practical sessions give you a chance to try skills after a demonstration and receive feedback.</p>
<h3>Is there an internship?</h3>
<p>The programme includes a field internship. Ask about the hours, supervision and travel before you enrol.</p>
<h2>How the course runs</h2>
<h3>Classroom learning</h3>
<p>Study the care needs of different age groups.</p>
<h3>Practical sessions</h3>
<p>Rehearse care routines with an instructor.</p>
<h3>Internship</h3>
<p>Apply everyday skills during supervised fieldwork.</p>`,
  },
  {
    slug: "cna",
    title: "Certified Nursing Assistant (CNA)",
    excerpt: "Practise bedside care and learn to assist a nursing team.",
    image: "/images/cna-760.webp",
    html: `<p>Explore an assistant’s role in a hospital or care home, from helping with personal care to reporting observations to a nurse.</p>
<h2>Course details</h2>
<ul>
<li><strong>Short name:</strong> Nursing Assistant (CNA)</li>
<li><strong>Type:</strong> General training</li>
<li><strong>Training hours:</strong> 900</li>
<li><strong>Fee (NPR):</strong> 180,000</li>
<li><strong>Related courses:</strong> Caregiving Level IV, Aged Care Level 5</li>
<li><strong>Photo description:</strong> A nursing assistant trainee practises taking blood pressure in a simulation lab.</li>
</ul>
<h2>What you’ll practise</h2>
<h3>How the body works</h3>
<p>Build a foundation in human biology, infection prevention and the responsibilities of a nursing assistant.</p>
<h3>Bedside skills in simulation</h3>
<p>Practise recording observations, helping with personal hygiene and preparing a bed while respecting privacy.</p>
<h3>Working with a nursing team</h3>
<p>Apply these skills under supervision, practise shift handovers and learn when to ask a nurse for help.</p>
<h2>From the classroom to a care setting</h2>
<p><img src="/images/simulation-760.webp" alt="A trainer explains a model of the heart."></p>
<p>In simulation, a trainer connects anatomy to the observations an assistant records.</p>
<h3>Theory</h3>
<p>Connect basic anatomy with changes an assistant might notice during a shift.</p>
<h3>Skills practice</h3>
<p>Work through simulated care tasks with an instructor before entering a care setting.</p>
<h3>Supervised experience</h3>
<p>Develop practical routines alongside a team in a hospital or care home.</p>
<blockquote>This programme prepares you to assist a nursing team. Completing it does not confer a nursing licence.</blockquote>
<h2>Entry requirements</h2>
<p>The branch lists age 18 or above, Class 12 (+2) or equivalent, conversational English and fitness for practical duties. A science background is preferred.</p>
<h2>Course questions</h2>
<h3>Does completing the course make me a licensed nurse?</h3>
<p>No. This course prepares you for an assistant role. It does not grant a nursing licence.</p>
<h3>How does this compare with Level IV?</h3>
<p>CNA focuses on supporting a clinical team. Level IV takes a broader approach to home and family care.</p>
<h3>Can I choose the placement location?</h3>
<p>Contact admissions about the facilities, allocation process and travel requirements for the next batch.</p>`,
  },
  {
    slug: "israel",
    title: "3-Month Caregiver Course for Israel",
    excerpt:
      "Combine home care skills with introductory Hebrew and cultural preparation.",
    image: "/images/israel-760.webp",
    html: `<p>Study the foundations of daily care alongside the language and household routines you may encounter in Israel.</p>
<h2>Course details</h2>
<ul>
<li><strong>Short name:</strong> Caregiving for Israel</li>
<li><strong>Type:</strong> Destination-focused</li>
<li><strong>Training hours:</strong> 390</li>
<li><strong>Fee (NPR):</strong> 35,000–55,000</li>
<li><strong>Language:</strong> Introductory Hebrew</li>
<li><strong>Related courses:</strong> Kaigo for Japan, Aged Care Level 5</li>
<li><strong>Photo description:</strong> A trainer demonstrates bandaging during a first aid class.</li>
</ul>
<h2>What you’ll practise</h2>
<h3>Caregiver foundations</h3>
<p>Practise personal care, mobility support, first aid and basic hygiene in a training setting.</p>
<h3>Introductory Hebrew</h3>
<p>Rehearse everyday greetings, simple questions and words for meals, time and personal care.</p>
<h3>Cultural preparation</h3>
<p>Discuss working in a private home, household customs, food preparation and respecting religious routines.</p>
<h2>Training and recruitment</h2>
<h3>Training in Butwal</h3>
<p>The three-month programme combines 390 hours of care practice, language learning and cultural preparation. Confirm the weekly timetable with the branch.</p>
<h3>Questions about recruitment</h3>
<p>Check current notices from Nepal’s Department of Foreign Employment for application periods and eligibility. Course enrolment does not secure a place in recruitment.</p>
<p><a href="https://dofe.gov.np/">Department of Foreign Employment</a></p>
<h2>Entry requirements</h2>
<p>The published course outline lists Class 10 or equivalent, basic English and fitness for care work. Ask which age and document checks apply to training separately from recruitment.</p>
<h2>Course questions</h2>
<h3>Is Hebrew part of the course?</h3>
<p>Yes. Introductory Hebrew focuses on conversations you might have while supporting someone at home.</p>
<h3>Why is the fee a range?</h3>
<p>The batch and any additional services may affect the final quote. Request an itemised total before paying.</p>
<h3>Is recruitment open now?</h3>
<p>Recruitment dates come from official government notices. A course start date is separate from a recruitment opening.</p>`,
  },
  {
    slug: "kaigo-japan",
    title: "Kaigo — Japan Nursing & Elder Care",
    excerpt:
      "Study elder care together with Japanese language and workplace customs.",
    image: "/images/kaigo-japan-760.webp",
    html: `<p>Choose Kaigo (介護) if you want to practise supporting older adults while learning Japanese for everyday care settings.</p>
<h2>Course details</h2>
<ul>
<li><strong>Short name:</strong> Kaigo for Japan</li>
<li><strong>Type:</strong> Destination-focused</li>
<li><strong>Training hours:</strong> 540</li>
<li><strong>Fee (NPR):</strong> 85,000–120,000</li>
<li><strong>Language:</strong> Japanese · N5 and N4 targets</li>
<li><strong>Related courses:</strong> Aged Care Level 5, Caregiving for Israel</li>
<li><strong>Photo description:</strong> A caregiver converses with an older woman in a wheelchair.</li>
</ul>
<h2>What you’ll practise</h2>
<h3>Elder care routines</h3>
<p>Practise offering help with meals, personal hygiene and movement while encouraging independence.</p>
<h3>Japanese for care work</h3>
<p>Start with everyday N5 vocabulary, then work towards N4 listening, reading and conversations about care.</p>
<h3>Workplace communication</h3>
<p>Practise polite introductions, checking permission and communicating with colleagues in a Japanese care environment.</p>
<h2>Care skills and Japanese language</h2>
<p><img src="/images/language-760.webp" alt="Students listen and take notes in a language class."></p>
<h3>Practical elder care</h3>
<p>Think through a familiar situation, such as helping someone move to a chair, and how to make each step clear.</p>
<h3>Language study</h3>
<p>Practise the questions you would use in that same situation. Ask how the timetable balances care sessions, Japanese study and exam preparation.</p>
<h2>Entry requirements</h2>
<p>The branch lists Class 10 or equivalent, fitness for caregiving and a commitment to Japanese study. Check your starting language level with a counsellor.</p>
<h2>Course questions</h2>
<h3>Do I need Japanese before I start?</h3>
<p>The course includes foundational study. Ask the instructor to confirm the expected starting level for your batch.</p>
<h3>Will I receive an N4 result automatically?</h3>
<p>No. N5 and N4 are study targets. Test registration, fees and results are separate from course completion.</p>
<h3>Can I attend language classes around work?</h3>
<p>Ask admissions for both the language and practical timetables before choosing your batch.</p>`,
  },
  {
    slug: "psw-canada",
    title: "Personal Support Worker (PSW) for Canada",
    excerpt: "Develop everyday support skills for homes and residential care.",
    image: "/images/psw-canada-760.webp",
    html: `<p>Explore the daily work of a personal support worker in home and residential settings, with examples drawn from Canadian care practice.</p>
<h2>Course details</h2>
<ul>
<li><strong>Short name:</strong> PSW for Canada</li>
<li><strong>Type:</strong> Destination-focused</li>
<li><strong>Training hours:</strong> 660</li>
<li><strong>Fee (NPR):</strong> 110,000–150,000</li>
<li><strong>Language:</strong> Workplace English</li>
<li><strong>Related courses:</strong> Nursing Assistant (CNA), Aged Care Level 5</li>
<li><strong>Photo description:</strong> A support worker assists an older adult with a walking frame at home.</li>
</ul>
<h2>What you’ll practise</h2>
<h3>Communication and consent</h3>
<p>Practise listening for a person’s preferences, explaining your role and using clear English during a handover.</p>
<h3>Practical support</h3>
<p>Study mobility assistance, personal hygiene, meals, companionship and support for people with memory changes.</p>
<h3>Supervised learning</h3>
<p>Apply your skills in care scenarios and review how to record daily observations with a supervisor.</p>
<h2>At home and in residential care</h2>
<h3>In a private home</h3>
<p>Fit support around the person’s usual routines. Ask what they want to do themselves before offering help with meals or dressing.</p>
<h3>In residential care</h3>
<p>Coordinate daily care with colleagues, follow individual plans and report changes at the end of a shift.</p>
<blockquote>Training takes place in Butwal. Canadian employers and provinces set their own requirements. Confirm these separately before making plans.</blockquote>
<p><a href="/contact?course=psw-canada&amp;topic=Course+content#counselling">Ask about course content</a></p>
<h2>Entry requirements</h2>
<p>The branch lists Class 10 or above, basic English and fitness for care tasks. Ask about the current training entry criteria and any language coaching costs.</p>
<h2>Course questions</h2>
<h3>Does this meet every Canadian provincial requirement?</h3>
<p>No. Completing training in Butwal does not establish eligibility for work in Canada. Check the province and employer requirements separately.</p>
<h3>How does PSW differ from CNA?</h3>
<p>PSW focuses on helping people with everyday living. CNA focuses more closely on assisting a nursing team.</p>
<h3>What language study is included?</h3>
<p>The course covers workplace English. Check separately which test preparation, coaching or exam fees are included in your quote.</p>`,
  },
];
