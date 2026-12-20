import { Component, inject } from '@angular/core';
import { TeamService } from '../../../core/services/team';

@Component({
  imports: [],
  selector: 'app-team-list-component',
  styleUrl: './team-list-component.css',
  templateUrl: './team-list-component.html',
})
export class TeamListComponent {

  private teamService = inject(TeamService);

  teams = this.teamService.teams;
}
