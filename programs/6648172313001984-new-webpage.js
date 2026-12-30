<!DOCTYPE html>
<html>
    <head>
        <meta charset="utf-8">
        <title>New webpage</title>
    </head>
    <body>
        <canvas id="view" width="370" height="370"></canvas>
        <script>
            var canvas = document.getElementById('view')
            var gl = canvas.getContext('webgl')
            if(!gl){
                gl = canvas.getContext('experimental-webgl')
            }
            
            var verts = [
                -1, -1, -1,
                 1, -1, -1,
                 1,  1, -1,
                -1,  1, -1,
                -1, -1,  1,
                 1, -1,  1,
                 1,  1,  1,
                -1,  1,  1
            ]
            var indices = [
                0, 1, 2,
                0, 2, 3,
                4, 5, 6,
                4, 6, 7,
                0, 4, 5,
                0, 1, 5,
                1, 5, 6,
                1, 6, 2,
                2, 6, 7,
                2, 7, 3,
                0, 4, 7,
                0, 3, 7,
            ]
            var colors = [
                1, 0, 0,
                1, 1, 0,
                0, 1, 0,
                0, 1, 1,
                0, 0, 1,
                1, 0, 1,
                0, 0, 0,
                1, 1, 1,
            ]
            
            var vert_shader = ""+
            "attribute vec3 position;"+
            "uniform mat4 Pmatrix;"+
            "uniform mat4 Vmatrix;"+
            "uniform mat4 Tmatrix;"+
            "attribute vec3 color;"+
            "varying vec3 vColor;"+
            ""+
            "void main(void){"+
                "gl_Position = vec4(position, 1.) * Pmatrix * Vmatrix * Tmatrix;"+
                "vColor = color;"+
            "}";
            var frag_shader = ""+
            "precision mediump float;"+
            "varying vec3 vColor;"+
            ""+
            "void main(void){"+
                "gl_Frag_Color = vec4(vColor, 1.);"+
            "}";
            
            var vertex_buffer, color_buffer, normal_buffer, index_buffer, vertShader, fragShader, shaderProgram, Pmatrix, Vmatrix, Tmatrix, color, position;
            
            function calculateBuffers(){
                vertex_buffer = gl.createBuffer();
                gl.bindBuffer(gl.ARRAY_BUFFER, vertex_buffer);
                gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
        
                color_buffer = gl.createBuffer();
                gl.bindBuffer(gl.ARRAY_BUFFER, color_buffer);
                gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(colors), gl.STATIC_DRAW);
                
                index_buffer = gl.createBuffer();
                gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, index_buffer);
                gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);
            }
            function calculateShaders(){
                vertShader = gl.createShader(gl.VERTEX_SHADER);
                gl.shaderSource(vertShader, vert_shader);
                gl.compileShader(vertShader);
        
                fragShader = gl.createShader(gl.FRAGMENT_SHADER);
                gl.shaderSource(fragShader, frag_shader);
                gl.compileShader(fragShader);
        
                shaderProgram = gl.createProgram();
                gl.attachShader(shaderProgram, vertShader);
                gl.attachShader(shaderProgram, fragShader);
                gl.linkProgram(shaderProgram);
                
                Pmatrix = gl.getUniformLocation(shaderProgram, "Pmatrix");
                Vmatrix = gl.getUniformLocation(shaderProgram, "Vmatrix");
                Tmatrix = gl.getUniformLocation(shaderProgram, "Tmatrix");
            }
            function setup(){
                gl.bindBuffer(gl.ARRAY_BUFFER, vertex_buffer);
                position = gl.getAttribLocation(shaderProgram, "position");
                gl.vertexAttribPointer(position, 3, gl.FLOAT, false,0,0) ;
        
                gl.enableVertexAttribArray(position);
                gl.bindBuffer(gl.ARRAY_BUFFER, color_buffer);
                color = gl.getAttribLocation(shaderProgram, "color");
                gl.vertexAttribPointer(color, 3, gl.FLOAT, false,0,0)
        
                gl.enableVertexAttribArray(color)
                
                gl.useProgram(shaderProgram)
            }
            function get_projection(angle, a, zMin, zMax) {
                var ang = Math.tan((angle*.5)*Math.PI/180)
                return [
                   0.5/ang, 0 , 0, 0,
                   0, 0.5*a/ang, 0, 0,
                   0, 0, -(zMax+zMin)/(zMax-zMin), -1,
                   0, 0, (-2*zMax*zMin)/(zMax-zMin), 0 
                ]
            }
            var proj = get_projection(40, canvas.width/canvas.height, 1, 100)
            var transform = [
                [1, 0, 0, 0],
                [0, 1, 0, 0],
                [0, 0, 1, 0],
                [0, 0, 0, 1],
            ]
            var view = [
                [1, 0, 0, 0],
                [0, 1, 0, 0],
                [0, 0, 1, 0],
                [0, 0, -6, 1],
            ]
            function rotateZ(m, angle) {
                var c = Math.cos(angle);
                var s = Math.sin(angle);
                var mv0 = m[0], mv4 = m[4], mv8 = m[8];
                m[0] = c*m[0]-s*m[1];
                m[4] = c*m[4]-s*m[5];
                m[8] = c*m[8]-s*m[9];
                m[1]=c*m[1]+s*mv0;
                m[5]=c*m[5]+s*mv4;
                m[9]=c*m[9]+s*mv8;
            }
            function rotateX(m, angle) {
                var c = Math.cos(angle);
                var s = Math.sin(angle);
                var mv1 = m[1], mv5 = m[5], mv9 = m[9];
        
                m[1] = m[1]*c-m[2]*s;
                m[5] = m[5]*c-m[6]*s;
                m[9] = m[9]*c-m[10]*s;
                m[2] = m[2]*c+mv1*s;
                m[6] = m[6]*c+mv5*s;
                m[10] = m[10]*c+mv9*s;
            }
            function rotateY(m, angle) {
                var c = Math.cos(angle);
                var s = Math.sin(angle);
                var mv0 = m[0], mv4 = m[4], mv8 = m[8];
                m[0] = c*m[0]+s*m[2];
                m[4] = c*m[4]+s*m[6];
                m[8] = c*m[8]+s*m[10];
                m[2] = c*m[2]-s*mv0;
                m[6] = c*m[6]-s*mv4;
                m[10] = c*m[10]-s*mv8;
            }
            
            var passed_time = 0;
            
            calculateBuffers()
            calculateShaders()
            setup()
            
            function render(time){
                //alert()
                var count = time-passed_time;
                
                
                
                passed_time = time;
                
                gl.enable(gl.DEPTH_TEST);
                gl.depthFunc(gl.LEQUAL);
                gl.clearColor(0.5, 0.5, 0.5, 0.9);
                gl.clearDepth(1.0);
                gl.viewport(0.0, 0.0, canvas.width, canvas.height);
                gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
                gl.uniformMatrix4fv(Pmatrix, false, proj);
                gl.uniformMatrix4fv(Vmatrix, false, view);
                gl.uniformMatrix4fv(Tmatrix, false, transform);
                gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, index_buffer);
                gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
        
                window.requestAnimationFrame(render);
            }
            
            render(0)
        </script>
    </body>
</html>