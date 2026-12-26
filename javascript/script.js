const modal = document.getElementById('projectModal');
const closeBtn = document.getElementById('closeModal');
const detailButtons = document.querySelectorAll('.btn-detail');

detailButtons.forEach((button) => {
    button.addEventListener('click', () => {
        document.getElementById('modalTitle').textContent = button.dataset.title;
        document.getElementById('modalCategory').textContent = button.dataset.category;
        document.getElementById('modalArea').textContent = button.dataset.area;
        document.getElementById('modalDuration').textContent = button.dataset.duration;
        document.getElementById('modalMaterial').textContent = button.dataset.material;
        document.getElementById('modalCost').textContent = button.dataset.cost;

        modal.classList.add('show');
    });
});

function closeProjectModal() {
    modal.classList.remove('show')
}

closeBtn.addEventListener('click', closeProjectModal);

window.addEventListener('click', (event) => {
    if (event.target === modal) {
        closeProjectModal();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('show')) {
        closeProjectModal();
    }
});