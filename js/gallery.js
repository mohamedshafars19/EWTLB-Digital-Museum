(function () {
    'use strict';

    const filterButtons = document.querySelectorAll('.filter-btn');
    const artifactCards = document.querySelectorAll('.artifact-card');
    const dialog = document.getElementById('artifact-dialog');
    const dialogTitle = document.getElementById('dialog-title');
    const dialogCiv = document.getElementById('dialog-civ');
    const dialogPeriod = document.getElementById('dialog-period');
    const dialogDescription = document.getElementById('dialog-description');
    const dialogImage = document.getElementById('dialog-image');
    const dialogPlaceholder = document.getElementById('dialog-placeholder');
    const dialogClose = document.getElementById('dialog-close');
    const dialogNote = document.getElementById('dialog-note');

    let lastFocusedElement = null;

    /* ===================== FILTERING ===================== */
    filterButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            const filter = button.getAttribute('data-filter');

            filterButtons.forEach(function (btn) {
                const isActive = btn === button;
                btn.classList.toggle('is-active', isActive);
                btn.setAttribute('aria-pressed', String(isActive));
            });

            artifactCards.forEach(function (card) {
                const category = card.getAttribute('data-category');
                const matches = filter === 'all' || category === filter;
                card.classList.toggle('is-hidden', !matches);
            });
        });
    });

    /* ===================== ARTIFACT DIALOG ===================== */
    function openDialog(data) {
        lastFocusedElement = document.activeElement;

        dialogTitle.textContent = data.title || 'Artifact';
        dialogCiv.textContent = data.civ || '';
        dialogPeriod.textContent = data.period || '';
        dialogDescription.textContent = data.description || '';

        const imageUrl = data.image;
        if (imageUrl) {
            dialogImage.src = imageUrl;
            dialogImage.alt = data.title || 'Artifact image';
            dialogImage.hidden = false;
            dialogPlaceholder.hidden = true;
        } else {
            dialogImage.hidden = true;
            dialogPlaceholder.hidden = false;
        }

        // Note for illustrated placeholders
        if (!imageUrl) {
            dialogNote.textContent = 'This entry uses an original illustrative placeholder rather than a specific photographed object.';
            dialogNote.hidden = false;
        } else {
            dialogNote.hidden = true;
        }

        if (typeof dialog.showModal === 'function') {
            dialog.showModal();
        } else {
            dialog.setAttribute('open', '');
        }

        // Focus close button after opening
        window.setTimeout(function () {
            if (dialogClose) dialogClose.focus();
        }, 30);
    }

    function closeDialog() {
        if (dialog && dialog.open) {
            dialog.close();
        } else if (dialog) {
            dialog.removeAttribute('open');
        }
        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
            lastFocusedElement.focus();
        }
    }

    document.querySelectorAll('.view-details').forEach(function (button) {
        button.addEventListener('click', function () {
            openDialog({
                title: button.getAttribute('data-title'),
                civ: button.getAttribute('data-civ'),
                period: button.getAttribute('data-period'),
                description: button.getAttribute('data-description'),
                image: button.getAttribute('data-image')
            });
        });
    });

    if (dialogClose) {
        dialogClose.addEventListener('click', closeDialog);
    }

    if (dialog) {
        dialog.addEventListener('click', function (event) {
            if (event.target === dialog) {
                closeDialog();
            }
        });

        dialog.addEventListener('cancel', function (event) {
            event.preventDefault();
            closeDialog();
        });
    }
})();