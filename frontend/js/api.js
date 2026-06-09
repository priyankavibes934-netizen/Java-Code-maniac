/**
 * API Service for communicating with the backend
 */

class ApiService {
    constructor() {
        this.baseUrl = CONFIG.API.BASE_URL;
        this.timeout = CONFIG.API.TIMEOUT;
    }

    /**
     * Check if the backend is available
     */
    async checkHealth() {
        try {
            const response = await this._fetch(
                CONFIG.API.ENDPOINTS.HEALTH,
                'GET'
            );
            return {
                online: response.ok,
                message: response.ok ? 'Backend online' : 'Backend offline'
            };
        } catch (error) {
            return {
                online: false,
                message: 'Backend offline'
            };
        }
    }

    /**
     * Execute Java code
     */
    async executeCode(code, className = 'Main', timeout = 10000) {
        const payload = {
            code: code,
            className: className,
            timeout: timeout
        };

        try {
            const response = await this._fetch(
                CONFIG.API.ENDPOINTS.EXECUTE,
                'POST',
                payload
            );

            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            return {
                success: false,
                output: '',
                errors: 'Network error: ' + error.message,
                executionTime: 0,
                status: 'FAILED'
            };
        }
    }

    /**
     * Internal fetch wrapper with timeout and error handling
     */
    async _fetch(endpoint, method = 'GET', body = null) {
        const url = this.baseUrl + endpoint;
        const options = {
            method: method,
            headers: {
                'Content-Type': 'application/json',
            }
        };

        if (body) {
            options.body = JSON.stringify(body);
        }

        // Add timeout
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), this.timeout);

        try {
            const response = await fetch(url, {
                ...options,
                signal: controller.signal
            });
            clearTimeout(timeoutId);
            return response;
        } catch (error) {
            clearTimeout(timeoutId);
            throw error;
        }
    }
}

// Create global instance
const apiService = new ApiService();