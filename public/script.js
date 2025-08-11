document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('shorten-form');
    const urlInput = document.getElementById('url-input');
    const resultDiv = document.getElementById('result');
    const shortUrlLink = document.getElementById('short-url');
    const copyBtn = document.getElementById('copy-btn');
    const errorMessageDiv = document.getElementById('error-message');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const originalUrl = urlInput.value;

        // Hide previous results and errors on new submission
        resultDiv.classList.add('hidden');
        errorMessageDiv.classList.add('hidden');
        errorMessageDiv.textContent = '';

        if (!originalUrl) {
            errorMessageDiv.textContent = 'Please enter a URL.';
            errorMessageDiv.classList.remove('hidden');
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

            // Reset copy button state
            copyBtn.textContent = 'Copy';
            copyBtn.classList.remove('copied');

        } catch (error) {
            errorMessageDiv.textContent = `Error: ${error.message}`;
            errorMessageDiv.classList.remove('hidden');
        }
    });

    copyBtn.addEventListener('click', () => {
        const urlToCopy = shortUrlLink.href;
        navigator.clipboard.writeText(urlToCopy).then(() => {
            copyBtn.textContent = 'Copied!';
            copyBtn.classList.add('copied');
            // Revert button text after a short delay
            setTimeout(() => {
                copyBtn.textContent = 'Copy';
                copyBtn.classList.remove('copied');
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy URL: ', err);
            errorMessageDiv.textContent = 'Failed to copy URL to clipboard.';
            errorMessageDiv.classList.remove('hidden');
        });
    });
});
