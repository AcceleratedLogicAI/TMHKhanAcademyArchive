//jshint ignore:start
//jshint esnext: true
(/\/*/);
smooth();

$.getScript("https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js", function() {
    $.getScript("https://cdnjs.cloudflare.com/ajax/libs/matter-js/0.19.0/matter.min.js", function() {
        const Engine = Matter.Engine,
              World = Matter.World,
              Bodies = Matter.Bodies,
              Body = Matter.Body;

        const engine = Engine.create();
        const world = engine.world;

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x282828);

        // 1. TILT CAMERA TO SHOW 3D DEPTH (Perspective Perspective)
        const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
        camera.position.set(0, -100, 400); // Shift down and back
        camera.lookAt(0, -50, 0);          // Look slightly downward

        const renderer = new THREE.WebGLRenderer({ canvas: externals.canvas, antialias: true });
        renderer.setSize(width, height);

        // 2. DIRECTIONAL LIGHTING FOR SHADING
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
        scene.add(ambientLight);

        const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
        dirLight.position.set(200, 300, 400); // Angle light from top-right-front
        scene.add(dirLight);

        // Ground Physics + 3D Mesh
        const groundBody = Bodies.rectangle(300, 390, 200, 20, { isStatic: true });
        World.add(world, groundBody);

        const groundGeo = new THREE.BoxGeometry(200, 20, 100); // 100px Depth
        const groundMat = new THREE.MeshStandardMaterial({ color: 0x888888 });
        const groundMesh = new THREE.Mesh(groundGeo, groundMat);
        scene.add(groundMesh);

        // Spinner Physics + 3D Mesh
        const spinnerBody = Bodies.rectangle(200, 200, 350, 20, { isStatic: true });
        World.add(world, spinnerBody);

        const spinnerGeo = new THREE.BoxGeometry(350, 20, 80); // 80px Depth
        const spinnerMat = new THREE.MeshStandardMaterial({ color: 0xaaaaaa });
        const spinnerMesh = new THREE.Mesh(spinnerGeo, spinnerMat);
        scene.add(spinnerMesh);

        const objects = [];

        function spawnCircle(x, y, color) {
            const r = random(10, 25);
            const body = Bodies.circle(x, y, r, { restitution: 0.8, friction: 0.05 });
            World.add(world, body);

            const geo = new THREE.SphereGeometry(r, 16, 16);
            const mat = new THREE.MeshStandardMaterial({ color: color, roughness: 0.3 });
            const mesh = new THREE.Mesh(geo, mat);
            scene.add(mesh);

            // Add subtle random 3D spin speed
            objects.push({ body: body, mesh: mesh, rotX: random(-0.05, 0.05), rotY: random(-0.05, 0.05) });
        }

        function spawnSquare(x, y, color) {
            const s = random(20, 50);
            const body = Bodies.rectangle(x, y, s, s, { restitution: 0.8, friction: 0.05 });
            World.add(world, body);

            const geo = new THREE.BoxGeometry(s, s, s); // Equal 3D cube dimensions
            const mat = new THREE.MeshStandardMaterial({ color: color, roughness: 0.3 });
            const mesh = new THREE.Mesh(geo, mat);
            scene.add(mesh);

            // Add 3D rotation speed for dynamic tumbling
            objects.push({ body: body, mesh: mesh, rotX: random(-0.05, 0.05), rotY: random(-0.05, 0.05) });
        }

        var pastMillis = 0;
        function nonBlockingDelay(delay) {
            var currentMillis = millis();
            if (currentMillis - pastMillis >= delay) {
                pastMillis = currentMillis;
                return true;
            }
            return false;
        }

        externals.canvas.addEventListener('click', function(event) {
            const rect = externals.canvas.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
            spawnSquare(x, y, 0xf35e66);
        });

        function animate() {
            requestAnimationFrame(animate);

            Engine.update(engine, 1000 / 60);

            Body.rotate(spinnerBody, 0.02);

            if (nonBlockingDelay(500)) {
                spawnCircle(200, -50, 0x0f9ccf);
            }

            // Sync Ground & Spinner
            groundMesh.position.set(groundBody.position.x - width / 2, -(groundBody.position.y - height / 2), 0);
            groundMesh.rotation.z = -groundBody.angle;

            spinnerMesh.position.set(spinnerBody.position.x - width / 2, -(spinnerBody.position.y - height / 2), 0);
            spinnerMesh.rotation.z = -spinnerBody.angle;

            // Sync Shapes and add 3D Tumbling
            for (let i = objects.length - 1; i >= 0; i--) {
                const item = objects[i];
                const b = item.body;
                const m = item.mesh;

                // Sync 2D position to 3D space
                m.position.set(b.position.x - width / 2, -(b.position.y - height / 2), 0);
                
                // Sync 2D rotation on Z-axis
                m.rotation.z = -b.angle;
                
                // Add continuous 3D rotation on X and Y axes to make depth visible
                m.rotation.x += item.rotX;
                m.rotation.y += item.rotY;

                // Cleanup off-screen
                if (b.position.y > height + 100) {
                    World.remove(world, b);
                    scene.remove(m);
                    m.geometry.dispose();
                    m.material.dispose();
                    objects.splice(i, 1);
                }
            }

            renderer.render(scene, camera);
        }

        animate();
    });
});