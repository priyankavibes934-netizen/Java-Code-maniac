/**
 * Configuration for Java Code Maniac
 */

const CONFIG = {
    // API Configuration
    API: {
        BASE_URL: 'http://localhost:8080',
        ENDPOINTS: {
            EXECUTE: '/api/code/execute',
            HEALTH: '/api/code/health'
        },
        TIMEOUT: 10000 // 10 seconds
    },

    // Editor Configuration
    EDITOR: {
        LANGUAGE: 'java',
        THEME: 'vs-dark',
        FONT_SIZE: 13,
        TAB_SIZE: 4,
        WORD_WRAP: 'on'
    },

    // Code Execution
    EXECUTION: {
        TIMEOUT: 10000, // 10 seconds
        CLASS_NAME: 'Main'
    },

    // Storage Configuration
    STORAGE: {
        KEY_PREFIX: 'javamaniac_',
        CODE_KEY: 'javamaniac_code',
        THEME_KEY: 'javamaniac_theme'
    },

    // Default Java Template
    DEFAULT_CODE: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello from Java Code Maniac!");
        System.out.println("Welcome to the online Java editor");
        
        // Try writing some code here
        for (int i = 1; i <= 5; i++) {
            System.out.println("Count: " + i);
        }
    }
}`
};

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}