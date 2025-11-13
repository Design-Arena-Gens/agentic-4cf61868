import Image from "next/image";
import Link from "next/link";
import { SectionTitle } from "@/components/SectionTitle";

const navigation = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Courses", href: "#courses" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Contact", href: "#contact" }
];

const highlights = [
  { label: "Years in the classroom", value: "12", detail: "High school English & Literature" },
  { label: "Average student growth", value: "18%", detail: "Measured across core literacy skills" },
  { label: "AP exam pass rate", value: "94%", detail: "Consistent over the past 5 years" }
];

const experiences = [
  {
    role: "Lead English Teacher",
    institution: "Riverside International School",
    period: "2019 – Present",
    summary:
      "Designed thematic units that integrate literature, writing, and media literacy. Facilitated cross-curricular projects with the history and arts departments.",
    achievements: [
      "Mentored 6 new teachers through the district’s onboarding program.",
      "Introduced digital storytelling modules adopted school-wide.",
      "Co-led the Middle Years Programme curriculum review in 2023."
    ]
  },
  {
    role: "English Department Chair",
    institution: "Greenfield Academy",
    period: "2014 – 2019",
    summary:
      "Coordinated curriculum development and managed professional learning communities focused on student-centered instruction.",
    achievements: [
      "Implemented standards-based assessments that improved mastery tracking.",
      "Organized quarterly family literacy nights with average attendance of 150+.",
      "Collaborated with counselors to launch a student writer mentorship program."
    ]
  }
];

const recognitions = [
  {
    title: "National Board Certified Teacher",
    year: "2022",
    description:
      "Achieved Advanced Certification in Adolescence and Young Adulthood English Language Arts."
  },
  {
    title: "Global Educator Fellowship",
    year: "2021",
    description:
      "Studied inclusive classroom practices in Finland and led district workshops upon return."
  },
  {
    title: "City Teacher of the Year",
    year: "2018",
    description:
      "Honored for developing project-based units that boosted student engagement and literacy outcomes."
  }
];

const courses = [
  {
    name: "AP Literature & Composition",
    focus:
      "Close reading, rhetorical analysis, and academic writing with an emphasis on diverse voices.",
    outcomes: ["90+ percentile average on prose essays", "Peer-led writing workshops every unit"]
  },
  {
    name: "Creative Writing Lab",
    focus: "Storytelling craft, poetry, and digital narratives with public showcases each term.",
    outcomes: [
      "Student anthology published annually since 2017",
      "Partnership with the city arts council for performances"
    ]
  },
  {
    name: "Global Perspectives in Literature",
    focus:
      "Contemporary world literature, empathy building, and interdisciplinary research presentations.",
    outcomes: ["Inquiry-based seminars", "Collaborations with classrooms in three countries"]
  }
];

const testimonials = [
  {
    quote:
      "Mr. Morgan transformed our department. His mentorship made me the teacher I am today, and his willingness to share resources raised the bar for everyone.",
    name: "Elena Diaz",
    title: "English Teacher & Instructional Coach"
  },
  {
    quote:
      "Our daughter discovered her voice in his class. The growth in her confidence as a writer and presenter has been remarkable.",
    name: "Jamie Patel",
    title: "Parent of Grade 11 Student"
  },
  {
    quote:
      "He brings authenticity and warmth to every lesson. Students feel seen, and their results reflect the care behind his instruction.",
    name: "Marcus Reid",
    title: "Principal, Riverside International School"
  }
];

const professionalLearning = [
  "Facilitator, International Baccalaureate Approaches to Learning workshops",
  "Presenter, National Council of Teachers of English (NCTE) annual conference 2023",
  "Lead curriculum writer, district-wide digital literacy initiative"
];

export default function Page() {
  return (
    <main>
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-lg font-semibold text-primary">
            <span className="h-8 w-8 rounded-full bg-primary text-center text-white">AM</span>
            Alex Morgan
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-ink/70 md:flex">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="transition hover:text-primary focus-visible:text-primary"
              >
                {item.name}
              </Link>
            ))}
          </nav>
          <Link
            href="#contact"
            className="hidden rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white shadow-soft transition hover:bg-primary/90 md:inline-block"
          >
            Connect
          </Link>
        </div>
      </header>

      <section className="section-padding bg-gradient-to-br from-primary/5 via-white to-secondary/10">
        <div className="container grid gap-12 lg:grid-cols-[1.1fr,0.9fr] lg:items-center">
          <div>
            <span className="badge mb-6">Teacher · Mentor · Curriculum Designer</span>
            <h1 className="text-4xl font-display font-bold text-ink md:text-5xl lg:text-6xl">
              Empowering students to become courageous readers & confident writers.
            </h1>
            <p className="mt-6 text-lg text-ink/75">
              I’m Alex Morgan, an award-winning English teacher dedicated to building inclusive
              classrooms where every student feels known, challenged, and inspired. Through vibrant
              storytelling, project-based learning, and intentional relationship-building, I help
              young people sharpen their voices and see themselves as scholars.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="#contact"
                className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-primary/90"
              >
                Schedule a Conversation
              </Link>
              <Link
                href="#experience"
                className="rounded-full border border-primary/40 px-6 py-3 text-sm font-semibold text-primary transition hover:border-primary hover:bg-primary/10"
              >
                View Experience
              </Link>
            </div>
          </div>
          <div className="relative mx-auto max-w-sm">
            <div className="absolute -left-6 -top-6 hidden h-64 w-64 rounded-3xl bg-secondary/30 blur-3xl md:block" />
            <div className="relative overflow-hidden rounded-3xl border border-white shadow-soft">
              <Image
                src="/images/profile-portrait.svg"
                alt="Alex Morgan smiling in a classroom"
                width={500}
                height={600}
                className="h-full w-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
        <div className="container mt-12 grid gap-6 rounded-3xl border border-primary/10 bg-white/80 p-6 backdrop-blur md:grid-cols-3 md:p-8">
          {highlights.map((item) => (
            <div key={item.label} className="rounded-2xl bg-accent p-6 shadow-soft/20">
              <p className="text-sm font-medium uppercase tracking-wide text-primary/70">
                {item.label}
              </p>
              <p className="mt-2 text-3xl font-display font-semibold text-ink">{item.value}</p>
              <p className="mt-3 text-sm text-ink/70">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="section-padding">
        <div className="container grid gap-12 lg:grid-cols-[1fr,1.1fr]">
          <div className="space-y-8">
            <SectionTitle
              eyebrow="About"
              title="Building community and curiosity in every lesson."
              description="My classrooms combine rich literature, meaningful conversation, and purposeful use of technology. I prioritize relationships, culturally responsive practices, and authentic assessments that encourage student agency."
            />
            <div className="rounded-3xl bg-primary/5 p-8 shadow-soft/20">
              <h3 className="text-xl font-display text-primary">Guiding Beliefs</h3>
              <ul className="mt-4 space-y-3 text-ink/75">
                <li>• Every learner deserves a story-rich curriculum that mirrors their experiences.</li>
                <li>• Literacy skills grow when students write, revise, and publish for real audiences.</li>
                <li>• Collaborative classrooms help students practice empathy and leadership daily.</li>
              </ul>
            </div>
          </div>
          <div className="grid gap-6">
            <div className="rounded-3xl border border-primary/10 p-8 shadow-soft/30">
              <h3 className="text-xl font-display text-ink">Instructional Focus</h3>
              <p className="mt-4 text-ink/75">
                I design learning experiences anchored in inquiry, critical literacy, and creativity.
                Students take on roles as researchers, critics, and storytellers while using
                technology as a tool for collaboration. Lessons follow a gradual release model,
                moving from modeled thinking to student-led exploration and reflection.
              </p>
            </div>
            <div className="rounded-3xl border border-secondary/20 bg-secondary/10 p-8 shadow-soft/10">
              <h3 className="text-xl font-display text-ink">Community Partnerships</h3>
              <p className="mt-4 text-ink/75">
                Partnerships with local libraries, universities, and arts organizations amplify
                student learning. Each semester features guest author visits, service projects, or
                exhibitions that connect classroom work to real-world audiences.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="section-padding bg-accent">
        <div className="container space-y-12">
          <SectionTitle
            eyebrow="Experience"
            title="Leadership through curriculum innovation and mentorship."
            description="Over the past decade, I have led teams, designed interdisciplinary units, and guided colleagues in responsive pedagogy. Here’s a snapshot of the most recent roles."
          />
          <div className="grid gap-8">
            {experiences.map((item) => (
              <article key={item.role} className="rounded-3xl bg-white p-8 shadow-soft">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-display text-ink">{item.role}</h3>
                    <p className="text-primary/80">{item.institution}</p>
                  </div>
                  <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                    {item.period}
                  </span>
                </div>
                <p className="mt-6 text-ink/75">{item.summary}</p>
                <ul className="mt-6 space-y-2 text-sm text-ink/80">
                  {item.achievements.map((achievement) => (
                    <li key={achievement}>• {achievement}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="rounded-3xl border border-primary/15 bg-white/80 p-8 shadow-soft/30">
            <h3 className="text-xl font-display text-ink">Professional Learning Leadership</h3>
            <ul className="mt-4 space-y-3 text-ink/75">
              {professionalLearning.map((entry) => (
                <li key={entry}>• {entry}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="courses" className="section-padding">
        <div className="container space-y-12">
          <SectionTitle
            eyebrow="Featured Courses"
            title="Cultivating critical thinkers through dynamic units."
            description="Each course is anchored in inquiry, collaboration, and publication-ready projects that help students transfer their learning beyond the classroom."
          />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <div key={course.name} className="rounded-3xl border border-primary/10 p-6 shadow-soft/40">
                <h3 className="text-xl font-display text-ink">{course.name}</h3>
                <p className="mt-4 text-sm text-ink/70">{course.focus}</p>
                <ul className="mt-4 space-y-2 text-sm text-ink/80">
                  {course.outcomes.map((outcome) => (
                    <li key={outcome}>• {outcome}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="rounded-3xl bg-primary p-8 text-white shadow-soft">
            <h3 className="text-2xl font-display">Curriculum Resources</h3>
            <p className="mt-4 text-white/80">
              I maintain a living library of unit plans, mentor texts, and formative assessments that
              encourage student choice. I am happy to collaborate or share resources with fellow
              educators.
            </p>
            <Link
              href="#contact"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-white px-5 py-2 text-sm font-semibold text-primary transition hover:bg-white/90"
            >
              Request Sample Lessons
            </Link>
          </div>
        </div>
      </section>

      <section id="testimonials" className="section-padding bg-gradient-to-br from-primary/5 via-white to-secondary/10">
        <div className="container space-y-12">
          <SectionTitle
            eyebrow="Testimonials"
            title="Voices from colleagues, families, and leaders."
            description="Authentic relationships are at the heart of my classroom. I’m grateful for the partnerships that continue to shape my practice."
          />
          <div className="grid gap-8 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <figure key={testimonial.name} className="rounded-3xl border border-primary/10 bg-white p-6 shadow-soft">
                <blockquote className="text-ink/75">&ldquo;{testimonial.quote}&rdquo;</blockquote>
                <figcaption className="mt-6">
                  <p className="text-sm font-semibold text-ink">{testimonial.name}</p>
                  <p className="text-xs text-ink/60">{testimonial.title}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="rounded-3xl border border-secondary/20 bg-white/70 p-8 text-ink shadow-soft/20">
            <h3 className="text-xl font-display text-ink">Recognitions</h3>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {recognitions.map((item) => (
                <div key={item.title} className="rounded-2xl bg-accent/80 p-6">
                  <p className="text-sm font-medium uppercase tracking-wide text-primary/70">
                    {item.year}
                  </p>
                  <p className="mt-2 text-lg font-display text-ink">{item.title}</p>
                  <p className="mt-2 text-sm text-ink/70">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section-padding">
        <div className="container grid gap-10 lg:grid-cols-[1.1fr,0.9fr]">
          <div>
            <SectionTitle
              eyebrow="Connect"
              title="Let’s collaborate on meaningful learning experiences."
              description="I’m available for literacy coaching, curriculum design support, and speaking engagements focused on inclusive pedagogy."
            />
            <div className="mt-8 space-y-4 text-ink/75">
              <p>
                Email:{" "}
                <Link
                  href="mailto:hello@alexmorganteaches.com"
                  className="font-medium text-primary hover:underline"
                >
                  hello@alexmorganteaches.com
                </Link>
              </p>
              <p>
                LinkedIn:{" "}
                <Link
                  href="https://www.linkedin.com"
                  className="font-medium text-primary hover:underline"
                >
                  linkedin.com/in/alexmorganteaches
                </Link>
              </p>
              <p>
                Location: <span className="font-medium text-ink">Portland, Oregon · Pacific Time</span>
              </p>
            </div>
          </div>
          <div className="rounded-3xl border border-primary/10 bg-primary/5 p-8 shadow-soft">
            <h3 className="text-xl font-display text-primary">Sample Collaboration Pathways</h3>
            <ul className="mt-6 space-y-3 text-ink/75">
              <li>• Co-designing interdisciplinary units with humanities teams.</li>
              <li>• Facilitating workshops on student-led conferences and feedback cycles.</li>
              <li>• Coaching educators on culturally sustaining literature selections.</li>
            </ul>
            <p className="mt-6 text-sm text-ink/60">
              I aim to respond within two business days. Please include your school, timeline, and
              goals when reaching out.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-primary/10 bg-white">
        <div className="container flex flex-col gap-4 py-8 text-sm text-ink/60 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} Alex Morgan. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#about" className="hover:text-primary">
              About
            </Link>
            <Link href="#experience" className="hover:text-primary">
              Experience
            </Link>
            <Link href="#contact" className="hover:text-primary">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
