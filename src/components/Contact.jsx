import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('IDLE');
    const [currentTime, setCurrentTime] = useState('');
    const [copied, setCopied] = useState(false);
    const containerRef = useRef(null);
    const sectionRef = useRef(null);

    // Time Update
    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            setCurrentTime(now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
        };
        const interval = setInterval(updateTime, 1000);
        updateTime();
        return () => clearInterval(interval);
    }, []);

    // Mouse Spotlight Effect
    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!containerRef.current) return;
            const cards = containerRef.current.getElementsByClassName('bento-box');
            for (const card of cards) {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);
            }
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('SENDING');
        setTimeout(() => {
            setStatus('SENT');
            setFormData({ name: '', email: '', message: '' });
            setTimeout(() => setStatus('IDLE'), 3000);
        }, 2000);
    };

    const handleCopyEmail = () => {
        navigator.clipboard.writeText('hello@source.code');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { type: "spring", stiffness: 50 }
        }
    };

    return (
        <section id="contact" className="section contact" ref={sectionRef}>
            <div className="noise-overlay"></div>
            <div className="contact-background-grid"></div>

            <div className="contact-container">
                <motion.div
                    className="contact-header-minimal"
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <span className="mono-label">SECTION_05</span>
                    <h2 className="minimal-title">INITIATE <span className="highlight">PROTOCOL</span></h2>
                </motion.div>

                <motion.div
                    className="bento-grid"
                    ref={containerRef}
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {/* Box 1: The Form (Large) - Now with 3D Tilt */}
                    <motion.div
                        className="bento-box form-box tilt-card"
                        variants={itemVariants}
                        onMouseMove={(e) => {
                            const card = e.currentTarget;
                            const rect = card.getBoundingClientRect();
                            const x = e.clientX - rect.left;
                            const y = e.clientY - rect.top;
                            const centerX = rect.width / 2;
                            const centerY = rect.height / 2;
                            const rotateX = ((y - centerY) / centerY) * -10; // Max 10deg rotation
                            const rotateY = ((x - centerX) / centerX) * 10;

                            card.style.setProperty('--rotate-x', `${rotateX}deg`);
                            card.style.setProperty('--rotate-y', `${rotateY}deg`);
                        }}
                        onMouseLeave={(e) => {
                            const card = e.currentTarget;
                            card.style.setProperty('--rotate-x', '0deg');
                            card.style.setProperty('--rotate-y', '0deg');
                        }}
                    >
                        <div className="spotlight-overlay"></div>
                        <div className="card-content-layer">

                            {/* Terminal Header */}
                            <div className="terminal-header">
                                <div className="term-status">
                                    <span className="blink-dot"></span>
                                    CHANNEL_OPEN
                                </div>
                                <div className="term-id">T-808</div>
                            </div>

                            <div className="form-container">
                                <AnimatePresence>
                                    {status === 'SENT' && (
                                        <motion.div
                                            className="success-overlay"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                        >
                                            <div className="success-content">
                                                <div className="success-icon">✓</div>
                                                <h3>PACKET SENT</h3>
                                                <p>Awaiting handshake...</p>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <form onSubmit={handleSubmit} className="cyber-form">
                                    <div className="input-row">
                                        <div className={`cyber-field ${formData.name ? 'filled' : ''}`}>
                                            <label>
                                                <span className="idx">01</span>
                                                IDENTITY
                                            </label>
                                            <div className="field-wrapper">
                                                <input
                                                    type="text"
                                                    name="name"
                                                    placeholder="ENTER_NAME"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    required
                                                    disabled={status !== 'IDLE'}
                                                    autoComplete="off"
                                                />
                                                <div className="field-status"></div>
                                                <div className="corner-tr"></div>
                                                <div className="corner-bl"></div>
                                            </div>
                                        </div>

                                        <div className={`cyber-field ${formData.email ? 'filled' : ''}`}>
                                            <label>
                                                <span className="idx">02</span>
                                                CALLBACK_FREQ
                                            </label>
                                            <div className="field-wrapper">
                                                <input
                                                    type="email"
                                                    name="email"
                                                    placeholder="ENTER_EMAIL"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    required
                                                    disabled={status !== 'IDLE'}
                                                    autoComplete="off"
                                                />
                                                <div className="field-status"></div>
                                                <div className="corner-tr"></div>
                                                <div className="corner-bl"></div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className={`cyber-field large ${formData.message ? 'filled' : ''}`}>
                                        <label>
                                            <span className="idx">03</span>
                                            DATA_PACKET
                                        </label>
                                        <div className="field-wrapper">
                                            <textarea
                                                name="message"
                                                placeholder="INIT_MESSAGE_SEQUENCE..."
                                                value={formData.message}
                                                onChange={handleChange}
                                                required
                                                disabled={status !== 'IDLE'}
                                            ></textarea>
                                            <div className="scan-line-anim"></div>
                                            <div className="corner-tr"></div>
                                            <div className="corner-bl"></div>
                                        </div>
                                    </div>

                                    <button type="submit" className={`cyber-submit-btn ${status}`} disabled={status !== 'IDLE'}>
                                        <div className="btn-bg"></div>
                                        <span className="btn-text">
                                            {status === 'IDLE' && '>> EXECUTE_TRANSMISSION'}
                                            {status === 'SENDING' && 'UPLOADING...'}
                                            {status === 'SENT' && 'TRANSMISSION_COMPLETE'}
                                        </span>
                                    </button>
                                </form>
                            </div>
                        </div>
                    </motion.div>

                    {/* Box 2: Socials (Medium) */}
                    <motion.div className="bento-box social-box" variants={itemVariants}>
                        <div className="spotlight-overlay"></div>
                        <div className="box-header">
                            <div className="icon">⇄</div>
                            <span>CONNECT</span>
                        </div>
                        <div className="social-list">
                            {[
                                { id: 'GH', label: 'GITHUB', url: 'https://github.com' },
                                { id: 'LI', label: 'LINKEDIN', url: 'https://linkedin.com' },
                                { id: 'TW', label: 'TWITTER', url: 'https://twitter.com' }
                            ].map((social) => (
                                <a key={social.id} href={social.url} target="_blank" className="social-item">
                                    <div className="s-content">
                                        <span className="s-id">0{['GH', 'LI', 'TW'].indexOf(social.id) + 1}</span>
                                        <span className="s-label">{social.label}</span>
                                    </div>
                                    <div className="s-icon-box">
                                        <span className="arrow-icon">↗</span>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Box 3: Status (System Monitor) */}
                    <motion.div className="bento-box status-box" variants={itemVariants}>
                        <div className="spotlight-overlay"></div>
                        <div className="box-header">
                            <div className="icon">⚡</div>
                            <span>SYSTEM_STATUS</span>
                        </div>
                        <div className="monitor-content">
                            <div className="signal-bars">
                                {[...Array(5)].map((_, i) => (
                                    <div key={i} className="bar" style={{ animationDelay: `${i * 0.1}s` }}></div>
                                ))}
                            </div>
                            <div className="status-text-group">
                                <span className="status-main">OPERATIONAL</span>
                                <span className="status-sub">All systems nominal</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Box 4: Location/Time (Map) */}
                    <motion.div className="bento-box time-box" variants={itemVariants}>
                        <div className="spotlight-overlay"></div>
                        <div className="box-header">
                            <div className="icon">⊕</div>
                            <span>LOCAL_COORDS</span>
                        </div>
                        <div className="time-content">
                            <div className="world-map-dots">
                                <div className="dot-grid"></div>
                                <div className="active-loc">
                                    <div className="loc-ping"></div>
                                    <div className="loc-dot"></div>
                                </div>
                            </div>
                            <div className="time-readout">
                                {currentTime} <span className="tz">UTC+1</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Box 5: Direct Mail (Wide) */}
                    <motion.div className="bento-box mail-box" variants={itemVariants} onClick={handleCopyEmail}>
                        <div className="spotlight-overlay"></div>
                        <div className="mail-content">
                            <div className="mail-icon-box">@</div>
                            <div className="mail-info">
                                <span className="label">ENCRYPTED_CHANNEL</span>
                                <span className="mail-addr">hello@source.code</span>
                            </div>
                            <div className={`copy-feedback ${copied ? 'active' : ''}`}>
                                {copied ? 'COPIED TO CLIPBOARD' : 'COPY'}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>

                <footer className="minimal-footer">
                    <div className="footer-line"></div>
                    <div className="footer-data">
                        <span>SYS_ID: 001092</span>
                        <span>SECURE_CONNECTION</span>
                    </div>
                </footer>
            </div>
        </section>
    );
};

export default Contact;
