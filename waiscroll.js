window.addEventListener('load', function () {
    const targets = document.querySelectorAll('.double-scroll');

    targets.forEach(wrapper => {
        const topScroll = document.createElement('div');
        topScroll.className = 'ds-top-scrollbar';
        
        const topScrollInner = document.createElement('div');
        topScrollInner.className = 'ds-top-scrollbar-inner';
        
        topScroll.appendChild(topScrollInner);
        
        wrapper.parentNode.insertBefore(topScroll, wrapper);

        const updateWidth = () => {
            const table = wrapper.querySelector('table');
            const contentWidth = table ? table.offsetWidth : wrapper.scrollWidth;
            topScrollInner.style.width = contentWidth + 'px';
            
            if (contentWidth <= wrapper.clientWidth) {
                topScroll.style.display = 'none';
            } else {
                topScroll.style.display = 'block';
            }
        };

        // Delay slighty to ensure fonts/layout are fully painted
        setTimeout(updateWidth, 100);

        topScroll.addEventListener('scroll', () => {
            wrapper.scrollLeft = topScroll.scrollLeft;
        });

        wrapper.addEventListener('scroll', () => {
            topScroll.scrollLeft = wrapper.scrollLeft;
        });

        window.addEventListener('resize', updateWidth);
        const observer = new MutationObserver(updateWidth);
        observer.observe(wrapper, { childList: true, subtree: true, attributes: true });
    });
});
