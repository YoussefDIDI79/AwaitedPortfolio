// Floating Elements Interactive JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    // Close Notification Function
    window.closeNotification = function() {
        const notification = document.getElementById('floatingNotification');
        notification.classList.remove('show');
    };
    
    // Show notification after 3 seconds
    setTimeout(() => {
        const notification = document.getElementById('floatingNotification');
        notification.classList.add('show');
        
        // Auto hide after 8 seconds
        setTimeout(() => {
            notification.classList.remove('show');
        }, 8000);
    }, 3000);

    // Scroll Progress Indicator
    function updateScrollProgress() {
        const scrollProgress = document.getElementById('scrollProgress');
        const progressFill = document.getElementById('progressFill');

        if (scrollProgress && progressFill) {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / scrollHeight) * 100;

            progressFill.style.width = scrollPercent + '%';

            // Change color based on progress
            if (scrollPercent < 25) {
                progressFill.style.background = 'linear-gradient(90deg, #2563eb, #000)';
            } else if (scrollPercent < 50) {
                progressFill.style.background = 'linear-gradient(90deg, #000, #2563eb)';
            } else if (scrollPercent < 75) {
                progressFill.style.background = 'linear-gradient(90deg, #2563eb, #fff)';
            } else {
                progressFill.style.background = 'linear-gradient(90deg, #fff, #2563eb)';
            }
        }
    }

    window.addEventListener('scroll', updateScrollProgress);

    // Floating Progress Click to Scroll
    const floatingProgress = document.getElementById('scrollProgress');
    if (floatingProgress) {
        floatingProgress.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        floatingProgress.style.cursor = 'pointer';
        floatingProgress.title = 'Click to scroll to top';
    }
    

    
    // Floating Shapes Animation Control
    const floatingShapes = document.querySelectorAll('.floating-shape');
    
    // Add mouse interaction to floating shapes
    floatingShapes.forEach((shape, index) => {
        shape.addEventListener('mouseenter', function() {
            this.style.animationPlayState = 'paused';
            this.style.transform = 'scale(1.5)';
            this.style.opacity = '1';
        });
        
        shape.addEventListener('mouseleave', function() {
            this.style.animationPlayState = 'running';
            this.style.transform = 'scale(1)';
        });
    });
    
    // Dynamic Floating Shapes Creation
    function createFloatingShape() {
        const shapes = document.querySelector('.floating-shapes');
        if (!shapes) return;
        
        const shape = document.createElement('div');
        shape.className = 'floating-shape';
        
        // Random properties
        const size = Math.random() * 20 + 10;
        const startX = Math.random() * window.innerWidth;
        const startY = Math.random() * window.innerHeight;
        
        shape.style.width = size + 'px';
        shape.style.height = size + 'px';
        shape.style.left = startX + 'px';
        shape.style.top = startY + 'px';
        shape.style.animationDuration = (Math.random() * 20 + 15) + 's';
        
        shapes.appendChild(shape);
        
        // Remove after animation
        setTimeout(() => {
            if (shape.parentNode) {
                shape.parentNode.removeChild(shape);
            }
        }, 25000);
    }
    
    // Create new floating shapes periodically (reduced frequency)
    setInterval(createFloatingShape, 15000);
    

    

    

    
    // Section Floating Indicators
    function createSectionIndicators() {
        const sections = document.querySelectorAll('section');
        const indicators = document.querySelectorAll('.floating-dots .dot');
        
        if (indicators.length === 0) return;
        
        window.addEventListener('scroll', function() {
            let currentSection = 0;
            const scrollPos = window.pageYOffset + 200;
            
            sections.forEach((section, index) => {
                if (section.offsetTop <= scrollPos) {
                    currentSection = index;
                }
            });
            
            indicators.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentSection);
            });
        });
        
        // Click to scroll to section
        indicators.forEach((dot, index) => {
            dot.addEventListener('click', function() {
                if (sections[index]) {
                    sections[index].scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    createSectionIndicators();
    

    
    // Hide floating elements on mobile when keyboard is open
    function handleViewportChange() {
        const floatingElements = document.querySelectorAll('.floating-progress');
        const viewportHeight = window.innerHeight;

        if (window.innerWidth <= 768 && viewportHeight < 500) {
            // Likely keyboard is open
            floatingElements.forEach(el => {
                el.style.display = 'none';
            });
        } else {
            floatingElements.forEach(el => {
                el.style.display = '';
            });
        }
    }
    
    window.addEventListener('resize', handleViewportChange);
    window.addEventListener('orientationchange', handleViewportChange);
    

});
