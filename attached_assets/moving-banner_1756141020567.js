// Moving Banner Interactive Features

document.addEventListener('DOMContentLoaded', function() {
    const banner = document.querySelector('.moving-banner');
    const bannerText = document.querySelector('.banner-text');
    
    if (!banner || !bannerText) return;
    
    // Add click interaction to banner items
    const bannerItems = document.querySelectorAll('.banner-item');
    bannerItems.forEach(item => {
        item.addEventListener('click', function() {
            // Add click effect
            this.style.transform = 'scale(1.1)';
            this.style.color = '#2563eb';
            
            setTimeout(() => {
                this.style.transform = 'scale(1)';
                this.style.color = '#000000';
            }, 200);
        });
    });
    
    // Change banner style every 10 seconds
    const bannerStyles = ['', 'modern', 'bold', 'minimal', 'gradient'];
    let currentStyleIndex = 0;
    
    function changeBannerStyle() {
        // Remove all style classes
        bannerStyles.forEach(style => {
            if (style) banner.classList.remove(style);
        });
        
        // Add new style
        currentStyleIndex = (currentStyleIndex + 1) % bannerStyles.length;
        if (bannerStyles[currentStyleIndex]) {
            banner.classList.add(bannerStyles[currentStyleIndex]);
        }
    }
    
    // Change style every 15 seconds
    setInterval(changeBannerStyle, 15000);
    
    // Add scroll effect - hide/show banner
    let lastScrollTop = 0;
    let isScrolling = false;
    
    window.addEventListener('scroll', function() {
        if (!isScrolling) {
            window.requestAnimationFrame(function() {
                const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                
                if (scrollTop > lastScrollTop && scrollTop > 100) {
                    // Scrolling down - hide banner
                    banner.style.transform = 'translateY(-100%)';
                    banner.style.opacity = '0';
                } else {
                    // Scrolling up - show banner
                    banner.style.transform = 'translateY(0)';
                    banner.style.opacity = '1';
                }
                
                lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
                isScrolling = false;
            });
        }
        isScrolling = true;
    });
    
    // Add transition for smooth hide/show
    banner.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
    
    // Pause animation on hover and add glow effect
    banner.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 6px 30px rgba(37, 99, 235, 0.2)';
        bannerText.style.animationPlayState = 'paused';
    });
    
    banner.addEventListener('mouseleave', function() {
        this.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        bannerText.style.animationPlayState = 'running';
    });
    
    // Add dynamic content based on time
    function updateBannerContent() {
        const hour = new Date().getHours();
        const items = document.querySelectorAll('.banner-item');
        
        if (hour >= 6 && hour < 12) {
            // Morning
            items[0].innerHTML = '🌅 Good Morning! Premium Solutions Await';
        } else if (hour >= 12 && hour < 18) {
            // Afternoon
            items[0].innerHTML = '☀️ Afternoon Innovation at Its Best';
        } else {
            // Evening/Night
            items[0].innerHTML = '🌙 Evening Excellence in Digital Solutions';
        }
    }
    
    // Update content on load and every hour
    updateBannerContent();
    setInterval(updateBannerContent, 3600000); // 1 hour
    
    // Add keyboard interaction
    document.addEventListener('keydown', function(e) {
        if (e.key === 'b' && e.ctrlKey) {
            e.preventDefault();
            // Toggle banner visibility
            banner.style.display = banner.style.display === 'none' ? 'flex' : 'none';
        }
    });
    
    // Add performance optimization - pause animation when tab is not visible
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            bannerText.style.animationPlayState = 'paused';
        } else {
            bannerText.style.animationPlayState = 'running';
        }
    });
    
    // Add touch support for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    banner.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    banner.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swiped left - speed up animation
                bannerText.style.animationDuration = '15s';
                setTimeout(() => {
                    bannerText.style.animationDuration = '30s';
                }, 5000);
            } else {
                // Swiped right - slow down animation
                bannerText.style.animationDuration = '45s';
                setTimeout(() => {
                    bannerText.style.animationDuration = '30s';
                }, 5000);
            }
        }
    }
    
    // Add click to change direction
    let isReversed = false;
    banner.addEventListener('dblclick', function() {
        isReversed = !isReversed;
        bannerText.style.animationDirection = isReversed ? 'reverse' : 'normal';
        
        // Visual feedback
        this.style.borderBottomColor = isReversed ? '#000000' : '#2563eb';
    });
    
    // Add loading animation
    banner.style.opacity = '0';
    banner.style.transform = 'translateY(-100%)';
    
    setTimeout(() => {
        banner.style.opacity = '1';
        banner.style.transform = 'translateY(0)';
    }, 1000);
});
