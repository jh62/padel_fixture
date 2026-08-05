import { LitElement, html } from "lit";
import { getPlayers, savePlayers } from "./services/players.js";
import { generateNextRound } from "./utils/generate-match.js";

export class HomePage extends LitElement {
  static properties = {
    courts: { type: Number },
    matches: { state: true },
    players: { state: true },
    newPlayerName: { state: true },
    newPlayerLevel: { type: Number },
    editingPlayerId: { state: true },
    editPlayerName: { state: true },
    editPlayerLevel: { type: Number },
    playerToDelete: { state: true },
  };

  constructor() {
    super();
    this.courts = 1;
    this.matches = [];
    this.players = getPlayers();
    this.newPlayerName = "";
    this.newPlayerLevel = 5;
    this.editingPlayerId = null;
    this.editPlayerName = "";
    this.editPlayerLevel = 5;
    this.playerToDelete = null;
  }

  createRenderRoot() {
    return this;
  }

  capitalize(str) {
    return str
      .toLowerCase()
      .trim()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }

  addPlayer() {
    if (!this.newPlayerName.trim()) return;

    const newPlayer = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2),
      name: this.capitalize(this.newPlayerName),
      level: Math.max(1, Math.min(9, this.newPlayerLevel)),
      selected: true,
    };

    this.players = [...this.players, newPlayer];
    savePlayers(this.players);

    this.newPlayerName = "";
    this.newPlayerLevel = 5;
  }

  togglePlayer(id) {
    this.players = this.players.map((player) =>
      player.id === id ? { ...player, selected: !player.selected } : player,
    );
    savePlayers(this.players);
  }

  openEditModal(player) {
    this.editingPlayerId = player.id;
    this.editPlayerName = player.name;
    this.editPlayerLevel = player.level;
    this.querySelector("#edit-dialog").showModal();
  }

  closeEditModal() {
    this.editingPlayerId = null;
    this.querySelector("#edit-dialog").close();
  }

  saveEditedPlayer() {
    if (!this.editPlayerName.trim()) return;

    this.players = this.players.map((player) =>
      player.id === this.editingPlayerId
        ? {
            ...player,
            name: this.capitalize(this.editPlayerName),
            level: Math.max(1, Math.min(9, this.editPlayerLevel)),
          }
        : player,
    );
    savePlayers(this.players);
    this.closeEditModal();
  }

  confirmDeletePlayer(player) {
    this.playerToDelete = player;
    this.querySelector("#delete-dialog").showModal();
  }

  closeDeleteModal() {
    this.playerToDelete = null;
    this.querySelector("#delete-dialog").close();
  }

  executeDeletePlayer() {
    if (!this.playerToDelete) return;

    this.players = this.players.filter((p) => p.id !== this.playerToDelete.id);
    savePlayers(this.players);

    if (this.editingPlayerId === this.playerToDelete.id) {
      this.closeEditModal();
    }

    this.closeDeleteModal();
  }

  generate() {
    const activePlayers = this.players.filter((player) => player.selected);

    const newRound = generateNextRound(
      activePlayers,
      this.courts,
      this.matches,
    );

    if (newRound && newRound.length > 0) {
      this.matches = [...this.matches, newRound];
    } else {
      alert(
        "No hay suficientes jugadores seleccionados para llenar las canchas.",
      );
    }
  }

  clearMatches() {
    this.matches = [];
  }

  updateScore(roundIndex, matchIndex, team, value) {
    const updatedMatches = [...this.matches];
    updatedMatches[roundIndex][matchIndex][`score${team}`] = value;
    this.matches = updatedMatches;
  }

  toggleMatch(roundIndex, matchIndex) {
    const updatedMatches = [...this.matches];
    updatedMatches[roundIndex][matchIndex].completed =
      !updatedMatches[roundIndex][matchIndex].completed;
    this.matches = updatedMatches;
  }

  getLeaderboard() {
    const stats = {};

    this.players.forEach((p) => {
      stats[p.id] = { name: p.name, wins: 0 };
    });

    this.matches.forEach((round) => {
      round.forEach((match) => {
        const scoreA = Number(match.scoreA) || 0;
        const scoreB = Number(match.scoreB) || 0;

        if (scoreA > scoreB) {
          match.teamA.forEach((p) => {
            if (stats[p.id]) stats[p.id].wins++;
          });
        } else if (scoreB > scoreA) {
          match.teamB.forEach((p) => {
            if (stats[p.id]) stats[p.id].wins++;
          });
        }
      });
    });

    return Object.values(stats).sort((a, b) => b.wins - a.wins);
  }

  openResultsModal() {
    this.requestUpdate();
    this.querySelector("#results-dialog").showModal();
  }

  closeResultsModal() {
    this.querySelector("#results-dialog").close();
  }

  render() {
    const activeCount = this.players.filter((p) => p.selected).length;
    const leaderboard = this.getLeaderboard();

    return html`
      <div class="container py-4 max-w-md mx-auto">
        <!-- Modal de Edición Nativo -->
        <dialog
          id="edit-dialog"
          class="p-4 rounded border-0 shadow"
          style="max-width: 90vw; width: 350px;">
          <h3
            class="h5 mb-3 font-weight-bold"
            title="Modificar datos del jugador">
            Editar Jugador
          </h3>
          <div class="mb-3">
            <label class="form-label small fw-bold">Nombre</label>
            <input
              type="text"
              class="form-control"
              title="Nuevo nombre del jugador"
              .value=${this.editPlayerName}
              @input=${(e) => (this.editPlayerName = e.target.value)} />
          </div>
          <div class="mb-4">
            <label class="form-label small fw-bold">Categoría</label>
            <input
              type="number"
              class="form-control"
              min="1"
              max="9"
              title="Nueva categoría (1 a 9)"
              .value=${this.editPlayerLevel}
              @input=${(e) =>
                (this.editPlayerLevel = Number(e.target.value))} />
          </div>
          <div class="d-flex justify-content-between align-items-center">
            <button
              class="btn btn-outline-danger"
              title="Eliminar este jugador"
              @click=${() => {
                const currentPlayer = this.players.find(
                  (p) => p.id === this.editingPlayerId,
                );
                if (currentPlayer) this.confirmDeletePlayer(currentPlayer);
              }}>
              <i class="bi bi-trash"></i>
            </button>
            <div class="d-flex gap-2">
              <button
                class="btn btn-light"
                @click=${this.closeEditModal}
                title="Cancelar edición">
                Cancelar
              </button>
              <button
                class="btn btn-primary"
                @click=${this.saveEditedPlayer}
                title="Guardar cambios">
                Guardar
              </button>
            </div>
          </div>
        </dialog>

        <!-- Modal de Confirmación de Borrado Nativo -->
        <dialog
          id="delete-dialog"
          class="p-4 rounded border-0 shadow"
          style="max-width: 90vw; width: 350px;">
          <h3 class="h5 mb-3 font-weight-bold text-danger">
            Confirmar borrado
          </h3>
          <p class="mb-4">
            ¿Eliminar a <strong>${this.playerToDelete?.name}</strong> de la
            lista?
          </p>
          <div class="d-flex justify-content-end gap-2">
            <button
              class="btn btn-light"
              @click=${this.closeDeleteModal}
              title="Cancelar borrado">
              No, cancelar
            </button>
            <button
              class="btn btn-danger"
              @click=${this.executeDeletePlayer}
              title="Confirmar borrado">
              Sí, borrar
            </button>
          </div>
        </dialog>

        <!-- Modal de Resultados -->
        <dialog
          id="results-dialog"
          class="p-4 rounded border-0 shadow"
          style="max-width: 90vw; width: 350px;">
          <h3 class="h5 mb-3 font-weight-bold text-center">
            Resultados Individuales
          </h3>
          <div
            class="d-flex flex-column gap-2 mb-4 overflow-auto"
            style="max-height: 300px;">
            ${leaderboard.map(
              (player, index) => html`
                <div
                  class="d-flex justify-content-between align-items-center p-2 rounded border bg-light">
                  <span class="font-weight-bold"
                    >${index + 1}. ${player.name}</span
                  >
             

                  <span
                    class="badge bg-warning bg-opacity-25 text-warning-emphasis border border-warning fs-9">
                    ${player.wins} <i class="bi bi-trophy-fill me-1"></i>
                  </span>
                </div>
              `,
            )}
          </div>
          <div class="d-flex justify-content-end">
            <button
              class="btn btn-primary"
              @click=${this.closeResultsModal}>
              Cerrar
            </button>
          </div>
        </dialog>

        <!-- Sección de Jugadores -->
        <div class="mb-4">
          <div
            class="d-flex justify-content-between align-items-center pb-2 mb-3 border-bottom">
            <h2
              class="h4 m-0 font-weight-bold"
              title="Administra los jugadores disponibles">
              Jugadores
            </h2>
            <span
              class="badge bg-primary fs-6"
              title="Jugadores activos para la generación">
              <i class="bi bi-people-fill me-1"></i>
              ${activeCount}/${this.players.length} activos
            </span>
          </div>

          <div class="input-group mb-3">
            <input
              type="text"
              class="form-control"
              placeholder="Nombre"
              title="Nombre del jugador"
              .value=${this.newPlayerName}
              @input=${(e) => (this.newPlayerName = e.target.value)} />
            <input
              type="number"
              class="form-control text-center"
              style="max-width: 80px;"
              min="1"
              max="9"
              title="Categoría: 1 (Profesional) a 9 (Inicial)"
              .value=${this.newPlayerLevel}
              @input=${(e) => (this.newPlayerLevel = Number(e.target.value))} />
            <button
              class="btn btn-primary font-weight-bold"
              type="button"
              title="Añadir jugador a la lista"
              @click=${this.addPlayer}>
              Añadir
            </button>
          </div>

          <div
            class="d-flex flex-column gap-2 overflow-auto"
            style="max-height: 200px;">
            ${this.players.map(
              (player) => html`
                <label
                  class="list-group-item d-flex justify-content-between align-items-center p-2 rounded border bg-light">
                  <div class="d-flex align-items-center gap-2">
                    <input
                      type="checkbox"
                      class="form-check-input m-0"
                      title="Incluir en el armado de partidos"
                      .checked=${player.selected}
                      @change=${() => this.togglePlayer(player.id)} />
                    <span class="ms-2 font-weight-medium">
                      <i class="bi bi-person-fill text-secondary me-1"></i
                      >${player.name}
                    </span>
                  </div>
                  <div class="d-flex align-items-center gap-1">
                    <span
                      class="badge bg-secondary rounded-pill me-1"
                      title="Categoría del jugador">
                      <i class="bi bi-tag-fill me-1"></i>Cat. ${player.level}
                    </span>
                    <button
                      class="btn btn-sm btn-outline-secondary border-0 py-0 px-1"
                      title="Editar jugador"
                      @click=${(e) => {
                        e.preventDefault();
                        this.openEditModal(player);
                      }}>
                      <i class="bi bi-pencil-square"></i>
                    </button>
                    <button
                      class="btn btn-sm btn-outline-danger border-0 py-0 px-1"
                      title="Borrar jugador"
                      @click=${(e) => {
                        e.preventDefault();
                        this.confirmDeletePlayer(player);
                      }}>
                      <i class="bi bi-trash"></i>
                    </button>
                  </div>
                </label>
              `,
            )}
          </div>
        </div>

        <!-- Sección de Configuración -->
        <div class="mb-4">
          <h2
            class="h4 pb-2 mb-3 border-bottom font-weight-bold"
            title="Opciones para generar los partidos">
            Canchas
          </h2>
          <div class="row g-2 align-items-center">
            <div class="col-auto">
              <label class="col-form-label fs-5">Cantidad 🟩:</label>
            </div>
            <div class="col-auto">
              <input
                type="number"
                class="form-control text-center fs-5"
                style="width: 80px;"
                min="1"
                title="Cantidad de canchas disponibles"
                .value=${this.courts}
                @input=${(e) => (this.courts = Number(e.target.value))} />
            </div>
            <div class="col d-flex gap-2">
              <button
                class="btn btn-success w-100 fw-bold fs-5"
                title="Generar distribución de partidos"
                @click=${this.generate}>
                Generar
              </button>
              <button
                class="btn btn-outline-danger w-100 fw-bold fs-5"
                title="Borrar todos los partidos y reiniciar"
                @click=${this.clearMatches}>
                Limpiar
              </button>
            </div>
          </div>
        </div>

        <!-- Vista de Partidos -->
        ${this.matches.length > 0
          ? html`
              <div class="mt-4">
                <h2 class="h4 pb-2 mb-3 border-bottom font-weight-bold">
                  Partidos
                </h2>

                ${this.matches.map(
                  (round, roundIndex) => html`
                    <div class="mb-4">
                      <h3 class="h6 text-uppercase text-muted fw-bold mb-3">
                        Ronda ${roundIndex + 1}
                      </h3>

                      ${round.map(
                        (match, matchIndex) => html`
                          <div
                            class="card mb-3 shadow-sm ${match.completed
                              ? "opacity-75 bg-light"
                              : ""}">
                            <div
                              class="card-header d-flex justify-content-between align-items-center py-2 bg-white">
                              <span
                                class="fw-bold text-primary"
                                title="Cancha asignada">
                                Cancha ${match.court}
                              </span>
                              <div class="form-check m-0">
                                <input
                                  type="checkbox"
                                  class="form-check-input"
                                  id="completed-${roundIndex}-${matchIndex}"
                                  .checked=${match.completed}
                                  @change=${() =>
                                    this.toggleMatch(roundIndex, matchIndex)} />
                                <label
                                  class="form-check-label small fw-bold ms-1"
                                  for="completed-${roundIndex}-${matchIndex}"
                                  title="Marcar como completado">
                                  Finalizado
                                </label>
                              </div>
                            </div>

                            <div class="card-body p-3">
                              <div
                                class="row g-2 align-items-center text-center">
                                <!-- Equipo A -->
                                <div
                                  class="col bg-primary bg-opacity-10 p-2 rounded d-flex flex-column justify-content-center"
                                  title="Categoría combinada: ${match.strengthA}">
                                  <span class="fw-bold text-truncate"
                                    ><i class="bi bi-person-fill me-1"></i
                                    >${match.teamA[0].name}</span
                                  >
                                  <span class="fw-bold text-truncate"
                                    ><i class="bi bi-person-fill me-1"></i
                                    >${match.teamA[1].name}</span
                                  >
                                </div>

                                <!-- Resultados -->
                                <div
                                  class="col-auto d-flex flex-column align-items-center px-1">
                                  <input
                                    type="number"
                                    class="form-control text-center fw-bold px-1 bg-primary bg-opacity-10 border-primary text-primary"
                                    style="width: 45px; height: 38px;"
                                    placeholder="-"
                                    title="Puntaje Equipo 1"
                                    .value=${match.scoreA}
                                    @input=${(e) =>
                                      this.updateScore(
                                        roundIndex,
                                        matchIndex,
                                        "A",
                                        e.target.value,
                                      )}
                                    ?disabled=${match.completed} />
                                  <span
                                    class="badge text-muted my-1"
                                    style="font-size: 0.65rem;"
                                    >VS</span
                                  >
                                  <input
                                    type="number"
                                    class="form-control text-center fw-bold px-1 bg-danger bg-opacity-10 border-danger text-danger"
                                    style="width: 45px; height: 38px;"
                                    placeholder="-"
                                    title="Puntaje Equipo 2"
                                    .value=${match.scoreB}
                                    @input=${(e) =>
                                      this.updateScore(
                                        roundIndex,
                                        matchIndex,
                                        "B",
                                        e.target.value,
                                      )}
                                    ?disabled=${match.completed} />
                                </div>

                                <!-- Equipo B -->
                                <div
                                  class="col bg-danger bg-opacity-10 p-2 rounded d-flex flex-column justify-content-center"
                                  title="Categoría combinada: ${match.strengthB}">
                                  <span class="fw-bold text-truncate"
                                    ><i class="bi bi-person-fill me-1"></i
                                    >${match.teamB[0].name}</span
                                  >
                                  <span class="fw-bold text-truncate"
                                    ><i class="bi bi-person-fill me-1"></i
                                    >${match.teamB[1].name}</span
                                  >
                                </div>
                              </div>
                            </div>
                          </div>
                        `,
                      )}
                    </div>
                  `,
                )}

                <!-- Botón Ver Resultados al final -->
                <div class="mt-4 text-center pb-4">
                  <button
                    class="btn btn-info fw-bold w-100 fs-5 text-white"
                    @click=${this.openResultsModal}>
                    Ver resultados
                  </button>
                </div>
              </div>
            `
          : ""}
      </div>
    `;
  }
}

customElements.define("home-page", HomePage);
