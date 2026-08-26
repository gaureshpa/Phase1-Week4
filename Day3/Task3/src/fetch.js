class HttpError extends Error {
    constructor(response) {
        super(`HTTP Error: ${response.status}`);
        this.name = "HttpError";
        this.status = response.status;
    }
}

async function fetchJSON(url, options = {}) {
    const response = await fetch(url, options);

    if(!response.ok) {
        throw new HttpError(response);
    }
    return response.json();
}

function fetchWithTimeout(url, timeout = 5000) {
    const controller = new AbortController();

    const timeoutId = setTimeout(() => {
        controller.abort();
    }, timeout);

    return fetch(url, {
        signal: controller.signal,
    })
}


module.exports = {
    HttpError, fetchJSON, fetchWithTimeout
};
