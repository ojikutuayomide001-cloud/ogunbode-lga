/* ============================================
   LOCAL GOVERNMENT SERVICES DIRECTORY
   Main JavaScript File
   Ogunbode LGA, Lagos, Nigeria
   Technologies: JavaScript (ES5+), DOMParser, Fetch API
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all modules
    initMobileMenu();
    initScrollEffects();
    initContactForm();
    initNewsFilter();
    initSmoothScroll();
});

/* --- Mobile Menu Toggle --- */
function initMobileMenu() {
    var menuBtn = document.querySelector('.mobile-menu-btn');
    var navList = document.querySelector('nav ul');

    if (menuBtn && navList) {
        menuBtn.addEventListener('click', function() {
            navList.classList.toggle('show');
        });
    }
}

/* --- Smooth Scroll for Anchor Links --- */
function initSmoothScroll() {
    var anchors = document.querySelectorAll('a[href^="#"]');
    for (var i = 0; i < anchors.length; i++) {
        anchors[i].addEventListener('click', function(e) {
            e.preventDefault();
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    }
}

/* --- Scroll Effects --- */
function initScrollEffects() {
    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    var elements = document.querySelectorAll('.department-card, .news-item, .contact-info, .contact-form, .gallery-item');
    for (var i = 0; i < elements.length; i++) {
        elements[i].style.opacity = '0';
        elements[i].style.transform = 'translateY(20px)';
        elements[i].style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(elements[i]);
    }
}

/* --- Contact Form Handler --- */
function initContactForm() {
    var form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        var name = document.getElementById('name').value.trim();
        var email = document.getElementById('email').value.trim();
        var subject = document.getElementById('subject').value;
        var message = document.getElementById('message').value.trim();

        if (!name || !email || !subject || !message) {
            showNotification('Please fill in all fields.', 'error');
            return;
        }

        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }

        // Simulate form submission
        var btn = form.querySelector('button[type="submit"]');
        btn.textContent = 'Sending...';
        btn.disabled = true;

        setTimeout(function() {
            showNotification('Thank you for your message. We will respond within 48 hours.', 'success');
            form.reset();
            btn.textContent = 'Send Message';
            btn.disabled = false;
        }, 1500);
    });
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showNotification(message, type) {
    var notification = document.createElement('div');
    notification.className = 'notification notification-' + type;
    notification.textContent = message;
    notification.style.cssText = 'position:fixed;top:20px;right:20px;padding:16px 28px;border-radius:10px;color:white;font-size:0.95rem;z-index:10000;box-shadow:0 8px 30px rgba(0,0,0,0.15);max-width:420px;font-weight:500;' + (type === 'success' ? 'background:#27ae60;' : 'background:#e74c3c;');

    document.body.appendChild(notification);

    setTimeout(function() {
        notification.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(function() { notification.remove(); }, 300);
    }, 4000);
}

/* --- News Filter (for news page) --- */
function initNewsFilter() {
    var filterBtns = document.querySelectorAll('.filter-btn');
    var newsItems = document.querySelectorAll('.news-item');

    for (var i = 0; i < filterBtns.length; i++) {
        filterBtns[i].addEventListener('click', function() {
            for (var j = 0; j < filterBtns.length; j++) {
                filterBtns[j].classList.remove('active');
            }
            this.classList.add('active');

            var category = this.dataset.category;

            for (var k = 0; k < newsItems.length; k++) {
                if (category === 'all' || newsItems[k].dataset.category === category) {
                    newsItems[k].style.display = '';
                } else {
                    newsItems[k].style.display = 'none';
                }
            }
        });
    }
}

// Determine XML path based on current page location
var xmlPath = (typeof window.xmlBasePath !== 'undefined') ? window.xmlBasePath : '../xml/';

/* --- Dynamic Department Loading from XML --- */
function loadDepartments(containerId) {
    var container = document.getElementById(containerId);
    if (!container) return;

    fetch(xmlPath + 'departments.xml')
        .then(function(response) { return response.text(); })
        .then(function(data) {
            var parser = new DOMParser();
            var xmlDoc = parser.parseFromString(data, 'text/xml');
            var departments = xmlDoc.querySelectorAll('department');

            var html = '<div style="margin-bottom: 30px;">' +
                '<p style="color: #7f8c8d;">Total Departments: <strong>' + departments.length + '</strong></p>' +
                '</div>';

            departments.forEach(function(dept) {
                var name = dept.querySelector('name').textContent;
                var desc = dept.querySelector('description').textContent;
                var head = dept.querySelector('head').textContent;
                var phone = dept.querySelector('phone').textContent;
                var email = dept.querySelector('email').textContent;
                var icon = dept.querySelector('icon').textContent;

                html += '<div class="department-card">' +
                    '<div class="icon">' + icon + '</div>' +
                    '<h3>' + name + '</h3>' +
                    '<p>' + desc + '</p>' +
                    '<div class="head-name">Head: ' + head + '</div>' +
                    '<div class="head-name">Tel: ' + phone + '</div>' +
                    '<a href="mailto:' + email + '" class="contact-link">&#9993; ' + email + '</a>' +
                    '</div>';
            });

            container.innerHTML = html;
        })
        .catch(function(error) {
            container.innerHTML = '<p style="text-align:center; color: #e74c3c; grid-column: 1/-1;">Unable to load departments data. Please try again later.</p>';
            console.error('Error loading departments:', error);
        });
}

/* --- Dynamic News Loading from XML --- */
function loadNews(containerId, limit) {
    var container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '<div class="news-loading"><div class="spinner"></div><p>Loading latest news...</p></div>';

    fetch(xmlPath + 'news.xml')
        .then(function(response) { return response.text(); })
        .then(function(data) {
            var parser = new DOMParser();
            var xmlDoc = parser.parseFromString(data, 'text/xml');
            var newsItems = xmlDoc.querySelectorAll('news-item');

            var displayLimit = limit || newsItems.length;
            var html = '<div class="news-list">';

            for (var i = 0; i < Math.min(displayLimit, newsItems.length); i++) {
                var item = newsItems[i];
                var title = item.querySelector('title').textContent;
                var summary = item.querySelector('summary').textContent;
                var date = item.querySelector('date').textContent;
                var category = item.querySelector('category').textContent;
                var imageNode = item.querySelector('image');
                var imageSrc = imageNode ? imageNode.textContent : '';

                var dateObj = new Date(date);
                var day = dateObj.getDate();
                var month = dateObj.toLocaleString('default', { month: 'short' });
                var year = dateObj.getFullYear();

                html += '<div class="news-item" data-category="' + category.toLowerCase() + '">' +
                    '<div class="news-date">' +
                        '<span class="day">' + day + '</span>' +
                        '<span class="month">' + month + ' ' + year + '</span>' +
                    '</div>' +
                    '<div class="news-content">' +
                        '<h4>' + title + '</h4>' +
                        '<p>' + summary + '</p>' +
                        '<span class="category">' + category + '</span>' +
                    '</div>' +
                    (imageSrc ? '<div class="news-image"><img src="' + imageSrc + '" alt="' + title + '" loading="lazy" onerror="this.parentElement.style.display=\'none\'"></div>' : '') +
                    '</div>';
            }

            html += '</div>';
            container.innerHTML = html;

            // Re-initialize scroll effects for dynamically loaded content
            initScrollEffects();
        })
        .catch(function(error) {
            container.innerHTML = '<p style="text-align:center; color: #e74c3c;">Unable to load news data. Please try again later.</p>';
            console.error('Error loading news:', error);
        });
}

/* --- All Departments Page Loader --- */
function loadAllDepartments() {
    var container = document.getElementById('all-departments-list');
    if (!container) return;

    fetch(xmlPath + 'departments.xml')
        .then(function(response) { return response.text(); })
        .then(function(data) {
            var parser = new DOMParser();
            var xmlDoc = parser.parseFromString(data, 'text/xml');
            var departments = xmlDoc.querySelectorAll('department');

            var html = '<div style="margin-bottom: 30px; grid-column: 1/-1;">' +
                '<p style="color: #7f8c8d; font-size: 0.95rem;">Total Departments: <strong>' + departments.length + '</strong></p>' +
                '</div>';

            departments.forEach(function(dept) {
                var name = dept.querySelector('name').textContent;
                var desc = dept.querySelector('description').textContent;
                var head = dept.querySelector('head').textContent;
                var phone = dept.querySelector('phone').textContent;
                var email = dept.querySelector('email').textContent;
                var icon = dept.querySelector('icon').textContent;

                html += '<div class="department-card">' +
                    '<div class="icon">' + icon + '</div>' +
                    '<h3>' + name + '</h3>' +
                    '<p>' + desc + '</p>' +
                    '<div class="head-name">Head: ' + head + '</div>' +
                    '<div class="head-name">Tel: ' + phone + '</div>' +
                    '<a href="mailto:' + email + '" class="contact-link">&#9993; ' + email + '</a>' +
                    '</div>';
            });

            container.innerHTML = html;
            initScrollEffects();
        })
        .catch(function(error) {
            container.innerHTML = '<p style="text-align:center; color: #e74c3c; grid-column: 1/-1;">Unable to load departments. Please try again later.</p>';
            console.error('Error loading all departments:', error);
        });
}

/* --- All News Page Loader (with images) --- */
function loadAllNews() {
    var container = document.getElementById('all-news-list');
    if (!container) return;

    container.innerHTML = '<div class="news-loading"><div class="spinner"></div><p>Loading all news articles...</p></div>';

    fetch(xmlPath + 'news.xml')
        .then(function(response) { return response.text(); })
        .then(function(data) {
            var parser = new DOMParser();
            var xmlDoc = parser.parseFromString(data, 'text/xml');
            var newsItems = xmlDoc.querySelectorAll('news-item');

            var html = '<div class="news-list">';

            newsItems.forEach(function(item) {
                var title = item.querySelector('title').textContent;
                var content = item.querySelector('content').textContent;
                var date = item.querySelector('date').textContent;
                var category = item.querySelector('category').textContent;
                var author = item.querySelector('author').textContent;
                var imageNode = item.querySelector('image');
                var imageSrc = imageNode ? imageNode.textContent : '';

                var dateObj = new Date(date);
                var day = dateObj.getDate();
                var month = dateObj.toLocaleString('default', { month: 'short' });
                var year = dateObj.getFullYear();

                html += '<div class="news-item" data-category="' + category.toLowerCase() + '">' +
                    '<div class="news-date">' +
                        '<span class="day">' + day + '</span>' +
                        '<span class="month">' + month + ' ' + year + '</span>' +
                    '</div>' +
                    '<div class="news-content" style="flex: 1;">' +
                        '<h4>' + title + '</h4>' +
                        '<p>' + content + '</p>' +
                        '<div style="margin-top: 12px;">' +
                            '<span class="category">' + category + '</span>' +
                            '<span style="color: #7f8c8d; font-size: 0.8rem; margin-left: 10px;">By ' + author + '</span>' +
                        '</div>' +
                    '</div>' +
                    (imageSrc ? '<div class="news-image"><img src="' + imageSrc + '" alt="' + title + '" loading="lazy" onerror="this.parentElement.style.display=\'none\'"></div>' : '') +
                    '</div>';
            });

            html += '</div>';
            container.innerHTML = html;

            initScrollEffects();
        })
        .catch(function(error) {
            container.innerHTML = '<p style="text-align:center; color: #e74c3c;">Unable to load news. Please try again later.</p>';
            console.error('Error loading all news:', error);
        });
}

/* --- Current Date Display --- */
function updateDate() {
    var dateElements = document.querySelectorAll('.current-date');
    var now = new Date();
    var options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    var formatted = now.toLocaleDateString('en-NG', options);

    for (var i = 0; i < dateElements.length; i++) {
        dateElements[i].textContent = formatted;
    }
}

// Run on load
updateDate();

/* --- Back to Top Button --- */
(function() {
    var btn = document.getElementById('backToTop');
    if (!btn) return;

    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            btn.style.display = 'block';
        } else {
            btn.style.display = 'none';
        }
    });

    btn.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
})();
