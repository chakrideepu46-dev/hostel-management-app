document.addEventListener('DOMContentLoaded', () => {
    console.log('HostelFlow UI Loaded');

    // Add simple interaction to navigation items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            if(!item.classList.contains('text-danger')){
                navItems.forEach(n => n.classList.remove('active'));
                item.classList.add('active');
            }
        });
    });

    // Add subtle click animation to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            btn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                btn.style.transform = 'none';
            }, 100);
        });
    });
});
