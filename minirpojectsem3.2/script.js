// Main Application Script for OrganMatch AI - Complete Version

class OrganMatchApp {
    constructor() {
        this.medicalData = null;
        this.medicalCharts = null;
        this.currentUser = null;
        this.activeSection = 'home';
        this.emergencyMode = false;
        this.crossmatchRunning = false;
        this.init();
    }

    async init() {
        console.log('🚀 Initializing OrganMatch AI Application...');
        
        // Setup theme first
        this.setupTheme();
        
        // Setup basic event listeners
        this.setupEventListeners();
        
        // Wait for medical data
        await this.waitForMedicalData();
        
        // Initialize all components
        this.setupNavigation();
        this.setupAnimations();
        this.setupInteractions();
        this.setup3DGraphics();
        this.setupCrossmatchSimulation();
        this.setupDashboard();
        this.setupDonorPortal();
        
        // Initialize charts
        await this.waitForCharts();
        
        // Start animations
        this.startAnimations();
        
        // Update UI with data
        this.updateUIWithData();
        
        console.log('✅ OrganMatch AI Application Initialized Successfully');
        
        // Show welcome notification
        setTimeout(() => {
            this.showNotification('Welcome to OrganMatch AI - Medical Compatibility Platform', 'info');
        }, 1000);
    }

    // Theme Management
    setupTheme() {
        this.themeToggle = document.querySelector('.theme-toggle');
        this.currentTheme = localStorage.getItem('theme') || 'dark';
        
        // Apply theme
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        
        // Setup toggle
        this.themeToggle?.addEventListener('click', () => {
            this.toggleTheme();
        });
        
        // Add theme transition
        document.documentElement.style.transition = 'background-color 0.3s ease, color 0.3s ease';
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', this.currentTheme);
        localStorage.setItem('theme', this.currentTheme);
        
        // Dispatch theme change event
        window.dispatchEvent(new CustomEvent('themechange', {
            detail: { theme: this.currentTheme }
        }));
        
        // Update charts if they exist
        if (this.medicalCharts) {
            this.medicalCharts.updateChartsForTheme(this.currentTheme);
        }
        
        // Show notification
        this.showNotification(`Theme changed to ${this.currentTheme} mode`, 'info');
    }

    // Wait for medical data
    async waitForMedicalData() {
        return new Promise((resolve) => {
            if (window.getMedicalData) {
                this.medicalData = window.getMedicalData();
                resolve();
            } else {
                window.addEventListener('medicalDataReady', (e) => {
                    this.medicalData = e.detail.data;
                    resolve();
                });
            }
        });
    }

    // Wait for charts
    async waitForCharts() {
        return new Promise((resolve) => {
            if (window.initMedicalCharts) {
                this.medicalCharts = window.initMedicalCharts();
                resolve();
            } else {
                window.addEventListener('chartsReady', (e) => {
                    this.medicalCharts = e.detail.charts;
                    resolve();
                });
            }
        });
    }

    // Navigation Setup
    setupNavigation() {
        this.nav = document.querySelector('.medical-nav');
        this.mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        this.navMenu = document.querySelector('.nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.navIndicator = document.querySelector('.nav-indicator');
        
        // Mobile menu toggle
        this.mobileMenuBtn?.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleMobileMenu();
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.nav.contains(e.target) && this.navMenu?.classList.contains('active')) {
                this.closeMobileMenu();
            }
        });
        
        // Nav link clicks
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                this.navigateToSection(targetId);
                this.closeMobileMenu();
            });
        });
        
        // Setup nav indicator
        this.setupNavIndicator();
        
        // Emergency button
        const emergencyBtn = document.querySelector('.emergency-btn');
        emergencyBtn?.addEventListener('click', () => {
            this.handleEmergency();
        });
    }

    toggleMobileMenu() {
        this.navMenu?.classList.toggle('active');
        this.mobileMenuBtn?.classList.toggle('active');
        
        // Animate hamburger to X
        const spans = this.mobileMenuBtn?.querySelectorAll('span');
        if (spans) {
            spans.forEach(span => span.classList.toggle('active'));
        }
    }

    closeMobileMenu() {
        this.navMenu?.classList.remove('active');
        this.mobileMenuBtn?.classList.remove('active');
        const spans = this.mobileMenuBtn?.querySelectorAll('span');
        if (spans) {
            spans.forEach(span => span.classList.remove('active'));
        }
    }

    navigateToSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            // Update active section
            this.activeSection = sectionId;
            
            // Update active nav link
            this.navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
            
            // Scroll to section
            window.scrollTo({
                top: section.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Update nav indicator
            this.updateNavIndicator();
            
            // Dispatch section change event
            window.dispatchEvent(new CustomEvent('sectionchange', {
                detail: { section: sectionId }
            }));
        }
    }

    setupNavIndicator() {
        if (!this.navIndicator) return;
        
        // Initial positioning
        this.updateNavIndicator();
        
        // Update on scroll
        window.addEventListener('scroll', () => {
            this.updateNavIndicator();
        });
    }

    updateNavIndicator() {
        const activeLink = document.querySelector('.nav-link.active');
        if (activeLink && this.navIndicator) {
            const linkRect = activeLink.getBoundingClientRect();
            const navRect = document.querySelector('.nav-links').getBoundingClientRect();
            
            gsap.to(this.navIndicator, {
                width: linkRect.width,
                x: linkRect.left - navRect.left,
                duration: 0.3,
                ease: 'power2.out'
            });
        }
    }

    // Animations Setup
    setupAnimations() {
        // Initialize GSAP
        if (typeof gsap !== 'undefined') {
            this.setupGSAPAnimations();
        }
        
        // Setup counters
        this.setupCounterAnimations();
        
        // Setup scroll animations
        this.setupScrollAnimations();
        
        // Setup hover effects
        this.setupHoverEffects();
    }

    setupGSAPAnimations() {
        // Register ScrollTrigger if available
        if (typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);
            
            // Animate sections on scroll
            gsap.utils.toArray('[data-animate]').forEach(element => {
                gsap.from(element, {
                    scrollTrigger: {
                        trigger: element,
                        start: 'top 80%',
                        end: 'bottom 20%',
                        toggleActions: 'play none none reverse'
                    },
                    y: 50,
                    opacity: 0,
                    duration: 1,
                    ease: 'power3.out'
                });
            });
            
            // Parallax effects
            gsap.utils.toArray('[data-parallax]').forEach(element => {
                gsap.to(element, {
                    scrollTrigger: {
                        trigger: element,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: 1
                    },
                    y: (element.dataset.parallax || 0.5) * 100,
                    ease: 'none'
                });
            });
        }
        
        // Hero animations
        this.animateHeroSection();
    }

    animateHeroSection() {
        const heroTitle = document.querySelector('.hero-title');
        const heroStats = document.querySelector('.hero-stats');
        const heroActions = document.querySelector('.hero-actions');
        
        if (heroTitle && gsap) {
            gsap.from(heroTitle.children, {
                y: 100,
                opacity: 0,
                stagger: 0.2,
                duration: 1,
                ease: 'power3.out',
                delay: 0.5
            });
            
            gsap.from(heroStats?.children || [], {
                y: 50,
                opacity: 0,
                stagger: 0.1,
                duration: 0.8,
                ease: 'power2.out',
                delay: 1
            });
            
            gsap.from(heroActions?.children || [], {
                y: 30,
                opacity: 0,
                stagger: 0.1,
                duration: 0.6,
                ease: 'power2.out',
                delay: 1.5
            });
        }
    }

    setupCounterAnimations() {
        const counters = document.querySelectorAll('.stat-value[data-target]');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        counters.forEach(counter => observer.observe(counter));
    }

    animateCounter(element) {
        const target = parseFloat(element.dataset.target);
        const duration = 2000;
        const startTime = Date.now();
        const startValue = 0;
        const isDecimal = target.toString().includes('.');
        
        const updateCounter = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Cubic ease out
            const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
            
            const currentValue = startValue + (target - startValue) * easeOutCubic(progress);
            
            if (isDecimal) {
                element.textContent = currentValue.toFixed(1);
            } else {
                element.textContent = Math.floor(currentValue).toLocaleString();
            }
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                if (isDecimal) {
                    element.textContent = target.toFixed(1);
                } else {
                    element.textContent = target.toLocaleString();
                }
            }
        };
        
        updateCounter();
    }

    setupScrollAnimations() {
        // Add scroll-based animations
        window.addEventListener('scroll', () => {
            this.handleScrollAnimations();
        });
    }

    handleScrollAnimations() {
        const scrollY = window.scrollY;
        const heroSection = document.querySelector('.hero-section');
        
        // Parallax effect for medical wave
        const medicalWave = document.querySelector('.medical-wave');
        if (medicalWave && heroSection) {
            const heroHeight = heroSection.offsetHeight;
            const parallaxValue = (scrollY / heroHeight) * 50;
            medicalWave.style.transform = `translateY(${parallaxValue}px)`;
        }
        
        // Navbar shadow on scroll
        if (this.nav) {
            if (scrollY > 50) {
                this.nav.style.boxShadow = 'var(--shadow-elevation-medium)';
            } else {
                this.nav.style.boxShadow = 'none';
            }
        }
    }

    setupHoverEffects() {
        // Magnetic buttons
        document.querySelectorAll('[data-magnetic]').forEach(element => {
            element.addEventListener('mousemove', (e) => {
                this.handleMagneticEffect(e, element);
            });
            
            element.addEventListener('mouseleave', () => {
                this.resetMagneticEffect(element);
            });
        });
        
        // Interactive cards
        document.querySelectorAll('.test-item, .data-card, .dashboard-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.animateCardHover(card, true);
            });
            
            card.addEventListener('mouseleave', () => {
                this.animateCardHover(card, false);
            });
        });
    }

    handleMagneticEffect(e, element) {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        gsap.to(element, {
            x: x * 0.3,
            y: y * 0.3,
            duration: 0.5,
            ease: 'power2.out'
        });
    }

    resetMagneticEffect(element) {
        gsap.to(element, {
            x: 0,
            y: 0,
            duration: 0.7,
            ease: 'elastic.out(1, 0.5)'
        });
    }

    animateCardHover(card, isHovering) {
        if (isHovering) {
            gsap.to(card, {
                y: -8,
                scale: 1.02,
                duration: 0.3,
                ease: 'power2.out',
                boxShadow: 'var(--shadow-elevation-medium)'
            });
        } else {
            gsap.to(card, {
                y: 0,
                scale: 1,
                duration: 0.3,
                ease: 'power2.out',
                boxShadow: ''
            });
        }
    }

    // Interactive Elements
    setupInteractions() {
        // Test item interactions
        document.querySelectorAll('.test-item').forEach(item => {
            item.addEventListener('click', () => {
                this.handleTestItemClick(item);
            });
        });
        
        // HLA antigen interactions
        document.querySelectorAll('.hla-antigen').forEach(antigen => {
            antigen.addEventListener('click', () => {
                this.handleHLAAntigenClick(antigen);
            });
        });
        
        // Action buttons
        document.querySelectorAll('.action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.target.dataset.action || e.target.closest('[data-action]')?.dataset.action;
                if (action) {
                    this.handleAction(action, e.target);
                }
            });
        });
        
        // Primary buttons
        document.querySelectorAll('.primary-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.handlePrimaryButtonClick(btn);
            });
        });
    }

    handleTestItemClick(item) {
        const testType = item.dataset.test;
        const testName = item.querySelector('h4')?.textContent;
        
        // Show test details
        this.showTestDetails(testType, testName);
        
        // Highlight related tests
        this.highlightRelatedTests(testType);
        
        // Animate click
        gsap.to(item, {
            scale: 0.95,
            duration: 0.1,
            yoyo: true,
            repeat: 1
        });
    }

    showTestDetails(testType, testName) {
        // This would show a modal with test details
        // For now, show a notification
        this.showNotification(`Viewing details for: ${testName}`, 'info');
    }

    highlightRelatedTests(testType) {
        // Remove existing highlights
        document.querySelectorAll('.test-item').forEach(item => {
            item.classList.remove('highlighted');
        });
        
        // Add highlight to matching tests
        document.querySelectorAll(`[data-test="${testType}"]`).forEach(item => {
            item.classList.add('highlighted');
            
            // Add glow effect
            gsap.to(item, {
                boxShadow: '0 0 20px var(--primary)',
                duration: 0.3
            });
        });
    }

    handleHLAAntigenClick(antigen) {
        const match = antigen.dataset.match === 'true';
        const antigenName = antigen.querySelector('span')?.textContent;
        
        // Toggle match status for demo
        antigen.dataset.match = (!match).toString();
        
        // Update appearance
        if (!match) {
            antigen.style.borderColor = 'var(--success)';
            antigen.style.backgroundColor = 'rgba(40, 167, 69, 0.1)';
            antigen.querySelector('span').style.color = 'var(--success)';
        } else {
            antigen.style.borderColor = 'var(--danger)';
            antigen.style.backgroundColor = 'rgba(220, 53, 69, 0.1)';
            antigen.querySelector('span').style.color = 'var(--danger)';
        }
        
        // Animate
        gsap.to(antigen, {
            scale: 1.3,
            duration: 0.2,
            yoyo: true,
            repeat: 1,
            ease: 'power2.out'
        });
        
        // Update match score
        this.updateHLAMatchScore();
    }

    updateHLAMatchScore() {
        const antigens = document.querySelectorAll('.hla-antigen');
        const matches = Array.from(antigens).filter(a => a.dataset.match === 'true').length;
        const total = antigens.length;
        const score = `${matches}/${total}`;
        
        const scoreElement = document.querySelector('.match-score');
        if (scoreElement) {
            scoreElement.textContent = score;
            
            // Animate score update
            gsap.from(scoreElement, {
                scale: 1.5,
                duration: 0.3,
                ease: 'back.out(1.7)'
            });
        }
        
        // Update progress bars
        this.updateHLAProgressBars(matches, total);
    }

    updateHLAProgressBars(matches, total) {
        const progressBars = document.querySelectorAll('.progress-fill');
        const percentage = (matches / total) * 100;
        
        progressBars.forEach(bar => {
            gsap.to(bar, {
                width: `${percentage}%`,
                duration: 0.5,
                ease: 'power2.out'
            });
        });
    }

    handleAction(action, element) {
        switch(action) {
            case 'start-scan':
                this.startCompatibilityScan();
                break;
            case 'learn-testing':
                this.showTestingInfo();
                break;
            case 'update-profile':
                this.updateDonorProfile();
                break;
            case 'download-report':
                this.downloadReport();
                break;
            case 'share-status':
                this.shareStatus();
                break;
            default:
                console.log(`Action: ${action}`);
        }
        
        // Animate button click
        this.animateButtonClick(element);
    }

    animateButtonClick(button) {
        gsap.to(button, {
            scale: 0.95,
            duration: 0.1,
            yoyo: true,
            repeat: 1,
            ease: 'power2.inOut'
        });
    }

    handlePrimaryButtonClick(button) {
        const text = button.querySelector('span')?.textContent;
        
        if (text?.includes('Compatibility Scan')) {
            this.startCompatibilityScan();
        } else if (text?.includes('Emergency Match')) {
            this.handleEmergency();
        } else if (text?.includes('Respond')) {
            this.respondToEmergency();
        }
    }

    startCompatibilityScan() {
        this.showNotification('Starting comprehensive compatibility scan...', 'info');
        
        // Simulate scan progress
        const progressBar = document.createElement('div');
        progressBar.className = 'scan-progress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            height: 4px;
            background: linear-gradient(90deg, var(--primary), var(--success));
            z-index: 10000;
            width: 0%;
            transition: width 0.3s;
        `;
        document.body.appendChild(progressBar);
        
        // Animate progress
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 10;
            progressBar.style.width = `${Math.min(progress, 100)}%`;
            
            if (progress >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    progressBar.remove();
                    this.showNotification('Compatibility scan complete! Results available.', 'success');
                    
                    // Update dashboard with results
                    this.updateDashboardWithScanResults();
                }, 500);
            }
        }, 100);
    }

    // 3D Graphics
    setup3DGraphics() {
        this.initHeartAnimation();
        this.initDNAStrand();
    }

    initHeartAnimation() {
        const canvas = document.getElementById('heart-canvas');
        if (!canvas || typeof THREE === 'undefined') return;
        
        try {
            // Setup scene
            this.scene = new THREE.Scene();
            this.camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
            this.renderer = new THREE.WebGLRenderer({ 
                canvas, 
                alpha: true, 
                antialias: true 
            });
            
            this.renderer.setSize(canvas.clientWidth, canvas.clientHeight);
            this.renderer.setClearColor(0x000000, 0);
            this.renderer.setPixelRatio(window.devicePixelRatio);
            
            // Create heart
            this.createHeartModel();
            
            // Add lights
            this.setupLights();
            
            // Position camera
            this.camera.position.z = 5;
            
            // Start animation
            this.animateHeart();
            
            // Handle resize
            window.addEventListener('resize', () => this.handleHeartResize());
            
        } catch (error) {
            console.warn('3D Heart animation failed:', error);
            this.createFallbackHeartAnimation(canvas);
        }
    }

    createHeartModel() {
        // Create a simple heart shape using a combination of geometries
        const group = new THREE.Group();
        
        // Main heart shape
        const heartShape = new THREE.Shape();
        heartShape.moveTo(0, 0.25);
        heartShape.bezierCurveTo(0.25, 0.25, 0.5, 0, 0, -0.5);
        heartShape.bezierCurveTo(-0.5, 0, -0.25, 0.25, 0, 0.25);
        
        const extrudeSettings = {
            depth: 0.1,
            bevelEnabled: true,
            bevelSegments: 2,
            steps: 2,
            bevelSize: 0.05,
            bevelThickness: 0.05
        };
        
        const geometry = new THREE.ExtrudeGeometry(heartShape, extrudeSettings);
        const material = new THREE.MeshPhongMaterial({ 
            color: 0xff0033,
            emissive: 0x660022,
            shininess: 100,
            transparent: true,
            opacity: 0.9
        });
        
        this.heart = new THREE.Mesh(geometry, material);
        group.add(this.heart);
        
        // Add pulsing effect
        this.heartPulse = { scale: 1, direction: 1 };
        
        this.scene.add(group);
    }

    setupLights() {
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
        this.scene.add(ambientLight);
        
        // Directional light
        const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
        directionalLight.position.set(5, 5, 5);
        this.scene.add(directionalLight);
        
        // Point light for glow effect
        const pointLight = new THREE.PointLight(0xff0033, 2, 10);
        pointLight.position.set(0, 0, 2);
        this.scene.add(pointLight);
    }

    animateHeart() {
        if (!this.heart) return;
        
        const animate = () => {
            requestAnimationFrame(animate);
            
            // Rotate heart
            this.heart.rotation.x += 0.01;
            this.heart.rotation.y += 0.01;
            
            // Pulsing effect
            this.heartPulse.scale += 0.01 * this.heartPulse.direction;
            if (this.heartPulse.scale > 1.1 || this.heartPulse.scale < 0.9) {
                this.heartPulse.direction *= -1;
            }
            this.heart.scale.setScalar(this.heartPulse.scale);
            
            this.renderer.render(this.scene, this.camera);
        };
        
        animate();
    }

    handleHeartResize() {
        const canvas = document.getElementById('heart-canvas');
        if (!canvas || !this.camera || !this.renderer) return;
        
        this.camera.aspect = canvas.clientWidth / canvas.clientHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    }

    createFallbackHeartAnimation(canvas) {
        // Create a CSS-based fallback animation
        canvas.style.background = 'radial-gradient(circle, rgba(255,0,51,0.2) 0%, rgba(255,0,51,0.1) 70%, transparent 100%)';
        canvas.style.display = 'flex';
        canvas.style.alignItems = 'center';
        canvas.style.justifyContent = 'center';
        
        const heartIcon = document.createElement('div');
        heartIcon.innerHTML = '❤️';
        heartIcon.style.fontSize = '80px';
        heartIcon.style.animation = 'pulse 2s infinite';
        
        canvas.innerHTML = '';
        canvas.appendChild(heartIcon);
    }

    initDNAStrand() {
        // Create animated DNA strand in the background
        const wave = document.querySelector('.medical-wave');
        if (!wave) return;
        
        const dnaContainer = document.createElement('div');
        dnaContainer.className = 'dna-container';
        dnaContainer.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            overflow: hidden;
            z-index: -1;
        `;
        
        // Create multiple DNA strands
        for (let i = 0; i < 5; i++) {
            const dna = this.createDNAStrand(i);
            dnaContainer.appendChild(dna);
        }
        
        wave.appendChild(dnaContainer);
    }

    createDNAStrand(index) {
        const dna = document.createElement('div');
        dna.className = 'dna-strand';
        dna.style.cssText = `
            position: absolute;
            width: 2px;
            height: 200%;
            background: linear-gradient(to bottom, 
                transparent 0%, 
                var(--primary) 20%, 
                var(--primary) 80%, 
                transparent 100%);
            left: ${20 + index * 15}%;
            top: -100%;
            opacity: ${0.1 + index * 0.1};
            animation: dnaFloat ${10 + index * 2}s linear infinite;
        `;
        
        // Add animation keyframes
        const style = document.createElement('style');
        style.textContent = `
            @keyframes dnaFloat {
                0% { transform: translateY(-100%) rotate(${index * 10}deg); }
                100% { transform: translateY(100%) rotate(${index * 10 + 360}deg); }
            }
        `;
        document.head.appendChild(style);
        
        return dna;
    }

    // Crossmatch Simulation
    setupCrossmatchSimulation() {
        this.startCrossmatchBtn = document.getElementById('startCrossmatch');
        this.addAntibodyBtn = document.getElementById('addAntibody');
        this.resetCrossmatchBtn = document.getElementById('resetCrossmatch');
        this.sampleCells = document.querySelector('.sample-cells');
        this.antibodyParticles = document.querySelector('.antibody-particles');
        this.reactionChamber = document.querySelector('.chamber-view');
        
        if (!this.sampleCells) return;
        
        // Initialize simulation
        this.initCrossmatchSimulation();
        
        // Setup event listeners
        this.startCrossmatchBtn?.addEventListener('click', () => {
            this.startCrossmatchSimulation();
        });
        
        this.addAntibodyBtn?.addEventListener('click', () => {
            this.addAntibody();
        });
        
        this.resetCrossmatchBtn?.addEventListener('click', () => {
            this.resetCrossmatchSimulation();
        });
    }

    initCrossmatchSimulation() {
        // Create cells
        this.createCells(16);
        
        // Create initial antibodies
        for (let i = 0; i < 8; i++) {
            this.addAntibody();
        }
    }

    createCells(count) {
        if (!this.sampleCells) return;
        
        this.sampleCells.innerHTML = '';
        for (let i = 0; i < count; i++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.dataset.index = i;
            cell.style.setProperty('--i', i);
            this.sampleCells.appendChild(cell);
        }
    }

    addAntibody() {
        if (!this.antibodyParticles) return;
        
        const antibody = document.createElement('div');
        antibody.className = 'antibody';
        antibody.style.left = `${Math.random() * 80 + 10}%`;
        antibody.style.top = `${Math.random() * 80 + 10}%`;
        antibody.style.animationDelay = `${Math.random() * 2}s`;
        this.antibodyParticles.appendChild(antibody);
    }

    startCrossmatchSimulation() {
        if (this.crossmatchRunning) return;
        this.crossmatchRunning = true;
        
        this.showNotification('Crossmatch simulation started...', 'info');
        
        const cells = this.sampleCells.querySelectorAll('.cell');
        const antibodies = this.antibodyParticles.querySelectorAll('.antibody');
        
        let positiveReactions = 0;
        let totalReactions = 0;
        
        antibodies.forEach((antibody, index) => {
            setTimeout(() => {
                const randomCell = cells[Math.floor(Math.random() * cells.length)];
                this.simulateAntibodyBinding(antibody, randomCell, index);
                
                totalReactions++;
                if (Math.random() > 0.7) { // 30% chance of positive reaction for demo
                    positiveReactions++;
                }
                
                // Update result after all reactions
                if (totalReactions === antibodies.length) {
                    setTimeout(() => {
                        this.updateCrossmatchResult(positiveReactions, totalReactions);
                        this.crossmatchRunning = false;
                    }, 1000);
                }
            }, index * 300);
        });
    }

    simulateAntibodyBinding(antibody, cell, index) {
        const cellRect = cell.getBoundingClientRect();
        const antibodyRect = antibody.getBoundingClientRect();
        const containerRect = this.antibodyParticles.getBoundingClientRect();
        
        const targetX = cellRect.left - antibodyRect.left + (cellRect.width / 2);
        const targetY = cellRect.top - antibodyRect.top + (cellRect.height / 2);
        
        // Animate antibody movement
        gsap.to(antibody, {
            x: targetX,
            y: targetY,
            duration: 1.5,
            ease: 'power2.inOut',
            delay: index * 0.3,
            onComplete: () => {
                // Show binding effect
                const isPositive = Math.random() > 0.7;
                
                if (isPositive) {
                    // Positive reaction
                    antibody.style.backgroundColor = 'var(--danger)';
                    cell.style.backgroundColor = 'var(--danger)';
                    cell.style.boxShadow = '0 0 20px var(--danger)';
                    
                    // Add glow effect
                    gsap.to(cell, {
                        scale: 1.2,
                        duration: 0.3,
                        yoyo: true,
                        repeat: 2
                    });
                } else {
                    // Negative reaction
                    antibody.style.backgroundColor = 'var(--success)';
                    cell.style.backgroundColor = 'var(--primary)';
                }
                
                // Remove antibody after reaction
                setTimeout(() => {
                    antibody.style.opacity = '0';
                    setTimeout(() => {
                        if (antibody.parentNode) {
                            antibody.remove();
                        }
                    }, 500);
                }, 1000);
            }
        });
    }

    updateCrossmatchResult(positiveReactions, totalReactions) {
        if (!this.reactionChamber) return;
        
        const resultElement = this.reactionChamber.querySelector('.crossmatch-result');
        if (!resultElement) return;
        
        const resultText = resultElement.querySelector('.result-text');
        const resultDetail = resultElement.querySelector('.result-detail');
        
        const positivityRate = (positiveReactions / totalReactions) * 100;
        
        if (positivityRate > 30) {
            // Positive crossmatch
            resultText.textContent = 'Crossmatch: Positive';
            resultText.style.color = 'var(--danger)';
            resultDetail.textContent = `${positiveReactions} antibody reactions detected`;
            resultElement.style.backgroundColor = 'rgba(220, 53, 69, 0.1)';
            resultElement.style.borderColor = 'var(--danger)';
            
            this.showNotification('⚠️ Positive crossmatch detected! Further evaluation needed.', 'danger');
        } else {
            // Negative crossmatch
            resultText.textContent = 'Crossmatch: Negative';
            resultText.style.color = 'var(--success)';
            resultDetail.textContent = 'No significant antibody reactions';
            resultElement.style.backgroundColor = 'rgba(40, 167, 69, 0.1)';
            resultElement.style.borderColor = 'var(--success)';
            
            this.showNotification('✅ Crossmatch negative. Compatibility confirmed.', 'success');
        }
        
        // Animate result update
        gsap.from(resultElement, {
            scale: 0.8,
            duration: 0.5,
            ease: 'back.out(1.7)'
        });
    }

    resetCrossmatchSimulation() {
        this.crossmatchRunning = false;
        
        // Reset cells
        this.sampleCells.querySelectorAll('.cell').forEach(cell => {
            cell.style.backgroundColor = 'var(--primary)';
            cell.style.boxShadow = 'none';
            cell.style.transform = 'scale(1)';
        });
        
        // Clear antibodies
        if (this.antibodyParticles) {
            this.antibodyParticles.innerHTML = '';
        }
        
        // Reset result
        this.updateCrossmatchResult(0, 0);
        
        // Add new antibodies
        for (let i = 0; i < 8; i++) {
            this.addAntibody();
        }
        
        this.showNotification('Crossmatch simulation reset', 'info');
    }

    // Dashboard Setup
    setupDashboard() {
        this.updateCompatibilityMatrix();
        this.setupProbabilityRing();
        this.setupGeographicMap();
        this.updateUrgencyStatus();
        this.setupOrganFilters();
    }

    updateCompatibilityMatrix() {
        const matrixBody = document.querySelector('.matrix-body');
        if (!matrixBody || !this.medicalData) return;
        
        const matches = this.medicalData.currentMatches.slice(0, 4);
        const parameters = [
            { name: 'ABO Blood Type', key: 'bloodType' },
            { name: 'HLA Match', key: 'hlaMatch' },
            { name: 'Crossmatch', key: 'crossmatch' },
            { name: 'Size Match', key: 'size' },
            { name: 'Age Diff', key: 'age' },
            { name: 'Distance', key: 'distance' },
            { name: 'Priority Score', key: 'score' }
        ];
        
        matrixBody.innerHTML = '';
        parameters.forEach(param => {
            const row = document.createElement('div');
            row.className = 'matrix-row';
            
            let cells = `<div class="matrix-cell">${param.name}</div>`;
            
            matches.forEach((match, index) => {
                let value = '';
                let cssClass = '';
                
                switch(param.key) {
                    case 'bloodType':
                        value = match.donor.bloodType === match.recipient.bloodType ? 'Match' : 'Mismatch';
                        cssClass = value === 'Match' ? 'match' : 'mismatch';
                        break;
                    case 'hlaMatch':
                        const hlaScore = this.medicalData.calculateHLAMatch(match.donor.hla, match.recipient.hla);
                        value = `${Math.round(hlaScore * 6)}/6`;
                        cssClass = hlaScore >= 0.8 ? 'match' : hlaScore >= 0.6 ? 'partial' : 'mismatch';
                        break;
                    case 'crossmatch':
                        value = Math.random() > 0.3 ? 'Negative' : 'Positive';
                        cssClass = value === 'Negative' ? 'match' : 'mismatch';
                        break;
                    case 'size':
                        const sizeRatio = match.donor.weight / match.recipient.weight;
                        value = sizeRatio >= 0.8 && sizeRatio <= 1.2 ? 'Good' : 'Fair';
                        cssClass = value === 'Good' ? 'match' : 'partial';
                        break;
                    case 'age':
                        const ageDiff = Math.abs(match.donor.age - match.recipient.age);
                        value = `${ageDiff} years`;
                        cssClass = ageDiff <= 15 ? 'match' : ageDiff <= 30 ? 'partial' : 'mismatch';
                        break;
                    case 'distance':
                        value = `${match.distance || 0} km`;
                        cssClass = match.distance <= 200 ? 'match' : match.distance <= 500 ? 'partial' : 'mismatch';
                        break;
                    case 'score':
                        value = `${match.compatibility?.score || 0}%`;
                        cssClass = match.compatibility?.score >= 80 ? 'match' : 
                                  match.compatibility?.score >= 60 ? 'partial' : 'mismatch';
                        break;
                }
                
                cells += `<div class="matrix-cell ${cssClass}">${value}</div>`;
            });
            
            row.innerHTML = cells;
            matrixBody.appendChild(row);
        });
    }

    setupProbabilityRing() {
        const ring = document.querySelector('.probability-ring');
        const valueElement = document.querySelector('.probability-value .value');
        
        if (ring && valueElement && this.medicalData) {
            const matches = this.medicalData.currentMatches;
            const avgScore = matches.length > 0 
                ? Math.round(matches.reduce((sum, m) => sum + (m.compatibility?.score || 0), 0) / matches.length)
                : 80;
            
            const circumference = 565.48;
            const offset = circumference - (avgScore / 100) * circumference;
            
            // Animate ring
            gsap.to(ring, {
                strokeDashoffset: offset,
                duration: 2,
                ease: 'power2.out'
            });
            
            // Animate value
            let current = 0;
            const increment = avgScore / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= avgScore) {
                    current = avgScore;
                    clearInterval(timer);
                }
                valueElement.textContent = `${Math.round(current)}%`;
            }, 20);
        }
    }

    setupGeographicMap() {
        const donorDots = document.querySelectorAll('.map-donor');
        donorDots.forEach(dot => {
            dot.addEventListener('mouseenter', (e) => {
                const distance = e.target.dataset.distance || e.target.closest('.map-donor')?.dataset.distance;
                if (distance) {
                    const label = dot.querySelector('.donor-label');
                    if (label) {
                        const originalText = label.textContent;
                        label.textContent = `${distance} km`;
                        
                        // Animate
                        gsap.to(dot.querySelector('.donor-dot'), {
                            scale: 1.5,
                            duration: 0.3
                        });
                        
                        // Restore original text on mouse leave
                        dot.addEventListener('mouseleave', function restore() {
                            label.textContent = originalText.split(' ')[0];
                            gsap.to(dot.querySelector('.donor-dot'), {
                                scale: 1,
                                duration: 0.3
                            });
                            dot.removeEventListener('mouseleave', restore);
                        }, { once: true });
                    }
                }
            });
        });
    }

    updateUrgencyStatus() {
        const urgencyLevel = document.querySelector('.urgency-level');
        const timelineEvents = document.querySelectorAll('.timeline-event');
        
        if (urgencyLevel && this.medicalData) {
            const recipient = this.medicalData.sampleRecipients[0];
            const condition = recipient?.condition || 'Status 2';
            const levels = this.medicalData.getEmergencyLevels();
            const level = levels[condition];
            
            if (level) {
                urgencyLevel.className = `urgency-level ${condition.toLowerCase().replace(' ', '-')}`;
                urgencyLevel.querySelector('h4').textContent = condition;
                urgencyLevel.querySelector('p').textContent = level.level;
                urgencyLevel.querySelector('.time').textContent = `${level.maxWaitTime}h`;
            }
        }
        
        // Animate timeline
        timelineEvents.forEach((event, index) => {
            setTimeout(() => {
                event.style.opacity = '1';
                event.style.transform = 'translateX(0)';
            }, index * 300);
        });
    }

    setupOrganFilters() {
        const organButtons = document.querySelectorAll('.action-btn[data-organ]');
        organButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const organ = e.target.dataset.organ;
                this.filterByOrgan(organ);
                
                // Update active button
                organButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    }

    filterByOrgan(organ) {
        if (organ === 'all') {
            // Show all
            document.querySelectorAll('.matrix-row').forEach(row => {
                row.style.display = '';
            });
        } else {
            // Filter logic would go here
            this.showNotification(`Filtering for ${organ} transplants`, 'info');
        }
    }

    // Donor Portal
    setupDonorPortal() {
        this.updateDonorProfile();
        this.setupDonorActions();
    }

    updateDonorProfile() {
        const profileAvatar = document.querySelector('.profile-avatar i');
        const bloodType = document.querySelector('.profile-info .value:nth-child(1)');
        const hlaType = document.querySelector('.profile-info .value:nth-child(2)');
        const cmvStatus = document.querySelector('.profile-info .value:nth-child(3)');
        
        if (this.medicalData) {
            const donor = this.medicalData.sampleDonors[0];
            if (donor) {
                if (profileAvatar) {
                    profileAvatar.className = this.getOrganIcon(donor.organ);
                }
                if (bloodType) bloodType.textContent = donor.bloodType;
                if (hlaType) hlaType.textContent = this.formatHLA(donor.hla);
                if (cmvStatus) cmvStatus.textContent = donor.cmv;
            }
        }
    }

    getOrganIcon(organ) {
        const icons = {
            'Kidney': 'fas fa-kidneys',
            'Heart': 'fas fa-heart',
            'Liver': 'fas fa-liver',
            'Lungs': 'fas fa-lungs'
        };
        return icons[organ] || 'fas fa-user-md';
    }

    formatHLA(hla) {
        if (!hla) return 'Not specified';
        return `${hla.A?.[0]?.split('*')[1] || 'A'}, ${hla.B?.[0]?.split('*')[1] || 'B'}, ${hla.DRB1?.[0]?.split('*')[1] || 'DR'}`;
    }

    setupDonorActions() {
        const portalBtns = document.querySelectorAll('.portal-btn');
        portalBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const isPrimary = btn.classList.contains('primary');
                if (isPrimary) {
                    this.updateDonorProfile();
                    this.showNotification('Donor profile updated successfully', 'success');
                } else if (btn.textContent.includes('Download')) {
                    this.downloadReport();
                } else if (btn.textContent.includes('Share')) {
                    this.shareStatus();
                }
            });
        });
        
        // Emergency alert action
        const alertAction = document.querySelector('.alert-action');
        alertAction?.addEventListener('click', () => {
            this.respondToEmergency();
        });
    }

    downloadReport() {
        this.showNotification('Generating compatibility report...', 'info');
        
        // Simulate report generation
        setTimeout(() => {
            this.showNotification('Report downloaded successfully', 'success');
            
            // Create a dummy download
            const link = document.createElement('a');
            link.href = 'data:text/json;charset=utf-8,' + encodeURIComponent(
                JSON.stringify({
                    report: 'Compatibility Report',
                    date: new Date().toISOString(),
                    status: 'Generated'
                }, null, 2)
            );
            link.download = `organmatch-report-${Date.now()}.json`;
            link.click();
        }, 1500);
    }

    shareStatus() {
        if (navigator.share) {
            navigator.share({
                title: 'OrganMatch AI Status',
                text: 'Check out my donor compatibility status on OrganMatch AI',
                url: window.location.href
            });
        } else {
            this.showNotification('Link copied to clipboard', 'info');
            navigator.clipboard.writeText(window.location.href);
        }
    }

    respondToEmergency() {
        this.showNotification('🚨 Emergency response initiated! Connecting with transplant team...', 'danger');
        
        // Simulate emergency response
        setTimeout(() => {
            this.showNotification('✅ Transplant team notified. Preparing for emergency procedure.', 'success');
            
            // Update emergency alert
            const alert = document.querySelector('.emergency-alert');
            if (alert) {
                alert.innerHTML = `
                    <div class="alert-icon">
                        <i class="fas fa-check-circle"></i>
                    </div>
                    <div class="alert-content">
                        <h4>Emergency Response Activated</h4>
                        <p>Transplant team notified. Preparing organ transport.</p>
                    </div>
                    <div class="alert-time">
                        <span>ETA: 45 min</span>
                    </div>
                `;
                alert.style.borderColor = 'var(--success)';
            }
        }, 2000);
    }

    // Emergency Handling
    handleEmergency() {
        if (this.emergencyMode) return;
        
        this.emergencyMode = true;
        this.showNotification('🚨 EMERGENCY MODE ACTIVATED! Searching for urgent matches...', 'danger', 5000);
        
        // Add emergency class to body
        document.body.classList.add('emergency-active');
        
        // Pulse emergency button
        const emergencyBtn = document.querySelector('.emergency-btn');
        if (emergencyBtn) {
            gsap.to(emergencyBtn, {
                scale: 1.1,
                duration: 0.5,
                yoyo: true,
                repeat: -1
            });
        }
        
        // Simulate emergency search
        setTimeout(() => {
            if (this.medicalData) {
                const recipient = this.medicalData.sampleRecipients.find(r => r.condition === 'Status 1A') 
                    || this.medicalData.sampleRecipients[0];
                const emergencyMatch = this.medicalData.emergencyMatch(
                    recipient,
                    this.medicalData.sampleDonors
                );
                
                if (emergencyMatch) {
                    this.showEmergencyMatch(emergencyMatch);
                }
            }
            
            this.emergencyMode = false;
            document.body.classList.remove('emergency-active');
            if (emergencyBtn) {
                gsap.killTweensOf(emergencyBtn);
                emergencyBtn.style.transform = 'scale(1)';
            }
        }, 3000);
    }

    showEmergencyMatch(match) {
        // Create emergency match modal
        const modal = document.createElement('div');
        modal.className = 'emergency-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3><i class="fas fa-ambulance"></i> EMERGENCY MATCH FOUND!</h3>
                    <button class="modal-close"><i class="fas fa-times"></i></button>
                </div>
                <div class="modal-body">
                    <div class="match-info">
                        <div class="info-row">
                            <span class="label">Donor:</span>
                            <span class="value">${match.donor.id} (${match.donor.bloodType})</span>
                        </div>
                        <div class="info-row">
                            <span class="label">Recipient:</span>
                            <span class="value">${match.recipient.id} (${match.recipient.condition})</span>
                        </div>
                        <div class="info-row">
                            <span class="label">Compatibility:</span>
                            <span class="value success">${match.compatibility.score}%</span>
                        </div>
                        <div class="info-row">
                            <span class="label">Distance:</span>
                            <span class="value">${match.distance} km</span>
                        </div>
                        <div class="info-row">
                            <span class="label">Estimated Transport:</span>
                            <span class="value">${match.transportTime} hours</span>
                        </div>
                    </div>
                    <div class="modal-actions">
                        <button class="btn-danger" id="confirmEmergency">
                            <i class="fas fa-check-circle"></i> Confirm Emergency Transplant
                        </button>
                        <button class="btn-secondary" id="cancelEmergency">
                            <i class="fas fa-times-circle"></i> Cancel
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        // Add styles
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            animation: fadeIn 0.3s;
        `;
        
        document.body.appendChild(modal);
        
        // Close modal
        modal.querySelector('.modal-close').addEventListener('click', () => {
            modal.remove();
        });
        
        // Confirm emergency
        modal.querySelector('#confirmEmergency').addEventListener('click', () => {
            this.confirmEmergencyTransplant(match);
            modal.remove();
        });
        
        // Cancel
        modal.querySelector('#cancelEmergency').addEventListener('click', () => {
            modal.remove();
            this.showNotification('Emergency transplant cancelled', 'warning');
        });
    }

    confirmEmergencyTransplant(match) {
        this.showNotification('🚑 EMERGENCY TRANSPLANT CONFIRMED! Activating transplant protocol...', 'danger', 10000);
        
        // Simulate protocol activation
        setTimeout(() => {
            this.showNotification('✅ Transplant team mobilized. Organ transport initiated.', 'success');
            
            // Update dashboard
            this.updateDashboardWithEmergency(match);
        }, 2000);
    }

    // UI Updates
    updateUIWithData() {
        if (!this.medicalData) return;
        
        // Update hero stats with real data
        const stats = this.medicalData.getDashboardStatistics();
        
        // Update test indicators
        this.updateTestIndicators();
        
        // Update compatibility section
        this.updateCompatibilitySection();
        
        // Update statistics section
        this.updateStatisticsSection(stats);
    }

    updateTestIndicators() {
        const indicators = document.querySelectorAll('.indicator');
        indicators.forEach((indicator, index) => {
            setTimeout(() => {
                indicator.classList.add('active');
            }, index * 300);
        });
    }

    updateCompatibilitySection() {
        // Update test categories with real data
        const testCategories = document.querySelectorAll('.test-category');
        testCategories.forEach(category => {
            const categoryType = category.dataset.category;
            // Would update with real test data
        });
    }

    updateStatisticsSection(stats) {
        // Update data items
        const dataItems = document.querySelectorAll('.data-item');
        if (dataItems.length >= 4) {
            dataItems[0].querySelector('.data-value').textContent = stats.totals.donors.toLocaleString();
            dataItems[1].querySelector('.data-value').textContent = `${stats.successRate}%`;
            dataItems[2].querySelector('.data-value').textContent = stats.totals.activeMatches;
            dataItems[3].querySelector('.data-value').textContent = `${stats.averages.testingTime}h`;
        }
    }

    updateDashboardWithScanResults() {
        // Update compatibility matrix with new scan results
        this.updateCompatibilityMatrix();
        
        // Update probability ring
        this.setupProbabilityRing();
        
        // Show results notification
        this.showNotification('New compatibility results available in dashboard', 'success');
    }

    updateDashboardWithEmergency(match) {
        // Would update dashboard with emergency match data
        console.log('Emergency match data:', match);
    }

    // Notification System
    showNotification(message, type = 'info', duration = 3000) {
        // Remove existing notifications
        const existing = document.querySelectorAll('.notification');
        existing.forEach(notif => notif.remove());
        
        // Create notification
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        
        const icon = {
            'success': 'check-circle',
            'warning': 'exclamation-triangle',
            'danger': 'exclamation-circle',
            'info': 'info-circle'
        }[type] || 'info-circle';
        
        notification.innerHTML = `
            <div class="notification-icon">
                <i class="fas fa-${icon}"></i>
            </div>
            <div class="notification-content">
                <div class="notification-message">${message}</div>
            </div>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: var(--bg-card);
            border-left: 4px solid var(--${type});
            padding: 16px;
            border-radius: 12px;
            box-shadow: var(--shadow-elevation-high);
            display: flex;
            align-items: center;
            gap: 12px;
            z-index: 10000;
            max-width: 400px;
            transform: translateX(120%);
            transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 10);
        
        // Close button
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.style.transform = 'translateX(120%)';
            setTimeout(() => notification.remove(), 300);
        });
        
        // Auto-remove
        if (duration > 0) {
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.style.transform = 'translateX(120%)';
                    setTimeout(() => notification.remove(), 300);
                }
            }, duration);
        }
    }

    // Testing Info
    showTestingInfo() {
        this.showNotification('Opening testing guidelines and protocols...', 'info');
        
        // Would open a modal with testing information
        setTimeout(() => {
            // Simulate opening modal
            console.log('Testing information modal');
        }, 500);
    }

    // Event Listeners Setup
    setupEventListeners() {
        // Window events
        window.addEventListener('resize', this.handleWindowResize.bind(this));
        
        // Section change events
        window.addEventListener('sectionchange', (e) => {
            this.handleSectionChange(e.detail.section);
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardShortcuts(e);
        });
        
        // Print functionality
        const printBtn = document.querySelector('[data-action="print"]');
        printBtn?.addEventListener('click', () => {
            window.print();
        });
    }

    handleWindowResize() {
        // Debounce resize handling
        clearTimeout(this.resizeTimeout);
        this.resizeTimeout = setTimeout(() => {
            this.handleResize();
        }, 250);
    }

    handleResize() {
        // Update 3D graphics
        this.handleHeartResize();
        
        // Update charts
        if (this.medicalCharts) {
            this.medicalCharts.handleResize();
        }
        
        // Update mobile menu state
        if (window.innerWidth > 992) {
            this.closeMobileMenu();
        }
    }

    handleSectionChange(section) {
        // Update active section tracking
        this.activeSection = section;
        
        // Section-specific actions
        switch(section) {
            case 'compatibility':
                this.updateCompatibilitySection();
                break;
            case 'stats':
                this.updateStatisticsSection(this.medicalData?.getDashboardStatistics());
                break;
            case 'donor':
                this.updateDonorProfile();
                break;
        }
    }

    handleKeyboardShortcuts(e) {
        // Alt + T to toggle theme
        if (e.altKey && e.key === 't') {
            e.preventDefault();
            this.toggleTheme();
        }
        
        // Alt + E for emergency
        if (e.altKey && e.key === 'e') {
            e.preventDefault();
            this.handleEmergency();
        }
        
        // Escape to close modals/menus
        if (e.key === 'Escape') {
            this.closeMobileMenu();
            const modal = document.querySelector('.emergency-modal');
            if (modal) modal.remove();
        }
    }

    // Start all animations
    startAnimations() {
        // Start counter animations
        this.animateCounters();
        
        // Start DNA strand animations
        this.startDNAAnimations();
        
        // Start periodic updates
        this.startPeriodicUpdates();
    }

    animateCounters() {
        // Trigger counter animations
        const counters = document.querySelectorAll('.stat-value[data-target]');
        counters.forEach(counter => {
            if (!counter.hasAttribute('data-animated')) {
                this.animateCounter(counter);
                counter.setAttribute('data-animated', 'true');
            }
        });
    }

    startDNAAnimations() {
        // Ensure DNA strands are animating
        const dnaStrands = document.querySelectorAll('.dna-strand');
        dnaStrands.forEach(strand => {
            strand.style.animationPlayState = 'running';
        });
    }

    startPeriodicUpdates() {
        // Update dashboard every 30 seconds
        setInterval(() => {
            if (this.activeSection === 'dashboard') {
                this.updateCompatibilityMatrix();
            }
        }, 30000);
        
        // Simulate real-time updates
        setInterval(() => {
            this.simulateRealTimeUpdate();
        }, 10000);
    }

    simulateRealTimeUpdate() {
        // Simulate new donor availability
        if (Math.random() > 0.7) {
            const donors = document.querySelectorAll('.stat-value[data-target="48"]');
            donors.forEach(donor => {
                const current = parseInt(donor.textContent);
                if (current < 48) {
                    donor.textContent = (current + 1).toString();
                    donor.dataset.target = (current + 1).toString();
                    
                    // Animate update
                    gsap.from(donor, {
                        scale: 1.5,
                        duration: 0.3,
                        ease: 'back.out(1.7)'
                    });
                }
            });
        }
    }

    // Cleanup
    destroy() {
        // Clean up event listeners
        window.removeEventListener('resize', this.handleWindowResize);
        document.removeEventListener('keydown', this.handleKeyboardShortcuts);
        
        // Stop animations
        if (this.heartAnimationId) {
            cancelAnimationFrame(this.heartAnimationId);
        }
        
        // Remove notifications
        document.querySelectorAll('.notification').forEach(n => n.remove());
        
        console.log('OrganMatch AI Application Destroyed');
    }
}

// Initialize application
let organMatchApp = null;

document.addEventListener('DOMContentLoaded', () => {
    // Add loading state
    document.body.classList.add('loading');
    
    // Create loading animation
    const loadingScreen = document.createElement('div');
    loadingScreen.className = 'loading-screen';
    loadingScreen.innerHTML = `
        <div class="loading-content">
            <div class="loading-logo">
                <i class="fas fa-heartbeat"></i>
                <span>Organ<span class="match-gradient">Match</span>AI</span>
            </div>
            <div class="loading-spinner">
                <div class="spinner-circle"></div>
                <div class="spinner-text">Initializing Medical Systems...</div>
            </div>
            <div class="loading-progress">
                <div class="progress-bar">
                    <div class="progress-fill"></div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(loadingScreen);
    
    // Add loading styles
    const loadingStyles = document.createElement('style');
    loadingStyles.textContent = `
        .loading-screen {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: var(--bg-primary);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
        }
        
        .loading-content {
            text-align: center;
            max-width: 400px;
        }
        
        .loading-logo {
            font-size: 2.5rem;
            margin-bottom: 2rem;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 1rem;
        }
        
        .loading-spinner {
            margin-bottom: 2rem;
        }
        
        .spinner-circle {
            width: 60px;
            height: 60px;
            border: 4px solid var(--border-color);
            border-top-color: var(--primary);
            border-radius: 50%;
            margin: 0 auto 1rem;
            animation: spin 1s linear infinite;
        }
        
        .spinner-text {
            color: var(--text-secondary);
            font-size: 0.9rem;
        }
        
        .progress-bar {
            width: 200px;
            height: 4px;
            background: var(--bg-tertiary);
            border-radius: 2px;
            overflow: hidden;
            margin: 0 auto;
        }
        
        .progress-fill {
            height: 100%;
            background: linear-gradient(90deg, var(--primary), var(--success));
            width: 0%;
            animation: loading 2s ease-in-out infinite;
        }
        
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
        
        @keyframes loading {
            0%, 100% { width: 0%; }
            50% { width: 100%; }
        }
    `;
    document.head.appendChild(loadingStyles);
    
    // Simulate loading progress
    let progress = 0;
    const progressInterval = setInterval(() => {
        progress += Math.random() * 20;
        if (progress >= 100) {
            clearInterval(progressInterval);
            setTimeout(() => {
                loadingScreen.style.opacity = '0';
                setTimeout(() => {
                    loadingScreen.remove();
                    loadingStyles.remove();
                    document.body.classList.remove('loading');
                    
                    // Initialize app
                    organMatchApp = new OrganMatchApp();
                }, 300);
            }, 500);
        }
    }, 200);
});





// API Configuration
const API_BASE_URL = 'http://localhost:8000/api';
const API_CONFIG = {
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('access_token')}`
    }
};

// Example API calls
class OrganMatchAPI {
    constructor() {
        this.baseUrl = API_BASE_URL;
    }
    
    async login(email, password) {
        const response = await fetch(`${this.baseUrl}/auth/login`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ email, password })
        });
        return response.json();
    }
    
    async getDonors(params = {}) {
        const query = new URLSearchParams(params).toString();
        const response = await fetch(`${this.baseUrl}/donors?${query}`, {
            headers: API_CONFIG.headers
        });
        return response.json();
    }
    
    async getMatches(params = {}) {
        const query = new URLSearchParams(params).toString();
        const response = await fetch(`${this.baseUrl}/matches?${query}`, {
            headers: API_CONFIG.headers
        });
        return response.json();
    }
    
    async createMatch(donorId, recipientId, priority = 'standard') {
        const response = await fetch(`${this.baseUrl}/matches`, {
            method: 'POST',
            headers: API_CONFIG.headers,
            body: JSON.stringify({ donor_id: donorId, recipient_id: recipientId, match_priority: priority })
        });
        return response.json();
    }
    
    async getDashboardStats() {
        const response = await fetch(`${this.baseUrl}/matches/stats/dashboard`, {
            headers: API_CONFIG.headers
        });
        return response.json();
    }
}

// Initialize API
window.OrganMatchAPI = new OrganMatchAPI();







// Make app globally available
window.OrganMatchApp = OrganMatchApp;

