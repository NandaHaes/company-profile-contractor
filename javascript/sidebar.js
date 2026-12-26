const openSidebarBtn = document.getElementById('openSidebar');
const closeSidebarBtn = document.getElementById('closeSidebar');
const mobileSidebar = document.getElementById('mobileSidebar');
const sidebarBackdrop = document.getElementById('sidebarBackdrop');

function openSidebar() {
    mobileSidebar.classList.add('open');
    sidebarBackdrop.classList.add('show');
}

function  closeSidebar() {
    mobileSidebar.classList.remove('open');
    sidebarBackdrop.classList.remove('show');
} 

if (openSidebarBtn && closeSidebarBtn && mobileSidebar && sidebarBackdrop) {
  openSidebarBtn.addEventListener('click', openSidebar);
  closeSidebarBtn.addEventListener('click', closeSidebar);
  sidebarBackdrop.addEventListener('click', closeSidebar);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileSidebar.classList.contains('open')) {
      closeSidebar();
    }
  });
}