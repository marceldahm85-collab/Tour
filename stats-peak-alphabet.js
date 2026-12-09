/* Gipfel-Alphabet für Stats > Gipfel. */
(() => {
    'use strict';

    const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    const SECTION_CLASS = 'stats-peak-alphabet-section';
    let root = null;
    let activeModalPeaks = [];

    function normalizeInitial(name) {
        return String(name || '').trim().charAt(0)
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLocaleUpperCase('de');
    }

    function firstTour(group) {
        return [...(group?.entries || [])]
            .filter(Boolean)
            .sort((a, b) => {
                const da = parseStatsCalendarDate(a?.date)?.getTime() ?? Number.POSITIVE_INFINITY;
                const db = parseStatsCalendarDate(b?.date)?.getTime() ?? Number.POSITIVE_INFINITY;
                return da - db;
            })[0] || null;
    }

    function getAlphabetGroups() {
        const tours = typeof getStatsFilteredData === 'function'
            ? getStatsFilteredData()
            : [];
        const groups = typeof buildStatsPeakGroups === 'function'
            ? buildStatsPeakGroups(tours)
            : [];
        const byLetter = new Map(LETTERS.map(letter => [letter, []]));

        groups.forEach(group => {
            const name = String(group?.name || '').trim();
            if (!name || name === '–') return;
            const letter = normalizeInitial(name);
            if (!byLetter.has(letter)) return;

            const entry = firstTour(group);
            if (!entry) return;
            byLetter.get(letter).push({ group, entry });
        });

        byLetter.forEach(items => items.sort((a, b) => {
            const da = parseStatsCalendarDate(a.entry?.date)?.getTime() ?? Number.POSITIVE_INFINITY;
            const db = parseStatsCalendarDate(b.entry?.date)?.getTime() ?? Number.POSITIVE_INFINITY;
            if (da !== db) return da - db;
            return String(a.group.name || '').localeCompare(String(b.group.name || ''), 'de', { sensitivity: 'base' });
        }));

        return byLetter;
    }

    function signatureFor(byLetter) {
        return JSON.stringify(LETTERS.map(letter => [
            letter,
            ...(byLetter.get(letter) || []).map(item => [
                item.group.name,
                item.group.rawHoehe || 0,
                item.entry?.date || '',
                item.entry?.id || item.entry?.tourname || ''
            ])
        ]));
    }

    function openPeakTour(entry, returnToList = false) {
        if (!entry || typeof openTourDetail !== 'function') return;
        if (returnToList) {
            closeTourListModal();
            openTourDetail(entry, { returnModalId: 'tour-list-modal' });
        } else {
            openTourDetail(entry);
        }
    }

    function showLetterModal(letter, items) {
        const title = document.getElementById('tl-title');
        const body = document.getElementById('tl-body');
        const modal = document.getElementById('tour-list-modal');
        if (!title || !body || !modal) return;

        activeModalPeaks = items;
        title.textContent = '🏔️ Gipfel mit „' + letter + '“';
        body.innerHTML = '<ul class="stats-list peak-alphabet-modal-list">' +
            items.map((item, index) => {
                const name = String(item.group.name || 'Unbekannter Gipfel');
                const height = Number(item.group.rawHoehe) > 0
                    ? ' · ' + Math.round(Number(item.group.rawHoehe)).toLocaleString('de-AT') + ' m'
                    : '';
                const date = item.entry?.date
                    ? formatStatsHistoryDate(item.entry.date)
                    : 'Datum unbekannt';
                return '<li class="highlight-clickable peak-alphabet-modal-item" role="button" tabindex="0" data-peak-alphabet-modal-index="' + index + '">' +
                    '<span class="stats-label">' + escapeHtml(name + height) + '</span>' +
                    '<span class="stats-value">' + escapeHtml(date) + '</span>' +
                    '</li>';
            }).join('') +
            '</ul>';

        const activate = target => {
            const item = target.closest('[data-peak-alphabet-modal-index]');
            if (!item || !body.contains(item)) return;
            const selected = activeModalPeaks[Number(item.dataset.peakAlphabetModalIndex)];
            if (selected) openPeakTour(selected.entry, true);
        };
        body.onclick = event => activate(event.target);
        body.onkeydown = event => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            if (!event.target.closest('[data-peak-alphabet-modal-index]')) return;
            event.preventDefault();
            activate(event.target);
        };

        if (typeof attachModalSwipeDown === 'function') {
            attachModalSwipeDown(modal, closeTourListModal);
        }
        modal.classList.remove('hidden');
        document.body.classList.add('modal-open');
    }

    function render() {
        if (!root || typeof buildStatsPeakGroups !== 'function') return;

        const listSection = Array.from(root.children).find(section =>
            section.classList.contains('stats-analysis-section') &&
            section.querySelector('.stats-analysis-title')?.textContent?.includes('Gipfelliste')
        );
        if (!listSection) return;

        let section = root.querySelector(':scope > .' + SECTION_CLASS);
        if (!section) {
            section = document.createElement('section');
            section.className = 'stats-analysis-section ' + SECTION_CLASS;
            section.innerHTML =
                '<div class="stats-analysis-title"><span>🔤 Gipfel-Alphabet</span></div>' +
                '<div class="peak-alphabet-content"></div>';
        }

        const byLetter = getAlphabetGroups();
        const signature = signatureFor(byLetter);
        if (section.dataset.renderSignature !== signature) {
            const reached = LETTERS.filter(letter => (byLetter.get(letter) || []).length > 0).length;
            const rows = LETTERS.map(letter => {
                const items = byLetter.get(letter) || [];
                if (!items.length) {
                    return '<li class="peak-alphabet-row is-empty" aria-label="' + letter + ': kein Gipfel">' +
                        '<span class="peak-alphabet-letter">' + letter + '</span>' +
                        '<span class="peak-alphabet-name" aria-hidden="true">–</span>' +
                        '</li>';
                }
                const main = items[0].group;
                const extra = items.length > 1
                    ? '<span class="peak-alphabet-extra">+' + (items.length - 1) + ' weitere</span>'
                    : '';
                const height = Number(main.rawHoehe) > 0
                    ? '<span class="peak-alphabet-height">' + Math.round(Number(main.rawHoehe)).toLocaleString('de-AT') + ' m</span>'
                    : '';
                return '<li class="peak-alphabet-row" role="button" tabindex="0" data-peak-alphabet-letter="' + letter + '" aria-label="' +
                    escapeHtml(letter + ': ' + main.name + (items.length > 1 ? ', ' + (items.length - 1) + ' weitere Gipfel' : '')) + '">' +
                    '<span class="peak-alphabet-letter">' + letter + '</span>' +
                    '<span class="peak-alphabet-name">' + escapeHtml(main.name) + height + '</span>' +
                    extra +
                    '</li>';
            }).join('');

            section.querySelector('.peak-alphabet-content').innerHTML =
                '<div class="peak-alphabet-progress"><span>Erreichte Buchstaben</span><strong>' +
                reached + ' / 26</strong></div>' +
                '<div class="peak-alphabet-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="26" aria-valuenow="' + reached + '">' +
                '<span style="width:' + (reached / 26 * 100) + '%"></span></div>' +
                '<ul class="peak-alphabet-list">' + rows + '</ul>';
            section.dataset.renderSignature = signature;
        }

        const gallery = root.querySelector(':scope > .summit-gallery-section');
        if (gallery) {
            if (section.nextElementSibling !== gallery) root.insertBefore(section, gallery);
        } else if (section.previousElementSibling !== listSection) {
            listSection.after(section);
        }
    }

    function activateRow(target) {
        const row = target.closest('[data-peak-alphabet-letter]');
        if (!row || !root?.contains(row)) return false;
        const items = getAlphabetGroups().get(row.dataset.peakAlphabetLetter) || [];
        if (items.length === 1) {
            openPeakTour(items[0].entry);
        } else if (items.length > 1) {
            showLetterModal(row.dataset.peakAlphabetLetter, items);
        }
        return true;
    }

    function init() {
        root = document.getElementById('stats-peaks-content');
        if (!root || root.dataset.peakAlphabetReady === '1') return;
        root.dataset.peakAlphabetReady = '1';

        root.addEventListener('click', event => activateRow(event.target));
        root.addEventListener('keydown', event => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            if (!event.target.closest('[data-peak-alphabet-letter]')) return;
            event.preventDefault();
            activateRow(event.target);
        });

        new MutationObserver(render).observe(root, { childList: true });
        document.getElementById('stats-year-select')?.addEventListener('change', () => requestAnimationFrame(render));
        render();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
})();
