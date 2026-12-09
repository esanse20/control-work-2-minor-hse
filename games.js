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

            const image = document.createElement('img');
            image.className = 'game-cover';
            image.src = game.image;
            image.alt = 'Обложка игры ' + game.title;
            image.width = 460;
            image.height = 215;

            const title = document.createElement('h3');
            title.textContent = game.title;

            const rating = document.createElement('div');
            rating.className = 'game-rating';

            const gameName = document.createElement('input');
            gameName.type = 'hidden';
            gameName.name = 'vendor_code';
            gameName.value = game.title;

            const label = document.createElement('label');
            label.htmlFor = 'rating-' + game.id;
            label.textContent = 'Твоя оценка (0–10)';

            const input = document.createElement('input');
            input.type = 'number';
            input.id = label.htmlFor;
            input.name = 'оценка';
            input.min = 0;
            input.max = 10;
            input.step = 1;
            input.value = 0;
            input.required = true;
            rating.append(gameName, label, input);

            card.append(image, title, rating);
            gamesList.append(card);
        }

        gamesStatus.hidden = true;
        document.getElementById('rate-games').disabled = false;
    } catch (error) {
        gamesStatus.textContent = 'Не удалось загрузить игры. Попробуй обновить страницу.';
    }
}

loadGames();
