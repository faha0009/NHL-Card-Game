const API_BASE = 'https://api-web.nhle.com/v1';

export const testAPIConnection = async () => {
    try {
        const response = await fetch(`${API_BASE}/standings/now`);
        const data = await response.json();
        console.log('API Connection successful!', data);
        return data;
    } catch (error) {
        console.error('API Connection failed:', error);
        return null;
    }
};

export const getGoalsStats = async () => {
    try {
        const response = await fetch(`${API_BASE}/skater-stats-leaders/20252026/2?categories=goals&limit=25`);
        const data = await response.json();
        console.log('Goals stats:', data);
        return data;
    } catch (error) {
        console.error('Error fetching goals stats:', error);
        return null;
    }
};

export const getPointsStats = async () => {
    try {
        const response = await fetch(`${API_BASE}/skater-stats-leaders/20252026/2?categories=points&limit=25`);
        const data = await response.json();
        console.log('Points stats:', data);
        return data;
    } catch (error) {
        console.error('Error fetching points stats:', error);
        return null;
    }
};

export const getGoalieStats = async () => {
    try {
        const response = await fetch(`${API_BASE}/goalie-stats-leaders/20252026/2?categories=wins&limit=25`);
        const data = await response.json();
        console.log('Goalie stats:', data);
        return data;
    } catch (error) {
        console.error('Error fetching goalie stats:', error);
        return null;
    }
};

export interface Player {
    id: number;
    firstName: string;
    lastName: string;
    headshot: string;
    teamAbbrev: string;
    teamLogo: string;
    sweaterNumber: number;
    goals?: number;
    points?: number;
    wins?: number;
}

export const getPlayersForMode = async (mode: 'goals' | 'points' | 'wins'): Promise<Player[]> => {
    try {
        if (mode === 'wins') {
            // Get goalies
            const data = await getGoalieStats();
            if (!data || !data.wins) {
                console.log('No goalie data found');
                return [];
            }
            
            const players = data.wins.map((goalie: any) => ({
                id: goalie.id,
                firstName: goalie.firstName.default,
                lastName: goalie.lastName.default,
                headshot: goalie.headshot,
                teamAbbrev: goalie.teamAbbrev,
                teamLogo: goalie.teamLogo,
                sweaterNumber: goalie.sweaterNumber,
                wins: goalie.value,
            }));
            
            console.log(`Fetched ${players.length} goalies for wins mode`);
            return players;
        } else if (mode === 'goals') {
            // Get goals
            const data = await getGoalsStats();
            if (!data || !data.goals) {
                console.log('No goals data found');
                return [];
            }
            
            const players = data.goals.map((player: any) => ({
                id: player.id,
                firstName: player.firstName.default,
                lastName: player.lastName.default,
                headshot: player.headshot,
                teamAbbrev: player.teamAbbrev,
                teamLogo: player.teamLogo,
                sweaterNumber: player.sweaterNumber,
                goals: player.value,
            }));
            
            console.log(`Fetched ${players.length} players for goals mode`);
            return players;
        } else {
            // Get points
            const data = await getPointsStats();
            if (!data || !data.points) {
                console.log('No points data found');
                return [];
            }
            
            const players = data.points.map((player: any) => ({
                id: player.id,
                firstName: player.firstName.default,
                lastName: player.lastName.default,
                headshot: player.headshot,
                teamAbbrev: player.teamAbbrev,
                teamLogo: player.teamLogo,
                sweaterNumber: player.sweaterNumber,
                points: player.value,
            }));
            
            console.log(`Fetched ${players.length} players for points mode`);
            return players;
        }
    } catch (error) {
        console.error('Error getting players for mode:', error);
        return [];
    }
};