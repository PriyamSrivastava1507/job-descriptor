import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import LiquidEther from '../components/LiquidEther';
const reviews = [
    { name: 'Sarah J.', role: 'Computer Science Graduate', text: 'SkillSync helped me land my dream job in weeks! The AI-matching is incredibly accurate.' },
    { name: 'Rahul M.', role: 'Full Stack Developer', text: 'The skill gap analysis showed me exactly what to learn. Got placed at a top startup!' },
    { name: 'Priya K.', role: 'Data Science Intern', text: 'I love the opportunity tracker. Keeping track of applications has never been this easy.' },
    { name: 'Alex T.', role: 'UI/UX Designer', text: 'The personalized recommendations are spot on. Found roles I never would have discovered.' },
    { name: 'Neha S.', role: 'HR Manager, TechCorp', text: 'As a recruiter, the talent pipeline features save me hours every week. Highly recommend.' },
    { name: 'James L.', role: 'Backend Developer', text: 'The readiness score motivated me to upskill. Went from 40% to 85% match in a month!' },
    { name: 'Tim C.', role: 'Senior Software Engineer', text: 'SkillSync helped me land my dream remote developer job in just a few weeks.' },
    { name: 'Sarah M.', role: 'Lead UX Designer', text: 'Thanks to SkillSync, I found a perfect remote tech role that matches my skills and lifestyle.' },
];

const avatarColors = [
    'linear-gradient(135deg, #3B82F6, #6366F1)',
    'linear-gradient(135deg, #22C55E, #14B8A6)',
    'linear-gradient(135deg, #F59E0B, #EF4444)',
    'linear-gradient(135deg, #8B5CF6, #EC4899)',
    'linear-gradient(135deg, #06B6D4, #3B82F6)',
    'linear-gradient(135deg, #F97316, #F59E0B)',
    'linear-gradient(135deg, #14B8A6, #22C55E)',
    'linear-gradient(135deg, #EC4899, #8B5CF6)',
];

const HEADING_TEXT = 'Your gateway to remote tech careers.';
const BEFORE_TEXT = 'Your gateway to ';
const MIDDLE_TEXT = 'remote tech';
const AFTER_TEXT = ' careers.';
const BEFORE_END = BEFORE_TEXT.length;
const MIDDLE_END = BEFORE_END + MIDDLE_TEXT.length;

export default function Landing() {
    const navigate = useNavigate();
    const { theme, toggleTheme } = useTheme();
    const [chatOpen, setChatOpen] = useState(false);
    const isDark = theme === 'dark';

    // Refs for direct DOM mutation (zero React re-renders)
    const beforeRef = useRef(null);
    const middleRef = useRef(null);
    const afterRef = useRef(null);

    // Continuous typewriter effect via direct DOM mutation
    useEffect(() => {
        let i = 0;
        let isDeleting = false;
        let timeout;

        const tick = () => {
            if (!isDeleting) {
                i++;
                if (i >= HEADING_TEXT.length) {
                    isDeleting = true;
                    timeout = setTimeout(tick, 5000);
                } else {
                    timeout = setTimeout(tick, 65);
                }
            } else {
                i--;
                if (i <= 0) {
                    isDeleting = false;
                    timeout = setTimeout(tick, 3000);
                } else {
                    timeout = setTimeout(tick, 35);
                }
            }

            // Direct DOM updates — no React re-render
            const len = i;
            if (beforeRef.current) beforeRef.current.textContent = HEADING_TEXT.slice(0, Math.min(len, BEFORE_END));
            if (middleRef.current) middleRef.current.textContent = len > BEFORE_END ? HEADING_TEXT.slice(BEFORE_END, Math.min(len, MIDDLE_END)) : '';
            if (afterRef.current) afterRef.current.textContent = len > MIDDLE_END ? HEADING_TEXT.slice(MIDDLE_END, len) : '';
        };

        timeout = setTimeout(tick, 500);
        return () => clearTimeout(timeout);
    }, []);

    const carouselReviews = [...reviews, ...reviews];

    return (
        <div style={{ minHeight: '100vh', background: isDark ? '#000' : '#F8FAFC', overflow: 'hidden', position: 'relative' }}>

            <style>{`
                @keyframes scrollCarousel {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .carousel-track {
                    display: flex;
                    gap: 24px;
                    animation: scrollCarousel 40s linear infinite;
                    width: max-content;
                }
                .carousel-track:hover {
                    animation-play-state: paused;
                }
                .review-card {
                    min-width: 340px;
                    max-width: 340px;
                    padding: 28px;
                    border-radius: 16px;
                    background: ${isDark ? 'rgba(17, 17, 34, 0.7)' : 'rgba(255,255,255,0.85)'};
                    border: 1px solid ${isDark ? 'rgba(59, 130, 246, 0.15)' : 'rgba(59, 130, 246, 0.1)'};
                    backdrop-filter: blur(16px);
                    -webkit-backdrop-filter: blur(16px);
                    transition: all 300ms ease;
                    cursor: default;
                    flex-shrink: 0;
                }
                .review-card:hover {
                    border-color: rgba(59, 130, 246, 0.4);
                    transform: translateY(-4px);
                    box-shadow: 0 12px 40px rgba(59, 130, 246, 0.15);
                }
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .hero-animate {
                    animation: fadeInUp 0.8s ease forwards;
                }
                .hero-animate-delay-1 { animation-delay: 0.15s; opacity: 0; }
                .hero-animate-delay-2 { animation-delay: 0.3s; opacity: 0; }
                .hero-animate-delay-3 { animation-delay: 0.6s; opacity: 0; }
                @keyframes blink {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0; }
                }
                .typewriter-cursor {
                    animation: blink 0.7s step-end infinite;
                }
                .cta-btn {
                    padding: 14px 36px;
                    border-radius: 12px;
                    font-weight: 600;
                    font-size: 0.95rem;
                    cursor: pointer;
                    transition: all 250ms ease;
                    font-family: 'Inter', system-ui, sans-serif;
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                }
                .cta-btn-primary {
                    background: linear-gradient(135deg, #3B82F6, #2563EB);
                    color: #fff;
                    border: none;
                    box-shadow: 0 4px 20px rgba(59, 130, 246, 0.3);
                }
                .cta-btn-primary:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 8px 32px rgba(59, 130, 246, 0.45);
                }
                .cta-btn-secondary {
                    background: transparent;
                    color: ${isDark ? '#fff' : '#0F172A'};
                    border: 1px solid ${isDark ? 'rgba(59, 130, 246, 0.35)' : 'rgba(59, 130, 246, 0.3)'};
                }
                .cta-btn-secondary:hover {
                    background: ${isDark ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)'};
                    border-color: #3B82F6;
                    transform: translateY(-2px);
                    box-shadow: 0 8px 30px rgba(59, 130, 246, 0.15);
                }
                @keyframes chatBounce {
                    0% { transform: scale(0) rotate(-45deg); opacity: 0; }
                    60% { transform: scale(1.15) rotate(0deg); }
                    100% { transform: scale(1) rotate(0deg); opacity: 1; }
                }
                @keyframes pulseRing {
                    0% { transform: scale(1); opacity: 0.5; }
                    100% { transform: scale(1.8); opacity: 0; }
                }
                .chatbot-fab { animation: chatBounce 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.5s both; }
                .chatbot-fab:hover { transform: scale(1.1) !important; }
                .pulse-ring {
                    position: absolute; inset: 0; border-radius: 50%;
                    background: rgba(59,130,246,0.3);
                    animation: pulseRing 2s ease-out infinite;
                }
                .theme-toggle { transition: all 200ms ease; }
                .theme-toggle:hover {
                    transform: scale(1.1);
                    border-color: var(--accent-primary) !important;
                }
            `}</style>

            {/* ── LiquidEther Background ── */}
            <div style={{
                position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                pointerEvents: 'none', zIndex: 0, opacity: 0.4,
            }}>
                <LiquidEther
                    colors={['#3B82F6', '#6366F1', '#8B5CF6']}
                    mouseForce={20}
                    cursorSize={60}
                    isViscous={false}
                    viscous={30}
                    iterationsViscous={16}
                    iterationsPoisson={8}
                    resolution={0.2}
                    isBounce={false}
                    BFECC={false}
                    autoDemo
                    autoSpeed={0.8}
                    autoIntensity={1.5}
                    takeoverDuration={0.25}
                    autoResumeDelay={3000}
                    autoRampDuration={0.6}
                    style={{ width: '100%', height: '100%', pointerEvents: 'auto' }}
                />
            </div>

            {/* ── THEME TOGGLE ── */}
            <button onClick={toggleTheme} className="theme-toggle" style={{
                position: 'fixed', top: 24, right: 24, zIndex: 99999,
                width: 44, height: 44, borderRadius: '50%',
                background: isDark ? 'rgba(17,17,17,0.8)' : 'rgba(255,255,255,0.9)',
                border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', color: isDark ? '#fff' : '#0F172A',
                boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
                backdropFilter: 'blur(12px)',
            }}>
                {isDark ? (
                    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <circle cx={12} cy={12} r={5} /><line x1={12} y1={1} x2={12} y2={3} /><line x1={12} y1={21} x2={12} y2={23} />
                        <line x1={4.22} y1={4.22} x2={5.64} y2={5.64} /><line x1={18.36} y1={18.36} x2={19.78} y2={19.78} />
                        <line x1={1} y1={12} x2={3} y2={12} /><line x1={21} y1={12} x2={23} y2={12} />
                        <line x1={4.22} y1={19.78} x2={5.64} y2={18.36} /><line x1={18.36} y1={5.64} x2={19.78} y2={4.22} />
                    </svg>
                ) : (
                    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                    </svg>
                )}
            </button>

            {/* ── NAVBAR (logo only) ── */}
            <nav style={{
                padding: '16px 64px',
                position: 'relative', zIndex: 10,
            }}>
                <div style={{
                    fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.03em',
                    color: isDark ? '#fff' : '#0F172A',
                }}>
                    <span style={{ color: '#3B82F6' }}>Skill</span>Sync
                </div>
            </nav>

            {/* ── HERO SECTION ── */}
            <div style={{
                position: 'relative', zIndex: 10,
                padding: '100px 96px 20px 64px',
                width: '100%',
                boxSizing: 'border-box',
            }}>
                <div style={{ maxWidth: 800, marginLeft: 32 }}>
                    <h1 style={{
                        fontSize: 'clamp(2.8rem, 5.5vw, 4.5rem)',
                        fontWeight: 800,
                        letterSpacing: '-0.04em',
                        lineHeight: 1.08,
                        color: isDark ? '#fff' : '#0F172A',
                        margin: 0,

                    }}>
                        <span ref={beforeRef}></span>
                        <span ref={middleRef} style={{
                            background: 'linear-gradient(135deg, #3B82F6, #6366F1)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                        }}></span>
                        <span ref={afterRef}></span>
                        <span className="typewriter-cursor" style={{
                            display: 'inline-block',
                            width: 3,
                            height: '0.85em',
                            background: '#3B82F6',
                            marginLeft: 2,
                            verticalAlign: 'baseline',
                            position: 'relative',
                            top: '0.05em',
                        }} />
                    </h1>

                    <p className="hero-animate hero-animate-delay-1" style={{
                        fontSize: '1.25rem',
                        lineHeight: 1.8,
                        color: isDark ? 'rgba(255,255,255,0.5)' : '#64748B',
                        maxWidth: 560,
                        marginTop: 20,
                    }}>
                        Connect with top companies and explore roles suited to your skills and career goals.
                    </p>
                </div>

                {/* CTA Buttons */}
                <div className="hero-animate hero-animate-delay-2" style={{
                    display: 'flex', gap: 24,
                    marginTop: 24,
                    justifyContent: 'flex-end',
                    paddingRight: 48,
                }}>
                    <button className="cta-btn cta-btn-primary" onClick={() => navigate('/login?role=student')}>
                        Explore roles
                    </button>
                    <button className="cta-btn cta-btn-secondary" onClick={() => navigate('/login?role=admin')}>
                        Hire talent
                    </button>
                </div>
            </div>

            {/* ── INFINITE REVIEW CAROUSEL ── */}
            <div className="hero-animate hero-animate-delay-3" style={{
                position: 'relative', zIndex: 10,
                padding: '20px 0 24px',
                marginTop: '100px',
                overflow: 'hidden',
            }}>
                {/* Fade edges */}
                <div style={{
                    position: 'absolute', top: 0, left: 0, bottom: 0, width: 120, zIndex: 20,
                    background: `linear-gradient(to right, ${isDark ? '#000' : '#F8FAFC'}, transparent)`,
                    pointerEvents: 'none',
                }} />
                <div style={{
                    position: 'absolute', top: 0, right: 0, bottom: 0, width: 120, zIndex: 20,
                    background: `linear-gradient(to left, ${isDark ? '#000' : '#F8FAFC'}, transparent)`,
                    pointerEvents: 'none',
                }} />

                <div className="carousel-track" style={{ paddingLeft: 64 }}>
                    {carouselReviews.map((review, i) => (
                        <div key={i} className="review-card">
                            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
                                <div style={{
                                    width: 44, height: 44, borderRadius: '50%',
                                    background: avatarColors[i % avatarColors.length],
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontWeight: 700, fontSize: '1rem', color: '#fff',
                                    flexShrink: 0,
                                }}>
                                    {review.name.charAt(0)}
                                </div>
                                <div>
                                    <div style={{
                                        fontWeight: 700, fontSize: '0.95rem',
                                        color: isDark ? '#fff' : '#0F172A',
                                    }}>
                                        {review.name}
                                    </div>
                                    <div style={{
                                        fontSize: '0.78rem',
                                        color: isDark ? 'rgba(255,255,255,0.45)' : '#94A3B8',
                                    }}>
                                        {review.role}
                                    </div>
                                </div>
                            </div>
                            <p style={{
                                fontSize: '0.88rem', lineHeight: 1.7, margin: 0,
                                color: isDark ? 'rgba(255,255,255,0.6)' : '#475569',
                            }}>
                                {review.text}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── FOOTER ── */}
            <div style={{
                textAlign: 'center', padding: '24px',
                borderTop: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}`,
                fontSize: '0.72rem',
                color: isDark ? 'rgba(255,255,255,0.35)' : '#94A3B8',
                position: 'relative', zIndex: 10,
            }}>
                By continuing, you agree to our <span style={{ color: '#3B82F6', fontWeight: 600 }}>Terms</span> and <span style={{ color: '#3B82F6', fontWeight: 600 }}>Privacy Policy</span>.
            </div>

            {/* ── CHATBOT FAB ── */}
            <div style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 99999 }}>
                <div className="pulse-ring" />
                <button onClick={() => setChatOpen(!chatOpen)} className="chatbot-fab" style={{
                    position: 'relative', width: 56, height: 56, borderRadius: '50%',
                    background: 'linear-gradient(135deg, #3B82F6, #6366F1)',
                    border: 'none', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 6px 24px rgba(59,130,246,0.35)', color: '#fff',
                }}>
                    {chatOpen ? (
                        <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.5} strokeLinecap="round">
                            <line x1={18} y1={6} x2={6} y2={18} /><line x1={6} y1={6} x2={18} y2={18} />
                        </svg>
                    ) : (
                        <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
                            <circle cx={9} cy={10} r={1} fill="#fff" stroke="none" />
                            <circle cx={12} cy={10} r={1} fill="#fff" stroke="none" />
                            <circle cx={15} cy={10} r={1} fill="#fff" stroke="none" />
                        </svg>
                    )}
                </button>

                {chatOpen && (
                    <div style={{
                        position: 'absolute', bottom: 72, right: 0,
                        width: 340, borderRadius: 16,
                        background: isDark ? '#111' : '#fff',
                        border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
                        boxShadow: '0 16px 48px rgba(0,0,0,0.25)',
                        overflow: 'hidden',
                        animation: 'chatBounce 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) both',
                    }}>
                        <div style={{
                            padding: '18px 20px',
                            borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
                            background: 'linear-gradient(135deg, #3B82F6, #6366F1)',
                        }}>
                            <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#fff' }}>SkillSync AI Assistant</div>
                            <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>Ask me anything about opportunities</div>
                        </div>
                        <div style={{ padding: '20px' }}>
                            <div style={{
                                padding: '14px 16px', borderRadius: 12,
                                background: isDark ? '#1A1A1A' : '#F1F5F9', fontSize: '0.85rem',
                                color: isDark ? 'rgba(255,255,255,0.6)' : '#475569', lineHeight: 1.5,
                            }}>
                                👋 Hi there! I'm your SkillSync assistant. How can I help you today?
                            </div>
                        </div>
                        <div style={{ padding: '12px 20px 20px', display: 'flex', gap: 8 }}>
                            <input placeholder="Type a message..." style={{
                                flex: 1, padding: '10px 14px', borderRadius: 12,
                                background: isDark ? '#1A1A1A' : '#F1F5F9',
                                border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
                                color: isDark ? '#fff' : '#0F172A', fontSize: '0.82rem', outline: 'none',
                                fontFamily: "'Inter', system-ui, sans-serif",
                            }} />
                            <button style={{
                                width: 38, height: 38, borderRadius: 12,
                                background: 'linear-gradient(135deg, #3B82F6, #6366F1)',
                                border: 'none', cursor: 'pointer',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                                <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.5}>
                                    <line x1={22} y1={2} x2={11} y2={13} />
                                    <polygon points="22 2 15 22 11 13 2 9 22 2" fill="none" />
                                </svg>
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
