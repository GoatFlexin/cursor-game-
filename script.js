const colors = ['#ff0000','#00ff00','#0000ff','#ffff00','#00ffff','#ff00ff'];

document.addEventListener('mousemove', (e) => {
    const trail = document.createElement('div');
    trail.classList.add('trail');

    // Set random color
    const color = colors[Math.floor(Math.random() * colors.length)];
    trail.style.backgroundColor = color;

    // Position at cursor
    trail.style.left = `${e.pageX - 7}px`;
    trail.style.top = `${e.pageY - 7}px`;

    document.body.appendChild(trail);

    // Remove trail after a short time
    setTimeout(() => {
        trail.remove();
    }, 300);
});