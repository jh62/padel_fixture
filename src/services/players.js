const KEY = "players";

export function getPlayers() {
  const players = JSON.parse(localStorage.getItem(KEY) ?? "[]");
  return players.map((p) => ({
    ...p,
    level: Math.max(1, Math.min(9, Number(p.level) || 9)),
  }));
}

export function savePlayers(players) {
  localStorage.setItem(KEY, JSON.stringify(players));
}
