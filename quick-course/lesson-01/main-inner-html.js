const tracks = [
    { title: 'Musicfun soundtrack', url: 'https://musicfun.it-incubator.app/api/samurai-way-soundtrack.mp3' },
    { title: 'Musicfun soundtrack instrumental', url: 'https://musicfun.it-incubator.app/api/samurai-way-soundtrack-instrumental.mp3' },
    { title: 'Musicfun soundtrack instrumental', url: 'https://musicfun.it-incubator.app/api/samurai-way-soundtrack-instrumental.mp3' },
    { title: 'Musicfun soundtrack instrumental', url: 'https://musicfun.it-incubator.app/api/samurai-way-soundtrack-instrumental.mp3' },
]


const rootEl = document.getElementById('root');

let html = '';
html = `<h1>Musicfun Player</h1>
<ul>
${tracks.map((track) => {
    return `<li>
             <div>${track.title}</div>
             <audio controls src="${track.url}"></audio>
            </li>`;
})}
</ul>`;

rootEl.innerHTML = html;

