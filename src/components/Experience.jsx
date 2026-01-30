import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Experience.css';

const Experience = () => {
    const [activeTab, setActiveTab] = useState('work');
    const sectionRef = useRef(null);

    const workData = [
        {
            id: 'W-01',
            role: 'Senior Full Stack Engineer',
            org: 'Tech Innovations Inc.',
            date: '2022 - Present',
            sector: 'Enterprise Solutions',
            desc: 'Commanding a squadron of 5 developers. Architecting scalable React/Node.js systems. Reduced deployment latency by 60%.',
            tech: ['React', 'Node.js', 'AWS', 'Docker'],
            color: 'cyan'
        },
        {
            id: 'W-02',
            role: 'Full Stack Pilot',
            org: 'Digital Solutions Ltd.',
            date: '2020 - 2022',
            sector: 'Client Ops',
            desc: 'Executed 15+ successful client missions. Specialized in high-performance web applications and automated testing protocols.',
            tech: ['Vue.js', 'Python', 'PostgreSQL'],
            color: 'purple'
        },
        {
            id: 'W-03',
            role: 'Frontend Specialist',
            org: 'StartUp Ventures',
            date: '2018 - 2020',
            sector: 'UI/UX Division',
            desc: 'Engineered responsive interfaces increasing user retention by 40%. Established the primary design system.',
            tech: ['React', 'TypeScript', 'Figma'],
            color: 'amber'
        }
    ];

    const educationData = [
        {
            id: 'E-01',
            role: 'Master of Science',
            org: 'Stanford University',
            date: '2016 - 2018',
            sector: 'Comp Sci & AI',
            desc: 'Advanced research in Artificial Intelligence algorithms. Published 2 classified papers. GPA: 3.9',
            tech: ['AI/ML', 'Algorithms', 'Research'],
            color: 'cyan'
        },
        {
            id: 'E-02',
            role: 'Bachelor of Science',
            org: 'MIT',
            date: '2012 - 2016',
            sector: 'software Engineering',
            desc: 'Core training in systems architecture. President of the CS Club. 3x Hackathon victor.',
            tech: ['Systems', 'Mathematics', 'Logic'],
            color: 'purple'
        }
    ];

    const currentData = activeTab === 'work' ? workData : educationData;

    return (
        <section id="experience" className="section experience" ref={sectionRef}>
            <div className="container">
                <div className="section-header-center">
                    <span className="section-label">04. Career Trajectory</span>
                    <h2 className="heading-2">
                        Flight <span className="text-gradient">Path</span>
                    </h2>
                    <p className="experience-subtitle">
                        Chronological log of professional missions and academic training.
                    </p>
                </div>

                <div className="flight-controls">
                    <button
                        className={`flight-tab ${activeTab === 'work' ? 'active' : ''}`}
                        onClick={() => setActiveTab('work')}
                    >
                        <span className="tab-marker"></span>
                        MISSION HISTORY
                    </button>
                    <button
                        className={`flight-tab ${activeTab === 'education' ? 'active' : ''}`}
                        onClick={() => setActiveTab('education')}
                    >
                        <span className="tab-marker"></span>
                        ACADEMIC LOGS
                    </button>
                </div>

                <div className="flight-log-container">
                    {/* Central Flight Line */}
                    <div className="flight-line-center"></div>

                    <div className="flight-waypoints">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="waypoints-grid"
                            >
                                {currentData.map((item, index) => (
                                    <Waypoint
                                        key={item.id}
                                        data={item}
                                        index={index}
                                        align={index % 2 === 0 ? 'left' : 'right'}
                                    />
                                ))}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Waypoint = ({ data, index, align }) => {
    return (
        <motion.div
            className={`waypoint-row align-${align}`}
            initial={{ opacity: 0, x: align === 'left' ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            <div className="waypoint-marker">
                <div className={`node-circle theme-${data.color}`}>
                    <div className="node-core"></div>
                </div>
                <div className="node-connector"></div>
            </div>

            <div className={`waypoint-card theme-${data.color}`}>
                <div className="card-header">
                    <span className="waypoint-id">{data.id}</span>
                    <span className="waypoint-date">{data.date}</span>
                </div>
                <h3 className="waypoint-role">{data.role}</h3>
                <h4 className="waypoint-org">{data.org}</h4>
                <div className="waypoint-sector">SECTOR: {data.sector}</div>

                <p className="waypoint-desc">{data.desc}</p>

                <div className="waypoint-tech">
                    {data.tech.map(t => (
                        <span key={t} className="tech-chip">{t}</span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default Experience;
