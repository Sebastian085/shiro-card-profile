const botonTema = document.getElementById('btn-tema');

botonTema.addEventListener('click', () => {
    document.body.classList.toggle('oscuro')




if (document.body.classList.contains('oscuro')){
    botonTema.textContent = 'Modo Claro';
} else{
    botonTema.textContent = 'Modo Oscuro';
}
});