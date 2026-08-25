/**
 * Circuit Atelier style reminder: present Raghul through a vertical signal path—editorial asymmetry,
 * midnight technical texture, warm-paper chapters, Signal Blue #2F6BFF, and purposeful tactile motion.
 */
import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  Braces,
  BriefcaseBusiness,
  ChevronRight,
  ClipboardCheck,
  Cpu,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { toast } from "sonner";

const portraitUrl = "/manus-storage/raghul-professional-portrait_9d2bec71.png";
const logoUrl = "/manus-storage/raghul-ra-mark_95b7c24d.png";
const heroUrl = "/manus-storage/raghul-circuit-hero_96b7c06a.png";

const navItems = [
  { id: "profile", label: "Profile" },
  { id: "capabilities", label: "Capabilities" },
  { id: "path", label: "Path" },
  { id: "recognition", label: "Recognition" },
];

const skills = [
  ["01", "Basic PCB Design", "Translating circuit concepts into clear board-level layouts."],
  ["02", "Embedded Systems", "Exploring microcontroller programming and practical electronics."],
  ["03", "CAD & Documentation", "Organising ideas, sketches, and technical details with care."],
  ["04", "Team Coordination", "Contributing with consistency, ownership, and a learning mindset."],
];

const education = [
  {
    years: "2026 — 2029",
    institution: "MSEC",
    program: "B.E. Electronics & Communication Engineering",
    note: "Currently pursuing",
  },
  {
    years: "2022 — 2025",
    institution: "Sakthi Polytechnic College",
    program: "Diploma in Electrical & Electronics Engineering",
    note: "Overall percentage through 5th semester: 73%",
  },
  {
    years: "2021 — 2022",
    institution: "Sri Vidya Mandir Matriculation School",
    program: "10th Grade",
    note: "Percentage: 64.8%",
  },
];

const achievements = [
  "Young Innovator Award in a paper presentation event on Renewable Energy Day at SSM College of Engineering.",
  "First position in a paper presentation event on Renewable Energy Day at SSM College of Engineering.",
  "Completed the Data Entry Operator course organised by State Project Coordination Unit (NOTE).",
  "Participated in a two-day Entrepreneurship workshop on Industry 4.0, Innovation & Start-up Tamil Nadu.",
];

const memberships = ["BIS Club Member — Bureau of Indian Standards", "Rotaract Club Member — 2022–2023", "EDC Club Member — 2023–2025"];

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Home() {
  const [activeSection, setActiveSection] = useState("profile");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-32% 0px -58% 0px", threshold: 0.01 },
    );

    navItems.forEach(({ id }) => {
      const target = document.getElementById(id);
      if (target) observer.observe(target);
    });
    return () => observer.disconnect();
  }, []);

  const handleEmailCopy = async () => {
    try {
      await navigator.clipboard.writeText("spcaeeraghul@gmail.com");
      toast.success("Email address copied");
    } catch {
      toast.message("Email: spcaeeraghul@gmail.com");
    }
  };

  return (
    <div className="site-shell min-h-screen">
      <div className="content-layer">
        <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#091523]/78 backdrop-blur-xl">
          <div className="mx-auto flex h-[4.75rem] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
            <button onClick={() => scrollToSection("top")} className="group flex items-center gap-3 text-left" aria-label="Back to top">
              <span className="brand-mark" aria-hidden="true"><img src={logoUrl} alt="" /><i /></span>
              <span className="font-display text-base font-medium tracking-[-0.05em] text-white">Raghul A</span>
            </button>

            <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`nav-link ${activeSection === item.id ? "is-active" : ""}`}
                >
                  {item.label}
                </button>
              ))}
              <a href="mailto:spcaeeraghul@gmail.com" className="ml-1 inline-flex items-center gap-2 rounded-full bg-[#2f6bff] px-4 py-2 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-white transition duration-200 hover:bg-[#2459db] active:scale-[0.97]">
                Contact <ArrowUpRight size={14} />
              </a>
            </nav>

            <button onClick={() => setMenuOpen((value) => !value)} className="rounded-full border border-white/15 p-2.5 text-white lg:hidden" aria-label="Toggle menu" aria-expanded={menuOpen}>
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
          {menuOpen && (
            <div className="border-t border-white/10 bg-[#0d1b2b] px-5 py-5 lg:hidden">
              <nav className="mx-auto flex max-w-[1440px] flex-col items-start gap-4 sm:px-3" aria-label="Mobile navigation">
                {navItems.map((item) => (
                  <button key={item.id} onClick={() => { scrollToSection(item.id); setMenuOpen(false); }} className="nav-link text-left">
                    {item.label}
                  </button>
                ))}
                <a href="mailto:spcaeeraghul@gmail.com" className="nav-link">Contact</a>
              </nav>
            </div>
          )}
        </header>

        <main id="top">
          <section className="relative min-h-[790px] overflow-hidden px-5 pb-16 pt-32 sm:px-8 lg:min-h-[840px] lg:px-12 lg:pt-40">
            <img src={heroUrl} alt="Abstract electronic circuit visual" className="absolute inset-0 h-full w-full object-cover object-center opacity-25 mix-blend-screen" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,#091523_0%,rgba(9,21,35,0.88)_42%,rgba(9,21,35,0.24)_100%)]" />
            <div className="signal-line left-[8.2%] top-28 hidden h-[72%] lg:block" />
            <div className="signal-node left-[calc(8.2%-5px)] top-[31%] hidden lg:block" />
            <div className="signal-node left-[calc(8.2%-5px)] top-[73%] hidden lg:block" />

            <div className="relative mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-[1.08fr_0.82fr] lg:gap-14">
              <div className="max-w-3xl lg:pl-14">
                <p className="label reveal">ECE / 2026–2029</p>
                <h1 className="display-heading reveal reveal-delay-1 mt-7 max-w-3xl text-[clamp(3.8rem,8.1vw,7.6rem)] leading-[0.81] text-white">
                  Engineering
                  <span className="block text-[#8fd6f1]">curiosity</span>
                  into reliable systems.
                </h1>
                <p className="reveal reveal-delay-2 mt-8 max-w-xl text-base leading-8 text-[#b8c9d8] sm:text-lg">
                  I’m <strong className="font-semibold text-white">Raghul A</strong>—an Electronics and Communication Engineering student building a foundation in embedded systems, PCB design, and practical problem-solving.
                </p>
                <div className="reveal reveal-delay-3 mt-10 flex flex-wrap items-center gap-4">
                  <button onClick={() => scrollToSection("profile")} className="inline-flex items-center gap-3 rounded-full bg-[#2f6bff] px-5 py-3.5 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-white shadow-[0_12px_30px_rgba(47,107,255,0.25)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#3c75ff] active:scale-[0.97]">
                    Explore my path <ArrowDownRight size={16} />
                  </button>
                  <button onClick={handleEmailCopy} className="inline-flex items-center gap-2 px-2 py-3 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#c8d6e2] transition hover:text-white active:scale-[0.97]">
                    <Mail size={15} /> Copy email
                  </button>
                </div>
                <div className="reveal reveal-delay-3 mt-14 flex items-center gap-7 border-t border-white/15 pt-5 font-mono text-[0.64rem] uppercase tracking-[0.12em] text-[#87a0b5]">
                  <span>Based in Bhavani, Erode</span>
                  <span className="h-1 w-1 rounded-full bg-[#2f6bff]" />
                  <span>Open to learn & contribute</span>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-[410px] lg:mr-0 lg:max-w-[435px]">
                <div className="hero-portrait-frame reveal reveal-delay-2">
                  <div className="portrait-clip">
                    <img src={portraitUrl} alt="Raghul A" />
                    <div className="absolute bottom-5 left-5 z-10 flex items-center gap-2 rounded-full border border-white/15 bg-[#091523]/70 px-3 py-2 backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#8fd6f1] shadow-[0_0_10px_#8fd6f1]" />
                      <span className="font-mono text-[0.6rem] uppercase tracking-[0.13em] text-white">Student / Builder</span>
                    </div>
                  </div>
                </div>
                <div className="hero-thumb absolute -bottom-4 -left-9 hidden h-24 w-36 rotate-[-5deg] p-1.5 sm:block">
                  <img src={heroUrl} alt="Circuit details" />
                </div>
                <div className="absolute -right-4 top-1/3 hidden -rotate-90 font-mono text-[0.61rem] uppercase tracking-[0.22em] text-[#9eb2c5] sm:block">Signal / 01</div>
              </div>
            </div>
          </section>

          <section id="profile" className="paper-section scroll-mt-20 px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
            <div className="section-signal section-signal-dark hidden lg:block" aria-hidden="true"><i /><i /><i /></div>
            <div className="relative mx-auto grid max-w-[1280px] gap-16 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
              <div>
                <p className="label">01 / Profile</p>
                <h2 className="section-heading mt-6 max-w-sm">Focused on what connects.</h2>
              </div>
              <div className="max-w-3xl">
                <p className="font-display text-2xl font-medium leading-[1.32] tracking-[-0.04em] text-[#183047] sm:text-3xl">
                  I am an enthusiast of electronics design, embedded systems, and problem-solving—eager to turn academic learning into dependable real-world work.
                </p>
                <div className="mt-10 grid gap-5 border-t border-[#183047]/15 pt-7 sm:grid-cols-3">
                  <div><span className="label">Focus</span><p className="mt-3 text-sm font-semibold text-[#183047]">Electronics Design</p></div>
                  <div><span className="label">Practice</span><p className="mt-3 text-sm font-semibold text-[#183047]">Embedded Systems</p></div>
                  <div><span className="label">Approach</span><p className="mt-3 text-sm font-semibold text-[#183047]">Curious & Consistent</p></div>
                </div>
              </div>
            </div>
          </section>

          <section id="capabilities" className="paper-field scroll-mt-20 px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
            <div className="section-signal section-signal-dark hidden lg:block" aria-hidden="true"><i /><i /><i /></div>
            <div className="mx-auto max-w-[1280px]">
              <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
                <div><p className="label !text-[#47637a]">02 / Capabilities</p><h2 className="section-heading mt-6 text-[#102034]">Tools for the work ahead.</h2></div>
                <p className="max-w-xl text-base leading-7 text-[#4a6377]">A practical skill set shaped by coursework, club activities, workshops, and the habit of learning through doing.</p>
              </div>
              <div className="capability-matrix mt-14">
                {skills.map(([number, title, description], index) => {
                  const Icon = [Cpu, Braces, ClipboardCheck, BriefcaseBusiness][index];
                  return (
                    <article key={title} className="instrument-panel technical-card min-h-56 p-7 sm:p-8">
                      <div className="flex items-start justify-between"><span className="font-mono text-xs tracking-[0.15em] text-[#2f6bff]">MODULE / {number}</span><Icon size={22} strokeWidth={1.5} className="text-[#47637a]" /></div>
                      <span className="calibration-mark" aria-hidden="true" />
                      <h3 className="mt-12 font-display text-2xl font-medium tracking-[-0.05em] text-[#102034]">{title}</h3>
                      <p className="mt-3 max-w-sm text-sm leading-6 text-[#526c81]">{description}</p>
                    </article>
                  );
                })}
              </div>
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-[#183047]/15 pt-6 font-mono text-[0.67rem] uppercase tracking-[0.12em] text-[#526c81]">
                <span>MS Excel</span><span>Time Management</span><span>Leadership</span><span>Work Ethics</span><span>Tamil / English</span>
              </div>
            </div>
          </section>

          <section id="path" className="relative scroll-mt-20 bg-[#091523] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32">
            <div className="section-signal hidden lg:block" aria-hidden="true"><i /><i /><i /></div>
            <div className="mx-auto grid max-w-[1280px] gap-14 lg:grid-cols-[0.76fr_1.24fr] lg:gap-24">
              <div><p className="label">03 / Education path</p><h2 className="display-heading mt-6 max-w-sm text-[clamp(3.2rem,5vw,5rem)] leading-[0.9]">A foundation built step by step.</h2><p className="mt-7 max-w-sm leading-7 text-[#9eb2c5]">From a diploma in electrical and electronics engineering to a bachelor’s program in ECE, each stage adds another layer of practical understanding.</p></div>
              <div className="timeline-rail space-y-12 pl-8 pt-1 sm:pl-11">
                {education.map((item) => (
                  <article className="timeline-item relative" key={item.institution}>
                    <p className="font-mono text-[0.67rem] uppercase tracking-[0.14em] text-[#8fd6f1]">{item.years}</p>
                    <h3 className="mt-3 font-display text-2xl font-medium tracking-[-0.04em]">{item.institution}</h3>
                    <p className="mt-1 text-base text-[#c4d1dc]">{item.program}</p>
                    <p className="mt-3 text-sm text-[#91a7b9]">{item.note}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="recognition" className="relative scroll-mt-20 bg-[#102338] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
            <div className="section-signal hidden lg:block" aria-hidden="true"><i /><i /><i /></div>
            <div className="mx-auto max-w-[1280px]">
              <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-end"><div><p className="label">04 / Recognition & involvement</p><h2 className="display-heading mt-6 text-[clamp(3rem,5vw,4.7rem)] leading-[0.9]">Learning in public.</h2></div><Award className="mb-1 text-[#8fd6f1]" size={36} strokeWidth={1.25} /></div>
              <div className="mt-14 grid gap-x-14 lg:grid-cols-2">
                <div>
                  {achievements.map((achievement, index) => (
                    <article className="achievement-card flex gap-5 py-6" key={achievement}>
                      <span className="pt-1 font-mono text-[0.67rem] text-[#2f6bff]">0{index + 1}</span><p className="max-w-xl text-[0.95rem] leading-7 text-[#d1dde7]">{achievement}</p>
                    </article>
                  ))}
                </div>
                <aside className="mt-10 border-l border-[#8fd6f1]/25 pl-7 lg:mt-0">
                  <p className="font-mono text-[0.67rem] uppercase tracking-[0.14em] text-[#8fd6f1]">Community & training</p>
                  <p className="mt-5 font-display text-2xl leading-tight tracking-[-0.04em] text-white">Experience grows when it is shared.</p>
                  <ul className="mt-7 space-y-4 text-sm leading-6 text-[#b9c9d7]">{memberships.map((membership) => <li key={membership} className="flex gap-3"><ChevronRight size={16} className="mt-1 shrink-0 text-[#2f6bff]" />{membership}</li>)}</ul>
                  <div className="mt-9 border-t border-white/15 pt-6"><p className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-[#8fa6b8]">Internship training</p><p className="mt-2 text-sm leading-6 text-[#cbd7e1]">Sree Saai And Co Deutz Fahr Company, Bhavani · 15 days</p></div>
                </aside>
              </div>
            </div>
          </section>

          <section id="contact" className="paper-field relative scroll-mt-20 px-5 py-20 text-[#102034] sm:px-8 lg:px-12 lg:py-28">
            <div className="section-signal section-signal-dark hidden lg:block" aria-hidden="true"><i /><i /><i /></div>
            <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[0.87fr_1.13fr] lg:gap-24">
              <div><p className="label">05 / Contact</p><h2 className="section-heading mt-6 max-w-lg">Let’s make a useful connection.</h2><p className="mt-7 max-w-md leading-7 text-[#526c81]">I’m currently pursuing my ECE degree and welcome opportunities to learn, collaborate, and contribute to thoughtful engineering work.</p></div>
              <div className="border-t border-[#183047]/15">
                <a href="mailto:spcaeeraghul@gmail.com" className="contact-link !text-[#102034]"><span className="flex items-center gap-3 text-sm"><Mail size={17} className="text-[#2f6bff]" />spcaeeraghul@gmail.com</span><ArrowUpRight size={18} /></a>
                <a href="tel:+919025290127" className="contact-link !text-[#102034]"><span className="flex items-center gap-3 text-sm"><Phone size={17} className="text-[#2f6bff]" />+91 90252 90127</span><ArrowUpRight size={18} /></a>
                <div className="contact-link !text-[#102034]"><span className="flex items-center gap-3 text-sm"><MapPin size={17} className="text-[#2f6bff]" />Bhavani, Erode, Tamil Nadu</span></div>
                <button onClick={() => toast.message("A downloadable resume can be added once you share the PDF.")} className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#183047]/20 px-5 py-3 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#183047] transition hover:border-[#2f6bff] hover:text-[#2f6bff] active:scale-[0.97]"><Download size={15} /> Resume PDF on request</button>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-white/10 bg-[#091523] px-5 py-7 sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-[1280px] flex-col gap-4 font-mono text-[0.62rem] uppercase tracking-[0.13em] text-[#829aad] sm:flex-row sm:items-center sm:justify-between"><span>© 2026 Raghul A</span><span>Crafted with curiosity / Signal active</span><button onClick={() => scrollToSection("top")} className="text-left transition hover:text-white sm:text-right">Back to top ↑</button></div>
        </footer>
      </div>
    </div>
  );
}
