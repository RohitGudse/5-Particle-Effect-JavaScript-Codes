   // ==============================================
        // EFFECT 1: Floating Particles with Connections
        // ==============================================
        (function () {
            const canvas = document.getElementById('canvas1');
            const ctx = canvas.getContext('2d');
            let particles = [];
            let particleCount = 150;
            let maxDistance = 100;
            let speed = 2;
            let particleSize = 3;
            let colorPalette = ['#00dbde', '#fc00ff', '#00ff9d', '#ffaa00', '#ff0066'];
            let currentColorIndex = 0;

            // Initialize canvas size
            function initCanvas() {
                canvas.width = canvas.offsetWidth;
                canvas.height = canvas.offsetHeight;
            }

            // Particle class
            class Particle {
                constructor() {
                    this.x = Math.random() * canvas.width;
                    this.y = Math.random() * canvas.height;
                    this.vx = (Math.random() - 0.5) * speed;
                    this.vy = (Math.random() - 0.5) * speed;
                    this.color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
                    this.size = particleSize + Math.random() * 2;
                }

                update() {
                    this.x += this.vx;
                    this.y += this.vy;

                    // Bounce off walls
                    if (this.x <= 0 || this.x >= canvas.width) this.vx = -this.vx;
                    if (this.y <= 0 || this.y >= canvas.height) this.vy = -this.vy;

                    // Keep particles within bounds
                    this.x = Math.max(0, Math.min(canvas.width, this.x));
                    this.y = Math.max(0, Math.min(canvas.height, this.y));
                }

                draw() {
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                    ctx.fillStyle = this.color;
                    ctx.fill();
                }
            }

            // Create particles
            function createParticles() {
                particles = [];
                for (let i = 0; i < particleCount; i++) {
                    particles.push(new Particle());
                }
            }

            // Draw connections between particles
            function drawConnections() {
                for (let i = 0; i < particles.length; i++) {
                    for (let j = i + 1; j < particles.length; j++) {
                        const dx = particles[i].x - particles[j].x;
                        const dy = particles[i].y - particles[j].y;
                        const distance = Math.sqrt(dx * dx + dy * dy);

                        if (distance < maxDistance) {
                            const opacity = 1 - (distance / maxDistance);
                            ctx.beginPath();
                            ctx.strokeStyle = `rgba(0, 219, 222, ${opacity * 0.5})`;
                            ctx.lineWidth = 1;
                            ctx.moveTo(particles[i].x, particles[i].y);
                            ctx.lineTo(particles[j].x, particles[j].y);
                            ctx.stroke();
                        }
                    }
                }
            }

            // Animation loop
            function animate() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);

                // Update and draw particles
                particles.forEach(particle => {
                    particle.update();
                    particle.draw();
                });

                // Draw connections
                drawConnections();

                requestAnimationFrame(animate);
            }

            // Initialize
            function init() {
                initCanvas();
                createParticles();
                animate();

                // Update particle count display
                document.getElementById('count1').textContent = `${particleCount} particles`;
                document.getElementById('countValue1').textContent = particleCount;
            }

            // Event listeners for controls
            document.getElementById('countSlider1').addEventListener('input', function () {
                particleCount = parseInt(this.value);
                document.getElementById('countValue1').textContent = particleCount;
                document.getElementById('count1').textContent = `${particleCount} particles`;
                createParticles();
            });

            document.getElementById('speedSlider1').addEventListener('input', function () {
                speed = parseFloat(this.value);
                document.getElementById('speedValue1').textContent = speed;

                // Update velocity of all particles
                particles.forEach(particle => {
                    const currentSpeed = Math.sqrt(particle.vx * particle.vx + particle.vy * particle.vy);
                    const ratio = speed / currentSpeed;
                    particle.vx *= ratio;
                    particle.vy *= ratio;
                });
            });

            document.getElementById('distanceSlider1').addEventListener('input', function () {
                maxDistance = parseInt(this.value);
                document.getElementById('distanceValue1').textContent = maxDistance;
            });

            document.getElementById('sizeSlider1').addEventListener('input', function () {
                particleSize = parseInt(this.value);
                document.getElementById('sizeValue1').textContent = particleSize;

                // Update size of all particles
                particles.forEach(particle => {
                    particle.size = particleSize + Math.random() * 2;
                });
            });

            document.getElementById('resetBtn1').addEventListener('click', function () {
                particleCount = 150;
                maxDistance = 100;
                speed = 2;
                particleSize = 3;

                // Reset sliders
                document.getElementById('countSlider1').value = particleCount;
                document.getElementById('speedSlider1').value = speed;
                document.getElementById('distanceSlider1').value = maxDistance;
                document.getElementById('sizeSlider1').value = particleSize;

                // Update displays
                document.getElementById('countValue1').textContent = particleCount;
                document.getElementById('speedValue1').textContent = speed;
                document.getElementById('distanceValue1').textContent = maxDistance;
                document.getElementById('sizeValue1').textContent = particleSize;
                document.getElementById('count1').textContent = `${particleCount} particles`;

                createParticles();
            });

            document.getElementById('colorBtn1').addEventListener('click', function () {
                currentColorIndex = (currentColorIndex + 1) % 3;

                // Change color palette
                if (currentColorIndex === 0) {
                    colorPalette = ['#00dbde', '#fc00ff', '#00ff9d', '#ffaa00', '#ff0066'];
                } else if (currentColorIndex === 1) {
                    colorPalette = ['#ff0066', '#00ff9d', '#ffaa00', '#00dbde', '#fc00ff'];
                } else {
                    colorPalette = ['#ffaa00', '#00ff9d', '#00dbde', '#ff0066', '#fc00ff'];
                }

                // Update particle colors
                particles.forEach(particle => {
                    particle.color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
                });
            });

            // Handle window resize
            window.addEventListener('resize', function () {
                initCanvas();
                createParticles();
            });

            // Initialize effect
            init();
        })();

        // ==============================================
        // EFFECT 2: Fireworks
        // ==============================================
        (function () {
            const canvas = document.getElementById('canvas2');
            const ctx = canvas.getContext('2d');
            let particles = [];
            let explosionSize = 80;
            let particlesPerFirework = 100;
            let gravity = 0.1;
            let fadeSpeed = 0.02;
            let autoLaunchInterval = null;
            let particleCount = 0;

            // Initialize canvas size
            function initCanvas() {
                canvas.width = canvas.offsetWidth;
                canvas.height = canvas.offsetHeight;
            }

            // Particle class for fireworks
            class FireworkParticle {
                constructor(x, y, color) {
                    this.x = x;
                    this.y = y;
                    this.color = color;
                    this.size = Math.random() * 3 + 2;
                    this.speedX = (Math.random() - 0.5) * explosionSize / 10;
                    this.speedY = (Math.random() - 0.5) * explosionSize / 10;
                    this.life = 1;
                    this.decay = Math.random() * fadeSpeed + 0.005;
                }

                update() {
                    this.speedY += gravity;
                    this.x += this.speedX;
                    this.y += this.speedY;
                    this.life -= this.decay;
                }

                draw() {
                    ctx.globalAlpha = this.life;
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                    ctx.fillStyle = this.color;
                    ctx.fill();
                    ctx.globalAlpha = 1;
                }

                isDead() {
                    return this.life <= 0;
                }
            }

            // Create a firework explosion
            function createFirework(x, y) {
                const colors = [
                    '#ff0000', '#ff8800', '#ffff00', '#00ff00',
                    '#0088ff', '#8800ff', '#ff00ff', '#ffffff'
                ];
                const color = colors[Math.floor(Math.random() * colors.length)];

                for (let i = 0; i < particlesPerFirework; i++) {
                    particles.push(new FireworkParticle(x, y, color));
                }

                particleCount += particlesPerFirework;
                updateParticleCount();
            }

            // Animation loop
            function animate() {
                // Clear with a fade effect
                ctx.fillStyle = 'rgba(10, 10, 20, 0.1)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                // Update and draw particles
                for (let i = particles.length - 1; i >= 0; i--) {
                    particles[i].update();
                    particles[i].draw();

                    if (particles[i].isDead()) {
                        particles.splice(i, 1);
                        particleCount--;
                        updateParticleCount();
                    }
                }

                requestAnimationFrame(animate);
            }

            // Update particle count display
            function updateParticleCount() {
                document.getElementById('count2').textContent = `${particleCount} particles`;
            }

            // Initialize
            function init() {
                initCanvas();
                animate();
            }

            // Event listeners for controls
            document.getElementById('explosionSlider2').addEventListener('input', function () {
                explosionSize = parseInt(this.value);
                document.getElementById('explosionValue2').textContent = explosionSize;
            });

            document.getElementById('particlesSlider2').addEventListener('input', function () {
                particlesPerFirework = parseInt(this.value);
                document.getElementById('particlesValue2').textContent = particlesPerFirework;
            });

            document.getElementById('gravitySlider2').addEventListener('input', function () {
                gravity = parseFloat(this.value);
                document.getElementById('gravityValue2').textContent = gravity.toFixed(2);
            });

            document.getElementById('fadeSlider2').addEventListener('input', function () {
                fadeSpeed = parseFloat(this.value);
                document.getElementById('fadeValue2').textContent = fadeSpeed.toFixed(3);
            });

            document.getElementById('launchBtn2').addEventListener('click', function () {
                const x = Math.random() * canvas.width;
                const y = Math.random() * canvas.height * 0.5;
                createFirework(x, y);
            });

            document.getElementById('autoBtn2').addEventListener('click', function () {
                const btn = document.getElementById('autoBtn2');

                if (autoLaunchInterval) {
                    clearInterval(autoLaunchInterval);
                    autoLaunchInterval = null;
                    btn.innerHTML = '<i class="fas fa-play"></i> Auto Launch';
                } else {
                    autoLaunchInterval = setInterval(() => {
                        const x = Math.random() * canvas.width;
                        const y = Math.random() * canvas.height * 0.5;
                        createFirework(x, y);
                    }, 1000);
                    btn.innerHTML = '<i class="fas fa-stop"></i> Stop Auto';
                }
            });

            // Launch firework on canvas click
            canvas.addEventListener('click', function (e) {
                const rect = canvas.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                createFirework(x, y);
            });

            // Handle window resize
            window.addEventListener('resize', function () {
                initCanvas();
            });

            // Initialize effect
            init();
        })();

        // ==============================================
        // EFFECT 3: Mouse Trail
        // ==============================================
        (function () {
            const canvas = document.getElementById('canvas3');
            const ctx = canvas.getContext('2d');
            let particles = [];
            let trailLength = 20;
            let particleSize = 5;
            let fadeSpeed = 0.05;
            let spread = 10;
            let mouseX = 0;
            let mouseY = 0;
            let trailColor = '#00dbde';
            let colorIndex = 0;
            const colors = ['#00dbde', '#fc00ff', '#00ff9d', '#ffaa00', '#ff0066'];

            // Initialize canvas size
            function initCanvas() {
                canvas.width = canvas.offsetWidth;
                canvas.height = canvas.offsetHeight;
            }

            // Particle class for mouse trail
            class TrailParticle {
                constructor(x, y) {
                    this.x = x;
                    this.y = y;
                    this.size = particleSize;
                    this.color = trailColor;
                    this.life = 1;
                }

                update() {
                    this.life -= fadeSpeed;
                    this.size *= 0.95;
                }

                draw() {
                    ctx.globalAlpha = this.life;
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                    ctx.fillStyle = this.color;
                    ctx.fill();
                    ctx.globalAlpha = 1;
                }

                isDead() {
                    return this.life <= 0;
                }
            }

            // Create trail particles
            function createTrailParticles() {
                for (let i = 0; i < 3; i++) {
                    const x = mouseX + (Math.random() - 0.5) * spread;
                    const y = mouseY + (Math.random() - 0.5) * spread;
                    particles.push(new TrailParticle(x, y));

                    // Limit number of particles
                    if (particles.length > trailLength * 10) {
                        particles.shift();
                    }
                }

                updateParticleCount();
            }

            // Animation loop
            function animate() {
                // Clear with a fade effect
                ctx.fillStyle = 'rgba(10, 10, 20, 0.1)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                // Update and draw particles
                for (let i = particles.length - 1; i >= 0; i--) {
                    particles[i].update();
                    particles[i].draw();

                    if (particles[i].isDead()) {
                        particles.splice(i, 1);
                    }
                }

                updateParticleCount();
                requestAnimationFrame(animate);
            }

            // Update particle count display
            function updateParticleCount() {
                document.getElementById('count3').textContent = `${particles.length} particles`;
            }

            // Initialize
            function init() {
                initCanvas();
                animate();

                // Mouse move event
                canvas.addEventListener('mousemove', function (e) {
                    const rect = canvas.getBoundingClientRect();
                    mouseX = e.clientX - rect.left;
                    mouseY = e.clientY - rect.top;
                    createTrailParticles();
                });
            }

            // Event listeners for controls
            document.getElementById('trailSlider3').addEventListener('input', function () {
                trailLength = parseInt(this.value);
                document.getElementById('trailValue3').textContent = trailLength;
            });

            document.getElementById('sizeSlider3').addEventListener('input', function () {
                particleSize = parseInt(this.value);
                document.getElementById('sizeValue3').textContent = particleSize;
            });

            document.getElementById('fadeSlider3').addEventListener('input', function () {
                fadeSpeed = parseFloat(this.value);
                document.getElementById('fadeValue3').textContent = fadeSpeed.toFixed(2);
            });

            document.getElementById('spreadSlider3').addEventListener('input', function () {
                spread = parseInt(this.value);
                document.getElementById('spreadValue3').textContent = spread;
            });

            document.getElementById('clearBtn3').addEventListener('click', function () {
                particles = [];
                updateParticleCount();
            });

            document.getElementById('colorBtn3').addEventListener('click', function () {
                colorIndex = (colorIndex + 1) % colors.length;
                trailColor = colors[colorIndex];
            });

            // Handle window resize
            window.addEventListener('resize', function () {
                initCanvas();
            });

            // Initialize effect
            init();
        })();

        // ==============================================
        // EFFECT 4: Gravity Particles
        // ==============================================
        (function () {
            const canvas = document.getElementById('canvas4');
            const ctx = canvas.getContext('2d');
            let particles = [];
            let gravity = 0.2;
            let particleCount = 80;
            let wind = 0.5;
            let bounce = 0.8;
            let shapeType = 'circle'; // 'circle', 'square', 'triangle'

            // Initialize canvas size
            function initCanvas() {
                canvas.width = canvas.offsetWidth;
                canvas.height = canvas.offsetHeight;
            }

            // Particle class for gravity effect
            class GravityParticle {
                constructor() {
                    this.reset();
                    this.color = this.getRandomColor();
                    this.size = Math.random() * 8 + 4;
                    this.shape = shapeType;
                }

                reset() {
                    this.x = Math.random() * canvas.width;
                    this.y = Math.random() * canvas.height * 0.3;
                    this.vx = (Math.random() - 0.5) * 2;
                    this.vy = Math.random() * 2;
                    this.color = this.getRandomColor();
                    this.size = Math.random() * 8 + 4;
                }

                getRandomColor() {
                    const colors = [
                        '#00dbde', '#fc00ff', '#00ff9d',
                        '#ffaa00', '#ff0066', '#0088ff'
                    ];
                    return colors[Math.floor(Math.random() * colors.length)];
                }

                update() {
                    // Apply gravity
                    this.vy += gravity;

                    // Apply wind
                    this.vx += wind * 0.01;

                    // Update position
                    this.x += this.vx;
                    this.y += this.vy;

                    // Bounce off walls
                    if (this.x <= 0) {
                        this.x = 0;
                        this.vx = -this.vx * bounce;
                    }
                    if (this.x >= canvas.width) {
                        this.x = canvas.width;
                        this.vx = -this.vx * bounce;
                    }

                    // Bounce off floor
                    if (this.y >= canvas.height) {
                        this.y = canvas.height;
                        this.vy = -this.vy * bounce;

                        // Add some friction
                        this.vx *= 0.99;

                        // Reset if particle loses energy
                        if (Math.abs(this.vy) < 0.5 && Math.abs(this.vx) < 0.1) {
                            this.reset();
                        }
                    }
                }

                draw() {
                    ctx.fillStyle = this.color;

                    if (this.shape === 'circle') {
                        ctx.beginPath();
                        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                        ctx.fill();
                    } else if (this.shape === 'square') {
                        ctx.fillRect(this.x - this.size, this.y - this.size, this.size * 2, this.size * 2);
                    } else if (this.shape === 'triangle') {
                        ctx.beginPath();
                        ctx.moveTo(this.x, this.y - this.size);
                        ctx.lineTo(this.x - this.size, this.y + this.size);
                        ctx.lineTo(this.x + this.size, this.y + this.size);
                        ctx.closePath();
                        ctx.fill();
                    }
                }
            }

            // Create particles
            function createParticles() {
                particles = [];
                for (let i = 0; i < particleCount; i++) {
                    particles.push(new GravityParticle());
                }
                updateParticleCount();
            }

            // Animation loop
            function animate() {
                // Clear canvas
                ctx.clearRect(0, 0, canvas.width, canvas.height);

                // Update and draw particles
                particles.forEach(particle => {
                    particle.update();
                    particle.draw();
                });

                requestAnimationFrame(animate);
            }

            // Update particle count display
            function updateParticleCount() {
                document.getElementById('count4').textContent = `${particleCount} particles`;
            }

            // Initialize
            function init() {
                initCanvas();
                createParticles();
                animate();
            }

            // Event listeners for controls
            document.getElementById('gravitySlider4').addEventListener('input', function () {
                gravity = parseFloat(this.value);
                document.getElementById('gravityValue4').textContent = gravity.toFixed(2);
            });

            document.getElementById('countSlider4').addEventListener('input', function () {
                particleCount = parseInt(this.value);
                document.getElementById('countValue4').textContent = particleCount;
                createParticles();
            });

            document.getElementById('windSlider4').addEventListener('input', function () {
                wind = parseFloat(this.value);
                document.getElementById('windValue4').textContent = wind.toFixed(1);
            });

            document.getElementById('bounceSlider4').addEventListener('input', function () {
                bounce = parseFloat(this.value);
                document.getElementById('bounceValue4').textContent = bounce.toFixed(1);
            });

            document.getElementById('resetBtn4').addEventListener('click', function () {
                gravity = 0.2;
                particleCount = 80;
                wind = 0.5;
                bounce = 0.8;

                // Reset sliders
                document.getElementById('gravitySlider4').value = gravity;
                document.getElementById('countSlider4').value = particleCount;
                document.getElementById('windSlider4').value = wind;
                document.getElementById('bounceSlider4').value = bounce;

                // Update displays
                document.getElementById('gravityValue4').textContent = gravity.toFixed(2);
                document.getElementById('countValue4').textContent = particleCount;
                document.getElementById('windValue4').textContent = wind.toFixed(1);
                document.getElementById('bounceValue4').textContent = bounce.toFixed(1);

                createParticles();
            });

            document.getElementById('shapeBtn4').addEventListener('click', function () {
                const shapes = ['circle', 'square', 'triangle'];
                const currentIndex = shapes.indexOf(shapeType);
                shapeType = shapes[(currentIndex + 1) % shapes.length];

                // Update all particles
                particles.forEach(particle => {
                    particle.shape = shapeType;
                });

                const btn = document.getElementById('shapeBtn4');
                btn.innerHTML = `<i class="fas fa-shapes"></i> ${shapeType.charAt(0).toUpperCase() + shapeType.slice(1)}`;
            });

            // Handle window resize
            window.addEventListener('resize', function () {
                initCanvas();
            });

            // Initialize effect
            init();
        })();

        // ==============================================
        // EFFECT 5: Text Particles
        // ==============================================
        (function () {
            const canvas = document.getElementById('canvas5');
            const ctx = canvas.getContext('2d');
            let particles = [];
            let text = "JS";
            let particleSize = 4;
            let attractionForce = 0.1;
            let spread = 200;
            let isFormed = false;
            let targetPositions = [];

            // Initialize canvas size
            function initCanvas() {
                canvas.width = canvas.offsetWidth;
                canvas.height = canvas.offsetHeight;
            }

            // Particle class for text effect
            class TextParticle {
                constructor() {
                    this.reset();
                    this.color = this.getRandomColor();
                }

                reset() {
                    this.x = Math.random() * canvas.width;
                    this.y = Math.random() * canvas.height;
                    this.vx = 0;
                    this.vy = 0;
                    this.color = this.getRandomColor();
                    this.targetX = this.x;
                    this.targetY = this.y;
                }

                getRandomColor() {
                    const colors = [
                        '#00dbde', '#fc00ff', '#00ff9d',
                        '#ffaa00', '#ff0066', '#ffffff'
                    ];
                    return colors[Math.floor(Math.random() * colors.length)];
                }

                update() {
                    if (isFormed) {
                        // Move towards target position
                        const dx = this.targetX - this.x;
                        const dy = this.targetY - this.y;
                        const distance = Math.sqrt(dx * dx + dy * dy);

                        if (distance > 1) {
                            this.vx += (dx / distance) * attractionForce;
                            this.vy += (dy / distance) * attractionForce;

                            // Apply friction
                            this.vx *= 0.9;
                            this.vy *= 0.9;

                            this.x += this.vx;
                            this.y += this.vy;
                        }
                    } else {
                        // Random movement when not formed
                        this.vx += (Math.random() - 0.5) * 0.5;
                        this.vy += (Math.random() - 0.5) * 0.5;

                        // Apply friction
                        this.vx *= 0.95;
                        this.vy *= 0.95;

                        this.x += this.vx;
                        this.y += this.vy;

                        // Keep particles within bounds
                        if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
                        if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;
                    }
                }

                draw() {
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, particleSize, 0, Math.PI * 2);
                    ctx.fillStyle = this.color;
                    ctx.fill();
                }
            }

            // Generate target positions for text
            function generateTextPositions() {
                targetPositions = [];

                // Clear canvas and draw text to get pixel data
                const offscreenCanvas = document.createElement('canvas');
                const offscreenCtx = offscreenCanvas.getContext('2d');

                offscreenCanvas.width = canvas.width;
                offscreenCanvas.height = canvas.height;

                // Draw text
                offscreenCtx.fillStyle = 'white';
                offscreenCtx.font = `bold ${Math.min(canvas.width / 4, 150)}px Arial`;
                offscreenCtx.textAlign = 'center';
                offscreenCtx.textBaseline = 'middle';
                offscreenCtx.fillText(text, canvas.width / 2, canvas.height / 2);

                // Get pixel data
                const imageData = offscreenCtx.getImageData(0, 0, canvas.width, canvas.height);
                const data = imageData.data;

                // Sample pixels to create target positions
                for (let y = 0; y < canvas.height; y += 6) {
                    for (let x = 0; x < canvas.width; x += 6) {
                        const index = (y * canvas.width + x) * 4;
                        if (data[index + 3] > 128) { // If pixel is not transparent
                            targetPositions.push({
                                x: x + (Math.random() - 0.5) * 10,
                                y: y + (Math.random() - 0.5) * 10
                            });
                        }
                    }
                }

                // Create particles if needed
                if (particles.length === 0) {
                    for (let i = 0; i < targetPositions.length; i++) {
                        const p = new TextParticle();
                        p.x = Math.random() * canvas.width;
                        p.y = Math.random() * canvas.height;
                        particles.push(p);
                    }
                } else {
                    // Assign target positions to existing particles
                    for (let i = 0; i < particles.length; i++) {
                        if (i < targetPositions.length) {
                            particles[i].targetX = targetPositions[i].x;
                            particles[i].targetY = targetPositions[i].y;
                        }
                    }
                }

                updateParticleCount();
            }

            // Scatter particles
            function scatterParticles() {
                particles.forEach(particle => {
                    particle.targetX = particle.x + (Math.random() - 0.5) * spread;
                    particle.targetY = particle.y + (Math.random() - 0.5) * spread;
                });
            }

            // Animation loop
            function animate() {
                // Clear canvas with dark background
                ctx.fillStyle = 'rgba(10, 10, 20, 0.1)';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                // Update and draw particles
                particles.forEach(particle => {
                    particle.update();
                    particle.draw();
                });

                requestAnimationFrame(animate);
            }

            // Update particle count display
            function updateParticleCount() {
                document.getElementById('count5').textContent = `${particles.length} particles`;
            }

            // Initialize
            function init() {
                initCanvas();
                generateTextPositions();
                animate();
            }

            // Event listeners for controls
            document.getElementById('textInput5').addEventListener('input', function () {
                text = this.value || "JS";
                document.getElementById('textValue5').textContent = text;
                if (isFormed) {
                    generateTextPositions();
                }
            });

            document.getElementById('sizeSlider5').addEventListener('input', function () {
                particleSize = parseInt(this.value);
                document.getElementById('sizeValue5').textContent = particleSize;
            });

            document.getElementById('forceSlider5').addEventListener('input', function () {
                attractionForce = parseFloat(this.value);
                document.getElementById('forceValue5').textContent = attractionForce.toFixed(2);
            });

            document.getElementById('spreadSlider5').addEventListener('input', function () {
                spread = parseInt(this.value);
                document.getElementById('spreadValue5').textContent = spread;
            });

            document.getElementById('formBtn5').addEventListener('click', function () {
                isFormed = true;
                generateTextPositions();
            });

            document.getElementById('explodeBtn5').addEventListener('click', function () {
                isFormed = false;
                scatterParticles();
            });

            // Handle window resize
            window.addEventListener('resize', function () {
                initCanvas();
                if (isFormed) {
                    generateTextPositions();
                }
            });

            // Initialize effect
            init();
        })();

        // ==============================================
        // Code Display Tabs
        // ==============================================
        document.addEventListener('DOMContentLoaded', function () {
            // Define the code snippets
            const codeSnippets = {
                1: `// FLOATING PARTICLES CODE
const canvas = document.getElementById('canvas1');
const ctx = canvas.getContext('2d');
let particles = [];
let particleCount = 150;
let maxDistance = 100;
let speed = 2;
let particleSize = 3;

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * speed;
        this.vy = (Math.random() - 0.5) * speed;
        this.color = this.getRandomColor();
        this.size = particleSize + Math.random() * 2;
    }
    
    getRandomColor() {
        const colors = ['#00dbde', '#fc00ff', '#00ff9d'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x <= 0 || this.x >= canvas.width) this.vx = -this.vx;
        if (this.y <= 0 || this.y >= canvas.height) this.vy = -this.vy;
    }
    
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
    }
}

function createParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < maxDistance) {
                const opacity = 1 - (distance / maxDistance);
                ctx.beginPath();
                ctx.strokeStyle = \`rgba(0, 219, 222, \${opacity * 0.5})\`;
                ctx.lineWidth = 1;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });
    drawConnections();
    requestAnimationFrame(animate);
}

// Initialize
initCanvas();
createParticles();
animate();`,

                2: `// FIREWORKS CODE
const canvas = document.getElementById('canvas2');
const ctx = canvas.getContext('2d');
let particles = [];
let explosionSize = 80;
let particlesPerFirework = 100;
let gravity = 0.1;
let fadeSpeed = 0.02;

class FireworkParticle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.size = Math.random() * 3 + 2;
        this.speedX = (Math.random() - 0.5) * explosionSize / 10;
        this.speedY = (Math.random() - 0.5) * explosionSize / 10;
        this.life = 1;
        this.decay = Math.random() * fadeSpeed + 0.005;
    }
    
    update() {
        this.speedY += gravity;
        this.x += this.speedX;
        this.y += this.speedY;
        this.life -= this.decay;
    }
    
    draw() {
        ctx.globalAlpha = this.life;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.globalAlpha = 1;
    }
    
    isDead() {
        return this.life <= 0;
    }
}

function createFirework(x, y) {
    const colors = ['#ff0000', '#ff8800', '#ffff00'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    for (let i = 0; i < particlesPerFirework; i++) {
        particles.push(new FireworkParticle(x, y, color));
    }
}

function animate() {
    // Clear with fade effect
    ctx.fillStyle = 'rgba(10, 10, 20, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Update and draw particles
    for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw();
        
        if (particles[i].isDead()) {
            particles.splice(i, 1);
        }
    }
    
    requestAnimationFrame(animate);
}

// Launch firework on click
canvas.addEventListener('click', function(e) {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    createFirework(x, y);
});

// Initialize
initCanvas();
animate();`,

                3: `// MOUSE TRAIL CODE
const canvas = document.getElementById('canvas3');
const ctx = canvas.getContext('2d');
let particles = [];
let trailLength = 20;
let particleSize = 5;
let fadeSpeed = 0.05;
let spread = 10;
let mouseX = 0;
let mouseY = 0;

class TrailParticle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = particleSize;
        this.color = '#00dbde';
        this.life = 1;
    }
    
    update() {
        this.life -= fadeSpeed;
        this.size *= 0.95;
    }
    
    draw() {
        ctx.globalAlpha = this.life;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.globalAlpha = 1;
    }
    
    isDead() {
        return this.life <= 0;
    }
}

function createTrailParticles() {
    for (let i = 0; i < 3; i++) {
        const x = mouseX + (Math.random() - 0.5) * spread;
        const y = mouseY + (Math.random() - 0.5) * spread;
        particles.push(new TrailParticle(x, y));
        
        if (particles.length > trailLength * 10) {
            particles.shift();
        }
    }
}

function animate() {
    // Clear with fade effect
    ctx.fillStyle = 'rgba(10, 10, 20, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Update and draw particles
    for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw();
        
        if (particles[i].isDead()) {
            particles.splice(i, 1);
        }
    }
    
    requestAnimationFrame(animate);
}

// Mouse move event
canvas.addEventListener('mousemove', function(e) {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
    createTrailParticles();
});

// Initialize
initCanvas();
animate();`,

                4: `// GRAVITY PARTICLES CODE
const canvas = document.getElementById('canvas4');
const ctx = canvas.getContext('2d');
let particles = [];
let gravity = 0.2;
let particleCount = 80;
let wind = 0.5;
let bounce = 0.8;

class GravityParticle {
    constructor() {
        this.reset();
        this.color = this.getRandomColor();
        this.size = Math.random() * 8 + 4;
    }
    
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height * 0.3;
        this.vx = (Math.random() - 0.5) * 2;
        this.vy = Math.random() * 2;
    }
    
    getRandomColor() {
        const colors = ['#00dbde', '#fc00ff', '#00ff9d'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    update() {
        this.vy += gravity;
        this.vx += wind * 0.01;
        this.x += this.vx;
        this.y += this.vy;
        
        if (this.x <= 0) {
            this.x = 0;
            this.vx = -this.vx * bounce;
        }
        if (this.x >= canvas.width) {
            this.x = canvas.width;
            this.vx = -this.vx * bounce;
        }
        
        if (this.y >= canvas.height) {
            this.y = canvas.height;
            this.vy = -this.vy * bounce;
            this.vx *= 0.99;
            
            if (Math.abs(this.vy) < 0.5 && Math.abs(this.vx) < 0.1) {
                this.reset();
            }
        }
    }
    
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
    }
}

function createParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
        particles.push(new GravityParticle());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });
    requestAnimationFrame(animate);
}

// Initialize
initCanvas();
createParticles();
animate();`,

                5: `// TEXT PARTICLES CODE
const canvas = document.getElementById('canvas5');
const ctx = canvas.getContext('2d');
let particles = [];
let text = "JS";
let particleSize = 4;
let attractionForce = 0.1;
let spread = 200;
let isFormed = false;
let targetPositions = [];

class TextParticle {
    constructor() {
        this.reset();
        this.color = this.getRandomColor();
    }
    
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = 0;
        this.vy = 0;
        this.color = this.getRandomColor();
        this.targetX = this.x;
        this.targetY = this.y;
    }
    
    getRandomColor() {
        const colors = ['#00dbde', '#fc00ff', '#00ff9d'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    update() {
        if (isFormed) {
            const dx = this.targetX - this.x;
            const dy = this.targetY - this.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance > 1) {
                this.vx += (dx / distance) * attractionForce;
                this.vy += (dy / distance) * attractionForce;
                this.vx *= 0.9;
                this.vy *= 0.9;
                this.x += this.vx;
                this.y += this.vy;
            }
        } else {
            this.vx += (Math.random() - 0.5) * 0.5;
            this.vy += (Math.random() - 0.5) * 0.5;
            this.vx *= 0.95;
            this.vy *= 0.95;
            this.x += this.vx;
            this.y += this.vy;
            
            if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
            if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;
        }
    }
    
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, particleSize, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
    }
}

function generateTextPositions() {
    targetPositions = [];
    const offscreenCanvas = document.createElement('canvas');
    const offscreenCtx = offscreenCanvas.getContext('2d');
    
    offscreenCanvas.width = canvas.width;
    offscreenCanvas.height = canvas.height;
    
    offscreenCtx.fillStyle = 'white';
    offscreenCtx.font = \`bold \${Math.min(canvas.width / 4, 150)}px Arial\`;
    offscreenCtx.textAlign = 'center';
    offscreenCtx.textBaseline = 'middle';
    offscreenCtx.fillText(text, canvas.width / 2, canvas.height / 2);
    
    const imageData = offscreenCtx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    
    for (let y = 0; y < canvas.height; y += 6) {
        for (let x = 0; x < canvas.width; x += 6) {
            const index = (y * canvas.width + x) * 4;
            if (data[index + 3] > 128) {
                targetPositions.push({
                    x: x + (Math.random() - 0.5) * 10,
                    y: y + (Math.random() - 0.5) * 10
                });
            }
        }
    }
    
    if (particles.length === 0) {
        for (let i = 0; i < targetPositions.length; i++) {
            const p = new TextParticle();
            p.x = Math.random() * canvas.width;
            p.y = Math.random() * canvas.height;
            particles.push(p);
        }
    } else {
        for (let i = 0; i < particles.length; i++) {
            if (i < targetPositions.length) {
                particles[i].targetX = targetPositions[i].x;
                particles[i].targetY = targetPositions[i].y;
            }
        }
    }
}

function scatterParticles() {
    particles.forEach(particle => {
        particle.targetX = particle.x + (Math.random() - 0.5) * spread;
        particle.targetY = particle.y + (Math.random() - 0.5) * spread;
    });
}

function animate() {
    ctx.fillStyle = 'rgba(10, 10, 20, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });
    requestAnimationFrame(animate);
}

// Initialize
initCanvas();
generateTextPositions();
animate();`
            };

            // Populate code snippets
            for (let i = 1; i <= 5; i++) {
                document.getElementById(`code${i}`).textContent = codeSnippets[i];
            }

            // Tab switching functionality
            const tabs = document.querySelectorAll('.code-tab');
            tabs.forEach(tab => {
                tab.addEventListener('click', function () {
                    const tabId = this.getAttribute('data-tab');

                    // Update active tab
                    tabs.forEach(t => t.classList.remove('active'));
                    this.classList.add('active');

                    // Show corresponding code
                    for (let i = 1; i <= 5; i++) {
                        const codeElement = document.getElementById(`code${i}`);
                        if (i == tabId) {
                            codeElement.style.display = 'block';
                        } else {
                            codeElement.style.display = 'none';
                        }
                    }
                });
            });
        });