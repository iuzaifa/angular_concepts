import { Service, signal } from '@angular/core';
import { Team } from '../../model/team.model';
import { TEAMS } from '../../data/team.data';

@Service()
export class TeamService {

    private teamList = signal<Team[]>(TEAMS);

    teams  = this.teamList.asReadonly();

    
}
