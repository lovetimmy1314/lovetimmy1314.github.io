const compare = document.querySelector('.compare');
if (compare) {
    const slider = compare.querySelector('input');
    const move = () => compare.style.setProperty('--x', slider.value);
    slider.addEventListener('input', move);
    move();

    const buttons = [...compare.querySelectorAll('button')];
    for (const button of buttons) {
        button.addEventListener('click', () => {
            for (const other of buttons) {
                other.setAttribute('aria-pressed', String(other === button));
            }
            for (const image of compare.querySelectorAll('.after')) {
                image.hidden = image.dataset.mode !== button.dataset.mode;
            }
        });
    }
}
