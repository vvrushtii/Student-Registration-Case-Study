/* ─── App Module ─────────────────────────────────────
   Main controller: shows/hides dashboard, handles
   navigation between pages.
──────────────────────────────────────────────────── */

// ── Show dashboard ────────────────────────────────
function showDashboard(student) {
  document.getElementById('auth-section').classList.add('hidden');
  document.getElementById('dashboard-section').classList.remove('hidden');

  // Populate student info
  const initials = student.name.charAt(0).toUpperCase();
  document.getElementById('student-avatar').textContent = initials;
  document.getElementById('topbar-name').textContent = student.name;
  document.getElementById('topbar-id').textContent = student.studentId || '';

  document.getElementById('profile-avatar').textContent = initials;
  document.getElementById('profile-name').textContent  = student.name;
  document.getElementById('profile-sid').textContent   = student.studentId || '—';
  document.getElementById('profile-email').textContent = student.email;
  document.getElementById('profile-dept').textContent  = student.department || '—';
  document.getElementById('profile-phone').textContent = student.phone || '—';

  // Load first page
  loadCourses();
}

// ── Navigation ────────────────────────────────────
function switchPage(pageName) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  // Show target page
  const page = document.getElementById(`page-${pageName}`);
  if (page) page.classList.add('active');

  const navItem = document.querySelector(`[data-page="${pageName}"]`);
  if (navItem) navItem.classList.add('active');

  // Update topbar title
  const titles = { courses: 'Browse Courses', 'my-courses': 'My Courses', profile: 'Profile' };
  document.getElementById('page-title').textContent = titles[pageName] || '';

  // Load page data
  if (pageName === 'courses')    loadCourses();
  if (pageName === 'my-courses') loadMyEnrollments();

  // Close sidebar on mobile
  document.getElementById('sidebar')?.classList.remove('open');
  document.querySelector('.sidebar')?.classList.remove('open');
}

document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    switchPage(item.dataset.page);
  });
});

// ── Mobile sidebar toggle ─────────────────────────
document.getElementById('menu-toggle').addEventListener('click', () => {
  document.querySelector('.sidebar').classList.toggle('open');
});

// ── Toast notifications ───────────────────────────
let toastTimer = null;
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = `toast ${type}`;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add('hidden'), 3500);
}

// ── Seed button ───────────────────────────────────
document.getElementById('seed-btn').addEventListener('click', async () => {
  const btn = document.getElementById('seed-btn');
  btn.textContent = 'Seeding…';
  btn.disabled = true;
  try {
    const data = await api.seedCourses();
    showToast(data.message, 'success');
  } catch (err) {
    showToast(err.message, 'error');
  } finally {
    btn.textContent = 'Seed Sample Courses';
    btn.disabled = false;
  }
});
