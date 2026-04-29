(function () {
    var body = document.body;

    function simpan(key, val) {
        try { localStorage.setItem(key, val); } catch(e) {}
    }

    function ambil(key) {
        try { return localStorage.getItem(key); } catch(e) { return null; }
    }

    function terapkanSemua() {
        var mode = ambil('akses_mode') || 'normal';
        var font = ambil('akses_font') || 'normal';

        body.classList.remove('dark-mode', 'high-contrast');
        if (mode === 'dark') body.classList.add('dark-mode');
        if (mode === 'hc')   body.classList.add('high-contrast');

        body.classList.remove('font-besar', 'font-sangat-besar');
        if (font === 'besar')       body.classList.add('font-besar');
        if (font === 'sangat-besar') body.classList.add('font-sangat-besar');

        updateTombol(mode, font);
    }

    function updateTombol(mode, font) {
        var btns = document.querySelectorAll('.akses-btn[data-mode]');
        btns.forEach(function(b) {
            b.classList.toggle('aktif', b.dataset.mode === mode);
        });

        var fbtns = document.querySelectorAll('.akses-btn[data-font]');
        fbtns.forEach(function(b) {
            b.classList.toggle('aktif', b.dataset.font === font);
        });
    }

    function setMode(mode) {
        simpan('akses_mode', mode);
        terapkanSemua();
    }

    function setFont(font) {
        simpan('akses_font', font);
        terapkanSemua();
    }

    function reset() {
        simpan('akses_mode', 'normal');
        simpan('akses_font', 'normal');
        terapkanSemua();
    }

    function togglePanel() {
        var panel = document.getElementById('akses-panel');
        if (panel) panel.classList.toggle('terbuka');
    }

    document.addEventListener('DOMContentLoaded', function () {
        terapkanSemua();

        var toggleBtn = document.getElementById('akses-toggle-btn');
        if (toggleBtn) toggleBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            togglePanel();
        });

        document.querySelectorAll('.akses-btn[data-mode]').forEach(function(btn) {
            btn.addEventListener('click', function() {
                setMode(this.dataset.mode);
            });
        });

        document.querySelectorAll('.akses-btn[data-font]').forEach(function(btn) {
            btn.addEventListener('click', function() {
                setFont(this.dataset.font);
            });
        });

        var resetBtn = document.querySelector('.akses-reset');
        if (resetBtn) resetBtn.addEventListener('click', reset);

        document.addEventListener('click', function(e) {
            var widget = document.getElementById('aksesibilitas-widget');
            if (widget && !widget.contains(e.target)) {
                var panel = document.getElementById('akses-panel');
                if (panel) panel.classList.remove('terbuka');
            }
        });
    });

    terapkanSemua();
})();
