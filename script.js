// CONTROLLED CHAOS :: STO OSOBYSTOSTI

document.addEventListener('DOMContentLoaded', () => {

    // --- 2.4. "ДИВУЙСЯ": Інтерактивний Курсор ---
    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', e => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    const interactiveElements = document.querySelectorAll('a, .contact-link');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseover', () => cursor.classList.add('cursor-grow'));
        el.addEventListener('mouseout', () => cursor.classList.remove('cursor-grow'));
    });

    // --- 2.3. "СТВОРЮЙ ХАОС": Floating Shapes ---
    const shapesContainer = document.createElement('div');
    shapesContainer.classList.add('shapes-container');
    document.body.appendChild(shapesContainer);
    const numShapes = 15; // More shapes, more chaos

    for (let i = 0; i < numShapes; i++) {
        const shape = document.createElement('div');
        shape.classList.add('floating-shape');
        shape.style.left = `${Math.random() * 100}vw`;
        shape.style.top = `${Math.random() * 100}vh`;
        shape.style.width = `${Math.random() * 50 + 10}px`;
        shape.style.height = shape.style.width; // Keep them square for now
        shape.style.transform = `rotate(${Math.random() * 360}deg)`;

        // Assign random velocities for jerky movement
        shape.dataset.vx = (Math.random() - 0.5) * 2;
        shape.dataset.vy = (Math.random() - 0.5) * 2;

        shapesContainer.appendChild(shape);
    }

    function animateShapes() {
        const shapes = document.querySelectorAll('.floating-shape');
        shapes.forEach(shape => {
            let x = parseFloat(shape.style.left);
            let y = parseFloat(shape.style.top);
            let vx = parseFloat(shape.dataset.vx);
            let vy = parseFloat(shape.dataset.vy);

            // Move the shape
            x += vx;
            y += vy;

            // "Jerky" animation: randomly change direction
            if (Math.random() > 0.98) {
                shape.dataset.vx = (Math.random() - 0.5) * 2;
                shape.dataset.vy = (Math.random() - 0.5) * 2;
                // Add a random "glitch" jump
                x += (Math.random() - 0.5) * 20;
                y += (Math.random() - 0.5) * 20;
            }

            // Boundary detection (bounce off walls)
            if (x < 0 || x > window.innerWidth) shape.dataset.vx = -vx;
            if (y < 0 || y > window.innerHeight) shape.dataset.vy = -vy;

            shape.style.left = `${x}px`;
            shape.style.top = `${y}px`;
        });

        requestAnimationFrame(animateShapes);
    }

    animateShapes();
});

// We also need to add styles for the new elements in style.css
const styleSheet = document.styleSheets[0];

// Custom Cursor Styles
styleSheet.insertRule(`
.custom-cursor {
    width: 25px;
    height: 25px;
    border: 2px solid var(--main-text-color);
    position: fixed;
    transform: translate(-50%, -50%);
    pointer-events: none;
    transition: all 0.1s ease-out;
    z-index: 9999;
    mix-blend-mode: difference;
}`, styleSheet.cssRules.length);

// Aggressive cursor transformation
styleSheet.insertRule(`
.custom-cursor.cursor-grow {
    transform: translate(-50%, -50%) scale(2.5);
    background-color: var(--glitch-color-1);
    border-radius: 50%;
}`, styleSheet.cssRules.length);

// Floating Shapes Styles
styleSheet.insertRule(`
.shapes-container {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: -1;
}`, styleSheet.cssRules.length);

styleSheet.insertRule(`
.floating-shape {
    position: absolute;
    border: 1px solid var(--main-text-color);
    opacity: 0.3;
}`, styleSheet.cssRules.length);