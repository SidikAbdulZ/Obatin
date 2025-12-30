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
