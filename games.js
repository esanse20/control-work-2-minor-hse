const gamesList = document.getElementById('games-list');
const gamesStatus = document.getElementById('games-status');

async function loadGames() {
    try {
        const response = await fetch('data/games.json');

        if (!response.ok) {
            throw new Error('Ошибка загрузки файла');
        }

        const games = await response.json();

        for (const game of games) {
            const card = document.createElement('article');
            card.className = 'game-card';

            const title = document.createElement('h3');
            title.textContent = game.title;

            const description = document.createElement('p');
            description.textContent = game.description;

            card.append(title, description);
            gamesList.append(card);
        }

        gamesStatus.textContent = '';
    } catch (error) {
        gamesStatus.textContent = 'Не удалось загрузить игры. Попробуй обновить страницу.';
    }
}

loadGames();
