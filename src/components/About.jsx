import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useSpring, useTransform, useMotionValue } from 'framer-motion';
import './About.css';

const About = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const storyPanels = [
        {
            id: 'launchpad',
            year: 'T-Minus 5 Years',
            title: 'The Ignition',
            subtitle: 'Pre-flight checks completed',
            description: "Every journey begins with a spark. For me, it was dissecting electronics to see what made them tick. That curiosity became the fuel for a lifelong mission into the digital cosmos.",
            icon: '🚀',
            stats: [
                { label: 'Systems', value: 100, suffix: '%' },
                { label: 'Thrust', value: 100, suffix: '%' }
            ],
            tags: ['Hardware', 'Discovery', 'Origin'],
            theme: 'cyan'
        },
        {
            id: 'orbit',
            year: 'Present Day',
            title: 'In Orbit',
            subtitle: 'Stabilizing velocity',
            description: "Navigating the complex gravity of full-stack engineering. I've mastered the controls—clean code, scalable architecture, and pixel-perfect UIs—keeping the ship steady at high speeds.",
            icon: '🛰️',
            stats: [
                { label: 'Missions', value: 50, suffix: '+' },
                { label: 'Altitude', value: 100, suffix: 'km' }
            ],
            tags: ['React', 'Node.js', 'Performance'],
            theme: 'purple'
        },
        {
            id: 'interstellar',
            year: 'Future Sol',
            title: 'Warp Speed',
            subtitle: 'Charting unknown sectors',
            description: "The destination isn't a place; it's a new standard of user experience. Transforming static pages into living, breathing digital universes. We are going beyond the horizon.",
            icon: '🪐',
            stats: [
                { label: 'Target', value: 1000, suffix: 'ly' },
                { label: 'Velocity', value: 99, suffix: '% c' }
            ],
            tags: ['AI', 'Metaphysics', 'Innovation'],
            theme: 'amber'
        }
    ];

    return (
        <section id="about" className="section about">
            <div className="container">
                <div className="section-header-center">
                    <span className="section-label">01. Logbook</span>
                    <h2 className="heading-2">
                        Mission <span className="text-gradient">Briefing</span>
                    </h2>
                    <p className="section-subtitle">
                        Initiate sequence to explore my trajectory.
                    </p>
                </div>

                <div className="accordion-container">
                    {storyPanels.map((panel, index) => (
                        <Panel
                            key={panel.id}
                            data={panel}
                            isActive={activeIndex === index}
                            onClick={() => setActiveIndex(index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

const Panel = ({ data, isActive, onClick }) => {
    const panelRef = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const handleMouseMove = (e) => {
        if (!panelRef.current) return;
        const rect = panelRef.current.getBoundingClientRect();
        x.set(e.clientX - rect.left);
        y.set(e.clientY - rect.top);
    };

    return (
        <motion.div
            ref={panelRef}
            className={`panel ${isActive ? 'active' : ''} theme-${data.theme}`}
            onClick={onClick}
            onMouseMove={handleMouseMove}
            layout
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
        >
            <div className="panel-nebula"></div>
            {isActive && <StarField />}
            <Spotlight x={x} y={y} isActive={isActive} />

            <div className="panel-content-wrapper">
                {/* Vertical Label (Collapsed) */}
                <div className="panel-label-vertical">
                    <span className="panel-number">0{['1', '2', '3'][['launchpad', 'orbit', 'interstellar'].indexOf(data.id)]}</span>
                    <span className="panel-vertical-text">{data.title}</span>
                </div>

                {/* Expanded Content */}
                <AnimatePresence mode="wait">
                    {isActive && (
                        <motion.div
                            className="panel-expanded-content"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <motion.div
                                className="panel-header"
                                initial={{ x: -20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: 0.2 }}
                            >
                                <div className="panel-icon-orbit">
                                    <div className="icon-planet">{data.icon}</div>
                                    <div className="orbit-ring"></div>
                                </div>
                                <div className="panel-meta">
                                    <span className="panel-year">{data.year}</span>
                                    <h3 className="panel-title">{data.title}</h3>
                                </div>
                            </motion.div>

                            <motion.div
                                className="panel-divider"
                                initial={{ width: 0 }}
                                animate={{ width: "100%" }}
                                transition={{ delay: 0.3, duration: 0.8 }}
                            />

                            <motion.p
                                className="panel-description"
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.3 }}
                            >
                                {data.description}
                            </motion.p>

                            <motion.div
                                className="panel-stats-grid"
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.4 }}
                            >
                                <div className="stats-group">
                                    {data.stats.map((stat, i) => (
                                        <div key={i} className="panel-stat">
                                            <div className="stat-top">
                                                <div className="stat-value-wrapper">
                                                    <AnimatedCounter value={stat.value} />
                                                    <span className="stat-suffix">{stat.suffix}</span>
                                                </div>
                                            </div>
                                            <div className="stat-bar-container">
                                                <motion.div
                                                    className="stat-bar-fill"
                                                    initial={{ width: 0 }}
                                                    animate={{ width: "100%" }}
                                                    transition={{ delay: 0.8 + (i * 0.1), duration: 1, ease: "circOut" }}
                                                />
                                            </div>
                                            <span className="stat-label">{stat.label}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="panel-tags-row">
                                    {data.tags.map((tag, i) => (
                                        <span key={i} className="panel-tag">
                                            <span className="tag-dot"></span>
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>

                            <motion.div
                                className="panel-footer"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                            >
                                <span className="panel-subtitle">:: {data.subtitle} ::</span>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
};

// Animated Star Field Background
const StarField = () => {
    // We create fixed stars to prevent re-rendering jitter
    return (
        <div className="stars-container">
            {[...Array(20)].map((_, i) => (
                <div
                    key={i}
                    className="star"
                    style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 3}s`,
                        '--size': `${Math.random() * 2 + 1}px`
                    }}
                />
            ))}
        </div>
    );
};

const Spotlight = ({ x, y, isActive }) => {
    return (
        <motion.div
            className="panel-spotlight"
            style={{
                background: useTransform(
                    [x, y],
                    ([latestX, latestY]) => `radial-gradient(400px circle at ${latestX}px ${latestY}px, rgba(255,255,255,0.1), transparent 40%)`
                ),
                opacity: isActive ? 1 : 0
            }}
        />
    );
};

const AnimatedCounter = ({ value }) => {
    const springValue = useSpring(0, { duration: 2500, bounce: 0 });
    const displayValue = useTransform(springValue, (current) => Math.round(current));

    useEffect(() => {
        springValue.set(value);
    }, [value]);

    return <motion.span>{displayValue}</motion.span>;
};

export default About;
