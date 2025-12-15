document.addEventListener('DOMContentLoaded', (event) => {
    
    // --- 1. SCROLL FADE-IN EFFECT FOR MAIN SECTIONS ---
    // Targets all major sections using the 'fade-in' class.
    const sections = document.querySelectorAll('.fade-in');
    
    const checkVisibility = () => {
        sections.forEach(section => {
            const top = section.getBoundingClientRect().top;
            // Reveal the section if it is within 100px of the bottom of the viewport
            if(top < window.innerHeight - 100){
                section.style.opacity = 1;
                section.style.transform = 'translateY(0)';
            }
        });
        
        // --- 2. ABOUT ME STAGGERED TEXT REVEAL ---
        const aboutMeSection = document.querySelector('.section.about-me');
        if (aboutMeSection) {
            const aboutMeTop = aboutMeSection.getBoundingClientRect().top;
            const paragraphs = document.querySelectorAll('.about-me .reveal-text');
            
            // Check if the 'About Me' section has hit the trigger point (200px from viewport bottom) 
            // and hasn't been revealed yet.
            if (aboutMeTop < window.innerHeight - 200 && !aboutMeSection.classList.contains('revealed')) {
                aboutMeSection.classList.add('revealed'); // Mark as revealed to prevent re-triggering
                
                paragraphs.forEach((p, index) => {
                    // Apply a staggered delay for each sentence (700ms apart)
                    setTimeout(() => {
                        p.style.opacity = 1;
                        p.style.transform = 'translateY(0)';
                    }, index * 700); 
                });
            }
        }
    };

    // Listen for scroll events
    window.addEventListener('scroll', checkVisibility);
    
    // Run once on load to ensure elements already in view are visible
    checkVisibility(); 

    // --- 3. TYPING TEXT EFFECT (Placeholder) ---
    // This uses your existing code to set the content for the 'typed-text' element
    document.querySelector('.typed-text').textContent = "Creating beautiful, responsive websites and engaging digital content.";
	
	
});