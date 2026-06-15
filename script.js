const movies = [
    {
        title: "Era Uma Vez no Oeste",
        channel: "Classic Movies",
        views: "850K visualizações",
        time: "1 ano atrás",
        thumb: "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?auto=format&fit=crop&w=300&q=80"
    },
    {
        title: "Três Homens em Conflito",
        channel: "Western Hub",
        views: "2.1M visualizações",
        time: "3 anos atrás",
        thumb: "https://images.unsplash.com/photo-1590845947670-c009801ffa74?auto=format&fit=crop&w=300&q=80"
    },
    {
        title: "Rastros de Ódio",
        channel: "Cine Clássico",
        views: "500K visualizações",
        time: "6 meses atrás",
        thumb: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=300&q=80"
    },
    {
        title: "Sete Homens e um Destino (2016)",
        channel: "Sony Pictures",
        views: "15M visualizações",
        time: "7 anos atrás",
        thumb: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=300&q=80"
    },
    {
        title: "Django Livre",
        channel: "Action Trailers",
        views: "30M visualizações",
        time: "10 anos atrás",
        thumb: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=300&q=80"
    }
];

function loadMovies() {
    const movieList = document.getElementById('movie-list');
    
    movies.forEach(movie => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        
        card.innerHTML = `
            <div class="thumbnail">
                <img src="${movie.thumb}" alt="${movie.title}">
            </div>
            <div class="card-info">
                <h4>${movie.title}</h4>
                <p>${movie.channel}</p>
                <p>${movie.views} • ${movie.time}</p>
            </div>
        `;
        
        movieList.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', loadMovies);
