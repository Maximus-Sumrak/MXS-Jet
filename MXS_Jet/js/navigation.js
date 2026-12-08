const burger = document.querySelector('.header__burger');
const navigation = document.querySelector('.header__nav');
if (burger && navigation) {
    function setMenu(open) {
        navigation.classList.toggle('is-open', open);
        burger.setAttribute('aria-expanded', String(open));
        burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    }
    burger.addEventListener('click', () => setMenu(!navigation.classList.contains('is-open')));
    navigation.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
    document.addEventListener('click', event => { if (!navigation.contains(event.target) && !burger.contains(event.target)) setMenu(false); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && navigation.classList.contains('is-open')) { setMenu(false); burger.focus(); } });
    matchMedia('(max-width: 900px)').addEventListener('change', () => setMenu(false));
}
