document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('news-modal');
    const btn = document.getElementById('popup-btn');
    const span = document.querySelector('.close-btn');

    if (btn && modal && span) {
        btn.onclick = () => modal.style.display = 'block';
        span.onclick = () => modal.style.display = 'none';
        window.onclick = (event) => {
            if (event.target == modal) modal.style.display = 'none';
        };
    }
});

function showAlert(message) {
    alert(message);
}