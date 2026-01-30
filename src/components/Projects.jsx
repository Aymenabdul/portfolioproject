import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Projects.css';

const Projects = () => {
    const [selectedProject, setSelectedProject] = useState(null);
    const sectionRef = useRef(null);

    // Custom Sci-Fi Icons
    const Icons = {
        Commerce: () => (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="tech-icon">
                <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                <path d="M12 7l2 2-2 2M16 7l-2 2 2 2" strokeOpacity="0.5" />
            </svg>
        ),
        Task: () => (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="tech-icon">
                <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                <rect x="3" y="11" width="4" height="2" fill="currentColor" fillOpacity="0.2" />
            </svg>
        ),
        Analytics: () => (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="tech-icon">
                <path d="M18 20V10M12 20V4M6 20v-6" />
                <circle cx="12" cy="4" r="2" fill="currentColor" fillOpacity="0.2" />
                <path d="M4 20h16" strokeOpacity="0.5" />
            </svg>
        ),
        Network: () => (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="tech-icon">
                <circle cx="12" cy="12" r="3" />
                <circle cx="12" cy="12" r="8" strokeOpacity="0.5" strokeDasharray="4 4" />
                <path d="M12 2v2M12 20v2M2 12h2M20 12h2" />
            </svg>
        ),
        AI: () => (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="tech-icon">
                <path d="M12 2a10 10 0 0110 10c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2zm0 4a6 6 0 016 6c0 3.314-2.686 6-6 6s-6-2.686-6-6 2.686-6 6-6z" />
                <circle cx="12" cy="12" r="2" fill="currentColor" />
            </svg>
        ),
        Deploy: () => (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="tech-icon">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                <path d="M20 20h2v2h-2v-2zM2 20h2v2H2v-2z" fill="currentColor" fillOpacity="0.5" />
            </svg>
        )
    };

    const matchMissions = [
        {
            id: 'M-01',
            title: 'Quantum E-Commerce',
            type: 'Commercial Platform',
            description: 'A hyper-scalable e-commerce ecosystem powered by Next.js. Features real-time inventory tracking and AI-driven product recommendations.',
            technologies: ['React', 'Node.js', 'Stripe'],
            status: 'ONLINE',
            clearance: 'Lvl 1',
            Icon: Icons.Commerce,
            color: 'cyan'
        },
        {
            id: 'M-02',
            title: 'Nebula Task Force',
            type: 'Collaboration Tool',
            description: 'Real-time task management system for distributed teams. Includes drag-and-drop interfaces and live state synchronization via WebSockets.',
            technologies: ['TypeScript', 'Firebase', 'Tailwind'],
            status: 'ONLINE',
            clearance: 'Lvl 2',
            Icon: Icons.Task,
            color: 'purple'
        },
        {
            id: 'M-03',
            title: 'Deep Space Analytics',
            type: 'Data Dashboard',
            description: 'Mission control for business intelligence. Visualizes massive datasets using D3.js with customizable reporting modules.',
            technologies: ['D3.js', 'PostgreSQL', 'AWS'],
            status: 'BETA',
            clearance: 'Lvl 3',
            Icon: Icons.Analytics,
            color: 'amber'
        },
        {
            id: 'M-04',
            title: 'Neural Social Grid',
            type: 'Communication Net',
            description: 'Decentralized social platform featuring end-to-end encryption and ephemeral messaging protocols.',
            technologies: ['Socket.io', 'Redis', 'React'],
            status: 'ONLINE',
            clearance: 'Lvl 1',
            Icon: Icons.Network,
            color: 'cyan'
        },
        {
            id: 'M-05',
            title: 'Synthetic Content Core',
            type: 'AI Generator',
            description: 'Generative AI pipeline for automated content creation. Interfaces with LLMs to produce marketing copy and assets.',
            technologies: ['Python', 'OpenAI', 'Flask'],
            status: 'PROTOTYPE',
            clearance: 'Lvl 4',
            Icon: Icons.AI,
            color: 'purple'
        },
        {
            id: 'M-06',
            title: 'HoloDeploy SaaS',
            type: 'Deployment Engine',
            description: 'One-click portfolio generation service. Automates build and deploy pipelines for developer portfolios.',
            technologies: ['Vue.js', 'Docker', 'Vercel'],
            status: 'ONLINE',
            clearance: 'Lvl 2',
            Icon: Icons.Deploy,
            color: 'amber'
        }
    ];

    return (
        <section id="projects" className="section projects" ref={sectionRef}>
            <div className="container">
                <div className="section-header-center">
                    <span className="section-label">03. Deployment Log</span>
                    <h2 className="heading-2">
                        System <span className="text-gradient">Missions</span>
                    </h2>
                    <p className="section-subtitle">
                        Classified projects and operational deployments.
                    </p>
                </div>

                <div className="projects-grid">
                    {matchMissions.map((project, index) => (
                        <MissionCard
                            key={project.id}
                            data={project}
                            index={index}
                            onClick={() => setSelectedProject(project)}
                        />
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {selectedProject && (
                    <MissionModal
                        project={selectedProject}
                        onClose={() => setSelectedProject(null)}
                    />
                )}
            </AnimatePresence>
        </section>
    );
};

const MissionCard = ({ data, index, onClick }) => {
    return (
        <motion.div
            className={`mission-card theme-${data.color}`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            onClick={onClick}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
        >
            <div className="card-grid-overlay"></div>
            <div className="card-corner corner-tl"></div>
            <div className="card-corner corner-tr"></div>
            <div className="card-corner corner-bl"></div>
            <div className="card-corner corner-br"></div>

            <div className="mission-header">
                <div className="mission-id">{data.id}</div>
                <div className={`mission-status status-${data.status.toLowerCase()}`}>
                    <span className="status-blink"></span>
                    {data.status}
                </div>
            </div>

            <div className="mission-visual">
                <div className="mission-scan-ring ring-1"></div>
                <div className="mission-scan-ring ring-2"></div>
                <div className="mission-icon">
                    <data.Icon />
                </div>
            </div>

            <div className="mission-content">
                <div className="mission-type">{data.type}</div>
                <h3 className="mission-title">{data.title}</h3>
                <p className="mission-desc line-clamp-3">
                    {data.description}
                </p>

                <div className="mission-tech-row">
                    {data.technologies.slice(0, 3).map(tech => (
                        <span key={tech} className="mission-tech-tag">{tech}</span>
                    ))}
                </div>
            </div>

            <div className="mission-footer">
                <span className="clearance-badge">CLR: {data.clearance}</span>
                <span className="access-btn">ACCESS &gt;</span>
            </div>
        </motion.div>
    );
};

const MissionModal = ({ project, onClose }) => {
    return (
        <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
        >
            <motion.div
                className={`mission-modal theme-${project.color}`}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
            >
                <button className="modal-close-btn" onClick={onClose}>✕</button>

                <div className="modal-top-bar">
                    <span className="modal-mission-id">MISSION: {project.id}</span>
                </div>

                <div className="modal-content-grid">
                    <div className="modal-visual-col">
                        <div className="modal-icon-display">
                            <project.Icon />
                            <div className="modal-scanner"></div>
                        </div>
                    </div>

                    <div className="modal-data-col">
                        <h3 className="modal-title">{project.title}</h3>
                        <div className="modal-tags">
                            <span className="modal-type">{project.type}</span>
                            <span className="modal-status">{project.status}</span>
                        </div>

                        <p className="modal-description">{project.description}</p>

                        <div className="modal-tech-stack">
                            <h4>CORE SYSTEMS:</h4>
                            <div className="tech-stack-grid">
                                {project.technologies.map(tech => (
                                    <span key={tech} className="modal-tech-item">
                                        <span className="tech-dot"></span>
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="modal-actions">
                            <button className="action-btn primary">
                                INITIATE LAUNCH
                            </button>
                            <button className="action-btn secondary">
                                VIEW SOURCE
                            </button>
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default Projects;
