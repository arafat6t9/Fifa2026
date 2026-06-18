const API_URL = "https://api.football-data.org/v4";

export async function getStandings() {
  const response = await fetch(
    `${API_URL}/competitions/WC/standings`,
    {
      headers: {
        "X-Auth-Token": process.env.FOOTBALL_API_KEY!,
      },
      next: {
        revalidate: 3600,
      },
    }
  );

  return response.json();
}