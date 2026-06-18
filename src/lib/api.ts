const API_URL = "https://api.football-data.org/v4";

const headers = {
  "X-Auth-Token": process.env.FOOTBALL_API_KEY!,
};

export async function getWorldCupMatches() {
  try {
    const response = await fetch(
      `${API_URL}/competitions/WC/matches`,
      {
        headers,
        next: {
          revalidate: 300,
        },
      }
    );

    if (!response.ok) {
      console.error(
        "Football API Error:",
        response.status
      );

      return {
        matches: [],
      };
    }

    return await response.json();
  } catch (error) {
    console.error(error);

    return {
      matches: [],
    };
  }
}

export async function getMatch(id: string) {
  try {
    const response = await fetch(
      `${API_URL}/matches/${id}`,
      {
        headers,
        next: {
          revalidate: 60,
        },
      }
    );

    if (!response.ok) {
      return null;
    }

    return await response.json();
  } catch {
    return null;
  }
}