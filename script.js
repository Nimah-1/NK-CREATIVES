// Toggle Menu
function toggleMenu() {
    const overlay = document.getElementById('navOverlay');
    const menuIcon = document.querySelector('.menu-icon');
    overlay.classList.toggle('active');
    menuIcon.classList.toggle('active');
}

// Setup Three.js Scene
const scene = new THREE.Scene();
// Add some fog for depth
scene.fog = new THREE.FogExp2(0x050505, 0.02);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({
    canvas: document.querySelector('#webgl'),
    antialias: true,
    alpha: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

// Particles
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 2000;

const posArray = new Float32Array(particlesCount * 3);

for (let i = 0; i < particlesCount * 3; i++) {
    // Spread particles in a wide area
    posArray[i] = (Math.random() - 0.5) * 40;
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

// Material for particles
const particlesMaterial = new THREE.PointsMaterial({
    size: 0.1,
    color: 0xffc107, // Accent color
    transparent: true,
    opacity: 0.8,
});

// Create the particle system
const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

// Central Organic Object (Distorted Sphere)
// Central Organic Object (Distorted Sphere) - REMOVED per user request
// const geometry = new THREE.IcosahedronGeometry(4, 30);
// const material = new THREE.MeshStandardMaterial({
//     color: 0x111111,
//     metalness: 0.8,
//     roughness: 0.2,
//     wireframe: true
// });
// const sphere = new THREE.Mesh(geometry, material);
// scene.add(sphere);

// Lights
const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
scene.add(ambientLight);

const pointLight1 = new THREE.PointLight(0xffc107, 2, 50);
pointLight1.position.set(5, 5, 5);
scene.add(pointLight1);

const pointLight2 = new THREE.PointLight(0x0088ff, 2, 50);
pointLight2.position.set(-5, -5, 5);
scene.add(pointLight2);

camera.position.z = 15;

// Mouse Interaction
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (event) => {
    mouseX = event.clientX / window.innerWidth - 0.5;
    mouseY = event.clientY / window.innerHeight - 0.5;
});

// Animation Loop
const clock = new THREE.Clock();

function animate() {
    const elapsedTime = clock.getElapsedTime();

    // Rotate particles slowly
    particlesMesh.rotation.y = elapsedTime * 0.05;
    particlesMesh.rotation.x = -mouseY * 0.2;
    particlesMesh.rotation.y += mouseX * 0.2;

    // Pulse the sphere - REMOVED
    // sphere.rotation.y = elapsedTime * 0.2;
    // sphere.rotation.x = elapsedTime * 0.1;
    // sphere.position.y = Math.sin(elapsedTime) * 0.5; // Bobbing effect

    // Make particles respond to mouse
    camera.position.x += (mouseX * 5 - camera.position.x) * 0.05;
    camera.position.y += (-mouseY * 5 - camera.position.y) * 0.05;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
}

animate();

// Handle Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

// GSAP Animations for DOM Elements
document.addEventListener('DOMContentLoaded', () => {
    const tl = gsap.timeline();

    // Text Reveal
    tl.to('.hero-title .line', {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        ease: 'power4.out'
    })
        .to('.hero-subtitle', {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out'
        }, '-=0.5')
        .to('.scroll-indicator', {
            opacity: 1,
            duration: 0.5
        }, '-=0.5');

    // Hover effect for services
    const services = document.querySelectorAll('.services-list li');
    services.forEach(service => {
        service.addEventListener('mouseenter', () => {
            gsap.to(service, { x: 10, duration: 0.3 });
            service.classList.add('active');
        });
        service.addEventListener('mouseleave', () => {
            gsap.to(service, { x: 0, duration: 0.3 });
            service.classList.remove('active');
        });
    });

    // Scroll Animations
    gsap.registerPlugin(ScrollTrigger);

    // About Section
    gsap.from('.about-card', {
        scrollTrigger: {
            trigger: '.about-section',
            start: 'top 80%'
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        clearProps: "all"
    });

    // Services Section
    gsap.from('.service-item', {
        scrollTrigger: {
            trigger: '.services-section',
            start: 'top bottom-=100' // Trigger when top of section hits 100px from bottom of viewport
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        clearProps: "all" // Warning: this removes inline styles after animation, ensuring visibility
    });

    // Works Section
    gsap.from('.work-card', {
        scrollTrigger: {
            trigger: '.works-section',
            start: 'top 80%'
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        clearProps: "all"
    });

    // Update Dots on Scroll
    const sections = document.querySelectorAll('section');
    const dots = document.querySelectorAll('.dot');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        dots.forEach(dot => {
            dot.classList.remove('active');
            if (dot.getAttribute('data-section') === current) {
                dot.classList.add('active');
            }
        });
    });

    // Dot Click Navigation
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const targetId = dot.getAttribute('data-section');
            document.getElementById(targetId).scrollIntoView({ behavior: 'smooth' });
        });
    });
});

// Theme Toggle
function toggleTheme() {
    const body = document.body;
    body.classList.toggle('light-mode');

    // Update Icons
    const sunIcon = document.querySelector('.sun-icon');
    const moonIcon = document.querySelector('.moon-icon');

    if (body.classList.contains('light-mode')) {
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';

        // Update Three.js Scene for Light Mode
        scene.fog.color.setHex(0xf0f0f0);
        renderer.setClearColor(0xf0f0f0, 0);
        particlesMaterial.color.setHex(0x1a1a1a); // Dark particles
    } else {
        sunIcon.style.display = 'block';
        moonIcon.style.display = 'none';

        // Reset Three.js Scene for Dark Mode
        scene.fog.color.setHex(0x050505);
        particlesMaterial.color.setHex(0xffc107); // Gold particles
    }
}
