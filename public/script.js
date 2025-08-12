document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const form = document.getElementById('shorten-form');
    const urlInput = document.getElementById('url-input');
    const resultDiv = document.getElementById('result');
    const shortUrlLink = document.getElementById('short-url');
    const copyBtn = document.getElementById('copy-btn');
    const toastContainer = document.getElementById('toast-container');

    // --- Toast Notification Logic ---
    const showToast = (message, type = 'success') => {
        const toast = document.createElement('div');
        toast.classList.add('toast', type);
        toast.textContent = message;
        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, 3000); // Matches animation timings
    };

    // --- Theme Switcher Logic ---
    const applyTheme = (theme) => {
        if (theme === 'dark') {
            document.body.classList.add('dark-theme');
            themeToggle.checked = true;
        } else {
            document.body.classList.remove('dark-theme');
            themeToggle.checked = false;
        }
    };

    themeToggle.addEventListener('change', () => {
        const theme = themeToggle.checked ? 'dark' : 'light';
        localStorage.setItem('theme', theme);
        applyTheme(theme);
    });

    // Apply saved theme on page load
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        applyTheme(savedTheme);
    } else {
        // Default to light theme if no preference is saved
        applyTheme('light');
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const originalUrl = urlInput.value;

        // Hide previous results on new submission
        resultDiv.classList.add('hidden');

        if (!originalUrl) {
            showToast('Please enter a URL.', 'error');
            return;
        }

        try {
            const response = await fetch('/api/urls', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ originalUrl }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'An unknown error occurred.');
            }

            shortUrlLink.href = data.shortUrl;
            // Display the short URL without the protocol for cleanliness
            shortUrlLink.textContent = data.shortUrl.replace(/^(https?:\/\/)/, '');
            resultDiv.classList.remove('hidden');

        } catch (error) {
            showToast(error.message, 'error');
        }
    });

    copyBtn.addEventListener('click', () => {
        const urlToCopy = shortUrlLink.href;
        navigator.clipboard.writeText(urlToCopy).then(() => {
            showToast('Copied to clipboard!');
        }).catch(err => {
            console.error('Failed to copy URL: ', err);
            showToast('Failed to copy URL.', 'error');
        });
    });
});
