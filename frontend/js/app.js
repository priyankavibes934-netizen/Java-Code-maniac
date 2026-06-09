/**
 * Main application logic
 */

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
    initializeEditor();
    setupEventListeners();
    checkBackendHealth();

    // Periodically check backend health
    setInterval(checkBackendHealth, 30000); // Every 30 seconds
});

/**
 * Setup event listeners for buttons
 */
function setupEventListeners() {
    // Run button
    document.getElementById('runBtn').addEventListener('click', executeCode);

    // Clear button
    document.getElementById('clearBtn').addEventListener('click', function () {
        if (confirm('Are you sure you want to clear all code?')) {
            clearEditor();
            document.getElementById('output').innerHTML = '';
            document.getElementById('output').className = 'output empty';
            showToast('Code cleared', 'info');
        }
    });

    // Share button
    document.getElementById('shareBtn').addEventListener('click', shareCode);

    // Copy output button
    document.getElementById('copyOutputBtn').addEventListener('click', copyOutput);
}

/**
 * Check backend health status
 */
async function checkBackendHealth() {
    const health = await apiService.checkHealth();
    const statusElement = document.getElementById('apiStatus');

    if (health.online) {
        statusElement.textContent = '✓ Backend: Online';
        statusElement.className = 'api-status online';
    } else {
        statusElement.textContent = '✗ Backend: Offline';
        statusElement.className = 'api-status offline';
    }
}

/**
 * Share code (copy to clipboard and show link option)
 */
function shareCode() {
    const code = getEditorCode();

    if (!code.trim()) {
        showToast('No code to share', 'warning');
        return;
    }

    // Copy to clipboard
    navigator.clipboard.writeText(code).then(() => {
        showToast('Code copied to clipboard!', 'success');
    }).catch(() => {
        showToast('Failed to copy to clipboard', 'error');
    });

    // TODO: Implement backend sharing functionality
    console.log('Share functionality: Could store code on backend and generate shareable link');
}

/**
 * Copy output to clipboard
 */
function copyOutput() {
    const output = document.getElementById('output');
    const text = output.textContent;

    if (!text || text === '(No output)') {
        showToast('No output to copy', 'warning');
        return;
    }

    navigator.clipboard.writeText(text).then(() => {
        showToast('Output copied to clipboard!', 'success');
    }).catch(() => {
        showToast('Failed to copy output', 'error');
    });
}

/**
 * Handle window beforeunload - warn if code not saved
 */
window.addEventListener('beforeunload', function (e) {
    // Code is auto-saved, so we can safely allow navigation
    // But optionally warn user
    const hasUnsavedOutput = document.getElementById('output').textContent.length > 0;

    if (hasUnsavedOutput && !confirm('You have unsaved work. Leave anyway?')) {
        e.preventDefault();
        e.returnValue = '';
    }
});

/**
 * Handle keyboard shortcuts
 */
document.addEventListener('keydown', function (e) {
    // Ctrl+Shift+L to clear
    if (e.ctrlKey && e.shiftKey && e.key === 'L') {
        e.preventDefault();
        clearEditor();
    }

    // Ctrl+Shift+E to execute (alternative)
    if (e.ctrlKey && e.shiftKey && e.key === 'E') {
        e.preventDefault();
        executeCode();
    }
});

// Log initialization
console.log('Java Code Maniac initialized');
console.log('Backend URL:', CONFIG.API.BASE_URL);
console.log('API Timeout:', CONFIG.API.TIMEOUT, 'ms');