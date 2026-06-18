const API_URL = "https://api.football-data.org/v4";

export async function getWorldCupMatches() {
  const response = await fetch(
    `${API_URL}/competitions/WC/matches`,
    {
      headers: {
        "X-Auth-Token": process.env.FOOTBALL_API_KEY!,
      },
      next: {
        revalidate: 3600,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch matches");
  }

  return response.json();
}

export async function getMatch(id: string) {
  const response = await fetch(
    `https://api.football-data.org/v4/matches/${id}`,
    {
      headers: {
        "X-Auth-Token": process.env.FOOTBALL_API_KEY!,
      },
      next: {
        revalidate: 60,
      },
    }
  );

  return response.json();
}