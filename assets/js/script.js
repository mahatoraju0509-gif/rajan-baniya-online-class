// ============================================
// राजन बानिया सर Online Class - Main Script
// ============================================

const CONFIG = {
    TEACHER_NAME: 'राजन बानिया सर',
    DEVELOPER_NAME: 'Raju Mahato',
    ACCESS_CODE: 'RBN-2026-001',
    ZOOM_LINK: 'https://zoom.us/j/123456789',
    YOUTUBE_LINK: 'https://youtube.com/rajanbaniya',
};

let isAccessGranted = false;
let accessCode = CONFIG.ACCESS_CODE;

const loadingScreen = document.getElementById('loading-screen');
const mainApp = document.getElementById('main-app');
const accessModal = document.getElementById('access-modal');
const accessCodeInput = document.getElementById('access-code-input');
const accessStatus = document.getElementById('access-status');
const sessionOverlay = document.getElementById('sessionOverlay');

window.addEventListener('load', function() {
    var sessionActive = localStorage.getItem('rajanBaniyaSession');
    var savedCode = localStorage.getItem('rajanBaniyaCode');
    var sessionTime = localStorage.getItem('rajanBaniyaAccessTime');
    var currentCode = CONFIG.ACCESS_CODE;
    var now = Date.now();
    var timeout = 3600000;
    
    if (sessionActive === 'true' && savedCode === currentCode) {
        if (sessionTime && (now - parseInt(sessionTime)) < timeout) {
            isAccessGranted = true;
            setTimeout(function() {
                loadingScreen.classList.add('hidden');
                mainApp.style.display = 'block';
                updateAccessStatus(true);
                revealContent();
                loadContent();
            }, 600);
        } else {
            localStorage.removeItem('rajanBaniyaSession');
            localStorage.removeItem('rajanBaniyaCode');
            localStorage.removeItem('rajanBaniyaAccessTime');
            isAccessGranted = false;
            setTimeout(function() {
                loadingScreen.classList.add('hidden');
                mainApp.style.display = 'block';
                updateAccessStatus(false);
                loadContent();
                setTimeout(function() { showAccessModal(); }, 500);
            }, 600);
        }
    } else {
        localStorage.removeItem('rajanBaniyaSession');
        localStorage.removeItem('rajanBaniyaCode');
        localStorage.removeItem('rajanBaniyaAccessTime');
        isAccessGranted = false;
        setTimeout(function() {
            loadingScreen.classList.add('hidden');
            mainApp.style.display = 'block';
            updateAccessStatus(false);
            loadContent();
            setTimeout(function() { showAccessModal(); }, 500);
        }, 600);
    }
});

document.querySelectorAll('.nav-link').forEach(function(link) {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        var page = this.dataset.page;
        navigateTo(page);
    });
});

document.querySelector('.hamburger').addEventListener('click', function() {
    document.querySelector('.nav-menu').classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(function(link) {
    link.addEventListener('click', function() {
        document.querySelector('.nav-menu').classList.remove('active');
    });
});

function navigateTo(page) {
    document.querySelectorAll('.nav-link').forEach(function(link) {
        link.classList.remove('active');
        if (link.dataset.page === page) link.classList.add('active');
    });
    var sectionMap = {
        'home': 'hero',
        'notice': 'notice-board',
        'class': 'class-section',
        'syllabus': 'syllabus-section',
        'gallery': 'gallery-section',
        'about': 'about-teacher'
    };
    var sectionId = sectionMap[page] || 'hero';
    scrollToSection(sectionId);
}

function scrollToSection(id) {
    var element = document.getElementById(id);
    if (element) {
        var offset = 80;
        var position = element.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: position, behavior: 'smooth' });
    }
}

window.addEventListener('scroll', function() {
    var navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

function showAccessModal() {
    accessModal.classList.add('show');
    setTimeout(function() { accessCodeInput.focus(); }, 100);
    if (sessionOverlay) {
        sessionOverlay.classList.remove('show');
    }
}

function closeModal() {
    accessModal.classList.remove('show');
    if (sessionOverlay) {
        sessionOverlay.classList.remove('show');
    }
}

accessModal.addEventListener('click', function(e) {
    if (e.target === this) closeModal();
});

accessCodeInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') validateAccess();
});

function validateAccess() {
    var code = accessCodeInput.value.trim().toUpperCase();
    if (code === accessCode) {
        isAccessGranted = true;
        localStorage.setItem('rajanBaniyaSession', 'true');
        localStorage.setItem('rajanBaniyaCode', code);
        localStorage.setItem('rajanBaniyaLastCode', accessCode);
        localStorage.setItem('rajanBaniyaAccessTime', Date.now());
        updateAccessStatus(true);
        closeModal();
        showNotification('✅ Access Granted! Welcome!', 'success');
        revealContent();
        if (sessionOverlay) {
            sessionOverlay.classList.remove('show');
        }
    } else {
        showNotification('❌ Invalid Code! Try again.', 'error');
        accessCodeInput.value = '';
        accessCodeInput.focus();
        accessCodeInput.style.borderColor = '#F43F5E';
        setTimeout(function() {
            accessCodeInput.style.borderColor = '';
        }, 1500);
    }
}

function updateAccessStatus(granted) {
    var statusEl = document.getElementById('access-status');
    if (granted) {
        statusEl.innerHTML = '✅ Access Granted';
        var lockIcon = document.querySelector('.access-code-status .fa-lock');
        if (lockIcon) {
            lockIcon.className = 'fas fa-unlock';
            lockIcon.style.color = '#D4A853';
        }
    } else {
        statusEl.innerHTML = '🔒 Locked';
        var unlockIcon = document.querySelector('.access-code-status .fa-unlock');
        if (unlockIcon) {
            unlockIcon.className = 'fas fa-lock';
            unlockIcon.style.color = '#F43F5E';
        }
    }
}

function revealContent() {
    document.querySelectorAll('.locked-content').forEach(function(el) {
        el.style.display = 'block';
    });
    document.querySelectorAll('.feature-card').forEach(function(card) {
        card.classList.add('unlocked');
        var lockEl = card.querySelector('.feature-lock');
        if (lockEl) {
            lockEl.innerHTML = '<i class="fas fa-check-circle"></i> ✅ Unlocked';
            lockEl.style.background = 'rgba(16,185,129,0.2)';
            lockEl.style.color = '#10B981';
        }
    });
    loadClasses();
    loadSyllabus();
    loadGallery();
}

function showNotification(message, type) {
    type = type || 'info';
    var colors = {
        success: '#10B981',
        error: '#F43F5E',
        info: '#D4A853'
    };
    var notif = document.createElement('div');
    notif.style.cssText = 
        'position:fixed; bottom:30px; right:30px; padding:14px 22px;' +
        'border-radius:10px; font-weight:600; z-index:9999;' +
        'box-shadow:0 25px 50px -12px rgba(0,0,0,0.5);' +
        'animation:slideUp 0.4s ease; max-width:350px;' +
        'background:' + (colors[type] || colors.info) + '; color:white;';
    notif.textContent = message;
    document.body.appendChild(notif);
    setTimeout(function() {
        notif.style.opacity = '0';
        notif.style.transform = 'translateY(20px)';
        notif.style.transition = 'all 0.4s ease';
        setTimeout(function() {
            if (notif.parentNode) notif.remove();
        }, 400);
    }, 3000);
}

function loadContent() {
    loadNotices();
    loadAbout();
    loadDeveloper();
}

function loadNotices() {
    var container = document.getElementById('notice-container');
    var notices = [];
    var savedNotices = localStorage.getItem('rajanBaniyaNotices');
    if (savedNotices) {
        try {
            var parsed = JSON.parse(savedNotices);
            if (parsed.length > 0) notices = parsed;
        } catch(e) {}
    }
    if (notices.length === 0) {
        notices = [
            { date: '2026-01-15', title: '📢 New Semester Starts', desc: 'Welcome to the new semester!' },
            { date: '2026-01-12', title: '📝 Assignment Submission', desc: 'Submit assignments before deadline.' },
            { date: '2026-01-10', title: '🎥 Live Class Today', desc: 'Join live class at 4:00 PM.' }
        ];
    }
    container.innerHTML = notices.map(function(notice) {
        return '<div class="notice-card">' +
            '<div class="notice-date"><i class="far fa-calendar-alt"></i> ' + notice.date + '</div>' +
            '<div class="notice-title">' + notice.title + '</div>' +
            '<div class="notice-desc">' + notice.desc + '</div>' +
        '</div>';
    }).join('');
}

function loadClasses() {
    var container = document.getElementById('class-container');
    if (isAccessGranted) {
        var zoomLink = localStorage.getItem('rajanBaniyaZoomLink') || CONFIG.ZOOM_LINK;
        var youtubeLink = localStorage.getItem('rajanBaniyaYoutubeLink') || CONFIG.YOUTUBE_LINK;
        var classes = [
            { icon: 'fa-video', title: '🎥 Live Class', desc: 'Join interactive Zoom classes', link: zoomLink, linkText: 'Join Live Class' },
            { icon: 'fa-play-circle', title: '📺 Recordings', desc: 'Watch recorded sessions', link: youtubeLink, linkText: 'Watch Recordings' }
        ];
        container.innerHTML = classes.map(function(cls) {
            return '<div class="class-card">' +
                '<div class="class-icon"><i class="fas ' + cls.icon + '"></i></div>' +
                '<h3>' + cls.title + '</h3>' +
                '<p>' + cls.desc + '</p>' +
                '<a href="' + cls.link + '" target="_blank" class="class-link">' + cls.linkText + ' <i class="fas fa-arrow-right"></i></a>' +
            '</div>';
        }).join('');
    } else {
        container.innerHTML = 
            '<div class="locked-message" style="grid-column:1/-1;">' +
                '<i class="fas fa-lock"></i>' +
                '<h3>🔒 Access Required</h3>' +
                '<p>Enter the access code to join live classes</p>' +
                '<button class="btn-primary" onclick="showAccessModal()">Unlock Now</button>' +
            '</div>';
    }
}

function loadSyllabus() {
    var container = document.getElementById('syllabus-container');
    if (isAccessGranted) {
        var syllabus = JSON.parse(localStorage.getItem('rajanBaniyaSyllabus') || '[]');
        if (syllabus.length === 0) {
            syllabus = [
                { name: 'Module 1: Introduction', status: 'completed' },
                { name: 'Module 2: Core Concepts', status: 'completed' },
                { name: 'Module 3: Advanced Topics', status: 'pending' },
                { name: 'Module 4: Practical Applications', status: 'pending' },
                { name: 'Module 5: Final Project', status: 'pending' }
            ];
        }
        container.innerHTML = syllabus.map(function(item) {
            return '<div class="syllabus-item">' +
                '<span class="syllabus-name">' + item.name + '</span>' +
                '<span class="syllabus-status ' + item.status + '">' + item.status.charAt(0).toUpperCase() + item.status.slice(1) + '</span>' +
            '</div>';
        }).join('');
    } else {
        container.innerHTML = 
            '<div class="locked-message">' +
                '<i class="fas fa-lock"></i>' +
                '<h3>🔒 Access Required</h3>' +
                '<p>Enter the access code to view syllabus</p>' +
                '<button class="btn-primary" onclick="showAccessModal()">Unlock Now</button>' +
            '</div>';
    }
}

function loadGallery() {
    var container = document.getElementById('gallery-container');
    if (isAccessGranted) {
        var items = [
            { icon: 'fa-image', label: 'Class Photo 1' },
            { icon: 'fa-image', label: 'Class Photo 2' },
            { icon: 'fa-image', label: 'Event Photo 1' },
            { icon: 'fa-image', label: 'Event Photo 2' },
            { icon: 'fa-image', label: 'Student Activity' },
            { icon: 'fa-image', label: 'Group Photo' }
        ];
        container.innerHTML = items.map(function(item) {
            return '<div class="gallery-item">' +
                '<i class="fas ' + item.icon + '"></i>' +
                '<div class="gallery-label">' + item.label + '</div>' +
            '</div>';
        }).join('');
    } else {
        container.innerHTML = 
            '<div class="locked-message" style="grid-column:1/-1;">' +
                '<i class="fas fa-lock"></i>' +
                '<h3>🔒 Access Required</h3>' +
                '<p>Enter the access code to view gallery</p>' +
                '<button class="btn-primary" onclick="showAccessModal()">Unlock Now</button>' +
            '</div>';
    }
}

function loadAbout() {
    var container = document.getElementById('about-container');
    var teacherName = 'राजन बानिया सर';
    var teacherAbout = 'are a passionate educator with over 10 years of experience. Your teaching methodology combines traditional wisdom with modern technology.';
    container.innerHTML = 
        '<div class="about-image" style="background:linear-gradient(135deg,#D4A853,#B8943F)"><i class="fas fa-chalkboard-teacher"></i></div>' +
        '<div class="about-content">' +
            '<h3>About <span class="teacher-name" style="color:#D4A853">' + teacherName + '</span></h3>' +
            '<p><strong>' + teacherName + '</strong> ' + teacherAbout + '</p>' +
            '<div class="about-details">' +
                '<div class="detail-item"><div class="detail-label">📚 Experience</div><div class="detail-value">10+ Years</div></div>' +
                '<div class="detail-item"><div class="detail-label">🎓 Students</div><div class="detail-value">500+</div></div>' +
                '<div class="detail-item"><div class="detail-label">📖 Subjects</div><div class="detail-value">Math, Science</div></div>' +
                '<div class="detail-item"><div class="detail-label">⭐ Rating</div><div class="detail-value">4.9/5</div></div>' +
            '</div>' +
        '</div>';
}

function loadDeveloper() {
    var container = document.getElementById('developer-container');
    var devName = 'Raju Mahato';
    var marketValue = '₹5,00,000+';
    container.innerHTML = 
        '<div class="developer-avatar"><i class="fas fa-code"></i></div>' +
        '<h3>' + devName + '</h3>' +
        '<div class="developer-title">Full Stack Developer</div>' +
        '<p>Hi, I\'m Raju Mahato, the developer behind this premium online learning platform.</p>' +
        '<div class="dev-skills">' +
            '<span class="skill-tag">HTML5</span>' +
            '<span class="skill-tag">CSS3</span>' +
            '<span class="skill-tag">JavaScript</span>' +
            '<span class="skill-tag">PowerShell</span>' +
            '<span class="skill-tag">UI/UX</span>' +
        '</div>' +
        '<p style="margin-top:15px;font-size:0.9rem;color:var(--text-muted);">' +
            '<i class="fas fa-crown" style="color:#D4A853;"></i> ' +
            'Market Value: <strong style="color:var(--text-primary);">' + marketValue + '</strong>' +
        '</p>';
}

console.log('%c 🚀 राजन बानिया सर Online Class ', 'background:linear-gradient(135deg,#D4A853,#B8943F);color:#fff;font-size:18px;font-weight:bold;padding:12px 20px;border-radius:10px;');
console.log('%c 👨‍💻 Developed by: Raju Mahato ', 'color:#D4A853;font-size:13px;');
var style = document.createElement('style');
style.textContent = '@keyframes slideUp{from{opacity:0;transform:translateY(30px);}to{opacity:1;transform:translateY(0);}}';
document.head.appendChild(style);
