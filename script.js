function insertToDisplay(data){
    document.querySelector('#display').value += data
}

function clean(){
    document.querySelector('#display').value = ''

}

function back(){
    const display = document.querySelector('#display')
    display.value = display.value.slice(0, -1)
}

function result(){
    const display = document.querySelector('#display')
    try {
        display.value = eval(display.value)
    } catch {
        display.value = 'Error'
    }
}

const toggleBtn = document.getElementById('toggle-theme');
const body = document.body;
const pokemonImg = document.getElementById('pokemon-theme');

if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    toggleBtn.textContent = 'Light Theme';
    pokemonImg.src = 'pokemon-dark.png';
} else {
    toggleBtn.textContent = 'Dark Theme';
    pokemonImg.src = 'pokemon-light.png';
}

toggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');

    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        toggleBtn.textContent = 'Light Theme';
        pokemonImg.src = 'pokemon-dark.png';
    } else {
        localStorage.setItem('theme', 'light');
        toggleBtn.textContent = 'Dark Theme';
        pokemonImg.src = 'pokemon-light.png';
    }
});