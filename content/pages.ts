import type { Page } from "./types.ts";
import { privacy, terms } from "./policies.ts";

/**
 * Each page is one block of rich text. Heading 1 is the page title, each
 * Heading 2 starts a section, and Heading 3 starts an item inside it.
 * {phone}, {support}, {email}, {address}, {hours}, {closed}, {year}, {map} and
 * {verify} are filled in from the settings and the "Site details" page.
 */
export const pages: Page[] = [
  {
    slug: "site-details",
    title: "Site details",
    html: `<h3>Student support phone</h3>
<p>+977 9705414482</p>
<h3>Opening hours</h3>
<p>Sunday–Friday, 7 am–6 pm</p>
<h3>Closed</h3>
<p>Saturday closed</p>
<h3>Course fee year</h3>
<p>2026</p>
<h3>Operated by</h3>
<p>National Aged Care And Research Consultants</p>
<h3>Map link</h3>
<p>https://share.google/5jly3PoSMq3bGUkSk</p>
<h3>Admission portal link</h3>
<p>https://crm.caregiveracademia.com/student-info?branch=Butwal</p>
<h3>Certificate check link</h3>
<p>https://crm.caregiveracademia.com/certificate</p>`,
  },
  {
    slug: "home",
    title: "Home",
    seoTitle: "Caregiver training in Butwal, Nepal",
    seoDesc:
      "Compare six caregiver courses, {year} fees and practical training hours in Kalikanagar, Butwal. Talk to admissions about the next batch.",
    html: `<h1>Learn caregiving in Butwal</h1>
<p>Compare six courses, see what they cost and ask our admissions team about your next step.</p>
<p><img src="/images/hero-1536.webp" alt="An instructor guides a caregiver trainee as she checks a practice partner’s pulse."></p>
<h2>What would you like to learn?</h2>
<p>Check the total for your batch before you apply.</p>
<h2>Inside a practical class</h2>
<p><img src="/images/practical-760.webp" alt="Students watch an instructor demonstrate wheelchair support."></p>
<h3>Watch a demonstration</h3>
<p>See how a trainer explains a task and asks permission before helping someone move.</p>
<h3>Practise with guidance</h3>
<p>Take turns with a partner. Notice how your choice of words changes the experience of receiving help.</p>
<h3>Try again with feedback</h3>
<p>An instructor points out what worked and what to adjust. Repeat the task with those changes in mind.</p>
<h2>Compare training costs</h2>
<h2>Common questions</h2>
<h3>Which caregiver course should I choose?</h3>
<p>For care across different ages, start with Level IV. For a focus on older adults, look at Level 5. Compare CNA if you want to work alongside a nursing team.</p>
<h3>When does the next batch start?</h3>
<p>Start dates and class times vary by programme. Contact admissions with the course name and your preferred schedule.</p>
<h3>Can I pay in instalments?</h3>
<p>Ask admissions to confirm the instalment options and payment dates for the batch you plan to join.</p>
<h3>Can I visit before I decide?</h3>
<p>Yes. Visit {address} during opening hours. Call ahead if you would like time with a counsellor.</p>`,
  },
  {
    slug: "care-moments",
    title: "What would you do?",
    html: `<h1>What would you do?</h1>
<p>Try three everyday moments from care work. You’ll practise responses like these with an instructor.</p>
<h2>Moving to a chair</h2>
<p><img src="/images/practical-760.webp" alt="Students watch an instructor demonstrate wheelchair support."></p>
<p>An older woman wants to move from her bed to a chair.</p>
<h3>What do you do first?</h3>
<ul>
<li><strong>Lift her under the arms so it’s over quickly</strong> A sudden lift can hurt you both, and she has no chance to help or say no.</li>
<li><strong>Explain each step and ask if she’s ready</strong> She knows what’s coming, can use her own strength and stays in charge of the move. [best]</li>
<li><strong>Leave her to try it alone</strong> Independence matters, but she could fall. Stay close and ask how much help she wants.</li>
</ul>
<h2>A slow answer</h2>
<p><img src="/images/aged-care-760.webp" alt="A caregiver listens to an older woman at eye level."></p>
<p>You ask what she’d like for lunch. Several seconds pass in silence.</p>
<h3>How do you respond?</h3>
<ul>
<li><strong>Choose something for her</strong> It’s kindly meant, but it takes away a choice she may only need time to make.</li>
<li><strong>Repeat the question much louder</strong> Hearing may not be the reason, and a raised voice can feel like impatience.</li>
<li><strong>Stay at eye level and give her time</strong> Changes in hearing or memory can slow a reply. A calm pause lets her answer for herself. [best]</li>
</ul>
<h2>Something has changed</h2>
<p><img src="/images/cna-760.webp" alt="A nursing assistant trainee practises taking blood pressure in a simulation lab."></p>
<p>Someone who always finishes breakfast leaves it untouched and seems very tired.</p>
<h3>What’s your next step?</h3>
<ul>
<li><strong>Write down what you see and tell the nurse</strong> You know this person’s routine. Reporting a small change early helps the team decide what to do. [best]</li>
<li><strong>Wait and see how tomorrow goes</strong> It may be nothing, but that isn’t yours to decide alone. A delay could matter.</li>
<li><strong>Offer some medicine that might help</strong> Never give medicine on your own judgement. Report the change and follow the care plan.</li>
</ul>`,
  },
  {
    slug: "first-phrases",
    title: "Say your first words",
    html: `<h1>Say your first words</h1>
<p>Care starts with a kind sentence. Pick a language and a moment.</p>
<h2>Japanese</h2>
<p>Course: Kaigo for Japan</p>
<table><tbody>
<tr><td>Moment</td><td>Phrase</td><td>How to say it</td><td>Meaning</td></tr>
<tr><td>Morning</td><td>おはようございます</td><td>Ohayō gozaimasu</td><td>Good morning</td></tr>
<tr><td>Offering help</td><td>お手伝いしましょうか</td><td>Otetsudai shimashō ka</td><td>Shall I help you?</td></tr>
<tr><td>Checking in</td><td>大丈夫ですか</td><td>Daijōbu desu ka</td><td>Are you all right?</td></tr>
<tr><td>Mealtime</td><td>お水を飲みますか</td><td>Omizu o nomimasu ka</td><td>Would you like some water?</td></tr>
</tbody></table>
<h2>Hebrew</h2>
<p>Course: Caregiving for Israel</p>
<table><tbody>
<tr><td>Moment</td><td>Phrase</td><td>How to say it</td><td>Meaning</td></tr>
<tr><td>Morning</td><td>בוקר טוב</td><td>Boker tov</td><td>Good morning</td></tr>
<tr><td>Offering help</td><td>אפשר לעזור?</td><td>Efshar la’azor?</td><td>May I help?</td></tr>
<tr><td>Checking in</td><td>הכול בסדר?</td><td>Hakol beseder?</td><td>Is everything all right?</td></tr>
<tr><td>Mealtime</td><td>אפשר להביא לך מים?</td><td>Efshar lehavi lach mayim?</td><td>May I bring you some water? (to a woman)</td></tr>
</tbody></table>`,
  },
  {
    slug: "courses",
    title: "Courses",
    seoTitle: "Compare caregiver courses in Butwal",
    seoDesc:
      "Compare tuition, hours, skills and language study across all six caregiver training courses in Butwal.",
    html: `<h1>Find your caregiver course</h1>
<p>Choose two or three courses to compare their focus, training hours and fees side by side.</p>`,
  },
  {
    slug: "fees",
    title: "Fees",
    seoTitle: "Caregiver course fees in Butwal, Nepal {year}",
    seoDesc:
      "See all six published course fees in Nepalese rupees, compare training hours and ask for the final price for your batch.",
    html: `<h1>Caregiver course fees in Butwal</h1>
<p>All amounts are in Nepalese rupees (NPR). Confirm your batch’s final fee with admissions before you pay.</p>
<h2>About training hours</h2>
<p>Training hours measure time spent learning. Ask for the weekly timetable to see how long your course will take.</p>
<h2>What the fee covers</h2>
<p>The branch lists tuition, practical classes, training materials, assessments and the certification process. Supervised field experience is included where the programme requires it.</p>
<h2>Costs to ask about</h2>
<p>Request an itemised quote for any additional coaching, external language tests, travel or documentation support. Separate providers may charge their own fees.</p>
<h2>Payment questions</h2>
<h3>Why do some courses show a range?</h3>
<p>The final amount can vary by intake and optional services. Ask for the total for your specific batch and a list of what it covers.</p>
<h3>Can I pay over time?</h3>
<p>The branch offers instalment options. Confirm the amount, due dates and conditions in writing before enrolling.</p>
<h3>What if I have to cancel?</h3>
<p>Request the current cancellation and refund policy from admissions before paying. Check which conditions apply if your start date changes.</p>`,
  },
  {
    slug: "admissions",
    title: "Admissions",
    seoTitle: "Caregiver course admissions in Butwal",
    seoDesc:
      "Choose your programme, confirm fees and class times, and continue to the official Butwal admission portal.",
    html: `<h1>Apply to the Butwal campus</h1>
<p>Choose a course here and check the details with admissions. You’ll submit your application on the official portal.</p>
<h2>Talk through your options</h2>
<p>A counsellor can help you compare programmes against your experience, available time and budget.</p>
<ul>
<li>When does the next batch start?</li>
<li>Which hours are in class and which are in practice?</li>
<li>What do I need to apply, and what will I pay in total?</li>
</ul>
<h2>Apply through the official portal</h2>
<p>The application opens on a separate website with Butwal selected. Choose your programme again there and check your details before submitting.</p>`,
  },
  {
    slug: "about",
    title: "About",
    seoTitle: "Meet the Butwal team",
    seoDesc:
      "Get to know the trainers, student support and management team behind Caregiver Academia Butwal in Rupandehi, Nepal.",
    html: `<h1>Meet the people behind the Butwal campus</h1>
<p>For students in western Nepal, travelling to Kathmandu to train can mean leaving family or work behind. The Butwal campus brings caregiver education closer to home, with classes and practical learning in Kalikanagar.</p>
<p>{operator} operates the Butwal branch as a franchise partner of Caregiver Academia, teaching its caregiver curriculum locally.</p>
<h2>Training in Kalikanagar</h2>
<p>Visit the team on Mahadev Path to discuss course options, class times and how practical sessions work.</p>
<p><a href="/campus">Plan a visit</a></p>
<h2>Course certificates</h2>
<p>Ask admissions which certificate applies to your programme and who issues it. Students can check an existing record on the official portal.</p>
<p><a href="{verify}">Verify certificate</a></p>`,
  },
  {
    slug: "campus",
    title: "Campus",
    seoTitle: "Visit the Kalikanagar campus",
    seoDesc:
      "Find the Butwal campus on Mahadev Path in Rupandehi. Check opening hours, plan your journey and arrange a visit with admissions.",
    html: `<h1>Find us in Kalikanagar</h1>
<p>Come with a course in mind or bring your questions to the admissions team.</p>
<h2>Plan your first visit</h2>
<h3>Check the time</h3>
<p>Call ahead if you would like a longer conversation with a counsellor. Office hours and course timetables are different.</p>
<h3>Prepare a shortlist</h3>
<p>Choose two programmes to discuss and bring your questions about fees, weekly attendance and travel to practical sessions.</p>
<h3>Meet the team</h3>
<p>Ask how practical training is supervised, which materials you’ll need and whether you can see a class in progress.</p>`,
  },
  {
    slug: "contact",
    title: "Contact",
    seoTitle: "Contact admissions and student support",
    seoDesc:
      "Call or message Caregiver Academia in Kalikanagar, Butwal. Get free counselling, student support, hours and directions.",
    html: `<h1>Talk to our Butwal team</h1>
<h2>Admissions</h2>
<p>Course advice, fees and the next batch</p>
<h2>Current student support</h2>
<p>Class schedules, certificates and help after enrolling</p>
<h2>Ask a counsellor</h2>
<p>Pick a course and a topic to prepare your enquiry. WhatsApp opens separately and you choose when to send the message.</p>
<p>Leave out private details such as ID numbers and medical information.</p>`,
  },
  {
    slug: "faq",
    title: "FAQs",
    seoTitle: "Caregiver training FAQs",
    seoDesc:
      "Find answers about admissions, schedules, course fees, certificates and support for students at the Butwal campus.",
    html: `<h1>Frequently asked questions</h1>
<h2>Courses</h2>
<h3>Which caregiver courses can I take in Butwal?</h3>
<p>Choose a diploma in aged care or general caregiving, the Certified Nursing Assistant course, or training focused on Israel, Japan or Canada.</p>
<p><a href="/courses">Explore six courses</a></p>
<h3>How do the two diplomas differ?</h3>
<p>Aged Care Level 5 focuses on older people. Caregiving Level IV covers several life stages, including children and families.</p>
<p><a href="/courses?compare=aged-care,caregiving-level-iv">Compare the diplomas</a></p>
<h2>Schedules</h2>
<h3>When does the next batch start?</h3>
<p>Dates depend on the programme. Ask for the start date, days of the week and practical schedule for your preferred course.</p>
<p><a href="/contact?topic=Class+schedule#counselling">Ask about the next batch</a></p>
<h3>How do training hours translate into weeks?</h3>
<p>Training hours count time spent learning. Ask how many hours are scheduled each week, including fieldwork, to plan around other commitments.</p>
<p><a href="/contact?topic=Class+schedule#counselling">Check the timetable</a></p>
<h2>Fees</h2>
<h3>How do I compare fees?</h3>
<p>The {year} table lists the training hours and fee in Nepalese rupees for each programme. If you see a range, ask admissions for the total for your batch.</p>
<p><a href="/fees">See course fees</a></p>
<h3>Can I pay in instalments?</h3>
<p>Ask for a written payment schedule and confirm which instalment options are available for your chosen intake.</p>
<p><a href="/contact?topic=Instalments#counselling">Ask about instalments</a></p>
<h2>Admissions</h2>
<h3>How do I apply to the Butwal campus?</h3>
<p>Choose a programme and check its details. Follow the admission link and confirm that Butwal is selected before submitting your information there.</p>
<p><a href="/admissions">Start the admission steps</a></p>
<h3>What qualifications do I need?</h3>
<p>Check the entry requirements on the relevant course page, then confirm your eligibility with admissions before gathering documents.</p>
<p><a href="/courses">Check course requirements</a></p>
<h2>Certificates</h2>
<h3>How can I verify my certificate?</h3>
<p>Open the official verification portal and follow its instructions. Contact student support if the record cannot be found.</p>
<p><a href="{verify}">Verify certificate</a></p>
<h3>Who issues my certificate?</h3>
<p>The issuing body depends on your programme. Confirm the certificate name, assessment criteria and issuing organisation with the branch.</p>
<p><a href="/contact">Contact admissions</a></p>
<h2>Campus visits</h2>
<h3>Where is the campus?</h3>
<p>{address}.</p>
<p><a href="{map}">Get directions</a></p>
<h3>When can I visit?</h3>
<p>{hours} Nepal time. The campus is closed on Saturday. Call before travelling if you need an appointment.</p>
<p><a href="/campus">Plan your visit</a></p>
<h2>Student support</h2>
<h3>Who do I contact after enrolling?</h3>
<p>For your class timetable, a certificate question or help with a course already in progress, call the current student support team.</p>
<p><a href="tel:{support}">Call {support}</a></p>
<h3>Can I get career advice?</h3>
<p>Ask the branch about career preparation. External recruitment is separate and there is no guarantee of a job or visa.</p>
<p><a href="/job-placement">Explore career support</a></p>`,
  },
  {
    slug: "education-consultant",
    title: "Education counselling",
    seoTitle: "Education counselling for caregiver students",
    seoDesc:
      "Prepare for a further study conversation with the Butwal team. Understand how Next EduPath provides separate services.",
    html: `<h1>Planning your next step in education</h1>
<p>Discuss your study goals, language preparation and course choices before you decide whether to work with an education consultant.</p>
<p><img src="/images/advice-760.webp" alt="A counsellor and student discuss training options."></p>
<h2>Three questions to bring</h2>
<h3>What would I like to study?</h3>
<p>Bring a course or subject you’re interested in and the qualification you hope to build on. Ask who sets the entry requirements.</p>
<h3>Which language skills do I need?</h3>
<p>Find out whether a school asks for a language test and which preparation, exam and registration fees are separate.</p>
<h3>Which documents will the school accept?</h3>
<p>Request a current checklist from the institution. Confirm who will receive your records before sharing any personal documents.</p>
<h2>Caregiver training</h2>
<p>Butwal admissions can explain the local programme, its fees, language components and practical schedule. Ask which services are included before requesting a referral.</p>
<p><a href="/contact#counselling">Talk to admissions</a></p>
<h2>Next EduPath</h2>
<p>Next EduPath is a separate education consultancy. Ask directly about study applications, language coaching, documents and service fees. Each institution makes its own admission decisions.</p>
<p><a href="https://nextedupath.com/">Visit Next EduPath</a></p>`,
  },
  {
    slug: "job-placement",
    title: "Career support",
    seoTitle: "Career support after caregiver training",
    seoDesc:
      "Plan your next step after training in Butwal. Learn what to ask the campus, prospective employers and external recruiters.",
    html: `<h1>Career support after training</h1>
<p>Talk to the Butwal team about the settings you’d like to work in and the experience you can bring to an application.</p>
<p><img src="/images/students-760.webp" alt="Two adult trainees walk to class together."></p>
<h2>Preparing for a care role</h2>
<h3>Review your experience</h3>
<p>Note the settings you trained in and the tasks you practised under supervision. Ask your trainer how to describe these accurately.</p>
<h3>Choose a direction</h3>
<p>Discuss which roles match your skills. Ask the campus team about application preparation and the paperwork a prospective employer may request.</p>
<h3>Check the opportunity</h3>
<p>If you choose a recruiter, verify their details and ask for the full terms in writing before sharing documents or paying a fee.</p>
<h2>Training and guidance</h2>
<p>The campus can discuss training, your practical experience and career preparation. Training and career support do not guarantee employment, a visa or a particular salary.</p>
<p><a href="/contact#counselling">Talk to admissions</a></p>
<h2>GCC Salon Jobs</h2>
<p>GCC Salon Jobs is a separate recruitment provider in Dubai. Any recruitment arrangements, contracts or payments are handled separately from training.</p>
<p><a href="https://www.gccsalonjobs.com/">Visit GCC Salon Jobs</a></p>
<h2>Questions for a recruiter</h2>
<ul>
<li>Who is the employer, and where is the work based?</li>
<li>What duties, hours, pay and deductions are written into the contract?</li>
<li>Which fees apply, who receives them, and will I receive a receipt?</li>
<li>How can I verify the recruiter and report a concern?</li>
</ul>`,
  },
  {
    slug: "guides",
    title: "Student guides",
    seoTitle: "Student guides for caregiver training",
    seoDesc:
      "A practical guide to comparing caregiver programmes in Butwal and planning questions for admissions.",
    html: `<h1>Student guides</h1>
<p>Practical reading for choosing your course and preparing for training in Butwal.</p>`,
  },
  {
    slug: "privacy",
    title: "Privacy Policy",
    seoDesc:
      "Read how the Butwal branch handles student information and how to contact the team about your data.",
    html: privacy,
  },
  {
    slug: "terms",
    title: "Terms & Conditions",
    seoDesc:
      "Read the published conditions for admission, payment, certification, conduct and external providers at the Butwal branch.",
    html: terms,
  },
];
