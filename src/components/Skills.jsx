import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Skills.css';

const Skills = () => {
    const [activeSector, setActiveSector] = useState('navigation');
    const [hoveredSkill, setHoveredSkill] = useState(null);
    const sectionRef = useRef(null);

    // Space-themed mapping for categories
    const sectorConfig = {
        navigation: {
            id: 'navigation',
            label: 'Navigation Systems',
            subLabel: 'Frontend Engineering',
            icon: '🔭',
            theme: 'cyan',
            description: 'Charting the visual course. User interfaces, interaction design, and client-side logic.'
        },
        propulsion: {
            id: 'propulsion',
            label: 'Propulsion Core',
            subLabel: 'Backend Architecture',
            icon: '☢️',
            theme: 'purple',
            description: 'The engine room. Server-side logic, databases, and API throughput optimization.'
        },
        support: {
            id: 'support',
            label: 'Life Support',
            subLabel: 'DevOps & Tools',
            icon: '🛡️',
            theme: 'amber',
            description: 'Essential systems. Deployment, version control, and infrastructure maintenance.'
        }
    };

    const skillDatabase = {
        navigation: [
            { name: 'React.js', level: 95, icon: '⚛️', code: 'SYS-RCT' },
            { name: 'JavaScript', level: 90, icon: '🟨', code: 'LNG-JS' },
            { name: 'TypeScript', level: 85, icon: '🔷', code: 'LNG-TS' },
            { name: 'CSS/Tailwind', level: 95, icon: '🎨', code: 'STY-TW' },
            { name: 'Three.js', level: 75, icon: '🧊', code: 'GRA-3D' },
            { name: 'Next.js', level: 88, icon: '▲', code: 'FRM-NXT' },
        ],
        propulsion: [
            { name: 'Node.js', level: 88, icon: '🟢', code: 'ENV-NOD' },
            { name: 'Python', level: 80, icon: '🐍', code: 'LNG-PY' },
            { name: 'PostgreSQL', level: 82, icon: '🐘', code: 'DAT-PSQL' },
            { name: 'MongoDB', level: 85, icon: '🍃', code: 'DAT-MGO' },
            { name: 'GraphQL', level: 78, icon: '🕸️', code: 'API-GQL' },
            { name: 'Redis', level: 75, icon: '🔴', code: 'CAC-RDS' },
        ],
        support: [
            { name: 'Docker', level: 80, icon: '🐳', code: 'CNT-DCK' },
            { name: 'AWS', level: 70, icon: '☁️', code: 'CLD-AWS' },
            { name: 'Git/GitHub', level: 92, icon: '📦', code: 'VCS-GIT' },
            { name: 'CI/CD', level: 75, icon: '🔄', code: 'OPS-PLN' },
            { name: 'Linux', level: 85, icon: '🐧', code: 'OS-LNX' },
            { name: 'Figma', level: 85, icon: '🎯', code: 'DSG-FGM' },
        ],
    };

    return (
        <section id="skills" className="section skills" ref={sectionRef}>
            <div className="container">
                <div className="section-header-center">
                    <span className="section-label">02. Systems Check</span>
                    <h2 className="heading-2">
                        Tech <span className="text-gradient">Arsenal</span>
                    </h2>
                    <p className="section-subtitle">
                        Operational status of core technologies and frameworks.
                    </p>
                </div>

                <div className="skills-dashboard">
                    {/* Left: Sector Controls */}
                    <div className="sector-controls">
                        {Object.values(sectorConfig).map((sector) => (
                            <button
                                key={sector.id}
                                onClick={() => setActiveSector(sector.id)}
                                className={`sector-btn theme-${sector.theme} ${activeSector === sector.id ? 'active' : ''}`}
                            >
                                <div className="sector-icon-box">
                                    {sector.icon}
                                </div>
                                <div className="sector-info">
                                    <span className="sector-name">{sector.label}</span>
                                    <span className="sector-sub">{sector.subLabel}</span>
                                </div>
                                <div className="sector-indicator"></div>
                            </button>
                        ))}
                    </div>

                    {/* Right: Main Display */}
                    <div className={`sector-display theme-${sectorConfig[activeSector].theme}`}>
                        <div className="display-header">
                            <div className="display-title-group">
                                <h3 className="display-title">
                                    {sectorConfig[activeSector].label}
                                    <span className="blinking-cursor">_</span>
                                </h3>
                                <p className="display-desc">{sectorConfig[activeSector].description}</p>
                            </div>
                            <div className="display-status">
                                <span className="status-dot"></span>
                                ONLINE
                            </div>
                        </div>

                        <div className="modules-grid">
                            <AnimatePresence mode="popLayout">
                                {skillDatabase[activeSector].map((skill, index) => (
                                    <motion.div
                                        key={skill.name}
                                        layout
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ duration: 0.3, delay: index * 0.05 }}
                                        className="skill-module"
                                        onMouseEnter={() => setHoveredSkill(skill.name)}
                                        onMouseLeave={() => setHoveredSkill(null)}
                                    >
                                        <div className="module-header">
                                            <span className="module-code">{skill.code}</span>
                                            <span className="module-icon">{skill.icon}</span>
                                        </div>
                                        <div className="module-body">
                                            <h4 className="module-name">{skill.name}</h4>
                                            <div className="power-bar-wrapper">
                                                <div
                                                    className="power-bar-fill"
                                                    style={{ width: `${skill.level}%` }}
                                                ></div>
                                            </div>
                                            <div className="module-footer">
                                                <span className="power-label">PWR</span>
                                                <span className="power-value">{skill.level}%</span>
                                            </div>
                                        </div>
                                        {/* Holographic overlay */}
                                        <div className="module-holo"></div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
