document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.aj-nav').forEach(link => {
        link.addEventListener('click', event => {
            event.preventDefault();
            const item = link.parentElement;
            for (const sibling of item.parentElement.children) {
                if (sibling !== item) sibling.classList.remove('open');
            }
            item.classList.toggle('open');
        });
    });

    const toggle = document.querySelector('[data-target="#sub-nav-collapse"]');
    if (toggle) {
        const nav = document.getElementById('sub-nav-collapse');
        toggle.addEventListener('click', () => {
            toggle.setAttribute('aria-expanded', nav.classList.toggle('in'));
        });
    }

    document.querySelectorAll('table').forEach(table => table.classList.add('table'));
    for (const format of ['phar', 'zip']) {
        const link = document.getElementById(format + 'Download');
        if (link) link.addEventListener('click', () => {
            if (window.ga) window.ga('send', 'event', 'download', format, 'Downloaded ' + format + ' File');
        });
    }
});
