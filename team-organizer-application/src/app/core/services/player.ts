import { Service } from '@angular/core';
import { signal } from '@angular/core';
import { Player } from '../../model/player.model';
import { PLAYERS } from '../../data/player.data';

@Service()
export class PlayerService {

    private playerList = signal<Player[]>(PLAYERS);

    players = this.playerList.asReadonly();

    getPlayerById(id: number) {
        return this.playerList().find(player => player.id === id);
    }

    addPlayer(player: Player) {
        this.playerList.update(players => [...players, player]);
    }

    updatePlayer(updatedPlayer: Player) {
        this.playerList.update(players =>
            players.map(player =>
                player.id === updatedPlayer.id ? updatedPlayer : player
            )
        );
    }

    deletePlayer(id: number) {
        this.playerList.update(players =>
            players.filter(player => player.id !== id)
        );
    }
}