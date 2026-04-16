import { useNavigate } from 'react-router-dom';
import ThemeToggle from '../components/ThemeToggle';
import {
  MessageSquare,
  UserCheck,
  Map,
  Brain,
  FileSearch,
  Briefcase,
  ArrowRight,
  ChevronRight,
  Sparkles,
  Layers,
  Waves,
} from 'lucide-react';

/* ════════════════════════════════════════════
   Landing Page — CareerAI
   ════════════════════════════════════════════ */

export default function Landing() {
  const navigate = useNavigate();

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg-page)',
      fontFamily: "'DM Sans', system-ui, -apple-system, sans-serif",
      overflowX: 'hidden',
    }}>

      {/* ═══════ NAVBAR ═══════ */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: 'var(--landing-navbar-bg)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border)',
        padding: '0 32px',
      }}>
        <div style={{
          maxWidth: 1200, margin: '0 auto',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          height: 64,
        }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div style={{
              width: 34, height: 34, borderRadius: 9,
              background: 'var(--accent)', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white"
                strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <span style={{ fontSize: 17, fontWeight: 700, color: 'var(--text-primary)' }}>CareerAI</span>
          </div>

          {/* Nav links + buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <NavLink label="Features" onClick={() => scrollTo('features')} />
            <NavLink label="How It Works" onClick={() => scrollTo('how-it-works')} />
            <NavLink label="Philosophy" onClick={() => scrollTo('philosophy')} />
            <div style={{ width: 1, height: 20, background: 'var(--border)', margin: '0 8px' }} />
            <ThemeToggle />
            <button onClick={() => navigate('/login')} style={{
              padding: '8px 18px', borderRadius: 8,
              border: '1px solid var(--border)', background: 'transparent',
              color: 'var(--text-primary)', fontSize: 13, fontWeight: 600,
              cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
              transition: 'all 0.15s ease',
            }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--bg-hover)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
            >Log in</button>
            <button onClick={() => navigate('/login')} style={{
              padding: '8px 18px', borderRadius: 8,
              border: 'none', background: 'var(--accent)',
              color: '#FFFFFF', fontSize: 13, fontWeight: 600,
              cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
              transition: 'all 0.15s ease',
            }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--accent-hover)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--accent)'; }}
            >Get Started</button>
          </div>
        </div>
      </nav>

      {/* ═══════ HERO ═══════ */}
      <section style={{
        maxWidth: 1200, margin: '0 auto',
        padding: '80px 32px 60px',
        display: 'flex', alignItems: 'center', gap: 60,
        flexWrap: 'wrap',
      }}>
        {/* Left text */}
        <div style={{ flex: 1, minWidth: 340 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '5px 14px', borderRadius: 9999,
            background: 'var(--accent-light)', color: 'var(--accent-text)',
            fontSize: 12, fontWeight: 600, marginBottom: 20,
          }}>
            <Sparkles size={13} /> AI-Powered Career Guidance
          </div>

          <h1 style={{
            fontSize: 46, fontWeight: 800, color: 'var(--text-primary)',
            lineHeight: 1.15, letterSpacing: -1, marginBottom: 20,
          }}>
            Your career path starts with{' '}
            <span style={{
              background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>knowing yourself</span>
          </h1>

          <p style={{
            fontSize: 17, lineHeight: 1.7, color: 'var(--text-secondary)',
            maxWidth: 520, marginBottom: 32,
          }}>
            An AI mentor that understands you through conversation — then builds
            your personal roadmap, finds skill gaps, and matches you with the
            right opportunities.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 20 }}>
            <button onClick={() => navigate('/login')} style={{
              padding: '13px 28px', borderRadius: 10,
              border: 'none', background: 'var(--accent)',
              color: '#FFFFFF', fontSize: 15, fontWeight: 600,
              cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
              display: 'flex', alignItems: 'center', gap: 8,
              transition: 'all 0.2s ease',
              boxShadow: '0 4px 14px rgba(79,70,229,0.3)',
            }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--accent-hover)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--accent)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              Get Started Free <ArrowRight size={16} />
            </button>
            <button onClick={() => scrollTo('how-it-works')} style={{
              padding: '13px 28px', borderRadius: 10,
              border: '1.5px solid var(--border)', background: 'transparent',
              color: 'var(--text-primary)', fontSize: 15, fontWeight: 600,
              cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
              transition: 'all 0.2s ease',
            }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--bg-hover)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
            >
              See How It Works
            </button>
          </div>

          <p style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 500 }}>
            Free to use · No forms · Just a conversation
          </p>
        </div>

        {/* Right mockup */}
        <div style={{
          flex: 1, minWidth: 340, display: 'flex', justifyContent: 'center',
        }}>
          <div style={{
            borderRadius: 16,
            boxShadow: 'var(--shadow-lg)',
            overflow: 'hidden',
            border: '1px solid var(--border)',
            maxWidth: 500,
            width: '100%',
          }}>
            <img
              src="/chat-mockup.png"
              alt="CareerAI chat interface"
              style={{ width: '100%', display: 'block' }}
            />
          </div>
        </div>
      </section>

      {/* ═══════ HOW IT WORKS ═══════ */}
      <section id="how-it-works" style={{
        maxWidth: 1200, margin: '0 auto',
        padding: '80px 32px',
      }}>
        <SectionHeader
          badge="How It Works"
          title="Three steps to your personalized career plan"
          subtitle="No forms, no friction. Just a natural conversation that leads to a clear path forward."
        />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 24, marginTop: 48,
        }}>
          <StepCard
            number="01"
            icon={MessageSquare}
            title="Have a conversation"
            body="The AI asks questions naturally, learning your background, personality, and goals. No forms — ever. It feels like talking to a mentor who genuinely cares."
            gradient="linear-gradient(135deg, var(--accent-light), var(--accent-light))"
            accentColor="var(--accent)"
          />
          <StepCard
            number="02"
            icon={UserCheck}
            title="We build your profile"
            body="Skills, personality traits, learning style, motivation — all mapped silently in the background as you talk. Your profile grows smarter with every message."
            gradient="linear-gradient(135deg, var(--green-bg), var(--green-bg))"
            accentColor="var(--green-text)"
          />
          <StepCard
            number="03"
            icon={Map}
            title="Get your roadmap"
            body="A personalized career plan with skill gap analysis, curated resources, and real-time job recommendations — built uniquely for who you are."
            gradient="linear-gradient(135deg, var(--accent-light), var(--accent-light))"
            accentColor="var(--accent-text)"
          />
        </div>
      </section>

      {/* ═══════ FEATURES ═══════ */}
      <section id="features" style={{
        background: 'var(--landing-feature-bg)',
        borderTop: '1px solid var(--border-light)',
        borderBottom: '1px solid var(--border-light)',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '80px 32px' }}>
          <SectionHeader
            badge="Features"
            title="Everything you need, nothing you don't"
            subtitle="Powerful tools that work together to accelerate your career — all powered by AI."
          />

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 24, marginTop: 48,
          }}>
            <FeatureCard
              icon={Brain}
              title="AI Career Mentor"
              body="Conversational onboarding that feels human. The AI adapts to your communication style and builds deep understanding through dialogue, not data entry."
              color="var(--accent)"
              bg="var(--accent-light)"
            />
            <FeatureCard
              icon={FileSearch}
              title="Resume Analyzer"
              body="Upload your resume in PDF, DOCX, or TXT. Get an instant ATS compatibility score, structural analysis, content quality rating, and actionable improvement tips."
              color="var(--blue-text)"
              bg="var(--blue-bg)"
            />
            <FeatureCard
              icon={Briefcase}
              title="Smart Job Matching"
              body="Real-time job listings matched to your personality, skills, and career goals. Powered by live market data, filtered by what actually fits you."
              color="var(--green-text)"
              bg="var(--green-bg)"
            />
          </div>
        </div>
      </section>

      {/* ═══════ PHILOSOPHY ═══════ */}
      <section id="philosophy" style={{ background: 'var(--landing-philosophy-bg)' }}>
        <div style={{
          maxWidth: 800, margin: '0 auto',
          padding: '90px 32px',
          textAlign: 'center',
        }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '5px 14px', borderRadius: 9999,
            background: 'var(--accent-light)', color: 'var(--accent-text)',
            fontSize: 12, fontWeight: 600, marginBottom: 20,
          }}>
            <Waves size={13} /> Our Philosophy
          </div>

          <h2 style={{
            fontSize: 36, fontWeight: 800, color: 'var(--text-primary)',
            lineHeight: 1.2, letterSpacing: -0.5, marginBottom: 24,
          }}>
            Deep knowledge.{' '}
            <span style={{
              background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>Calm surface.</span>
          </h2>

          <p style={{
            fontSize: 16, lineHeight: 1.8, color: 'var(--text-secondary)',
            marginBottom: 32,
          }}>
            Think of the ocean. On the surface, it's calm and beautiful — easy to
            navigate. Underneath, there's an entire world of complexity. That's how
            CareerAI works.
          </p>

          <p style={{
            fontSize: 16, lineHeight: 1.8, color: 'var(--text-secondary)',
            marginBottom: 40,
          }}>
            While you simply have a conversation, the AI is tracking OCEAN personality
            traits, skill confidence levels, motivation type, and learning preferences —
            all from your natural dialogue. No assessments. No questionnaires.
            You just talk. We understand.
          </p>

          {/* Visual cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 14,
          }}>
            {[
              { label: 'Personality Traits', sub: 'OCEAN model' },
              { label: 'Skill Confidence', sub: 'Self-assessed depth' },
              { label: 'Motivation Type', sub: 'Intrinsic vs. extrinsic' },
              { label: 'Learning Style', sub: 'Visual, hands-on, reading' },
            ].map((item, i) => (
              <div key={i} style={{
                background: 'var(--bg-white)',
                backdropFilter: 'blur(8px)',
                border: '1px solid var(--border)',
                borderRadius: 12, padding: '18px 16px',
                textAlign: 'center',
              }}>
                <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--accent-text)', marginBottom: 4 }}>
                  {item.label}
                </p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ CTA ═══════ */}
      <section style={{
        maxWidth: 1200, margin: '0 auto',
        padding: '80px 32px',
        textAlign: 'center',
      }}>
        <h2 style={{
          fontSize: 32, fontWeight: 800, color: 'var(--text-primary)',
          marginBottom: 16, letterSpacing: -0.5,
        }}>
          Ready to discover your path?
        </h2>
        <p style={{
          fontSize: 16, color: 'var(--text-secondary)', maxWidth: 480,
          margin: '0 auto 32px', lineHeight: 1.7,
        }}>
          Start a free conversation with your AI career mentor.
          No sign-up forms — just insight.
        </p>
        <button onClick={() => navigate('/login')} style={{
          padding: '14px 36px', borderRadius: 10,
          border: 'none', background: 'var(--accent)',
          color: '#FFFFFF', fontSize: 16, fontWeight: 700,
          cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
          display: 'inline-flex', alignItems: 'center', gap: 8,
          transition: 'all 0.2s ease',
          boxShadow: '0 4px 14px rgba(79,70,229,0.3)',
        }}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--accent-hover)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--accent)'; e.currentTarget.style.transform = 'translateY(0)'; }}
        >
          Get Started Free <ChevronRight size={18} />
        </button>
      </section>

      {/* ═══════ FOOTER ═══════ */}
      <footer style={{
        borderTop: '1px solid var(--border)',
        background: 'var(--bg-white)',
      }}>
        <div style={{
          maxWidth: 1200, margin: '0 auto',
          padding: '40px 32px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: 20,
        }}>
          {/* Logo + tagline */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <div style={{
                width: 28, height: 28, borderRadius: 7,
                background: 'var(--accent)', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
              }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white"
                  strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>CareerAI</span>
            </div>
            <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              Built with AI · Career guidance reimagined
            </p>
          </div>

          {/* Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <FooterLink label="Home" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
            <FooterLink label="Features" onClick={() => scrollTo('features')} />
            <FooterLink label="How It Works" onClick={() => scrollTo('how-it-works')} />
            <FooterLink label="Login" onClick={() => navigate('/login')} />
          </div>
        </div>

        <div style={{
          borderTop: '1px solid var(--border-light)',
          padding: '16px 32px',
          textAlign: 'center',
        }}>
          <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            © 2026 CareerAI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}


/* ─── Reusable sub-components ─── */

function NavLink({ label, onClick }) {
  return (
    <button onClick={onClick} style={{
      padding: '8px 14px', borderRadius: 6,
      border: 'none', background: 'transparent',
      color: 'var(--text-secondary)', fontSize: 13, fontWeight: 500,
      cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
      transition: 'all 0.15s ease',
    }}
      onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.background = 'var(--bg-hover)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.background = 'transparent'; }}
    >
      {label}
    </button>
  );
}

function SectionHeader({ badge, title, subtitle }) {
  return (
    <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto' }}>
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        padding: '5px 14px', borderRadius: 9999,
        background: 'var(--accent-light)', color: 'var(--accent-text)',
        fontSize: 12, fontWeight: 600, marginBottom: 16,
      }}>
        <Layers size={12} /> {badge}
      </div>
      <h2 style={{
        fontSize: 34, fontWeight: 800, color: 'var(--text-primary)',
        lineHeight: 1.2, letterSpacing: -0.5, marginBottom: 14,
      }}>
        {title}
      </h2>
      <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--text-secondary)' }}>
        {subtitle}
      </p>
    </div>
  );
}

function StepCard({ number, icon: Icon, title, body, gradient, accentColor }) {
  return (
    <div style={{
      background: 'var(--bg-white)',
      border: '1px solid var(--landing-card-border)',
      borderRadius: 14,
      padding: 28,
      transition: 'all 0.2s ease',
      cursor: 'default',
      position: 'relative',
      overflow: 'hidden',
    }}
      onMouseEnter={(e) => { e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; }}
    >
      {/* Step number */}
      <span style={{
        position: 'absolute', top: 16, right: 20,
        fontSize: 48, fontWeight: 800,
        color: 'var(--landing-step-number)', lineHeight: 1,
      }}>
        {number}
      </span>

      <div style={{
        width: 44, height: 44, borderRadius: 11,
        background: gradient, display: 'flex',
        alignItems: 'center', justifyContent: 'center',
        marginBottom: 18,
      }}>
        <Icon size={20} color={accentColor} strokeWidth={2} />
      </div>

      <h3 style={{
        fontSize: 17, fontWeight: 700, color: 'var(--text-primary)',
        marginBottom: 8,
      }}>
        {title}
      </h3>
      <p style={{ fontSize: 14, lineHeight: 1.7, color: 'var(--text-secondary)' }}>
        {body}
      </p>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, body, color, bg }) {
  return (
    <div style={{
      background: 'var(--bg-white)',
      border: '1px solid var(--landing-card-border)',
      borderRadius: 14,
      padding: 28,
      transition: 'all 0.2s ease',
    }}
      onMouseEnter={(e) => { e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; }}
    >
      <div style={{
        width: 44, height: 44, borderRadius: 11,
        background: bg, display: 'flex',
        alignItems: 'center', justifyContent: 'center',
        marginBottom: 18,
      }}>
        <Icon size={20} color={color} strokeWidth={2} />
      </div>

      <h3 style={{
        fontSize: 17, fontWeight: 700, color: 'var(--text-primary)',
        marginBottom: 8,
      }}>
        {title}
      </h3>
      <p style={{ fontSize: 14, lineHeight: 1.7, color: 'var(--text-secondary)' }}>
        {body}
      </p>
    </div>
  );
}

function FooterLink({ label, onClick }) {
  return (
    <button onClick={onClick} style={{
      background: 'none', border: 'none', padding: 0,
      color: 'var(--text-secondary)', fontSize: 13, fontWeight: 500,
      cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
      transition: 'color 0.15s ease',
    }}
      onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--accent-text)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; }}
    >
      {label}
    </button>
  );
}
