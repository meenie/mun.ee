document.addEventListener('DOMContentLoaded', () => {
    if (window.prettyPrint) window.prettyPrint();

    // Use the links in the generated HTML for both local files and hosted docs.
    document.querySelectorAll('.clickable').forEach(element => {
        const more = element.querySelector('a.more');
        const details = element.querySelector('.collapse');
        if (more) more.hidden = true;
        element.addEventListener('click', event => {
            if (event.target.closest('a') || window.getSelection().toString()) return;
            if (more) more.click();
            else if (details) details.classList.toggle('in');
        });
    });

    document.addEventListener('click', event => {
        const toggle = event.target.closest('.dropdown-toggle');
        if (toggle) event.preventDefault();
        document.querySelectorAll('.dropdown').forEach(menu => {
            const open = toggle !== null && menu.contains(toggle) && !menu.classList.contains('open');
            menu.classList.toggle('open', open);
        });
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            document.querySelectorAll('.dropdown.open').forEach(menu => menu.classList.remove('open'));
        }
    });

    const navbar = document.querySelector('.btn-navbar');
    if (navbar) navbar.addEventListener('click', () => {
        const menu = document.querySelector('.nav-collapse');
        menu.classList.add('collapse');
        navbar.setAttribute('aria-expanded', menu.classList.toggle('in'));
    });

    document.querySelectorAll('.visibility, .view, .type-filter').forEach(group => {
        group.style.display = 'inline-block';
    });

    const visibility = Array.from(document.querySelectorAll('.visibility button'));
    function filterMembers() {
        document.querySelectorAll('.element, .side-nav li').forEach(item => {
            item.hidden = visibility.some(button =>
                !button.classList.contains('active') && item.classList.contains(button.classList[1])
            );
        });
    }
    visibility.forEach(button => button.addEventListener('click', () => {
        button.classList.toggle('active');
        filterMembers();
    }));
    filterMembers();

    document.querySelectorAll('.type-filter button').forEach(button => {
        button.addEventListener('click', () => {
            const hidden = button.classList.toggle('active');
            document.querySelectorAll('tr.' + button.classList[1]).forEach(row => row.hidden = hidden);
        });
    });

    const views = document.querySelectorAll('.view button');
    views.forEach(button => {
        button.classList.toggle('active', button.classList.contains('details'));
        button.addEventListener('click', () => {
            views.forEach(view => view.classList.toggle('active', view === button));
            document.querySelectorAll('.side-nav li').forEach(item => {
                item.classList.toggle('view-simple', button.classList.contains('simple'));
            });
        });
    });

    const viewer = document.getElementById('viewer');
    if (viewer) setupDiagram(viewer);
});

function setupDiagram(viewer) {
    const image = viewer.querySelector('img');
    let scale = 1;
    function zoom(factor) {
        scale = factor ? Math.max(0.25, Math.min(8, scale * factor)) : 1;
        image.style.height = (scale * 100) + '%';
    }
    document.querySelectorAll('#zoom button').forEach(button => {
        button.addEventListener('click', () => zoom({ in: 1.25, out: 0.8, fit: 0 }[button.value]));
    });
    viewer.addEventListener('wheel', event => {
        if (event.ctrlKey) return;
        event.preventDefault();
        zoom(event.deltaY < 0 ? 1.25 : 0.8);
    }, { passive: false });
    viewer.addEventListener('pointerdown', event => {
        if (event.pointerType === 'mouse' && event.button === 0) viewer.setPointerCapture(event.pointerId);
    });
    viewer.addEventListener('pointermove', event => {
        if (viewer.hasPointerCapture(event.pointerId)) {
            viewer.scrollLeft -= event.movementX;
            viewer.scrollTop -= event.movementY;
        }
    });
}
