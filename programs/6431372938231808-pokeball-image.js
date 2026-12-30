var pim = createGraphics(50, 50, P3D);
var p = createGraphics(200, 200, P3D);

background(156, 156, 156);
pim.background(240, 240, 240, 0);

pim.pushMatrix();
pim.noStroke();
pim.translate(25, 25, 0);
pim.rotateX(-0.2);
pim.rotateY(-0.2);
pim.rotateZ(0);

pim.fill(255, 0, 0);
pim.sphere(20);
pim.translate(0, 1, 0);
pim.fill(255);
pim.sphere(20);
pim.translate(0, -0.5, 0);
pim.fill(0);
pim.sphere(20.1);

pim.translate(0, 0, 20);
pim.fill(176, 176, 176);
pim.sphere(4);
pim.popMatrix();

p.background(200);
p.pushMatrix();

p.translate(100, 0, 0);
p.rotateY(3.3);
p.translate(-80, 0, 0);

p.pushMatrix();
p.fill(155, 163, 95);
p.translate(30, 50, 0);
p.sphere(25);
p.translate(10, 20, 0);
p.sphere(19);
p.translate(13, 20, 0);
p.sphere(18);
p.translate(15, 20, 0);
p.sphere(17);
p.translate(19, 17, 0);
p.sphere(15);
p.translate(18, 10, 0);
p.sphere(14);
p.translate(18, 3, 0);
p.sphere(12);
p.translate(18, 0, 0);
p.sphere(12);
p.popMatrix();
p.pushMatrix();
p.fill(171, 125, 0);
p.translate(20, 60, 10);
p.translate(10, 20, 0);
p.sphere(5);
p.translate(13, 20, 0);
p.sphere(5);
p.translate(15, 20, 0);
p.sphere(5);
p.translate(19, 17, 0);
p.sphere(5);
p.translate(18, 10, 0);
p.sphere(5);
p.popMatrix();
p.pushMatrix();
p.fill(171, 125, 0);
p.translate(20, 60, -10);
p.translate(10, 20, 0);
p.sphere(5);
p.translate(13, 20, 0);
p.sphere(5);
p.translate(15, 20, 0);
p.sphere(5);
p.translate(19, 17, 0);
p.sphere(5);
p.translate(18, 10, 0);
p.sphere(5);
p.popMatrix();
p.popMatrix();


image(pim, 300, 200);
image(p, 100, 100);
