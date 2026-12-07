
export function getErrorMessage(error) {
    if (error.response) {
        const data = error.response.data;
        if (data?.details) return Object.values(data.details).flat().join(" ")

        return data?.error || `Request failed (${error.response.status})`;
    }
    if (error.request)  return "Cannot reach the server. Check your connection and try again.";

    return error.message; 
}