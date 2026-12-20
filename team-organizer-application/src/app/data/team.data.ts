import { Team } from "../model/team.model";

export const TEAMS: Team[] = [
    {
        id: 1,
        name: 'Delhi Warriors',
        description: 'A competitive cricket team known for strong batting.',
        logo: 'assets/images/teams/delhi.png',
        city: 'Delhi',
        coachName: 'Rahul Sharma'
    },
    {
        id: 2,
        name: 'Mumbai Strikers',
        description: 'An aggressive team with experienced players.',
        logo: 'assets/images/teams/mumbai.png',
        city: 'Mumbai',
        coachName: 'Rohit Mehta'
    },
    {
        id: 3,
        name: 'Chennai Kings',
        description: 'A balanced team with excellent spin bowling.',
        logo: 'assets/images/teams/chennai.png',
        city: 'Chennai',
        coachName: 'Suresh Iyer'
    },
    {
        id: 4,
        name: 'Bangalore Challengers',
        description: 'A powerful batting lineup with young talent.',
        logo: 'assets/images/teams/bangalore.png',
        city: 'Bangalore',
        coachName: 'Vikram Rao'
    },
    {
        id: 5,
        name: 'Kolkata Tigers',
        description: 'A disciplined team with strong all-rounders.',
        logo: 'assets/images/teams/kolkata.png',
        city: 'Kolkata',
        coachName: 'Arjun Das'
    }
];
