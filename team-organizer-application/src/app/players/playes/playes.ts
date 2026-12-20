import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { PlayerService } from '../../core/services/player';

@Component({
  imports: [],
  selector: 'app-playes',
  styleUrl: './playes.css',
  templateUrl: './playes.html',
})
export class Playes {

    private playerService = inject(PlayerService);

    players = this.playerService.players;
}
