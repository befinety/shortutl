// --- Static Asset Content ---

const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>URL Shortener</title>
    <link rel="stylesheet" href="style.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap" rel="stylesheet">
</head>
<body>
    <div class="container">
        <header>
            <h1>URL Shortener</h1>
            <p>A simple, modern, and fast URL shortener.</p>
            <div class="theme-switcher">
                <span>☀️</span>
                <label class="switch">
                    <input type="checkbox" id="theme-toggle">
                    <span class="slider"></span>
                </label>
                <span>🌙</span>
            </div>
        </header>
        <main>
            <form id="shorten-form">
                <input type="url" id="url-input" placeholder="Enter your long URL here..." required>
                <button type="submit">Shorten!</button>
            </form>
            <div id="result" class="hidden">
                <div class="result-box">
                    <a href="#" id="short-url" target="_blank"></a>
                    <button id="copy-btn">Copy</button>
                </div>
            </div>
        </main>
    </div>
    <div id="toast-container"></div>
    <script src="script.js"></script>
</body>
</html>`;

const cssContent = `:root {
    --primary-color: #6a0dad;
    --background-color: #f4f4f9;
    --container-bg: #ffffff;
    --text-color: #333;
    --border-radius: 8px;
    --box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

body {
    font-family: 'Poppins', sans-serif;
    background-color: var(--background-color);
    color: var(--text-color);
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    margin: 0;
    padding: 1rem;
    box-sizing: border-box;
    animation: fadeIn 0.5s ease-in-out;
}

.container {
    background-color: var(--container-bg);
    padding: 2rem;
    border-radius: var(--border-radius);
    box-shadow: var(--box-shadow);
    text-align: center;
    max-width: 500px;
    width: 100%;
    animation: slideUp 0.6s ease-in-out;
}

header h1 {
    color: var(--primary-color);
    margin-bottom: 0.5rem;
}

header p {
    margin-bottom: 2rem;
    color: #777;
}

#shorten-form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

#url-input {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #ddd;
    border-radius: var(--border-radius);
    font-size: 1rem;
    box-sizing: border-box;
}

#url-input:focus {
    outline: none;
    border-color: var(--primary-color);
    box-shadow: 0 0 5px rgba(106, 13, 173, 0.2);
}

button {
    padding: 0.75rem;
    border: none;
    border-radius: var(--border-radius);
    background-color: var(--primary-color);
    color: white;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.3s ease;
}

button:hover {
    background-color: #5a0ca0;
}

#result {
    margin-top: 2rem;
}

.result-box {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: #f0e6ff;
    padding: 0.5rem 1rem;
    border-radius: var(--border-radius);
    border: 1px solid #dcd1e8;
}

#short-url {
    color: var(--primary-color);
    text-decoration: none;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    margin-right: 1rem;
}

#copy-btn {
    background-color: white;
    color: var(--primary-color);
    border: 1px solid var(--primary-color);
    padding: 0.5rem 1rem;
}

#copy-btn.copied {
    background-color: #d4edda;
    color: #155724;
    border-color: #c3e6cb;
}

.hidden {
    display: none;
}

/* --- Theme Switcher --- */
.theme-switcher {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
    margin-top: 1.5rem;
    color: var(--text-color);
}

.switch {
    position: relative;
    display: inline-block;
    width: 50px;
    height: 28px;
}

.switch input {
    opacity: 0;
    width: 0;
    height: 0;
}

.slider {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: #ccc;
    transition: .4s;
    border-radius: 28px;
}

.slider:before {
    position: absolute;
    content: "";
    height: 20px;
    width: 20px;
    left: 4px;
    bottom: 4px;
    background-color: white;
    transition: .4s;
    border-radius: 50%;
}

input:checked + .slider {
    background-color: var(--primary-color);
}

input:checked + .slider:before {
    transform: translateX(22px);
}

/* --- Dark Theme --- */
body.dark-theme {
    --background-color: #121212;
    --container-bg: #1e1e1e;
    --text-color: #e0e1dd;
    --primary-color: #bb86fc;
}

body.dark-theme header p {
    color: #888;
}

body.dark-theme #url-input {
    background-color: #333;
    color: var(--text-color);
    border-color: #444;
}

body.dark-theme .result-box {
    background-color: #333;
    border-color: #444;
}

body.dark-theme #copy-btn {
    background-color: #1e1e1e;
    color: var(--primary-color);
    border-color: var(--primary-color);
}

body.dark-theme #copy-btn:hover {
    background-color: #333;
}

body.dark-theme #error-message {
    background-color: #5e3a3a;
    color: #ffbaba;
    border-color: #8d5a5a;
}

/* --- Toast Notifications --- */
#toast-container {
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 1000;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.toast {
    padding: 1rem 1.5rem;
    border-radius: var(--border-radius);
    box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    color: white;
    opacity: 0;
    transform: translateX(100%);
    animation: slideIn 0.5s forwards, fadeOut 0.5s 2.5s forwards;
    font-weight: 600;
}

.toast.success {
    background-color: #28a745;
}

.toast.error {
    background-color: #dc3545;
}

@keyframes slideIn {
    to {
        opacity: 1;
        transform: translateX(0);
    }
}

@keyframes fadeOut {
    from {
        opacity: 1;
    }
    to {
        opacity: 0;
        transform: translateY(-20px);
    }
}

/* Further Animations */
@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

@keyframes slideUp {
    from { transform: translateY(20px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
}

@keyframes popIn {
    from { transform: scale(0.95); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
}

#result {
    animation: popIn 0.4s ease-out;
}
`;

const jsContent = `document.addEventListener('DOMContentLoaded', () => {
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
});`;


// --- Worker Logic ---

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // Static file routes
    if (url.pathname === '/') {
      return new Response(htmlContent, { headers: { 'Content-Type': 'text/html;charset=UTF-8' } });
    }
    if (url.pathname === '/style.css') {
      return new Response(cssContent, { headers: { 'Content-Type': 'text/css;charset=UTF-8' } });
    }
    if (url.pathname === '/script.js') {
      return new Response(jsContent, { headers: { 'Content-Type': 'application/javascript;charset=UTF-8' } });
    }

    // API route: Create a new short URL
    if (url.pathname === '/api/urls' && request.method === 'POST') {
      return await handleCreateShortUrl(request, env);
    }

    // API route: Redirect a short URL
    const match = url.pathname.match(/^\/([a-zA-Z0-9_-]{6,})$/);
    if (match && request.method === 'GET') {
      const shortCode = match[1];
      return await handleRedirect(shortCode, env);
    }

    return new Response('Not Found', { status: 404 });
  },
};

// --- API Handlers ---

async function handleCreateShortUrl(request, env) {
  try {
    if (!env.URLS) {
      throw new Error("KV Namespace 'URLS' is not bound.");
    }
    const { originalUrl } = await request.json();
    if (!originalUrl) {
      return new Response(JSON.stringify({ error: 'originalUrl is required' }), {
        status: 400, headers: { 'Content-Type': 'application/json' },
      });
    }

    let shortCode;
    let existingUrl;
    do {
      shortCode = Math.random().toString(36).substring(2, 8);
      existingUrl = await env.URLS.get(shortCode);
    } while (existingUrl !== null);

    await env.URLS.put(shortCode, originalUrl);
    const shortUrl = `${new URL(request.url).origin}/${shortCode}`;
    return new Response(JSON.stringify({ originalUrl, shortUrl, shortCode }), {
      status: 201, headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error creating short URL:', error);
    return new Response(JSON.stringify({ error: error.message || 'Invalid request' }), {
      status: error instanceof TypeError ? 400 : 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

async function handleRedirect(shortCode, env) {
  if (!env.URLS) {
    return new Response('Server configuration error.', { status: 500 });
  }
  const originalUrl = await env.URLS.get(shortCode);
  if (originalUrl) {
    return Response.redirect(originalUrl, 301);
  } else {
    return new Response('Short URL not found.', { status: 404 });
  }
}
