document.addEventListener('DOMContentLoaded', function() {
            const burger = document.querySelector('.burger');
            const navMenu = document.querySelector('.navigation ul');
            const overlay = document.querySelector('.overlay');
            
            burger.addEventListener('click', function() {
                burger.classList.toggle('active');
                navMenu.classList.toggle('active');
                overlay.classList.toggle('active');
                
                document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
            });
            
            overlay.addEventListener('click', function() {
                burger.classList.remove('active');
                navMenu.classList.remove('active');
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            });
            
            const navItems = document.querySelectorAll('.navigation a');
            navItems.forEach(item => {
                item.addEventListener('click', function() {
                    burger.classList.remove('active');
                    navMenu.classList.remove('active');
                    overlay.classList.remove('active');
                    document.body.style.overflow = '';
                });
            });
            
            window.addEventListener('resize', function() {
                if (window.innerWidth > 1200) {
                    burger.classList.remove('active');
                    navMenu.classList.remove('active');
                    overlay.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        });