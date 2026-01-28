/**
 * NEXUS-POINT Landing Page - Interactive Engine
 * High-velocity data analytics platform
 */

(function() {
    'use strict';

    // ===== DOM Elements =====
    const cursorGlow = document.getElementById('cursorGlow');
    const header = document.getElementById('header');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const meshCanvas = document.getElementById('meshCanvas');
    const bentoGrid = document.getElementById('bentoGrid');
    const analyticsShowcase = document.getElementById('analyticsShowcase');
    const integrationsGrid = document.getElementById('integrationsGrid');
    const pricingGrid = document.getElementById('pricingGrid');
    const pricingToggle = document.getElementById('pricingToggle');

    // ===== Cursor Glow Effect =====
    if (cursorGlow) {
        document.addEventListener('mousemove', (e) => {
            cursorGlow.style.left = e.clientX + 'px';
            cursorGlow.style.top = e.clientY + 'px';
        });
    }

    // ===== Header Scroll Effect =====
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    });

    // ===== Mobile Menu =====
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active');
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
            });
        });
    }

    // ===== 3D Topographical Mesh Canvas =====
    function initMeshCanvas() {
        if (!meshCanvas) return;
        
        const ctx = meshCanvas.getContext('2d');
        let width, height;
        let mouseX = 0, mouseY = 0;
        let scrollY = 0;
        let particles = [];
        let connections = [];

        function resize() {
            width = meshCanvas.width = window.innerWidth;
            height = meshCanvas.height = window.innerHeight;
            initParticles();
        }

        function initParticles() {
            particles = [];
            const gridSize = 60;
            const cols = Math.ceil(width / gridSize) + 1;
            const rows = Math.ceil(height / gridSize) + 1;

            for (let i = 0; i < cols; i++) {
                for (let j = 0; j < rows; j++) {
                    particles.push({
                        x: i * gridSize,
                        y: j * gridSize,
                        baseX: i * gridSize,
                        baseY: j * gridSize,
                        z: 0,
                        vz: 0
                    });
                }
            }
        }

        function updateParticles() {
            const time = Date.now() * 0.001;
            
            particles.forEach((p, i) => {
                const dx = p.baseX - mouseX;
                const dy = p.baseY - mouseY;
                const dist = Math.sqrt(dx * dx + dy * dy);
                const maxDist = 200;
                
                // Wave effect based on scroll
                const waveOffset = scrollY * 0.002;
                const wave = Math.sin(p.baseX * 0.01 + time + waveOffset) * 
                            Math.cos(p.baseY * 0.01 + time * 0.5) * 20;
                
                // Mouse interaction
                let mouseInfluence = 0;
                if (dist < maxDist) {
                    mouseInfluence = (1 - dist / maxDist) * 30;
                }
                
                p.z += (wave + mouseInfluence - p.z) * 0.1;
                p.x = p.baseX + Math.sin(time + i * 0.1) * 2;
                p.y = p.baseY + Math.cos(time + i * 0.1) * 2;
            });
        }

        function drawMesh() {
            ctx.clearRect(0, 0, width, height);
            
            // Draw connections
            ctx.strokeStyle = 'rgba(59, 130, 246, 0.1)';
            ctx.lineWidth = 1;
            
            const gridSize = 60;
            const cols = Math.ceil(width / gridSize) + 1;
            
            particles.forEach((p, i) => {
                const col = i % cols;
                const row = Math.floor(i / cols);
                
                // Right connection
                if (col < cols - 1) {
                    const right = particles[i + 1];
                    if (right) {
                        const alpha = Math.min(0.3, (p.z + right.z) / 80);
                        ctx.strokeStyle = `rgba(59, 130, 246, ${0.05 + alpha})`;
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y - p.z * 0.5);
                        ctx.lineTo(right.x, right.y - right.z * 0.5);
                        ctx.stroke();
                    }
                }
                
                // Bottom connection
                const bottom = particles[i + cols];
                if (bottom) {
                    const alpha = Math.min(0.3, (p.z + bottom.z) / 80);
                    ctx.strokeStyle = `rgba(59, 130, 246, ${0.05 + alpha})`;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y - p.z * 0.5);
                    ctx.lineTo(bottom.x, bottom.y - bottom.z * 0.5);
                    ctx.stroke();
                }
            });

            // Draw particles (nodes)
            particles.forEach(p => {
                const intensity = Math.min(1, p.z / 30);
                const size = 1 + intensity * 2;
                
                ctx.beginPath();
                ctx.arc(p.x, p.y - p.z * 0.5, size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(59, 130, 246, ${0.2 + intensity * 0.5})`;
                ctx.fill();
            });
        }

        function animate() {
            updateParticles();
            drawMesh();
            requestAnimationFrame(animate);
        }

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        window.addEventListener('scroll', () => {
            scrollY = window.pageYOffset;
        });

        window.addEventListener('resize', resize);
        resize();
        animate();
    }

    // ===== Bento Grid Content & Animation =====
    function initBentoGrid() {
        if (!bentoGrid) return;

        const cards = [
            {
                size: 'large',
                icon: 'neural',
                color: 'emerald',
                title: 'Neural Query Engine',
                description: 'Our AI-powered query optimizer understands intent, not just syntax. Ask questions in natural language.',
                hasVisual: true
            },
            {
                size: 'medium',
                icon: 'stream',
                color: 'cobalt',
                title: 'Real-Time Streams',
                description: 'Process millions of events per second with sub-millisecond latency.',
                hasVisual: true
            },
            {
                size: 'medium',
                icon: 'anomaly',
                color: 'ruby',
                title: 'Anomaly Detection',
                description: 'ML-powered alerts that learn your baseline and surface critical deviations.',
                hasVisual: true
            },
            { size: 'small', color: 'emerald', metric: '40x', label: 'Faster Processing' },
            { size: 'small', color: 'cobalt', metric: '200+', label: 'Integrations' },
            { size: 'small', color: 'ruby', metric: 'SOC 2', label: 'Type II Certified' },
            {
                size: 'wide',
                icon: 'dashboard',
                color: 'cobalt',
                title: 'Adaptive Dashboards',
                description: 'Dashboards that reorganize based on what matters most. Context-aware layouts that surface critical metrics.',
                hasDashboard: true
            }
        ];

        cards.forEach((card, index) => {
            const cardEl = document.createElement('div');
            cardEl.className = `bento-card bento-${card.size}`;
            cardEl.setAttribute('data-index', index);
            cardEl.style.transitionDelay = `${index * 0.05}s`;

            let content = '<div class="card-glow"></div><div class="card-content">';

            if (card.size === 'small') {
                content += `
                    <div class="card-icon ${card.color}">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                        </svg>
                    </div>
                    <span class="card-metric">${card.metric}</span>
                    <span class="card-metric-label">${card.label}</span>
                `;
            } else if (card.size === 'wide') {
                content += `
                    <div class="card-left">
                        <div class="card-icon ${card.color}">
                            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                                <rect x="4" y="4" width="24" height="24" rx="4" stroke="currentColor" stroke-width="2"/>
                            </svg>
                        </div>
                        <h3 class="card-title">${card.title}</h3>
                        <p class="card-description">${card.description}</p>
                    </div>
                    <div class="card-right dashboard-preview">
                        <div class="dash-widget"></div>
                        <div class="dash-widget"></div>
                        <div class="dash-widget wide"></div>
                        <div class="dash-widget"></div>
                        <div class="dash-widget"></div>
                    </div>
                `;
            } else {
                content += `
                    <div class="card-icon ${card.color}">
                        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                            <circle cx="16" cy="16" r="12" stroke="currentColor" stroke-width="2"/>
                        </svg>
                    </div>
                    <h3 class="card-title">${card.title}</h3>
                    <p class="card-description">${card.description}</p>
                `;

                if (card.hasVisual) {
                    if (card.icon === 'neural') {
                        content += `
                            <div class="card-visual query-visual">
                                <div class="query-line"><span class="query-prompt">→</span> Show revenue where growth > 15%</div>
                                <div class="query-result">
                                    <div class="result-bar" style="--width: 85%; --color: var(--emerald);"></div>
                                    <div class="result-bar" style="--width: 72%; --color: var(--cobalt);"></div>
                                    <div class="result-bar" style="--width: 94%; --color: var(--emerald);"></div>
                                </div>
                            </div>
                        `;
                    } else if (card.icon === 'stream') {
                        content += `
                            <div class="card-visual stream-visual">
                                <div class="stream-line"></div>
                                <div class="stream-line"></div>
                                <div class="stream-line"></div>
                            </div>
                        `;
                    } else if (card.icon === 'anomaly') {
                        content += `
                            <div class="card-visual anomaly-visual">
                                <svg class="anomaly-graph" viewBox="0 0 200 60">
                                    <path class="graph-line" d="M0,30 Q25,30 50,25 T100,30 T150,15 T200,30" stroke="var(--ruby)" stroke-width="2" fill="none"/>
                                    <circle class="anomaly-point" cx="150" cy="15" r="6" fill="var(--ruby)"/>
                                </svg>
                            </div>
                        `;
                    }
                }
            }

            content += '</div>';
            cardEl.innerHTML = content;
            bentoGrid.appendChild(cardEl);
        });

        // Intersection Observer for staggered reveal
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        bentoGrid.querySelectorAll('.bento-card').forEach(card => {
            observer.observe(card);
        });
    }

    // ===== Analytics Showcase =====
    function initAnalytics() {
        if (!analyticsShowcase) return;

        analyticsShowcase.innerHTML = `
            <div class="analytics-card-stack">
                <div class="analytics-card active" data-card="1">
                    <div class="analytics-card-header">
                        <span class="analytics-label">Revenue Forecast</span>
                        <span class="analytics-badge emerald">+23.4%</span>
                    </div>
                    <div class="analytics-chart">
                        <svg viewBox="0 0 400 120">
                            <defs>
                                <linearGradient id="chartGrad1" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stop-color="var(--emerald)" stop-opacity="0.3"/>
                                    <stop offset="100%" stop-color="var(--emerald)" stop-opacity="0"/>
                                </linearGradient>
                            </defs>
                            <path d="M0,100 Q50,90 100,70 T200,50 T300,30 T400,20 V120 H0 Z" fill="url(#chartGrad1)"/>
                            <path class="chart-line" d="M0,100 Q50,90 100,70 T200,50 T300,30 T400,20" stroke="var(--emerald)" stroke-width="3" fill="none"/>
                        </svg>
                    </div>
                    <div class="analytics-metrics">
                        <div class="metric"><span class="metric-value">$2.4M</span><span class="metric-label">Current MRR</span></div>
                        <div class="metric"><span class="metric-value">$3.1M</span><span class="metric-label">Q4 Projection</span></div>
                    </div>
                </div>
                <div class="analytics-card" data-card="2">
                    <div class="analytics-card-header">
                        <span class="analytics-label">User Engagement</span>
                        <span class="analytics-badge cobalt">Live</span>
                    </div>
                    <div class="engagement-grid">
                        ${Array.from({length: 12}, (_, i) => `<div class="engagement-cell" style="--intensity: ${0.3 + Math.random() * 0.7};"></div>`).join('')}
                    </div>
                </div>
                <div class="analytics-card" data-card="3">
                    <div class="analytics-card-header">
                        <span class="analytics-label">System Health</span>
                        <span class="analytics-badge ruby">Alert</span>
                    </div>
                    <div class="health-indicators">
                        <div class="health-ring">
                            <svg viewBox="0 0 100 100">
                                <circle cx="50" cy="50" r="40" stroke="rgba(255,255,255,0.1)" stroke-width="8" fill="none"/>
                                <circle cx="50" cy="50" r="40" stroke="var(--emerald)" stroke-width="8" fill="none" 
                                    stroke-dasharray="220 40" stroke-linecap="round" transform="rotate(-90 50 50)"/>
                            </svg>
                            <span class="health-value">87%</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="analytics-nav">
                <button class="analytics-nav-btn active" data-target="1">Revenue</button>
                <button class="analytics-nav-btn" data-target="2">Engagement</button>
                <button class="analytics-nav-btn" data-target="3">Health</button>
            </div>
        `;

        // Analytics navigation
        const navBtns = analyticsShowcase.querySelectorAll('.analytics-nav-btn');
        const cards = analyticsShowcase.querySelectorAll('.analytics-card');

        navBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const target = btn.dataset.target;
                
                navBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                cards.forEach(card => {
                    card.classList.remove('active');
                    if (card.dataset.card === target) {
                        card.classList.add('active');
                    }
                });
            });
        });
    }

    // ===== Integrations Grid =====
    function initIntegrations() {
        if (!integrationsGrid) return;

        const integrations = [
            { name: 'Snowflake', icon: '❄️' },
            { name: 'BigQuery', icon: '📊' },
            { name: 'Databricks', icon: '⚡' },
            { name: 'Redshift', icon: '🔴' },
            { name: 'PostgreSQL', icon: '🐘' },
            { name: 'MongoDB', icon: '🍃' },
            { name: 'Kafka', icon: '📬' },
            { name: '+193', icon: '➕', isMore: true }
        ];

        integrations.forEach(int => {
            const card = document.createElement('div');
            card.className = `integration-card${int.isMore ? ' more-integrations' : ''}`;
            
            if (int.isMore) {
                card.innerHTML = `
                    <span class="integration-count">${int.name}</span>
                    <span class="integration-name">More</span>
                `;
            } else {
                card.innerHTML = `
                    <div class="integration-icon">
                        <svg viewBox="0 0 48 48" fill="none">
                            <rect x="8" y="8" width="32" height="32" rx="8" stroke="currentColor" stroke-width="2"/>
                            <text x="24" y="30" text-anchor="middle" font-size="16">${int.icon}</text>
                        </svg>
                    </div>
                    <span class="integration-name">${int.name}</span>
                `;
            }
            
            integrationsGrid.appendChild(card);
        });
    }

    // ===== Pricing Grid =====
    function initPricing() {
        if (!pricingGrid) return;

        const plans = [
            {
                name: 'Starter',
                description: 'For teams getting started with data analytics',
                monthlyPrice: 299,
                annualPrice: 239,
                features: ['Up to 10M events/month', '5 team members', 'Basic dashboards', 'Email support'],
                featured: false
            },
            {
                name: 'Professional',
                description: 'For growing teams that need more power',
                monthlyPrice: 799,
                annualPrice: 639,
                features: ['Up to 100M events/month', 'Unlimited team members', 'Advanced dashboards & AI', 'Priority support', 'Custom integrations'],
                featured: true
            },
            {
                name: 'Enterprise',
                description: 'For organizations with advanced needs',
                monthlyPrice: null,
                annualPrice: null,
                features: ['Unlimited events', 'Dedicated infrastructure', 'SLA guarantees', '24/7 dedicated support', 'Custom onboarding'],
                featured: false
            }
        ];

        plans.forEach(plan => {
            const card = document.createElement('div');
            card.className = `pricing-card${plan.featured ? ' featured' : ''}`;
            
            let priceHTML = '';
            if (plan.monthlyPrice) {
                priceHTML = `
                    <span class="currency">$</span>
                    <span class="price" data-monthly="${plan.monthlyPrice}" data-annual="${plan.annualPrice}">${plan.monthlyPrice}</span>
                    <span class="period">/mo</span>
                `;
            } else {
                priceHTML = '<span class="price-custom">Custom</span>';
            }

            card.innerHTML = `
                ${plan.featured ? '<div class="featured-badge">Most Popular</div>' : ''}
                <div class="pricing-header">
                    <h3 class="plan-name">${plan.name}</h3>
                    <p class="plan-description">${plan.description}</p>
                </div>
                <div class="pricing-amount">${priceHTML}</div>
                <ul class="plan-features">
                    ${plan.features.map(f => `
                        <li>
                            <svg viewBox="0 0 20 20"><path d="M5 10l3 3 7-7" stroke="var(--emerald)" stroke-width="2" fill="none"/></svg>
                            ${f}
                        </li>
                    `).join('')}
                </ul>
                <button class="${plan.featured ? 'btn-primary' : 'btn-glass'} btn-full">
                    ${plan.monthlyPrice ? 'Get Started' : 'Contact Sales'}
                </button>
            `;
            
            pricingGrid.appendChild(card);
        });

        // Pricing toggle
        if (pricingToggle) {
            let isAnnual = false;
            
            pricingToggle.addEventListener('click', () => {
                isAnnual = !isAnnual;
                pricingToggle.classList.toggle('active', isAnnual);
                
                const labels = document.querySelectorAll('.toggle-label');
                labels[0].classList.toggle('active', !isAnnual);
                labels[1].classList.toggle('active', isAnnual);
                
                document.querySelectorAll('.price[data-monthly]').forEach(price => {
                    const value = isAnnual ? price.dataset.annual : price.dataset.monthly;
                    animateValue(price, parseInt(price.textContent), parseInt(value), 300);
                });
            });
        }
    }

    // ===== Animate Number Value =====
    function animateValue(element, start, end, duration) {
        const startTime = performance.now();
        
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(start + (end - start) * eased);
            element.textContent = current;
            
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        
        requestAnimationFrame(update);
    }

    // ===== Hero Stats Counter =====
    function initStatsCounter() {
        const stats = document.querySelectorAll('.stat-value[data-count]');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseFloat(el.dataset.count);
                    animateValue(el, 0, target, 2000);
                    observer.unobserve(el);
                }
            });
        }, { threshold: 0.5 });

        stats.forEach(stat => observer.observe(stat));
    }

    // ===== Smooth Scroll =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ===== Initialize =====
    document.addEventListener('DOMContentLoaded', () => {
        initMeshCanvas();
        initBentoGrid();
        initAnalytics();
        initIntegrations();
        initPricing();
        initStatsCounter();
    });

})();
