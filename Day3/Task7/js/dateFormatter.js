const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

function isValidDate(date) {
    return date instanceof Date && !Number.isNaN(date.getTime());
}

function formatDate(date, format, referenceDate = new Date()) {
    if(! (date instanceof Date)) {
        return "Invalid Date";
    }

    if(!isValidDate(date)) {
        return "Invalid Date"
    }

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    switch(format) {
        case "DD/MM/YYYY":
            return `${day}/${month}/${year}`;
        
        case "YYYY-MM-DD":
            return `${year}-${month}-${day}`;
        
        case "Month DD, YYYY":
            return `${monthNames[date.getMonth()]} ${day}, ${year}`;
        
        case "relative": {
            if (!isValidDate(referenceDate)) {
                return "Invalid Date";
            }

            const difference = referenceDate.getTime() - date.getTime();
            const days = Math.floor(difference / (1000 * 60 * 60 * 24));

            if (days === 0) {
                return "today";
            }

            if (days === 1) {
                return "1 day ago";
            }

            if (days > 1) {
                return `${days} days ago`;
            }
            else
                return "in the future";
        }

        default:
            return "Invalid Date";
    }
}

module.exports = {formatDate};
