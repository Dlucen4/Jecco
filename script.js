const frag = `
precision mediump float;

uniform float time;
uniform vec2 resolution;

void main() {

    vec2 uv = (gl_FragCoord.xy - 0.5 * resolution.xy) / resolution.y * 0.6;
    
    float r = length(uv);
    float y = fract(r / 0.005 / (r - 0.01) + time);

    y = smoothstep(0.01, 4.0, y);

    float x = length(uv);
    x = smoothstep(0.5, 0.01, x);

    vec4 abyssColor = vec4(0.0, 0.0, 0.0, 1.0);
    vec4 tunnelColor = vec4(1.5, 1.2, 1.1, 1.0);

    gl_FragColor = mix(tunnelColor, abyssColor, x) * y;
}
`;

let scene, camera, renderer, material;
let startTime = Date.now();

function init() {
    const container = document.querySelector(".hero");

    scene = new THREE.Scene();

    const width = container.clientWidth;
    const height = container.clientHeight;

    camera = new THREE.PerspectiveCamera(75, width / height, 1, 2);
    camera.position.z = 1;

    const geometry = new THREE.PlaneGeometry(10, 10);

    material = new THREE.ShaderMaterial({
        uniforms: {
            time: { value: 1.0 },
            resolution: { value: new THREE.Vector2(width, height) }
        },
        fragmentShader: frag
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);

    container.appendChild(renderer.domElement);
}

function animate() {
    requestAnimationFrame(animate);

    const elapsed = Date.now() - startTime;
    material.uniforms.time.value = elapsed / 1000;

    renderer.render(scene, camera);
}

function resize() {
    const container = document.querySelector(".hero");

    const width = container.clientWidth;
    const height = container.clientHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
    material.uniforms.resolution.value.set(width, height);
}

window.addEventListener("resize", resize);

init();
animate();
