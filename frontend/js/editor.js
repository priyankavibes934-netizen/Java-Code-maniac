/**
 * Monaco Editor initialization and management
 */

let editor;

/**
 * Initialize the Monaco Editor
 */
function initializeEditor() {
    require.config({
        paths: {
            'vs': 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.50.0/min/vs'
        }
    });

    require(['vs/editor/editor.main'], function () {
        // Create editor
        editor = monaco.editor.create(document.getElementById('editor'), {
            value: getStoredCode() || CONFIG.DEFAULT_CODE,
            language: CONFIG.EDITOR.LANGUAGE,
            theme: CONFIG.EDITOR.THEME,
            fontSize: CONFIG.EDITOR.FONT_SIZE,
            tabSize: CONFIG.EDITOR.TAB_SIZE,
            wordWrap: CONFIG.EDITOR.WORD_WRAP,
            automaticLayout: true,
            minimap: { enabled: true },
            scrollBeyondLastLine: false,
            renderWhitespace: 'selection',
            formatOnPaste: true,
            formatOnType: true,
            suggestOnTriggerCharacters: true,
            parameterHints: {
                enabled: true,
                cycle: true
            }
        });

        // Save code when user types
        editor.onDidChangeModelContent(() => {
            updateCharLineCount();
            saveCode(editor.getValue());
        });

        // Handle Ctrl+Enter to run code
        editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
            executeCode();
        });

        // Initial update
        updateCharLineCount();
    });
}

/**
 * Get the current code from the editor
 */
function getEditorCode() {
    return editor ? editor.getValue() : '';
}

/**
 * Set code in the editor
 */
function setEditorCode(code) {
    if (editor) {
        editor.setValue(code);
    }
}

/**
 * Clear the editor
 */
function clearEditor() {
    if (editor) {
        editor.setValue('');
    }
}

/**
 * Update character and line count
 */
function updateCharLineCount() {
    const code = getEditorCode();
    const charCount = code.length;
    const lineCount = code.split('\n').length;

    document.getElementById('charCount').textContent = `Characters: ${charCount}`;
    document.getElementById('lineCount').textContent = `Lines: ${lineCount}`;
}

/**
 * Save code to local storage
 */
function saveCode(code) {
    try {
        localStorage.setItem(CONFIG.STORAGE.CODE_KEY, code);
    } catch (error) {
        console.warn('Could not save code to localStorage:', error);
    }
}

/**
 * Get saved code from local storage
 */
function getStoredCode() {
    try {
        return localStorage.getItem(CONFIG.STORAGE.CODE_KEY);
    } catch (error) {
        console.warn('Could not retrieve code from localStorage:', error);
        return null;
    }
}

/**
 * Execute the code
 */
async function executeCode() {
    const code = getEditorCode();

    if (!code.trim()) {
        showToast('Please write some code first', 'warning');
        return;
    }

    // Show loading state
    showLoading(true);
    updateStatus('Executing...');

    const startTime = performance.now();

    try {
        const result = await apiService.executeCode(
            code,
            CONFIG.EXECUTION.CLASS_NAME,
            CONFIG.EXECUTION.TIMEOUT
        );

        const endTime = performance.now();
        const executionTime = Math.round(endTime - startTime);

        // Display result
        displayOutput(result, executionTime);

        // Update status
        updateStatus(result.success ? 'Execution successful' : 'Execution failed');

        if (!result.success) {
            showToast('Code execution failed', 'error');
        }

    } catch (error) {
        console.error('Error executing code:', error);
        showToast('Error: ' + error.message, 'error');
        updateStatus('Error executing code');
    } finally {
        showLoading(false);
    }
}

/**
 * Display output from code execution
 */
function displayOutput(result, totalTime) {
    const outputDiv = document.getElementById('output');
    let html = '';

    // Clear previous classes
    outputDiv.className = 'output';

    if (!result.success && result.errors) {
        // Show errors
        outputDiv.className = 'output error';
        html = `<strong style="color: #d16969;">❌ Compilation/Execution Error:</strong>\n\n${escapeHtml(result.errors)}`;
    } else if (result.output) {
        // Show output
        outputDiv.className = 'output success';
        html = `<strong style="color: #4ec9b0;">✓ Output:</strong>\n\n${escapeHtml(result.output)}`;
    } else {
        // Empty output
        outputDiv.className = 'output empty';
        html = '(Program executed successfully with no output)';
    }

    outputDiv.textContent = '';
    outputDiv.innerHTML = html;

    // Show execution time
    document.getElementById('executionTime').textContent = `Executed in ${totalTime}ms`;
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * Show/hide loading spinner
 */
function showLoading(show) {
    const spinner = document.getElementById('loadingSpinner');
    if (show) {
        spinner.classList.remove('hidden');
    } else {
        spinner.classList.add('hidden');
    }
}

/**
 * Update status bar text
 */
function updateStatus(text) {
    document.getElementById('status').textContent = text;
}

/**
 * Show toast notification
 */
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;

    // Auto-hide after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}