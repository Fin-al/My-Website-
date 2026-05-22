document.addEventListener('DOMContentLoaded', () => {
    const grid = document.querySelector('.grid-background');
    
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth - 0.5;
        const mouseY = e.clientY / window.innerHeight - 0.5;
        
        const rotateX = 60 + (mouseY * 10);
        const rotateY = mouseX * 10;
        
        grid.style.transform = `perspective(500px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    console.log("%c  backgrounsd is running  ", "background: #00f0ff; color: #02060c; font-weight: bold; padding: 4px;");
});