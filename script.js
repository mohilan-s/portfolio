document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       FEATHER ICONS REPLACEMENT
       ========================================================================== */
    if (typeof feather !== 'undefined') {
        feather.replace();
    }

    /* ==========================================================================
       HEADER & NAVIGATION CONTROL
       ========================================================================== */
    const header = document.getElementById('header');
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky header on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile nav toggle
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            // Toggle icon menu / x
            const icon = mobileToggle.querySelector('i');
            if (icon) {
                if (navMenu.classList.contains('active')) {
                    icon.setAttribute('data-feather', 'x');
                } else {
                    icon.setAttribute('data-feather', 'menu');
                }
                feather.replace();
            }
        });
    }

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu) navMenu.classList.remove('active');
            const icon = mobileToggle?.querySelector('i');
            if (icon) {
                icon.setAttribute('data-feather', 'menu');
                feather.replace();
            }
        });
    });

    // Scroll spy active nav highlights
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    /* ==========================================================================
       TYPING TEXT ANIMATION
       ========================================================================== */
    const typingText = document.getElementById('typing-text');
    const roles = ["Network Engineer", "Cyber Security Specialist", "Data Protection Analyst"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typingText.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typingText.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at end of word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // Pause before starting new word
        }

        setTimeout(type, typingSpeed);
    }
    
    if (typingText) {
        setTimeout(type, 1000);
    }

    /* ==========================================================================
       INTERACTIVE SECURITY TERMINAL WIDGET
       ========================================================================== */
    const terminalInput = document.getElementById('terminal-input');
    const terminalOutput = document.getElementById('terminal-output');
    const terminalBody = document.getElementById('terminal-body');

    // Focus input on terminal area click
    if (terminalBody && terminalInput) {
        terminalBody.addEventListener('click', () => {
            terminalInput.focus();
        });
    }

    if (terminalInput) {
        terminalInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const command = terminalInput.value.trim().toLowerCase();
                processCommand(command);
                terminalInput.value = '';
                // Auto scroll to bottom
                setTimeout(() => {
                    terminalBody.scrollTop = terminalBody.scrollHeight;
                }, 50);
            }
        });
    }

    function addTerminalLine(text, styleClass = '') {
        const line = document.createElement('div');
        line.className = `terminal-line ${styleClass}`;
        line.textContent = text;
        terminalOutput.appendChild(line);
    }

    function processCommand(cmd) {
        // Echo current prompt
        addTerminalLine(`mohilan@security-core:~$ ${cmd}`, 'text-muted');

        if (cmd === '') return;

        const parts = cmd.split(' ');
        const mainCmd = parts[0];

        switch(mainCmd) {
            case 'help':
                addTerminalLine('Available commands:', 'text-cyan');
                addTerminalLine('  about       - Brief introduction of S. Mohilan');
                addTerminalLine('  skills      - Outline core technological strengths');
                addTerminalLine('  experience  - Operational timeline and audit history');
                addTerminalLine('  projects    - Highlight critical system integrations');
                addTerminalLine('  nmap        - Port scan & network security check');
                addTerminalLine('  ping        - Send ICMP echo request to core gateway');
                addTerminalLine('  contact     - Reveal encrypted callback coordinates');
                addTerminalLine('  clear       - Flush output history buffer');
                break;
                
            case 'about':
                addTerminalLine('Profile Summary:', 'text-cyan');
                addTerminalLine('Results-driven Network Engineer & Cyber Security Specialist with 7+ years of progressive IT experience, including 5+ years specializing in enterprise network design, VLAN segmentation, and next-generation firewall security (Fortinet). Focused on Zero Trust Architecture & compliance guidelines (ISO 27001).');
                break;
                
            case 'skills':
                addTerminalLine('Core Competencies Matrix:', 'text-cyan');
                addTerminalLine('  [✓] Networking: TCP/IP, OSI, LAN/WAN, BGP, OSPF, VLAN, VPN, SD-WAN');
                addTerminalLine('  [✓] Firewalls:  Fortinet FortiGate (200F), Cisco IOS Routers/Switches');
                addTerminalLine('  [✓] Security:   IDS/IPS, Zero Trust Architecture, Endpoint Defense, Splunk');
                addTerminalLine('  [✓] Code/Sys:   Python network automation, Linux administration, PRTG');
                addTerminalLine('  [✓] GRC:        ISO 27001 IT Auditing, GDPR compliance framework');
                break;
                
            case 'experience':
                addTerminalLine('Operational History Logs:', 'text-cyan');
                addTerminalLine('  - 2025-Present : Senior IT Administrator | Zahav International');
                addTerminalLine('  - 2025-2025    : Quality Assurance Executive | Fits Aviation');
                addTerminalLine('  - 2022-2024    : Network Administrator | Creative Vision (Pvt) Ltd');
                addTerminalLine('  - 2018-2018    : Network Technician | TRCSL');
                addTerminalLine('  - 2018-2020    : IT Training Instructor | CCMT Virtual Campus');
                break;
                
            case 'projects':
                addTerminalLine('System Deployments Archive:', 'text-cyan');
                addTerminalLine('  - Floor Infrastructure: Commissioned 250-user network floor (FortiGate, inter-VLAN).');
                addTerminalLine('  - Scale Expansion   : Upgraded subnets & switches, growing capacity to 200 users.');
                addTerminalLine('  - Sleep Monitor     : Built CV sleep-tracking alert pipeline (Python/OpenCV).');
                break;
                
            case 'clear':
                terminalOutput.innerHTML = '';
                break;
                
            case 'ping':
                addTerminalLine('PING mohilanc@gmail.com (10.0.96.761) 56(84) bytes of data.');
                let seq = 1;
                const interval = setInterval(() => {
                    if (seq > 4) {
                        clearInterval(interval);
                        addTerminalLine('--- mohilanc@gmail.com ping statistics ---');
                        addTerminalLine('4 packets transmitted, 4 received, 0% packet loss, time 3004ms');
                        terminalBody.scrollTop = terminalBody.scrollHeight;
                        return;
                    }
                    addTerminalLine(`64 bytes from mohilanc@gmail.com (10.0.96.761): icmp_seq=${seq} ttl=64 time=${(Math.random() * 20 + 5).toFixed(1)} ms`);
                    terminalBody.scrollTop = terminalBody.scrollHeight;
                    seq++;
                }, 500);
                break;
                
            case 'nmap':
                addTerminalLine('Starting Nmap 7.92 ( https://nmap.org ) at 2026-06-03 10:45');
                addTerminalLine('Nmap scan report for mohilan-core (127.0.0.1)');
                addTerminalLine('Host is up (0.000084s latency).');
                addTerminalLine('Not shown: 995 closed tcp ports (reset)');
                addTerminalLine('PORT     STATE SERVICE');
                addTerminalLine('22/tcp   open  ssh      (Terminal Console Active)');
                addTerminalLine('80/tcp   open  http     (Web Portfolio Service)');
                addTerminalLine('443/tcp  open  https    (Secure Portfolio Channel)');
                addTerminalLine('5060/tcp open  sip      (+94 77 9669 761)');
                addTerminalLine('8080/tcp open  http-alt (Python Network Monitor)');
                addTerminalLine('Nmap done: 1 IP address (1 host up) scanned in 0.28 seconds', 'text-green');
                break;
                
            case 'contact':
                addTerminalLine('Secure Callback Details:', 'text-cyan');
                addTerminalLine('  Phone:    +94 77 9669 761');
                addTerminalLine('  E-Mail:   mohilanc@gmail.com');
                addTerminalLine('  LinkedIn: linkedin.com/in/Mohilan');
                addTerminalLine('  Address:  Colombo, Sri Lanka');
                break;
                
            default:
                addTerminalLine(`shell: command not found: ${cmd}. Type 'help' for available system commands.`, 'text-red');
        }
    }

    /* ==========================================================================
       SKILLS CLASSIFICATION FILTER
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const skillCards = document.querySelectorAll('.skill-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Toggle active state
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            skillCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'block';
                    // Trigger reflow for transition
                    card.style.opacity = '1';
                } else {
                    card.style.opacity = '0';
                    card.style.display = 'none';
                }
            });
        });
    });

    /* ==========================================================================
       SKILLS BAR ANIMATION ON SCROLL
       ========================================================================== */
    const skillsSection = document.getElementById('skills');
    const skillBars = document.querySelectorAll('.skill-bar-inner');

    const animateSkillBars = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillBars.forEach(bar => {
                    const widthVal = bar.style.width; // Grab preconfigured inline style width
                    bar.style.width = widthVal;
                });
                observer.unobserve(entry.target);
            }
        });
    };

    // Initialize skillbar observer
    if (skillsSection && skillBars.length > 0) {
        // Pre-store actual widths and reset bars to 0% for animation trigger
        skillBars.forEach(bar => {
            const actualWidth = bar.style.width;
            bar.setAttribute('data-target-width', actualWidth);
            bar.style.width = '0%';
        });

        const skillsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bars = entry.target.querySelectorAll('.skill-bar-inner');
                    bars.forEach(bar => {
                        bar.style.width = bar.getAttribute('data-target-width');
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        skillsObserver.observe(skillsSection);
    }

    /* ==========================================================================
       CERTIFICATIONS SEARCH FILTER
       ========================================================================== */
    const certSearch = document.getElementById('cert-search');
    const certItems = document.querySelectorAll('.cert-badge-item');

    if (certSearch) {
        certSearch.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();

            certItems.forEach(item => {
                const name = item.getAttribute('data-name');
                if (name && name.includes(query)) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }

    /* ==========================================================================
       SCROLL REVEAL TRIGGERS
       ========================================================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));

    /* ==========================================================================
       SECURE CONTACT FORM WITH FIREWALL CAPTCHA
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const formCaptcha = document.getElementById('form-captcha');
    const captchaText = document.getElementById('captcha-code-txt').textContent.trim();
    const formSubmitBtn = document.getElementById('form-submit-btn');
    const formStatus = document.getElementById('form-status-msg');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const subject = document.getElementById('form-subject').value.trim();
            const message = document.getElementById('form-message').value.trim();
            const captchaInput = formCaptcha.value.trim();

            // Firewall verification check
            if (captchaInput !== captchaText) {
                formStatus.textContent = "FIREWALL REJECTION: IP validation failed. Please enter the correct code.";
                formStatus.className = "form-status-msg error";
                return;
            }

            // Simulate sending progress
            formSubmitBtn.disabled = true;
            formSubmitBtn.innerHTML = `<i data-feather="loader" class="btn-icon animate-spin"></i> Encrypting payload...`;
            if (typeof feather !== 'undefined') feather.replace();

            setTimeout(() => {
                formStatus.textContent = "TRANSMISSION DISPATCHED: Encrypted connection established. S. Mohilan will receive your details shortly.";
                formStatus.className = "form-status-msg success";
                
                // Reset form
                contactForm.reset();
                formSubmitBtn.disabled = false;
                formSubmitBtn.innerHTML = `<i data-feather="send" class="btn-icon"></i> Dispatch Transmission`;
                if (typeof feather !== 'undefined') feather.replace();
            }, 1800);
        });
    }

    // Mock Resume download button click warning
    const downloadCvBtn = document.getElementById('download-cv-btn');
    if (downloadCvBtn) {
        downloadCvBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert("Secure Document Access: In a live environment, this link will trigger a direct PDF download of S. Mohilan's CV.");
        });
    }
});
