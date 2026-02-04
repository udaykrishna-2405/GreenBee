const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function apiRequest(endpoint: string, options: RequestInit = {}) {
    const headers = {
        "Content-Type": "application/json",
        ...options.headers,
    };

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers,
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.detail || "Something went wrong");
    }

    return response.json();
}

export const api = {
    login: (data: any) => apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify(data),
    }),
    register: (data: any) => apiRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify(data),
    }),
    getLeaderboard: () => apiRequest("/game/leaderboard"),
    submitScore: (score: number) => apiRequest("/game/score", {
        method: "POST",
        body: JSON.stringify({ score })
    }),
};
