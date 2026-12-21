
// 1. WELCOME MESSAGE
console.log("Welcome to Mohana's Portfolio!");
console.log("The Art of Becoming 🌿");


// 2. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    'section, .closing'
);

revealElements.forEach(element => {
    element.classList.add('hidden');
});

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add('show');

            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});


// 3. ACTIVE NAVIGATION

const navLinks = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {

    let current = '';

    document.querySelectorAll('section, .closing').forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }

    });

    navLinks.forEach(link => {

        link.style.color = '';

        if (link.getAttribute('href') === '#' + current) {
            link.style.color = '#cb805c';
        }

    });

});


// 4. ACHIEVEMENT COUNTER ANIMATION

const counters = document.querySelectorAll('.achievement h2');

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;

            const originalText = counter.textContent;

            const target = parseInt(
                originalText.replace(/\D/g, '')
            );

            if (!Number.isFinite(target) || target === 0) {
                counterObserver.unobserve(counter);
                return;
            }

            let count = 0;

            const increment = Math.max(
                1,
                Math.ceil(target / 50)
            );

            const timer = setInterval(() => {

                count += increment;

                if (count >= target) {
                    count = target;
                    clearInterval(timer);
                }

                counter.textContent =
                    count + originalText.replace(/[0-9]/g, '');

            }, 35);

            counterObserver.unobserve(counter);

        }

    });

}, {
    threshold: 0.5
});

counters.forEach(counter => {
    counterObserver.observe(counter);
});


// 5. BUTTON CLICK EFFECT

const buttons = document.querySelectorAll('.button');

buttons.forEach(button => {

    button.addEventListener('mouseenter', () => {
        button.style.letterSpacing = '1px';
    });

    button.addEventListener('mouseleave', () => {
        button.style.letterSpacing = '0px';
    });

});


// 6. PAGE LOAD MESSAGE

window.addEventListener('load', () => {

    console.log("Mohana's Portfolio Loaded Successfully!");

});
                                                                                                                                                                                                                       
