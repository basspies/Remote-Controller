    const canvas = document.getElementById('myCanvas');
    const ctx = canvas.getContext('2d');

    // Stel canvas grootte in op het schermformaat
    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      
      // Teken opnieuw na resize
      ctx.fillStyle = 'blue';
      ctx.fillRect(50, 50, 100, 100);
    }

    // Initialiseer canvas grootte
    resizeCanvas();

    // Update canvas grootte bij window resize
    window.addEventListener('resize', resizeCanvas);

    // Draw a simple rectangle
    ctx.fillStyle = 'blue';
    ctx.fillRect(50, 50, 100, 100);
