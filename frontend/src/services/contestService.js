
const API_URL = "http://localhost:5050";

export async function fetchUpcomingContests() {
    const response = await fetch(`${API_URL}/api/contests`);

    if (!response.ok) {
        throw new Error("Could not fetch upcoming contests.");
    }

    const data = await response.json();

    if (!data.success) {
        throw new Error("Contest API returned an error.");
    }

    return {
        contests: data.contests,
        errors: data.errors || []
    };
}
