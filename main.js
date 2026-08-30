/* ===== MAIN.JS ===== */

// ---- CURSOR ----
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
  if (!cursor.classList.contains('visible')) {
    cursor.classList.add('visible');
    follower.classList.add('visible');
  }
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  follower.style.left = followerX + 'px';
  follower.style.top = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button, .project-card, .stat-card, .contact-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('active');
    follower.classList.add('active');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('active');
    follower.classList.remove('active');
  });
});

// ---- NAVBAR ----
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = navToggle.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity = '';
    });
  });
});

// Active nav link highlight
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY + 100;
  sections.forEach(section => {
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (!link) return;
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    if (scrollPos >= top && scrollPos < bottom) {
      document.querySelectorAll('.nav-link').forEach(l => l.style.color = '');
      link.style.color = 'var(--accent)';
    }
  });
});

// ---- HERO CANVAS (Particle Field) ----
const canvas = document.getElementById('hero-canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const particles = [];
const PARTICLE_COUNT = 80;

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.radius = Math.random() * 1.5 + 0.5;
    this.alpha = Math.random() * 0.5 + 0.2;
    this.color = Math.random() > 0.7 ? '#64ffda' : Math.random() > 0.5 ? '#7c3aed' : '#f472b6';
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
  }
  draw() {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

function drawConnections() {
  const maxDist = 120;
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < maxDist) {
        const alpha = (1 - dist / maxDist) * 0.12;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = '#64ffda';
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
        ctx.restore();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  drawConnections();
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ---- TYPING EFFECT ----
const roles = ['Developer', 'Designer', 'Problem Solver', 'HUST Student'];
let roleIdx = 0;
let charIdx = 0;
let deleting = false;
const roleEl = document.getElementById('role-dynamic');

function typeRole() {
  const current = roles[roleIdx];
  if (!deleting) {
    roleEl.textContent = current.slice(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeRole, 2000);
      return;
    }
  } else {
    roleEl.textContent = current.slice(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
    }
  }
  setTimeout(typeRole, deleting ? 60 : 110);
}
typeRole();

// ---- SCROLL REVEAL ----
function addRevealClasses() {
  const revealEls = [
    { selector: '.skill-category', cls: 'reveal' },
    { selector: '.project-card', cls: 'reveal' },
    { selector: '.timeline-item', cls: 'reveal-left' },
    { selector: '.contact-card', cls: 'reveal' },
    { selector: '.about-avatar-wrap', cls: 'reveal-left' },
    { selector: '.about-content', cls: 'reveal-right' },
    { selector: '.section-header', cls: 'reveal' },
    { selector: '.contact-form', cls: 'reveal-right' },
    { selector: '.contact-left', cls: 'reveal-left' },
    { selector: '.stat-card', cls: 'reveal' },
  ];
  revealEls.forEach(({ selector, cls }) => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add(cls);
      el.style.transitionDelay = `${i * 80}ms`;
    });
  });
}
addRevealClasses();

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

// ---- SKILL BARS ANIMATION ----
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
        bar.style.width = bar.style.getPropertyValue('--w') || '0%';
      });
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-category').forEach(el => skillObserver.observe(el));

// ---- CONTACT FORM ----
const form = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

form.addEventListener('submit', async e => {
  e.preventDefault();
  const btn = document.getElementById('form-submit');
  btn.textContent = tKey('sending');
  btn.disabled = true;
  const url = form.action;
  const formData = new FormData(form);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: formData
    });
    if (res.ok) {
      formSuccess.style.display = 'block';
      form.reset();
      btn.innerHTML = `${tKey('form_submit')} <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`;
      setTimeout(() => { formSuccess.style.display = 'none'; }, 5000);
    } else {
      const data = await res.json().catch(() => ({}));
      alert(data.error || tKey('send_error'));
    }
  } catch (err) {
    alert(tKey('send_network'));
  } finally {
    btn.disabled = false;
    btn.textContent = tKey('form_submit');
  }
});

// ---- SMOOTH PARALLAX HERO ----
window.addEventListener('scroll', () => {
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight) {
      heroContent.style.transform = `translateY(${scrollY * 0.15}px)`;
      heroContent.style.opacity = 1 - scrollY / (window.innerHeight * 0.7);
    }
  }
});

// ---- TILT EFFECT ON PROJECT CARDS ----
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;
    card.style.transform = `translateY(-8px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    card.style.transition = 'box-shadow 0.3s, border-color 0.3s';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'border-color 0.3s, transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s';
  });
});

// ---- THEME & LANGUAGE INITIALIZATION ----
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  const themeToggleEl = document.getElementById('theme-toggle');
  if (themeToggleEl) themeToggleEl.textContent = (theme === 'dark') ? '☀️' : '🌙';
}

function initThemeAndLanguage() {
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('theme') || 'light';
  applyTheme(savedTheme);
  if (themeToggle) themeToggle.addEventListener('click', () => applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'));
  // ---- LANGUAGE SWITCH (basic) ----
  const langSelectEl = document.getElementById('lang-select');
  const savedLang = localStorage.getItem('lang') || 'vi';
  if (langSelectEl) {
    langSelectEl.value = savedLang;
    try { applyLang(savedLang); } catch (err) { console.warn('applyLang error', err); }
    langSelectEl.addEventListener('change', e => { applyLang(e.target.value); });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  try { initThemeAndLanguage(); } catch (err) { console.warn('initThemeAndLanguage error', err); }
});
const translations = {
  vi: {
    projects: 'Xem Dự Án',
    contact: 'Liên Hệ',
    downloadCV: 'Tải CV',
    formSuccess: '✅ Cảm ơn bạn! Tôi sẽ phản hồi sớm nhất có thể.',
    nav_about: 'Giới Thiệu',
    nav_skills: 'Kỹ Năng',
    nav_projects: 'Dự Án',
    nav_education: 'Học Vấn',
    nav_contact: 'Liên Hệ',
      footer_built_by: 'Thiết kế & xây dựng bởi <span class="gradient-text">Nguyễn Sỹ Anh Đức</span>',
      footer_copy: '© 2026 · Bản quyền được bảo lưu',
  },
  en: {
    projects: 'View Projects',
    contact: 'Contact',
    downloadCV: 'Download CV',
    formSuccess: '✅ Thanks — I will get back to you soon.',
    nav_about: 'About',
    nav_skills: 'Skills',
    nav_projects: 'Projects',
    nav_education: 'Education',
    nav_contact: 'Contact',
      footer_built_by: 'Designed & built by <span class="gradient-text">Nguyen Sy Anh Duc</span>',
      footer_copy: '© 2026 · All rights reserved',
  }
};
// Helper to get translation for current language
function tKey(key) {
  const lang = localStorage.getItem('lang') || 'vi';
  return (translations[lang] && translations[lang][key] !== undefined) ? translations[lang][key] : (translations.vi[key] || key);
}
// Additional UI strings
translations.vi.sending = 'Đang gửi...';
translations.en.sending = 'Sending...';
translations.vi.send_error = 'Không thể gửi tin nhắn. Vui lòng thử lại.';
translations.en.send_error = 'Unable to send message. Please try again.';
translations.vi.send_network = 'Lỗi kết nối. Vui lòng thử lại sau.';
translations.en.send_network = 'Network error. Please try again later.';
// login demo removed
translations.vi.download_pdf = 'Tải PDF';
translations.en.download_pdf = 'Download PDF';
// Additional keys for data-i18n
translations.vi.hero_badge = 'Sẵn sàng cơ hội mới';
translations.en.hero_badge = 'Open to new opportunities';
translations.vi.greeting = 'Xin chào, tôi là';
translations.en.greeting = 'Hello, I am';
translations.vi.name_line1 = 'Nguyễn Sỹ';
translations.en.name_line1 = 'Nguyen Sy';
translations.vi.name_line2 = 'Anh Đức';
translations.en.name_line2 = 'Anh Duc';
translations.vi.role_static = 'Full-Stack';
translations.en.role_static = 'Full-Stack';
translations.vi.hero_desc = 'Sinh viên CNTT năm cuối tại HUST – đam mê xây dựng ứng dụng web hiện đại, hệ thống backend ổn định và trải nghiệm người dùng tốt nhất.';
translations.en.hero_desc = 'Final-year IT student at HUST — passionate about building modern web apps, robust backends, and great user experiences.';
translations.vi.label_about = '01. Về Tôi';
translations.en.label_about = '01. About Me';
translations.vi.section_about_title = 'Giới Thiệu';
translations.en.section_about_title = 'About';
translations.vi.contact_desc = 'Tôi hiện đang tìm kiếm cơ hội mới sau tốt nghiệp. Nếu bạn có cơ hội phù hợp hoặc muốn hợp tác, hãy liên hệ với tôi!';
translations.en.contact_desc = 'I am currently seeking new opportunities after graduation. If you have a suitable opportunity or want to collaborate, please contact me!';
translations.vi.contact_label_email = 'Email';
translations.en.contact_label_email = 'Email';  
translations.vi.contact_label_github = 'GitHub';
translations.en.contact_label_github = 'GitHub';
translations.vi.contact_label_phone = 'Điện thoại';
translations.en.contact_label_phone = 'Phone';
translations.vi.contact_label_location = 'Địa chỉ';
translations.en.contact_label_location = 'Location';
translations.vi.contact_value_location = 'Hà Nội, Việt Nam';
translations.en.contact_value_location = 'Hanoi, Vietnam';
translations.vi.form_label_name = 'Họ tên';
translations.en.form_label_name = 'Name';
translations.vi.form_ph_name = 'Nguyễn Văn A';
translations.en.form_ph_name = 'John Doe';
translations.vi.form_label_email = 'Email';
translations.en.form_label_email = 'Email';
translations.vi.form_ph_email = 'example@gmail.com';
translations.en.form_ph_email = 'example@gmail.com';
translations.vi.form_label_subject = 'Chủ đề';
translations.en.form_label_subject = 'Subject';
translations.vi.form_ph_subject = 'Cơ hội việc làm / Hợp tác';
translations.en.form_ph_subject = 'Job opportunity / Collaboration';
translations.vi.form_label_message = 'Tin nhắn';
translations.en.form_label_message = 'Message';
translations.vi.form_ph_message = 'Xin chào Đức, tôi muốn...';
translations.en.form_ph_message = 'Hi Anh Duc, I would like to...';
translations.vi.form_submit = 'Gửi Tin Nhắn';
translations.en.form_submit = 'Send Message';
translations.vi.form_success = '✅ Cảm ơn bạn! Tôi sẽ phản hồi sớm nhất có thể.';
translations.en.form_success = '✅ Thanks — I will get back to you soon.';
// About paragraphs (allow HTML)
translations.vi.about_p1 = 'Tôi là <strong class="highlight">Nguyễn Sỹ Anh Đức</strong>, sinh viên CNTT năm cuối tại <strong class="highlight">Đại học Bách khoa Hà Nội (HUST)</strong> – chương trình Việt–Nhật.';
translations.en.about_p1 = 'I am <strong class="highlight">Nguyen Sy Anh Duc</strong>, a final-year IT student at <strong class="highlight">Hanoi University of Science and Technology (HUST)</strong> — Vietnam–Japan program.';
translations.vi.about_p2 = 'Với kinh nghiệm thực tế trong <strong class="highlight">phát triển web đa nền tảng</strong>, thiết kế hệ thống cơ sở dữ liệu và triển khai containerization bằng Docker. Tôi có khả năng xây dựng sản phẩm từ concept đến deployment hoàn chỉnh.';
translations.en.about_p2 = 'With hands-on experience in <strong class="highlight">multi-platform web development</strong>, database design and containerized deployment using Docker, I can build products from concept to full deployment.';
translations.vi.about_p3 = 'Đam mê tạo ra phần mềm <strong class="highlight">tối ưu trải nghiệm người dùng</strong> và hệ thống backend ổn định, có khả năng mở rộng cao.';
translations.en.about_p3 = 'Passionate about creating software that <strong class="highlight">optimizes user experience</strong> and reliable, scalable backend systems.';
translations.vi.edu_languages = 'Tiếng Anh & Tiếng Nhật (N3)';
translations.en.edu_languages = 'English & Japanese (N3)';
translations.vi.label_skills = '02. Chuyên Môn';
translations.en.label_skills = '02. Expertise';
translations.vi.section_skills_title = 'Kỹ Năng';
translations.en.section_skills_title = 'Skills';
translations.vi.stat_projects = 'Dự Án Lớn';
translations.en.stat_projects = 'Major Projects';
translations.vi.stat_japanese = 'Tiếng Nhật';
translations.en.stat_japanese = 'Japanese';
translations.vi.stat_years = 'Năm Học';
translations.en.stat_years = 'Years Studied';
translations.vi.location_text = 'Hà Nội, Việt Nam';
translations.en.location_text = 'Hanoi, Vietnam';
translations.vi.lang_english = 'Tiếng Anh';
translations.en.lang_english = 'English';
translations.vi.lang_english_level = 'Giao tiếp & tài liệu kỹ thuật';
translations.en.lang_english_level = 'Conversational & technical docs';
translations.vi.lang_japanese = 'Tiếng Nhật';
translations.en.lang_japanese = 'Japanese';
translations.vi.lang_japanese_level = 'JLPT N3';
translations.en.lang_japanese_level = 'JLPT N3';
translations.vi.edu_institution = 'Đại học Bách khoa Hà Nội';
translations.en.edu_institution = 'Hanoi University of Science and Technology (HUST)';
// Section labels and titles
translations.vi.label_projects = '03. Công Việc';
translations.en.label_projects = '03. Projects';
translations.vi.section_projects_title = 'Dự Án Nổi Bật';
translations.en.section_projects_title = 'Featured Projects';
translations.vi.badge_graduation = 'Đồ Án Tốt Nghiệp';
translations.en.badge_graduation = 'Graduation Project';
translations.vi.badge_internship = 'Thực Tập';
translations.en.badge_internship = 'Internship';
translations.vi.label_education = '04. Hành Trình';
translations.en.label_education = '04. Journey';
translations.vi.section_education_title1 = 'Học Vấn';
translations.en.section_education_title1 = 'Education';
translations.vi.section_education_title2 = 'Cử Nhân Công Nghệ Thông Tin';
translations.en.section_education_title2 = 'Bachelor of Science in Computer Science';
translations.vi.edu_period = '2022 - nay';
translations.en.edu_period = '2022 - Present';
translations.vi.edu_program = 'Chương trình Việt - Nhật';
translations.en.edu_program = 'Vietnam - Japan Program';
translations.vi.label_contact = '05. Liên Hệ';
translations.en.label_contact = '05. Contact';
translations.vi.section_contact_title = 'Kết Nối Cùng Tôi';
translations.en.section_contact_title = 'Connect With Me';
// Project descriptions (Family TodoApp)
translations.vi.project_family_desc = 'Hệ thống quản lý công việc gia đình đa nền tảng — phân công, theo dõi và nhắc nhở công việc hiệu quả cho tất cả thành viên.';
translations.en.project_family_desc = 'A cross-platform family task management system — assigns, tracks, and reminds tasks effectively for all family members.';
translations.vi.project_family_point1 = 'Thiết kế kiến trúc CSDL & API phân công công việc';
translations.en.project_family_point1 = 'Design database architecture & APIs for task assignment';
translations.vi.project_family_point2 = 'Giao diện tối ưu cho cả mobile & desktop';
translations.en.project_family_point2 = 'Optimized UI for both mobile & desktop';
translations.vi.project_family_point3 = 'Đóng gói & triển khai với Docker';
translations.en.project_family_point3 = 'Packaged & deployed with Docker';
translations.vi.todo_done1 = 'Dọn nhà cuối tuần';
translations.en.todo_done1 = 'Clean the house this weekend';
translations.vi.todo_done2 = 'Mua đồ ăn';
translations.en.todo_done2 = 'Buy groceries';
translations.vi.todo_empty1 = 'Họp gia đình';
translations.en.todo_empty1 = 'Family meeting';
translations.vi.todo_empty2 = 'Học bài con';
translations.en.todo_empty2 = 'Study with my child';

// Project descriptions (School Connect)
translations.vi.project_school_desc = 'Nền tảng kết nối nhà trường, giáo viên và phụ huynh — quản lý thông tin và tương tác hiệu quả.';
translations.en.project_school_desc = 'A platform connecting schools, teachers, and parents — managing information and interactions effectively.';
translations.vi.project_school_point1 = 'Module quản lý người dùng đa vai trò';
translations.en.project_school_point1 = 'Multi-role user management module';
translations.vi.project_school_point2 = 'Tối ưu truy vấn và hiệu năng web';
translations.en.project_school_point2 = 'Query optimization and web performance tuning';
translations.vi.school_teacher = 'Cập nhật điểm số học sinh';
translations.en.school_teacher = 'Update student grades';
translations.vi.school_parent = 'Gửi thông báo cho con';
translations.en.school_parent = 'Send notifications to child';
translations.vi.school_msg = 'Tin nhắn từ giáo viên';
translations.en.school_msg = 'Message from teacher';

// Project descriptions (Smart Parking)
translations.vi.project_parking_desc = 'Hệ thống quản lý bãi đỗ xe thông minh — kiểm soát xe ra vào và theo dõi trạng thái theo thời gian thực.';
translations.en.project_parking_desc = 'Smart parking lot management system — controls vehicle entry/exit and monitors status in real-time.';
translations.vi.project_parking_point1 = 'Tích hợp luồng xử lý dữ liệu cảm biến';
translations.en.project_parking_point1 = 'Integrates sensor data processing pipelines';
translations.vi.project_parking_point2 = 'Quản lý trạng thái vị trí đỗ xe real-time';
translations.en.project_parking_point2 = 'Manages real-time parking slot status';
translations.vi.parking_occupied = 'Có xe';
translations.en.parking_occupied = 'Occupied';
translations.vi.parking_available = 'Trống';
translations.en.parking_available = 'Available';
translations.vi.search_placeholder = 'Tìm kiếm...';
translations.en.search_placeholder = 'Search...';
translations.vi.scroll_down = 'Cuộn xuống';
translations.en.scroll_down = 'Scroll down';
translations.vi.about_contact_now = 'Liên Hệ Ngay';
translations.en.about_contact_now = 'Contact Now';
function applyLang(lang) {
  const t = translations[lang] || translations.vi;
  // Translate elements that use data-i18n keys
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (!key) return;
    const val = t[key];
    if (val !== undefined) {
      if (el.hasAttribute('data-i18n-html')) {
        el.innerHTML = val;
      } else if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = val;
      } else {
        el.textContent = val;
      }
    }
  });
  // Translate placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    const val = t[key];
    if (val !== undefined) el.placeholder = val;
  });
  // Nav links
  const navMap = {
    about: t.nav_about || 'Giới Thiệu',
    skills: t.nav_skills || 'Kỹ Năng',
    projects: t.nav_projects || 'Dự Án',
    education: t.nav_education || 'Học Vấn',
    contact: t.nav_contact || 'Liên Hệ'
  };
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href.includes('#about')) link.textContent = navMap.about;
    if (href.includes('#skills')) link.textContent = navMap.skills;
    if (href.includes('#projects')) link.textContent = navMap.projects;
    if (href.includes('#education')) link.textContent = navMap.education;
    if (href.includes('#contact')) link.textContent = navMap.contact;
  });

  // Hero buttons (preserve SVG icons)
  const projectsBtn = document.getElementById('hero-cta-projects');
  const contactBtn = document.getElementById('hero-cta-contact');
  const downloadBtn = document.getElementById('download-cv');
  if (projectsBtn) {
    const svg = projectsBtn.querySelector('svg');
    projectsBtn.textContent = t.projects + ' ';
    if (svg) projectsBtn.appendChild(svg);
  }
  if (contactBtn) contactBtn.textContent = t.contact;
  if (downloadBtn) downloadBtn.textContent = t.downloadCV;


  // Form success message
  const fs = document.getElementById('form-success');
  if (fs) fs.textContent = t.formSuccess;

  localStorage.setItem('lang', lang);
}
const savedLang = localStorage.getItem('lang') || 'vi';
if (langSelect) { langSelect.value = savedLang; applyLang(savedLang); langSelect.addEventListener('change', e => applyLang(e.target.value)); }

// Login UI removed

// ---- SITE SEARCH (simple) ----
const searchInput = document.getElementById('site-search');
let searchContainer;
function ensureSearchContainer() {
  if (!searchContainer) {
    searchContainer = document.createElement('div');
    searchContainer.className = 'search-results';
    searchInput.parentNode.insertBefore(searchContainer, searchInput.nextSibling);
  }
}
if (searchInput) {
  searchInput.addEventListener('input', e => {
    const q = e.target.value.trim().toLowerCase();
    ensureSearchContainer();
    searchContainer.innerHTML = '';
    if (!q) return;
    const items = [];
    document.querySelectorAll('.project-card').forEach(card => {
      const title = card.querySelector('.project-title')?.textContent || '';
      if (title.toLowerCase().includes(q)) items.push({ title, href: '#' + card.id });
    });
    // blog posts (if any)
    document.querySelectorAll('.post-card').forEach(post => {
      const title = post.querySelector('.post-title')?.textContent || '';
      if (title.toLowerCase().includes(q)) items.push({ title, href: post.querySelector('a')?.getAttribute('href') || '#' });
    });
    items.slice(0,10).forEach(it => {
      const a = document.createElement('a'); a.href = it.href; a.className = 'search-item'; a.textContent = it.title; searchContainer.appendChild(a);
    });
  });
}

// ---- YOUTUBE SUBSCRIBERS (requires API key + channel id in config.js) ----
async function fetchYouTubeSubs() {
  try {
    const cfg = window.PORTFOLIO_CONFIG || {};
    if (!cfg.YOUTUBE_API_KEY || !cfg.YOUTUBE_CHANNEL_ID) return;
    const url = `https://www.googleapis.com/youtube/v3/channels?part=statistics&id=${cfg.YOUTUBE_CHANNEL_ID}&key=${cfg.YOUTUBE_API_KEY}`;
    const res = await fetch(url);
    if (!res.ok) return;
    const data = await res.json();
    const count = data.items?.[0]?.statistics?.subscriberCount;
    if (count) document.getElementById('yt-count').textContent = Number(count).toLocaleString();
  } catch (err) {
    console.warn('YouTube API error', err);
  }
}
fetchYouTubeSubs();

