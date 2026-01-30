import { useState, useEffect } from 'react';
import Hero3D from '../assets/hero-3d.png';
import './Hero.css';

const Hero = () => {
    const [displayText, setDisplayText] = useState('');
    const [currentRole, setCurrentRole] = useState(0);
    const roles = ['Full Stack Developer', 'UI/UX Designer', 'Problem Solver', 'Creative Thinker'];

    useEffect(() => {
        let timeout;
        const currentRoleText = roles[currentRole];

        if (displayText.length < currentRoleText.length) {
            timeout = setTimeout(() => {
                setDisplayText(currentRoleText.slice(0, displayText.length + 1));
            }, 100);
        } else {
            timeout = setTimeout(() => {
                setDisplayText('');
                setCurrentRole((prev) => (prev + 1) % roles.length);
            }, 2000);
        }

        return () => clearTimeout(timeout);
    }, [displayText, currentRole]);

    const scrollToContact = () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    const scrollToProjects = () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="home" className="hero">
            <div className="hero-background">
                <div className="gradient-orb orb-1"></div>
                <div className="gradient-orb orb-2"></div>
                <div className="gradient-orb orb-3"></div>
            </div>

            <div className="container">
                <div className="hero-content">
                    <div className="hero-text">
                        <div className="hero-greeting animate-fadeInUp">
                            <span className="wave">👋</span>
                            <span>Hello, I'm</span>
                        </div>

                        <h1 className="hero-name heading-display animate-fadeInUp">
                            <span className="text-gradient">Your Name</span>
                        </h1>

                        <div className="hero-role animate-fadeInUp">
                            <span className="role-label">I'm a </span>
                            <span className="role-text text-gradient">{displayText}</span>
                            <span className="cursor">|</span>
                        </div>

                        <p className="hero-description animate-fadeInUp">
                            Crafting exceptional digital experiences through clean code and innovative design.
                            Passionate about building products that make a difference.
                        </p>

                        <div className="hero-cta animate-fadeInUp">
                            <button onClick={scrollToContact} className="btn btn-primary btn-lg">
                                Get In Touch
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path d="M4 10h12m0 0l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                            <button onClick={scrollToProjects} className="btn btn-secondary btn-lg">
                                View My Work
                            </button>
                        </div>

                        <div className="hero-stats animate-fadeInUp">
                            <div className="stat">
                                <div className="stat-value">5+</div>
                                <div className="stat-label">Years Experience</div>
                            </div>
                            <div className="stat">
                                <div className="stat-value">50+</div>
                                <div className="stat-label">Projects Completed</div>
                            </div>
                            <div className="stat">
                                <div className="stat-value">30+</div>
                                <div className="stat-label">Happy Clients</div>
                            </div>
                        </div>
                    </div>

                    <div className="hero-visual animate-fadeIn">
                        <div className="visual-container">


                            <div className="hero-product-showcase">
                                <div className="product-card">
                                    <div className="product-window">
                                        <div className="window-header">
                                            <div className="dots">
                                                <div className="dot red"></div>
                                                <div className="dot yellow"></div>
                                                <div className="dot green"></div>
                                            </div>
                                            <div className="window-search"></div>
                                        </div>
                                        <div className="window-body">
                                            <div className="preview-nav">
                                                <div className="nav-link active"></div>
                                                <div className="nav-link"></div>
                                                <div className="nav-link"></div>
                                            </div>
                                            <div className="preview-main">
                                                <div className="main-circle"></div>
                                                <div className="main-lines">
                                                    <div className="line full"></div>
                                                    <div className="line short"></div>
                                                </div>
                                            </div>
                                            <div className="preview-stats-row">
                                                <div className="stat-box">
                                                    <div className="stat-chart color-1"></div>
                                                </div>
                                                <div className="stat-box">
                                                    <div className="stat-chart color-2"></div>
                                                </div>
                                                <div className="stat-box">
                                                    <div className="stat-chart color-3"></div>
                                                </div>
                                            </div>
                                            <div className="preview-list">
                                                <div className="list-item">
                                                    <div className="item-icon color-1"></div>
                                                    <div className="item-line"></div>
                                                </div>
                                                <div className="list-item">
                                                    <div className="item-icon color-2"></div>
                                                    <div className="item-line"></div>
                                                </div>
                                                <div className="list-item">
                                                    <div className="item-icon color-3"></div>
                                                    <div className="item-line"></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="float-element float-clean">
                                        <span className="float-icon">✨</span> Clean Code
                                    </div>
                                    <div className="float-element float-modern">
                                        <span className="float-icon">🎨</span> Modern Design
                                    </div>
                                    <div className="float-element float-responsive">
                                        <span className="float-icon">📱</span> Responsive
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


        </section>
    );
};

export default Hero;
