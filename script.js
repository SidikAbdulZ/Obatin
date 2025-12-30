// Page transition and small UI behaviors
(function(){
    function onReady(){
        // animate enter
        document.body.classList.add('page-enter');
        requestAnimationFrame(()=>{
            document.body.classList.add('page-enter-active');
            document.body.classList.remove('page-enter');
        });

        // attach link transition handlers
        document.querySelectorAll('a[data-transition], a[data-transition="true"]').forEach(a=>{
            // allow direct download links to behave normally when 'download' attr present
            a.addEventListener('click', function(e){
                const href = a.getAttribute('href');
                const isSameOrigin = href && !href.startsWith('http');
                const isDownload = a.hasAttribute('download');
                if(!isSameOrigin || isDownload) return; // let browser handle
                e.preventDefault();
                document.body.classList.add('page-exit');
                requestAnimationFrame(()=>{
                    document.body.classList.add('page-exit-active');
                });
                setTimeout(()=>{ window.location.href = href; }, 300);
            });
        });

        // FAQ toggle
        document.querySelectorAll('.faq-item').forEach(item=>{
            item.addEventListener('click', ()=>{
                item.classList.toggle('active');
            });
        });
    }

    if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', onReady);
    else onReady();
})();

/* Theme toggle: remembers preference in localStorage and applies to body[data-theme] */
(function(){
    function applyTheme(theme){
        if(theme=== 'dark') document.body.setAttribute('data-theme','dark');
        else document.body.removeAttribute('data-theme');
        const btn = document.getElementById('theme-toggle');
        if(!btn) return;
        const isDark = theme === 'dark';
        btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
        btn.textContent = isDark ? '☀️' : '🌙';
    }

    function initTheme(){
        const saved = localStorage.getItem('theme');
        let theme = 'light';
        if(saved) theme = saved;
        else if(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) theme = 'dark';
        applyTheme(theme);

        const toggle = document.getElementById('theme-toggle');
        if(!toggle) return;
        toggle.addEventListener('click', ()=>{
            const cur = document.body.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
            const next = cur === 'dark' ? 'light' : 'dark';
            applyTheme(next);
            localStorage.setItem('theme', next);
        });
    }

    if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', initTheme);
    else initTheme();
})();
