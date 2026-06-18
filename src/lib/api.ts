const API_URL = "https://api.football-data.org/v4";

export async function getWorldCupMatches() {
  try {
    const res = await fetch(API_URL, {
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      return { matches: [] };
    }

    return await res.json();
  } catch (error) {
    console.error("Match API Error:", error);
    return { matches: [] };
  }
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