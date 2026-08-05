// --- NEW ALGORITHM ---

export function generateNextRound(players, courts, pastMatches = []) {
  // Calculate how many courts we can actually fill
  const actualCourts = Math.min(courts, Math.floor(players.length / 4));
  if (actualCourts === 0) return [];

  // Build a stats profile for every active player based on past rounds
  const stats = getPlayerStats(players, pastMatches);

  let bestRound = null;
  let lowestPenalty = Infinity;

  // Generate 500 combinations to find the most balanced one
  for (let i = 0; i < 500; i++) {
    const { matches, leftOut } = createRandomRoundV2(
      players,
      actualCourts,
      stats,
    );
    const penalty = calculatePenaltyV2(matches, leftOut, stats);

    if (penalty < lowestPenalty) {
      lowestPenalty = penalty;
      bestRound = matches;
    }
  }

  return bestRound;
}

function getPlayerStats(players, pastMatches) {
  const stats = {};

  // Initialize stats
  players.forEach((p) => {
    stats[p.id] = {
      played: 0,
      rested: 0,
      consecutiveRests: 0,
      partners: {},
      opponents: {},
    };
  });

  // Populate from history
  pastMatches.forEach((round) => {
    const playedThisRound = new Set();

    round.forEach((match) => {
      const teamA = match.teamA.map((p) => p.id);
      const teamB = match.teamB.map((p) => p.id);

      teamA.forEach((id) => playedThisRound.add(id));
      teamB.forEach((id) => playedThisRound.add(id));

      // Track partners
      if (stats[teamA[0]] && stats[teamA[1]]) {
        stats[teamA[0]].partners[teamA[1]] =
          (stats[teamA[0]].partners[teamA[1]] || 0) + 1;
        stats[teamA[1]].partners[teamA[0]] =
          (stats[teamA[1]].partners[teamA[0]] || 0) + 1;
      }
      if (stats[teamB[0]] && stats[teamB[1]]) {
        stats[teamB[0]].partners[teamB[1]] =
          (stats[teamB[0]].partners[teamB[1]] || 0) + 1;
        stats[teamB[1]].partners[teamB[0]] =
          (stats[teamB[1]].partners[teamB[0]] || 0) + 1;
      }

      // Track opponents
      teamA.forEach((a) => {
        teamB.forEach((b) => {
          if (stats[a] && stats[b]) {
            stats[a].opponents[b] = (stats[a].opponents[b] || 0) + 1;
            stats[b].opponents[a] = (stats[b].opponents[a] || 0) + 1;
          }
        });
      });
    });

    // Update consecutive rests and play counts
    players.forEach((p) => {
      if (playedThisRound.has(p.id)) {
        stats[p.id].played++;
        stats[p.id].consecutiveRests = 0;
      } else {
        stats[p.id].rested++;
        stats[p.id].consecutiveRests++;
      }
    });
  });

  return stats;
}

function createRandomRoundV2(players, actualCourts, stats) {
  const playersNeeded = actualCourts * 4;

  // Prioritize players who have rested recently, add slight randomness
  const sorted = [...players].sort((a, b) => {
    const scoreA =
      stats[a.id].consecutiveRests * 50 -
      stats[a.id].played * 10 +
      Math.random() * 20;
    const scoreB =
      stats[b.id].consecutiveRests * 50 -
      stats[b.id].played * 10 +
      Math.random() * 20;
    return scoreB - scoreA;
  });

  const selected = sorted.slice(0, playersNeeded);
  const leftOut = sorted.slice(playersNeeded);

  // Shuffle selected players to form matches
  const shuffled = selected.sort(() => Math.random() - 0.5);
  const matches = [];

  for (let i = 0; i < actualCourts; i++) {
    const p = shuffled.slice(i * 4, i * 4 + 4);
    matches.push({
      court: i + 1,
      teamA: [p[0], p[1]],
      teamB: [p[2], p[3]],
      strengthA: p[0].level + p[1].level,
      strengthB: p[2].level + p[3].level,
      completed: false,
      scoreA: "",
      scoreB: "",
    });
  }

  return { matches, leftOut };
}

function calculatePenaltyV2(matches, leftOut, stats) {
  let penalty = 0;

  // Massive penalty if a player rests twice in a row
  leftOut.forEach((p) => {
    if (stats[p.id].consecutiveRests >= 1) {
      penalty += 2000;
    }
  });

  for (const match of matches) {
    // Balance levels
    penalty += Math.abs(match.strengthA - match.strengthB) * 15;

    const pA1 = match.teamA[0].id,
      pA2 = match.teamA[1].id;
    const pB1 = match.teamB[0].id,
      pB2 = match.teamB[1].id;

    // Heavy penalty for repeating partners
    if (stats[pA1].partners[pA2]) penalty += stats[pA1].partners[pA2] * 200;
    if (stats[pB1].partners[pB2]) penalty += stats[pB1].partners[pB2] * 200;

    // Moderate penalty for repeating opponents
    const tAIds = [pA1, pA2];
    const tBIds = [pB1, pB2];
    tAIds.forEach((a) => {
      tBIds.forEach((b) => {
        if (stats[a].opponents[b]) {
          penalty += stats[a].opponents[b] * 50;
        }
      });
    });
  }

  return penalty;
}

// --- OLD ALGORITHM BACKUP ---

export function generateNextRoundBackup(players, courts, pastMatches = []) {
  if (players.length < 4) return [];

  let bestRound = null;
  let lowestPenalty = Infinity;

  for (let i = 0; i < 100; i++) {
    const round = createRandomRoundBackup(players, courts);
    if (round.length === 0) break;

    const penalty = calculatePenaltyBackup(round, pastMatches);

    if (penalty < lowestPenalty) {
      lowestPenalty = penalty;
      bestRound = round;
    }
  }

  return bestRound;
}

function createRandomRoundBackup(players, courts) {
  const shuffled = [...players].sort(() => Math.random() - 0.5);
  const matches = [];

  for (let i = 0; i < courts; i++) {
    const p = shuffled.slice(i * 4, i * 4 + 4);
    if (p.length < 4) break;

    matches.push({
      court: i + 1,
      teamA: [p[0], p[1]],
      teamB: [p[2], p[3]],
      strengthA: p[0].level + p[1].level,
      strengthB: p[2].level + p[3].level,
      completed: false,
      scoreA: "",
      scoreB: "",
    });
  }
  return matches;
}

function calculatePenaltyBackup(round, pastMatches) {
  let penalty = 0;

  for (const match of round) {
    penalty += Math.abs(match.strengthA - match.strengthB) * 10;

    const pA1 = match.teamA[0].id;
    const pA2 = match.teamA[1].id;
    const pB1 = match.teamB[0].id;
    const pB2 = match.teamB[1].id;

    for (const pastRound of pastMatches) {
      for (const past of pastRound) {
        if (playedTogetherBackup(pA1, pA2, past)) penalty += 100;
        if (playedTogetherBackup(pB1, pB2, past)) penalty += 100;
        penalty += playedAgainstBackup(pA1, pA2, pB1, pB2, past) * 20;
      }
    }
  }
  return penalty;
}

function playedTogetherBackup(id1, id2, pastMatch) {
  const tA = [pastMatch.teamA[0].id, pastMatch.teamA[1].id];
  const tB = [pastMatch.teamB[0].id, pastMatch.teamB[1].id];
  return (
    (tA.includes(id1) && tA.includes(id2)) ||
    (tB.includes(id1) && tB.includes(id2))
  );
}

function playedAgainstBackup(a1, a2, b1, b2, pastMatch) {
  let penalty = 0;
  const pastA = [pastMatch.teamA[0].id, pastMatch.teamA[1].id];
  const pastB = [pastMatch.teamB[0].id, pastMatch.teamB[1].id];
  const currentA = [a1, a2];
  const currentB = [b1, b2];

  for (const ca of currentA) {
    for (const cb of currentB) {
      if (
        (pastA.includes(ca) && pastB.includes(cb)) ||
        (pastB.includes(ca) && pastA.includes(cb))
      ) {
        penalty += 1;
      }
    }
  }
  return penalty;
}
