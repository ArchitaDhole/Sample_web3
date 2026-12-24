
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  Command,
  Layers3,
  Menu,
  MessageSquare,
  MousePointer2,
  Play,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
  BarChart3,
  Users,
  CalendarDays,
  Bell,
  Search,
  Settings2,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";
import "./App.css";

const features = [
  {
    icon: Layers3,
    title: "Everything in one place",
    description:
      "Bring projects, tasks, conversations and documents together in one beautifully organized workspace.",
    color: "purple",
  },
  {
    icon: Zap,
    title: "Automate the boring stuff",
    description:
      "Create smart workflows that handle repetitive tasks so your team can focus on meaningful work.",
    color: "orange",
  },
  {
    icon: BarChart3,
    title: "Know what's happening",
    description:
      "Turn everyday activity into actionable insights with real-time progress tracking and reports.",
    color: "blue",
  },
  {
    icon: Users,
    title: "Work better together",
    description:
      "Keep everyone aligned with shared spaces, team discussions and clear project ownership.",
    color: "pink",
  },
  {
    icon: ShieldCheck,
    title: "Your work stays protected",
    description:
      "Manage team permissions and keep your workspace organized with security-focused controls.",
    color: "green",
  },
  {
    icon: Sparkles,
    title: "Made for your workflow",
    description:
      "Customize your workspace to fit the way your team thinks, plans and gets things done.",
    color: "yellow",
  },
];

const plans = [
  {
    name: "Starter",
    description: "For individuals getting organized.",
    monthly: 0,
    yearly: 0,
    users: "Up to 2 members",
    features: [
      "3 active projects",
      "Basic task management",
      "Simple project dashboard",
      "Community support",
    ],
    button: "Get started free",
    popular: false,
  },
  {
    name: "Pro",
    description: "For teams ready to do more.",
    monthly: 19,
    yearly: 15,
    users: "Up to 10 members",
    features: [
      "Unlimited projects",
      "Advanced workflow automation",
      "Analytics and reports",
      "Team collaboration tools",
      "Priority support",
    ],
    button: "Start free trial",
    popular: true,
  },
  {
    name: "Business",
    description: "For growing teams and companies.",
    monthly: 49,
    yearly: 39,
    users: "Unlimited members",
    features: [
      "Everything in Pro",
      "Advanced permissions",
      "Custom team workspaces",
      "Dedicated account manager",
      "Enhanced reporting",
    ],
    button: "Contact sales",
    popular: false,
  },
];

const faqs = [
  {
    question: "What is FlowSync?",
    answer:
      "FlowSync is a fictional productivity platform concept designed to bring project planning, team collaboration and workflow management together in one workspace.",
  },
  {
    question: "Can I try FlowSync for free?",
    answer:
      "The Starter plan is presented as a free option, while the Pro plan includes a sample free-trial offer. These are demo pricing details for this website concept.",
  },
  {
    question: "Can I invite my entire team?",
    answer:
      "Yes! The demo pricing section includes plans for individuals, small teams and larger organizations.",
  },
  {
    question: "Does FlowSync integrate with other tools?",
    answer:
      "The product concept is designed around integrations. In a real SaaS product, integrations would need to be developed and connected to the relevant services.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Security is represented as a product feature in this demo. Actual data protection, authentication and security infrastructure would need to be implemented before launching a real product.",
  },
];

const projects = [
  { name: "Website redesign", team: "Design team", progress: 78, color: "purple" },
  { name: "Mobile application", team: "Product team", progress: 56, color: "blue" },
  { name: "Marketing launch", team: "Growth team", progress: 91, color: "orange" },
];

function DashboardPreview() {
  return (
    <div className="dashboard-window">
      <div className="dashboard-topbar">
        <div className="dashboard-brand">
          <span className="mini-logo"><Command size={15} /></span>
          <span>FlowSync</span>
        </div>
        <div className="dashboard-top-actions">
          <Search size={15} />
          <Bell size={15} />
          <div className="avatar">A</div>
        </div>
      </div>

      <div className="dashboard-layout">
        <aside className="dashboard-sidebar">
          <div className="sidebar-active"><BarChart3 size={14} /> Overview</div>
          <div><Layers3 size={14} /> Projects</div>
          <div><CalendarDays size={14} /> My tasks</div>
          <div><MessageSquare size={14} /> Messages</div>
          <div><Settings2 size={14} /> Settings</div>
          <div className="sidebar-bottom"><CircleHelp size={14} /> Help center</div>
        </aside>

        <div className="dashboard-main">
          <div className="dashboard-heading">
            <div>
              <span className="dashboard-greeting">MONDAY, DECEMBER 21</span>
              <h3>Good morning, Alex <span>✦</span></h3>
              <p>Here's what's happening with your team.</p>
            </div>
            <button className="dashboard-add">+ New project</button>
          </div>

          <div className="stats-row">
            <div className="stat-card">
              <span>Active projects</span>
              <strong>12</strong>
              <small className="stat-up"><TrendingUp size={11} /> +3 this month</small>
            </div>
            <div className="stat-card">
              <span>Tasks completed</span>
              <strong>86<span className="stat-percent">%</span></strong>
              <small className="stat-up"><TrendingUp size={11} /> +12% this week</small>
            </div>
            <div className="stat-card">
              <span>Team members</span>
              <strong>24</strong>
              <small>Across 4 departments</small>
            </div>
          </div>

          <div className="project-panel">
            <div className="project-panel-heading">
              <h4>Project progress</h4>
              <span>This month <ChevronDown size={12} /></span>
            </div>
            {projects.map((project) => (
              <div className="project-line" key={project.name}>
                <div className={`project-icon ${project.color}`}><Layers3 size={14} /></div>
                <div className="project-info">
                  <div className="project-name-row">
                    <strong>{project.name}</strong>
                    <span>{project.progress}%</span>
                  </div>
                  <div className="progress-track">
                    <div className={`progress-fill ${project.color}`} style={{ width: `${project.progress}%` }} />
                  </div>
                  <small>{project.team}</small>
                </div>
              </div>
            ))}
          </div>

          <div className="dashboard-bottom">
            <div className="activity-card">
              <span className="activity-check"><Check size={11} /></span>
              <div><strong>Design review completed</strong><small>Sarah · 12 minutes ago</small></div>
            </div>
            <div className="activity-card">
              <span className="activity-check purple"><MessageSquare size={11} /></span>
              <div><strong>New team comment</strong><small>Michael · 28 minutes ago</small></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [yearly, setYearly] = useState(true);
  const [openFaq, setOpenFaq] = useState(0);
  const [mobileMenu, setMobileMenu] = useState(false);

  const closeMenu = () => setMobileMenu(false);

  return (
    <div className="app">
      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-icon"><Command size={21} /></span>
          FlowSync
        </a>

        <nav className={mobileMenu ? "nav-links open" : "nav-links"}>
          <a href="#features" onClick={closeMenu}>Features</a>
          <a href="#how-it-works" onClick={closeMenu}>How it works</a>
          <a href="#pricing" onClick={closeMenu}>Pricing</a>
          <a href="#faq" onClick={closeMenu}>FAQ</a>
          <div className="mobile-nav-cta">
            <a href="#pricing" className="nav-cta" onClick={closeMenu}>Get started <ArrowRight size={15} /></a>
          </div>
        </nav>

        <div className="nav-actions">
          <a href="#pricing" className="nav-login">Log in</a>
          <a href="#pricing" className="nav-cta">Get started <ArrowRight size={15} /></a>
        </div>

        <button className="mobile-menu-btn" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu">
          {mobileMenu ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-glow glow-one" />
          <div className="hero-glow glow-two" />

          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="announcement">
              <span className="announcement-dot" />
              Meet your team's new favorite workspace
              <ArrowUpRight size={14} />
            </div>

            <h1>
              Work smarter.
              <br />
              <span>Flow together.</span>
            </h1>

            <p className="hero-description">
              Your projects, people and plans — finally in sync.
              FlowSync brings your entire team's workflow together
              so you can spend less time managing and more time making.
            </p>

            <div className="hero-buttons">
              <a href="#pricing" className="button-primary">Start for free <ArrowRight size={17} /></a>
              <a href="#how-it-works" className="button-secondary"><Play size={15} /> See how it works</a>
            </div>

            <div className="hero-trust">
              <div className="avatar-stack">
                <span className="trust-avatar avatar-one">J</span>
                <span className="trust-avatar avatar-two">M</span>
                <span className="trust-avatar avatar-three">S</span>
                <span className="trust-avatar avatar-four">R</span>
              </div>
              <div>
                <div className="trust-stars">★★★★★</div>
                <span>Built for teams that get things done</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="hero-dashboard"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="dashboard-decoration decoration-top">
              <Sparkles size={15} /> Your team's productivity, at a glance
            </div>
            <DashboardPreview />
            <div className="floating-card floating-task">
              <span className="floating-task-icon"><CheckCircle2 size={17} /></span>
              <div><strong>Task completed!</strong><small>You're on a roll today ✨</small></div>
            </div>
            <div className="floating-card floating-growth">
              <span className="growth-label">Team productivity</span>
              <strong>+24.8%</strong>
              <small><TrendingUp size={12} /> Looking great this week</small>
            </div>
          </motion.div>
        </section>

        <section className="trusted-section">
          <p>THE WORKSPACE FOR TEAMS THAT THINK BIG</p>
          <div className="trusted-logos">
            <span><Layers3 size={17} /> orbit</span>
            <span><Zap size={17} /> vertex</span>
            <span><Command size={17} /> northstar</span>
            <span><Sparkles size={17} /> lucid</span>
            <span><BarChart3 size={17} /> metric</span>
          </div>
        </section>

        <section className="features-section section" id="features">
          <div className="section-heading">
            <span className="eyebrow"><Sparkles size={14} /> LESS CHAOS, MORE CLARITY</span>
            <h2>Everything your team needs.<br /><span>Nothing it doesn't.</span></h2>
            <p>All the tools you need to move work forward, without the clutter slowing you down.</p>
          </div>

          <div className="features-grid">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.article
                  className="feature-card"
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.07 }}
                >
                  <div className={`feature-icon ${feature.color}`}><Icon size={21} /></div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                  <a href="#pricing">Explore feature <ArrowUpRight size={14} /></a>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section className="workflow-section section" id="how-it-works">
          <div className="workflow-copy">
            <span className="eyebrow"><MousePointer2 size={14} /> BUILT FOR YOUR FLOW</span>
            <h2>From scattered tasks<br />to <span>one clear direction.</span></h2>
            <p>
              Give your team the clarity to move confidently.
              FlowSync makes it easy to see what's next, who's doing what,
              and how every little task adds up to the big picture.
            </p>
            <div className="workflow-list">
              <div><span><Check size={14} /></span><p><strong>Plan with purpose</strong><small>Set clear goals and keep every project on track.</small></p></div>
              <div><span><Check size={14} /></span><p><strong>Collaborate naturally</strong><small>Keep conversations and work connected.</small></p></div>
              <div><span><Check size={14} /></span><p><strong>Make progress visible</strong><small>See wins, spot blockers and celebrate momentum.</small></p></div>
            </div>
            <a href="#pricing" className="text-link">Discover your workflow <ArrowRight size={16} /></a>
          </div>

          <div className="workflow-visual">
            <div className="workflow-orbit orbit-large" />
            <div className="workflow-orbit orbit-small" />
            <div className="workflow-center"><Command size={37} /></div>
            <div className="workflow-node node-one"><Layers3 size={20} /><span>Projects</span></div>
            <div className="workflow-node node-two"><Users size={20} /><span>People</span></div>
            <div className="workflow-node node-three"><Zap size={20} /><span>Automations</span></div>
            <div className="workflow-node node-four"><BarChart3 size={20} /><span>Insights</span></div>
            <div className="workflow-visual-label">Your whole team, in sync.</div>
          </div>
        </section>

        <section className="pricing-section section" id="pricing">
          <div className="section-heading">
            <span className="eyebrow"><Zap size={14} /> SIMPLE, TRANSPARENT PRICING</span>
            <h2>Big things start<br /><span>with the right plan.</span></h2>
            <p>Start free. Find your flow. Upgrade when you're ready.</p>
            <div className="billing-toggle">
              <button className={!yearly ? "selected" : ""} onClick={() => setYearly(false)}>Monthly</button>
              <button className={yearly ? "selected" : ""} onClick={() => setYearly(true)}>Yearly <span>Save 20%</span></button>
            </div>
          </div>

          <div className="pricing-grid">
            {plans.map((plan) => (
              <article className={`price-card ${plan.popular ? "popular" : ""}`} key={plan.name}>
                {plan.popular && <div className="popular-tag"><Sparkles size={12} /> MOST POPULAR</div>}
                <h3>{plan.name}</h3>
                <p className="plan-description">{plan.description}</p>
                <div className="price">
                  <strong>${yearly ? plan.yearly : plan.monthly}</strong>
                  <span>{plan.monthly === 0 ? " forever" : "/ user / month"}</span>
                </div>
                <p className="plan-users"><Users size={14} /> {plan.users}</p>
                <a href="#get-started" className={plan.popular ? "plan-button plan-button-primary" : "plan-button"}>
                  {plan.button} <ArrowRight size={15} />
                </a>
                <div className="plan-divider" />
                <span className="plan-includes">What's included</span>
                <ul>
                  {plan.features.map((item) => <li key={item}><Check size={15} /> {item}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <p className="pricing-note">Demo pricing for a fictional SaaS product. No real subscriptions are available.</p>
        </section>

        <section className="testimonial-section">
          <div className="testimonial-stars">★★★★★</div>
          <blockquote>
            “FlowSync is what happens when you stop trying to manage work
            and start making work feel effortless.”
          </blockquote>
          <div className="testimonial-author">
            <div className="testimonial-avatar">JD</div>
            <div><strong>Jordan Davis</strong><span>Product Lead · Sample testimonial</span></div>
          </div>
        </section>

        <section className="faq-section section" id="faq">
          <div className="faq-heading">
            <span className="eyebrow"><CircleHelp size={14} /> GOT QUESTIONS?</span>
            <h2>Good questions.<br /><span>Clear answers.</span></h2>
            <p>Everything you need to know before finding your flow.</p>
          </div>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div className={`faq-item ${openFaq === index ? "active" : ""}`} key={faq.question}>
                <button onClick={() => setOpenFaq(openFaq === index ? -1 : index)}>
                  {faq.question}
                  <span className="faq-chevron"><ChevronDown size={18} /></span>
                </button>
                {openFaq === index && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{faq.answer}</motion.p>}
              </div>
            ))}
          </div>
        </section>

        <section className="final-cta" id="get-started">
          <div className="cta-glow" />
          <div className="cta-content">
            <span className="eyebrow"><Sparkles size={14} /> YOUR NEXT CHAPTER STARTS HERE</span>
            <h2>Ready to find<br /><span>your team's flow?</span></h2>
            <p>Less busywork. More breakthroughs. Let's make work work better.</p>
            <a href="#pricing" className="button-primary">Get started for free <ArrowRight size={17} /></a>
            <small>No credit card required · Demo product concept</small>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="brand">
          <span className="brand-icon"><Command size={21} /></span>
          FlowSync
        </a>
        <p>Make work flow. © 2026 FlowSync concept.</p>
        <div className="footer-links">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
          <a href="#home">Back to top <ArrowUpRight size={13} /></a>
        </div>
      </footer>
    </div>
  );
}

export default App;
