class HttpError extends Error {
    constructor(message, status) {
        super(message);
        this.name = "HttpError";
        this.status = status;
    }
}

async function fetchJSON(url) {
    const response = await fetch(url);

    if(!response.ok) {
        throw new HttpError(`HTTP error: ${response.status}`, response. status);
    }

    return response.json();
}

module.exports = {
    fetchJSON,
    HttpError
}
