const KEY = "players";

export function getPlayers() {
  return JSON.parse(localStorage.getItem(KEY) ?? "[]");
}

export function savePlayers(players) {
  localStorage.setItem(KEY, JSON.stringify(players));
}
    