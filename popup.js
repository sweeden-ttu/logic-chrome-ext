// Tab navigation
document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        
        tab.classList.add('active');
        document.getElementById(tab.dataset.section).classList.add('active');
    });
});

// Copy functionality
function showToast() {
    const toast = document.getElementById('copy-toast');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 1500);
}

document.querySelectorAll('code').forEach(code => {
    code.addEventListener('click', () => {
        navigator.clipboard.writeText(code.textContent);
        code.classList.add('copied');
        showToast();
        setTimeout(() => code.classList.remove('copied'), 1500);
    });
});

document.querySelectorAll('.code-block').forEach(block => {
    block.addEventListener('click', () => {
        let text = block.textContent.trim();
        navigator.clipboard.writeText(text);
        block.classList.add('copied');
        showToast();
        setTimeout(() => block.classList.remove('copied'), 1500);
    });
});

// Search functionality
const searchBox = document.getElementById('searchBox');
searchBox.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    
    if (query.length === 0) {
        document.querySelectorAll('tr').forEach(row => {
            row.style.display = '';
        });
        return;
    }
    
    // Show all sections when searching
    document.querySelectorAll('.section').forEach(s => s.classList.add('active'));
    document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
    
    document.querySelectorAll('tbody tr').forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(query) ? '' : 'none';
    });
});

// Clear search when clicking a tab
document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        searchBox.value = '';
        document.querySelectorAll('tr').forEach(row => {
            row.style.display = '';
        });
    });
});
