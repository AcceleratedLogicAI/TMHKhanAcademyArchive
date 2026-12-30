<!DOCTYPE html>
<!-- @MineKhan version Alpha 0.7.1

	NOTE:
The "Save" button saves your world to your local browser. Nobody else can see it. However, if you're on a public or shared computer, that save may be deleted unexpectedly. So it's a good idea to keep a safe copy of your save string somewhere where it won't be deleted.

To share your save with other people, copy your world string into the "loadString" variable on line 189.

	Controls:

 * Right-click (or ctrl + left-click): place block
 * Left-click: Remove block
 * Middle-click: Pick block
 * Q: Sprint
 * Shift: Sneak
 * W: Walk forward
 * S: Walk backward
 * A: Walk left
 * D: Walk right
 * E: Open inventory
 * B: Toggle super Breaker
 * Z: Zoom
 * L: Toggle Spectator mode
 * Enter: Toggle slab/stair mode
 * Arrow Keys: look around
 * P or Esc: pause/unpause
 * 1-9 navigate hotbar
 * Spacebar: jump
 * Double jump: toggle flight
 * Shift (flying): fly down
 * Space (flying): fly up
 * T: Reload textures
 * ; (semicolon): Release the pointer without pausing (for screenshots)

	Notes and accreditation:
 * This program (MineKhan) was made by Willard (me). The original is https://www.khanacademy.org/cs/mc/5647155001376768 (just adding this so that spin-offs have it)
 * Zushah helped me with some of the menus in the 0.6 update via GitHub. https://www.khanacademy.org/profile/zushah77
 * Element118 helped speed up the process of adding new textures significantly. https://www.khanacademy.org/profile/element118
 * Danielkshin made the current main menu background. https://www.khanacademy.org/profile/danielkshin

 * This program originated as a spin-off of ScusCraft by ScusX.
 * It's 99% different code at this point, but I still never would have made it this far without his code for reference.
 * ScusCraft can be found here: https://www.khanacademy.org/computer-programming/scuscraft-3d/5145400332058624
 * My original spin-off can be found here: https://www.khanacademy.org/computer-programming/high-performance-minecraft/5330738124357632
 * While porting the code from PJS to a webpage, I copied the PJS source code for a few of their helper functions from here: https://raw.githubusercontent.com/Khan/processing-js/master/processing.js
 * The textures are 100% copied from real Minecraft, and are the property of Mojang and Microsoft with whom I have no association.
 * The real Minecraft game can be bought and downloaded at https://www.minecraft.net/en-us/


 * Chunks are kept in memory until you restart. So don't explore too far or memory usage will grow until it crashes unrecoverably.


	To-Do:
 * A lot. Check out the GitHub repo if you'd like to collaborate on this. Must use Discord.
 * https://github.com/Willard21/MineKhan


	How it works:

The graphics in this project are done using WebGL, which is a web implementation of OpenGL ES 2.
It allows us to write shader programs that run right on the GPU, which means it can run as fast as any C++ game.
The infamous P3D mode in Processing.js uses WebGL behind the scenes, but it does it so inefficiently that it might as well not even being using the GPU.

To properly utilize WebGL like this program does, you need to make efficient use of Vertext Buffer Objects (VBOs).
A VBO is an array that contains a whole bunch of vertices. Since WebGL can only render triangles and lines, these vertices are stored in multiples of 3.
A vertex doesn't only include its world coordinates, though. It also includes its texture coordinates, and any other data you want the shaders to manipulate.
In my case, every vertex has an X, Y, Z, textureX, textureY, and shadowIntensity. So 6 values for every block vertex in the world.

A program can only draw 1 VBO per draw call. Since the texture data is attached to the vertex data, you can't switch textures between vertices.
That means you either have to make seperate draw calls for each texture, or only use 1 texture. I do the latter.
I make a single 256x256 pixel texture, and store each of the 16x16 block textures in a section of that big texture, and store the coordinates to it. This is informally called a "texture atlas".
Then when I'm preparing my VBO, I send the texture coordinates along with the block coordinates so the shader knows how to map the 256x256 pixel texture onto the 16x16 pixel block face.

I do this once for each chunk in the world, and store those VBOs so I can draw them every frame. If a block is edited in a chunk, then that VBO is replaced.
Drawing a chunk after the VBO has been created is as simple as binding the buffer and calling "gl.drawArrays" once per chunk. The GPU takes care of the rest.

I also use what's called Vertex Array Objects (VAOs) to re-use shared vertices. Since the GPU expects triangles, and I want to draw squares, I need to draw 2 triangles (6 vertices) per square.
That means 2 of them are being re-used. The VAO lets me tell the GPU to use the cached vertex data instead of looking for a new one, which offers a small inprovement to GPU performance.
This isn't entirely necessary, but it's considered best practice. Some OpenGL ES implementations require it, but WebGL 1 does not. I think WebGL 2 does, but that's not as well supported.
-->

<html>
	<head>
		<meta charset="utf-8">
		<title>Over a year of building later..........to be continued</title>
		<link id="vtfont" href="https://fonts.googleapis.com/css2?family=VT323&display=swap" rel="stylesheet">
		<link rel="shortcut icon" type="image/ico" href="https://willard21.github.io/MineKhan/favicon.ico">
	</head>
	<style>
		body {
			overflow: hidden; /* Hide scrollbars */
		}
		.world-select {
			width: 99vw;
			min-width: 300px;
			height: calc(100vh - 220px);
			position: absolute;
			bottom: 120px;
			overflow-y: auto;
			background-color: RGBA(0, 0, 0, 0.6);
			justify-content: center;
			margin: 0 auto;
		}
		.world {
			width: 250px;
			height: auto;
			border: 1px solid black;
			font-size: 18px;
			font-family: 'Courier New', Courier, monospace;
			color: rgb(180, 180, 180);
			margin: 0 auto;
			margin-top: 15px;
			padding: 5px;
			cursor: pointer;
		}
		strong {
			color: white;
		}
		.selected {
			border: 3px solid white;
			padding: 3px;
		}
		input[type=text] {
			background-color: black;
			caret-color: white;
			border: 2px solid gray;
			color: white;
			font-size: 24px;
			padding-left: 12px;
		}
		input[type=text]:focus {
			border: 2px solid lightgray;
		}
		#boxcentertop {
			z-index: 1;
			width: 80vw;
			max-width: 400px;
			height: 50px;
			position: relative;
			top: 30px;
			display: block;
			margin: 0 auto;
		}
		.hidden {
			display: none !important;
		}
		#onhover {
			background-color: rgba(0, 0, 0, 0.9);
			color: rgb(200, 200, 200);
			font-family: 'Courier New', Courier, monospace;
			word-wrap: normal;
			width: auto;
			max-width: 400px;
			position: absolute;
			z-index: 1;
			padding: 10px;
			cursor: default;
		}
		#quota {
			display: block;
			position: absolute;
			width: 99vw;
			margin: 0 auto;
			bottom: 110px;
			z-index: 1;
			background-color: RGBA(0, 0, 0, 0.6);
			justify-content: center;
			text-align: center;
			color: white;
		}
	</style>
	<body>
	<canvas id="overlay" tabindex="0" width="600" height="600" style="position: absolute; top: 0px; left: 0px"></canvas>
	<input type="text" id="savebox" class="hidden" spellcheck="false" style="position: absolute; top: 10px; left: 10px; z-index: 1;">
	<input type="text" id="boxcentertop" class="hidden" spellcheck="false">
	<div id="quota" class="hidden"></div>
	<div id="onhover" class="hidden"></div>
	<p id="savedirections" class="hidden" style="position: absolute; top: 40px; left: 10px; z-index: 1; background-color: rgba(255, 255, 255, 0.3);">
		To save your world, copy/paste the saveString<br>
		from this box into the code on line 189.<br>
		var loadString = "Your Code Here";<br>
		Then save the program as a Spin-off.
	</p>
	<div class="world-select hidden" id="worlds"></div>
	<p id="message" class="hidden" style="position: absolute; top: 10px; right: 10px; z-index: 1; text-align: right; background-color: rgba(255, 255, 255, 0.3);"></p>
	<script>
		// Code edits will erase the world.
		// Place save code here to load your world. Make extra sure you got it copied so you don't paste in the wrong thing and delete your world on accident lol
		var loadString = "PRO;52umfj;-e,c,-2w,-1j,af,3;Alpha 0.7.1;0,1,2,3,4,5,7,8,9,a,b,d,e,f,g,h,i,j,k,l,m,n,o,r,s,w,y,z,12,13,14,17,1a,1b,1c,1i,1j,1k,1l,1m,1n,1o,1p,1q,1r,1s,1t,1u,1v,1w,1x,1y,1z,20,21,22,23,24,25,26,27,28,2a,2b,2c,2e,2g,2i,7d,7e,7f,7h,7p,7q,7r,7s,7w,82,86,88,8e,8k,8n,8r,8v,8y,91,98,99,9k,e9,eb,ec,eh,ej,el,ev,f6,fa,fi,fs,ft,fv,fw,gd,gi,go,zv,zx,106,107,108,10d,10g,10i,10m,112,114,117,118,11b,11h,11n,11p,16x,171,17a,17b,17c,17h,17k,17m,17q,17y,188,18b,18c,18t,192,1z5,1z8,1zc,1zd,1ze,1zf,1zh,1zq,1zr,202,206,20e,20o,20r,20s,212,219,21e,21k,2rl,2rm,2rt,2ru,2rx,2s7,2s8,2sg,2si,2sm,2su,2t4,2t5,2t7,2t8,2tc,2tp,3k1,3k2,3k3,3k4,3kb,3kl,3km,3kn,3ko,3ky,3l2,3l4,3la,3lk,3ln,3lo,3lu,3lz,3ma,3mg,4ch,4ci,4cj,4ct,4d3,4d4,4d9,4dc,4de,4di,4dq,4e0,4e4,4e8,4ec,54x,54y,550,554,555,556,557,559,55i,55j,55k,55u,55y,566,56j,56k,56v,571,57c,5xe,5xl,5xp,5xz,5y0,5y8,5ya,5ye,5ym,5yw,5yz,5z0,5zb;0,0,0,3ioe,3ivj,3j2i,3j2m,3j9j,3j9k,3j9l,3j9n,3j9q,3jgl,3jgm,3jgn,3jgp,3jgr,3jgs,3jgt,3jgu,3jgv,3jnq,3jnr,3jns,3jnu,3jnx,7kf,3jof,3jov,3jpb,3jpr,3jq7,3jqn,3jr3,3jrj,3jrz,3jsf,3jsv,3juv,3juw,7rd,3juy,3juz,3jv0,3jv1,3jv2,3jvd,3jvt,3jw9,3jwp,3jx5,3jxl,3jy1,3jyh,3jyx,3jzd,3jzt,3k1y,3k20,3k21,3k22,3k23,3k27,3k90,3k91,3k93,3k95,3k98,3k99,3k9a,3kg8,3kga,3kgb,3kgc,3kge,20jx,20jz;0,1,0,3jm7,3jmn,3jn3,3jnj,3jnz,3jof,3jov,3jpb,3jpr,3jq7,3jqn,3jr3,3jrj,3jrz,3jsf,3jsv,3jt5,3jtl,3ju1,3juh,3jux,3jvd,3jvt,3jw9,3jwp,3jx5,3jxl,3jy1,3jyh,3jyx,3jzd,3jzt;0,2,0,3jm7,3jmn,3jn3,3jnj,3jnz,3jof,3jov,3jpb,3jpr,3jq7,3jqn,3jr3,3jrj,3jrz,3jsf,3jsv,3jt5,3jtl,3ju1,3juh,3jux,3jvd,3jvt,3jw9,3jwp,3jx5,3jxl,3jy1,3jyh,3jyx,3jzd,3jzt;0,3,0,6ge,6gp,6gq,6gr,6gs,6gt,6gu,6h5,6h6,6h7,6h8,6h9,6ha,6hb,6hk,6hl,1bks,1bkt,9ni,9nj,6hz,1bl7,6ie,9ob,6n1,6n3,6nf,6ng,6nh,6ni,6nj,6nu,6nv,6nw,6nx,6ny,6nz,6o9,9u4,9u5,9u6,9u7,6on,6oo,9uh,9uk,1brx,6p3,9uw,9ux,9uz,1bsc,6ph,6pi,9vb,9vc,9vd,9ve,6t9,6tp,6u5,6u6,6u7,6uj,6uk,6ul,6um,6un,6ux,6uy,6uz,a0s,a0t,a0u,a0v,6vd,a16,a17,a18,6vr,6vs,a1m,a1n,a1o,6w7,a22,a23,a24,6wl,6wm,a2i,a2j,a2k,70t,70v,717,718,719,71a,71b,71n,71o,71p,a7i,a7j,722,a7v,a7w,a7x,a7y,a7z,72g,72h,a8b,a8c,72w,a8r,a8s,73b,a97,73q,a9n,77h,77w,77x,77y,77z,78b,78c,78d,ae6,ae7,78r,aek,ael,aem,795,796,aez,af0,af1,79k,79l,afe,aff,afg,afh,7a0,afv,afw,7af,agb,7as,7at,7au,agr,7dq,7dr,7e6,7em,7en,7f0,7f1,3jim,3jin,7ff,7fg,3jj1,3jj2,3jj3,7fu,7fv,alo,alp,3jji,7ga,am3,am4,3jjy,7gp,amj,amk,3jke,7h4,amz,3jku,7hj,anf,3jla,7hy,anv,3jlq,3jm7,3jmn,3jn3,3jnj,3jnz,3jof,7l9,7la,3jov,7lq,7lr,7m5,7m6,3jpr,7mk,3jq5,3jq6,3jq7,7my,7mz,ass,ast,7nc,7nd,7ne,at7,7ns,7nt,atn,7o8,au3,7om,7on,auj,auk,7oz,7p2,auz,av0,3jt5,3jtl,3ju1,3juh,3jux,3jvd,3jvt,7se,3jw9,7su,7sv,3jwp,7t9,7ta,az3,3jx5,7to,azh,3jxa,3jxb,3jxl,7u3,azw,azx,azy,azz,7ug,3jy1,7ui,b0b,b0c,7uv,7uw,7ux,b0r,b0s,7vb,7vc,3jyx,b17,b18,7vr,3jzd,b1n,b1o,7w6,3jzt,b23,b24,80d,80e,80f,80r,80s,b6l,b6m,b6n,817,b70,b71,b72,b73,81l,81m,b7f,b7g,b7h,b7i,b7j,821,b7v,b7w,b7x,b7y,1mmn,82g,b8b,b8c,b8d,b8e,b8f,82v,b8r,b8s,b8t,b8u,b8v,83a,b97,b98,b99,87w,87x,87y,87z,88a,88b,be4,be5,be6,be7,88n,88o,88p,88q,bej,bek,bel,bem,ben,895,bez,bf0,bf1,bf2,bf3,89k,bff,bfg,bfh,bfi,bfj,89z,bfv,bfw,bfx,bfy,bfz,8ae,bgb,bgc,bgd,bge,bgf,8f0,8f1,8ff,8fg,8fh,8fi,8fj,8ft,8fu,8g9,8gn,8go,8h3,8hg,8hh,8hi,8mm,8my,8mz,8n0,8n1,8n2,8n3,8nd,8nq,8ns,8o6,8o7,8ol,8om,8u3,8u6,8ug,8uh,8ui,8uj,8uk,8ul,8um,8un,8uw,8vb,8vq,91n,920,921,922,923,924,925,926,927,92f,92s,92u,98r,995,996,997,999,99j,99k,99l,99m,99n,99o,99p,99q,99r,99y,9go,9gp,9gq,9gv,9h2,9h3,9h4,9h5,9h6,9h7,9h8,9h9,9ha,9hb;0,4,0,6bo,6bp,9hj,9hk,9hl,9hm,6c4,9hx,9hy,6cj,189x,6cy,18ad,9iz,9j0,9j1,9j2,9j3,6dd,6de,9j7,9j8,9je,6dn,6do,6dp,6dq,6dr,6ds,6dt,9jm,9jv,3iho,3ihp,3ihq,3ihr,6e8,9k1,9ka,fvv,9kg,9kk,9kl,9km,9kn,9ko,9kp,396,9kz,39g,5pj9,sjq,39j,39k,39l,9le,39v,9ls,9lt,3aa,6gg,6gh,iytc,2jsx,2taf,6ip,6iq,6ir,6is,6it,9on,9oo,9op,9oq,6j7,6j8,9p1,9p2,9p3,9p4,9p5,6jn,9ph,9pl,6k1,6k2,18hh,9q3,9q4,9q5,9q6,9q7,6kg,6kh,6ki,9qb,9qc,9qi,6kr,6ks,6kt,6ku,9qn,6kw,6kx,9qq,9qz,3ios,3iot,3iou,3iov,6lc,9r5,9re,g2z,9rk,9ro,9rp,9rq,9rr,9rs,9rt,3ga,9s3,3gk,sqt,pl2,6mf,3go,3gp,9si,3gz,2dnb,9sw,9sx,3he,2dnr,pm8,3ht,2do7,2thi,2don,2thk,2thz,6pw,6px,9vs,9vt,9vu,6qc,9w8,9w9,6qr,9wm,9wn,9wo,9wp,6r6,9x1,9x4,9x5,9x6,9x7,9x8,9x9,9xa,9xb,6rl,6rm,9xf,9xg,9xh,18p5,18p6,6rv,6rw,6rx,6ry,6rz,6s0,6s1,9xu,18pn,3ivw,3ivx,3ivy,3ivz,6sg,9y9,9yi,ga3,9yo,9ys,9yt,9yu,9yv,9yw,9yx,3ne,9z7,3no,ps5,5pxi,3nr,3ns,3nt,9zm,3o3,a00,a01,3oi,ptc,sz5,2ton,6x1,a2y,a2z,6xg,1f6i,1f6j,6xv,1f6y,1f6z,6ya,a46,a47,a48,a4b,a4c,a4d,a4e,a4f,6yo,6yp,6yq,1f7n,1f7o,a4l,18w9,6yy,3t7,6z0,6z1,6z2,6z3,6z4,6z5,a4y,1f83,18wp,18wq,3j30,3j31,3j32,3j33,6zk,a5d,a5l,gh6,gh7,a5s,a5w,a5x,a5y,a5z,a60,3uh,3ui,a6b,3us,t51,t52,3uv,3uw,a6q,3v7,a74,a75,3vm,5ju8,3w1,745,aa3,74k,aaj,74x,74y,74z,aaz,ab2,75c,75d,75e,aba,abf,abg,abh,abi,abj,75s,75t,75u,1fer,1fes,abp,abq,abr,abs,761,762,763,764,765,766,767,768,769,ac2,ac8,gnt,adsq,3ja3,3ja4,3ja5,3ja6,3ja7,76o,ach,aco,q5l,kqqy,a4bv,a4bw,a4bx,kqr2,eoof,acw,ad0,ad1,ad2,ad3,tbs,cku1,adf,q6c,tc5,q6e,tc7,5zt4,adu,tcj,ckus,ae8,ae9,q76,ckv7,tdc,q7l,ckvm,7b5,7b9,ah7,3jf2,7bl,7bo,ahn,3jfi,7c0,7c1,7c3,ai3,ai5,3jfy,ai7,7cg,7ch,7ci,aij,aik,ail,3jge,ain,7cw,7cx,7cy,air,ais,ait,aiu,aiv,7d4,47d,7d6,7d7,7d8,7d9,7da,7db,7dc,7dd,aj6,ajc,3jh6,3jh7,3jh8,3jh9,3jha,3jhb,7ds,ajl,ajs,qcp,hxt6,a4iz,a4j0,a4j1,hxta,eovj,ak0,ak4,ak5,ak6,ak7,e5x4,5zzt,g9rz,akj,qdg,qdh,tja,cl1j,aky,qdv,636c,alc,ald,tk2,600z,qeo,tkh,601e,7ib,7id,aob,aoc,7ir,7is,aor,7j6,7j7,ap7,apa,7jm,apn,apo,app,apq,apr,7k1,7k2,apv,apw,apx,apy,apz,7k8,4eh,7ka,7kb,7kc,7kd,7ke,7kf,7kg,7kh,aqa,aqg,3joa,3job,3joc,3jod,3joe,3jof,7kw,aqp,aqw,h2h,ar4,ar8,ar9,ara,arb,4fs,hy0v,1cow,arn,4g4,4g5,4g6,4g7,1si5,as2,4gj,fxct,asg,ash,4gy,4hc,4hd,7ph,3jt5,avf,avg,7pw,3jtl,avv,avw,7qb,3ju1,awb,7qo,7qp,7qq,3juh,awr,aws,awt,awu,awv,7r4,7r5,7r6,awz,ax0,ax1,ax2,ax3,7rc,4ll,7re,7rf,7rg,7rh,7ri,7rj,7rk,7rl,axe,1j6g,3jve,3jvf,3jvg,3jvh,3jvi,3jvj,7s0,axt,1j6w,h9l,2hyj,jj3g,jj3h,jj3i,ep9r,ay8,ayc,ayd,aye,ayf,4mw,1cw0,ayr,4n8,4n9,4na,4nb,1sp9,1cwg,az6,4nn,1spp,1cww,azl,4o2,fxkd,4og,4oh,2uns,2unt,2unu,7wl,b2j,b2k,b2l,7x0,b2z,b30,7xe,7xf,b3f,b3g,7xu,b3v,b3w,b3x,b3y,b3z,7y9,7ya,b43,b44,b45,b46,b47,7yg,4sp,7yi,7yj,7yk,7yl,7ym,7yn,7yo,7yp,b4i,1jdk,3k2i,2i57,2i58,2i59,3k2m,3k2n,7z4,b4x,b53,b54,hgp,2i5n,2i5p,6w6m,a54f,b5c,b5g,b5h,b5i,4tz,4u0,2i65,b5s,b5v,4uc,4ud,4ue,2i6l,b68,b6a,4ur,2i71,b6o,b6p,4v6,1sx9,4vk,4vl,2uuv,2uuw,2uux,2uuy,2uuz,2uvd,83p,b9n,b9o,b9p,b9q,b9r,843,844,ba3,ba4,ba5,ba6,ba7,84j,baj,bak,bal,bam,ban,84x,84y,baz,bb0,bb1,bb2,bb3,85d,85e,bb7,bb8,bb9,bba,85j,4zs,85l,85m,85n,85o,85p,85q,85r,85s,85t,bbm,bbr,3k9l,3k9m,3k9n,3k9o,3k9p,3k9q,3k9r,50g,bc1,bc2,bc6,bc7,hns,hnt,2icr,gajw,gajx,gajy,epnz,bch,bcj,bck,bcl,512,513,2f7d,bcx,bcz,51g,51h,2f7t,1t3h,bdd,bde,51v,2f89,1t3x,bdt,52a,2f8p,j6wd,52o,52p,2v1z,2v20,2v21,2v22,2v23,2v2g,2v2h,2v2i,2v2x,6tbk,8as,8at,8b8,8bn,8c2,8ch,8ci,1743,bic,bid,8cm,8cn,56w,8cp,8cq,8cr,8cs,8ct,8cu,8cv,8cw,575,174i,biu,3kgn,3kgp,3kgq,3kgr,3kgs,3kgt,3kgu,3kgv,57k,174y,bja,huv,huw,bjm,bjn,bjo,bjp,586,bk2,bk3,58k,58l,1tal,bki,58z,j731,bkx,59e,8fk,59t,2v93,2v94,2v95,2v96,2v97,2fgg,2v9l,2fgw,2fhc,6tio,6tip,8hw,8hx,8ic,8ir,8is,8j6,8jl,8jm,17b7,bpg,bph,8jq,5dz,8js,8jt,8ju,8jv,8jw,8jx,8jy,8jz,8k0,8k1,17bm,bpy,3kns,3knt,3knu,3knv,3knw,3knx,3kny,3knz,5eo,5ep,17c2,bqe,i1z,bqq,bqr,bqs,bqt,5fa,br6,br7,5fo,5fp,brl,brm,5g3,bs1,5gi,8mo,5gx,2vg8,2vg9,2vga,2fnk,ogg,2fog,d240,6tpt,6tpu,8p1,8pg,8pv,8q8,8qa,8qo,8qp,8qq,17ib,bwk,bwl,8qu,5l3,8qw,8qx,8qy,8qz,8r0,8r1,8r2,8r3,8r4,8r5,17iq,bx2,3kuw,3kux,3kuy,3kuz,3kv0,3kv1,3kv2,3kv3,8rk,8rl,bxe,bxi,i93,8s0,8s1,bxu,bxv,bxw,bxx,5me,8sg,8sh,bya,5ms,5mt,8sw,8sx,byq,5n7,8tc,8td,5nm,8ts,5o1,2fuo,onk,2fvk,d2b4,6twx,6twy,8w4,8w5,8wk,8wz,8xe,8xt,c3m,c3n,c3o,c3p,8xy,8xz,8y0,8y1,8y2,8y3,8y4,8y5,8y6,8y7,8y8,5sh,1e1i,ifr,ifs,3l21,3l22,3l23,3l24,3l25,3l26,3l27,5sw,c4m,ig7,ig8,c50,c51,5ti,c5f,5tw,5tx,c5u,5ub,5uq,90w,5v5,2g1s,ouo,2g2o,d2i8,6u41,6u42,938,939,93n,93o,942,943,94i,94w,94x,caq,car,cas,951,5za,5zb,954,955,956,957,958,959,95a,95b,95c,5zl,1e8l,imw,3l95,3l96,3l97,3l98,3l99,3l9a,3l9b,600,1e91,inc,cc4,cc5,60m,60n,ccj,610,611,ccy,61f,61u,hwh7,hwh8,hwh9,hwha,hwhb,980,629,jhdn,jhdo,jhdp,jhdq,jhdr,2g8w,2g9c,2g9s,6ub4,6ub5,9ad,9as,9b7,9bm,9c1,chu,chv,9c4,66d,66e,66f,9c8,9c9,9ca,9cb,9cc,9cd,9ce,9cf,9cg,66p,cic,iu0,3lg9,3lga,3lgb,3lgc,3lgd,3lge,3lgf,674,cis,iug,cj8,67r,2d88,2d89,enp6,cjn,cjo,685,686,8lmw,2d8p,2d8q,enpn,ck2,68j,68k,8lnd,2d96,2d97,enq4,a3dp,a3dq,a3dr,68y,8lnu,sdn,sdo,vjh,sdq,vjj,69c,69d,6ui8;0,5,0,a29s,emtc,a2gx,en0g,a2o1,d24w,en7k,a2v5,a328;0,0,1,1xjk,h,1xjm,1xjn,1xjo,1xjp,1xjq,1xjr,1xjs,1xjt,1xju,1xjv,1xjw,1xjx,1xjy,1xjz,1xk0,x,1xk2,1xk3,1xk4,1xk5,1xk6,1xk7,1xk8,1xk9,1xka,1xkb,1xkc,1xkd,1xke,1xkf,1xkh,6dl,6dm,1o49,1o4a,1o4r,1o4s,1o4t,3c6m,3c6n,1o59,1o5q,1o5r,1xqo,7l,1xqq,1xr4,81,1xr6,1xrl,6kq,6kr,1obe,1obf,1obw,1obx,3cdr,1oce,1ocf,1xxs,ep,1xxu,1xy8,f5,1xya,1xyp,3iv6,6rv,6rw,1oij,1oik,1oj1,1oj2,3ckv,3clb,1y4w,lt,1y4y,1y5c,m9,1y5e,1y5t,3j28,3j29,6z0,6z1,1opo,1opp,3cry,3crz,3csf,1yc0,sx,1yc2,1ycg,td,1yci,1ycx,3j9c,3j9f,3cy4,765,766,3cyl,3cym,3cz3,1yj4,101,1yj6,1yjk,10h,1yjm,1yk1,3jgh,3jgi,3d58,3d59,7da,7db,1p3y,1p3z,3d67,1yq8,175,1yqa,1yqo,17l,1yqq,1yr5,3jnm,3jnn,3jno,7kd,7ke,7kf,3dct,3dcu,3dcv,1yxc,1e9,1yxe,1yxs,1ep,1yxu,1yy9,3jup,3jut,7ri,3djy,1z4g,1ld,1z4i,1z4w,1lt,1z4y,1m8,1z5d,3k1s,3k1v,1zbk,1sh,1zbm,1zc0,1sx,1zc2,1zch,3k8y,3k8z,3k90,1zio,1zl,1ziq,1zj4,201,1zj6,1zjl,3kg0,1zps,26p,1zpu,1zq8,275,1zqa,1zqp,1zww,2dt,1zwy,1zxc,2e9,1zxe,1zxt,2040,2kx,2042,204g,2ld,204i,204x,20b4,2s1,20b6,20bk,2sh,20bm,20c1,20i8,2z5,20ia,20io,2zl,20iq,20j5,20jk;0,3,1,6gh,6gw,6gx,6gy,6gz,6h0,6h1,9n4,9n5,9n6,9n7,9n8,6hi,9nl,9nm,9nn,9no,6hz,6i0,9o1,9o2,9o3,9o4,6ig,6n5,6n6,6nk,6nl,6nm,6nn,6no,9ts,9tt,9tu,9tv,9tw,6o5,9ub,9uc,6om,9ur,9us,6p3,9v7,9v8,6pk,6tt,6u8,6u9,6ua,6ub,a0g,a0h,a0i,a0j,6us,6ut,a0z,a10,6v9,6va,6vb,a1f,a1g,6vq,6vs,a1w,6w7,6w8,6w9,a2c,6wo,6wt,70g,70w,70x,70y,a74,a75,a76,71f,a7l,a7m,a7n,71w,a83,72d,a8j,72u,72v,a8z,73b,73c,a9f,73s,774,77k,77l,77m,ads,adt,782,ae9,aea,78j,aep,aeq,aer,790,791,af7,79h,79i,1ioj,79y,79z,ag3,7af,7ah,agj,7aw,7ax,7ds,7e8,3ji8,7ep,7eq,7et,3jio,akx,7f6,7f9,ald,ale,7fn,7fp,7fq,alu,alv,7g4,7g5,7g6,amb,7gl,7gm,1ivn,7h2,1iw3,7hj,ann,7i0,7lc,7ld,3jpc,7lt,7lu,3jps,as1,7ma,ash,asi,7mr,asz,7n8,atf,7np,atv,7o6,7o7,aub,7on,aur,7p4,7p5,7sg,3jwg,7sx,7sz,3jww,az5,7te,7tf,azk,azl,azm,7tv,7tw,b03,7uc,b0j,7ut,7uu,b0z,7va,b1f,7vr,b1v,7w8,7w9,800,801,b68,b69,80i,80k,b6o,b6p,b6q,80z,810,b74,b75,b76,b77,81g,81h,1mm8,b7l,b7m,b7n,81x,81y,1mmo,1mmp,b82,b83,82e,b8g,b8h,b8i,b8j,82v,82w,b8w,b8x,b8y,b8z,83c,87k,87l,87m,87n,87o,bds,bdt,bdu,883,be8,be9,bea,88k,beo,bep,beq,ber,891,bf4,bf5,bf6,bf7,89i,89j,bfk,bfl,bfm,bfn,89z,bg0,bg1,bg2,bg3,8ag,8eo,8f4,8f5,8f6,8f7,8fo,8fp,8g5,8gm,8h3,8hk,8hl,8ls,8lv,8ma,8mb,8mo,8mp,8mq,8mr,8ms,8n9,8nq,8o7,8oo,8op,8tv,8u8,8u9,8ua,8ub,8uc,8ud,8uu,8uw,8vb,8vc,8vs,90z,91c,91f,91g,91s,91t,91u,91v,91w,91x,91y,91z,92f,92w,98g,98x,98y,98z,991,99c,99d,99e,99f,99g,99h,99i,99j,9a0,9a1,9gh,9gk,9gw,9gx,9gy,9gz,9h0,9h1,9h2,9h3,9h4;0,4,1,9hd,9he,9hf,9hg,6bt,6bu,9ht,9hu,9hv,9hw,6ca,9i9,9ia,9ib,9ic,6cr,6ct,9io,9ip,9iq,9ir,9is,6d8,6d9,6dc,6dd,6de,6df,6dg,6dh,6di,37r,37s,37t,37u,37v,37w,37x,3ihc,3ihd,3ihe,3ihf,3ihg,3ihh,3ihi,6e6,6e7,fvq,6em,6en,393,394,6f2,6f3,39l,39m,39n,39o,39p,6fi,6fj,2aam,2aan,2ab2,2ab3,2abi,2abj,2tag,2tah,2tai,2taj,2tak,6rim,g5ov,6rj2,6rj3,9oj,9ok,6ix,6iy,9oz,9p0,6je,6jg,9pe,9pf,9pg,6jv,6jw,9ps,9pt,9pu,9pv,9pw,6kc,6kd,6ke,6kg,6kh,6ki,6kj,6kk,3et,3eu,3ev,3ew,3ex,3ey,3ez,3f0,3f1,6ku,3iog,3ioh,3ioi,3ioj,3iok,6la,6lb,g2t,g2u,6lq,6lr,3g7,6m6,6m7,3go,3gp,3gq,3gr,3gs,3gt,6mm,6mn,2ahq,2dnj,mge,2dnz,mgu,2thk,2thl,2thm,2thn,2tho,8ixa,2aj3,2ti1,2ti2,2ti3,6rq6,6rq7,9vo,6q1,6q5,9w4,6qi,6qk,6ql,9wj,9wk,6qz,6r0,6r1,9ww,9wx,9wy,9wz,9x0,6rg,6rh,6ri,6rk,6rl,6rm,6rn,6ro,3lx,3ly,3lz,3m0,3m1,3m2,3m3,3m4,3m5,6ry,3ivk,3ivl,3ivm,3ivn,3ivo,6se,g9x,6su,6sv,3na,3nb,6ta,6tb,3ns,3nt,6tm,psb,psc,sy5,3ny,3nz,2dui,2duy,2dve,mny,2too,2top,2dvu,2tor,2tos,8j4e,2aq7,2tp5,2tp6,2tp7,6rxa,8j4v,2tpm,a2r,6x5,6x6,a37,6xm,6xn,a3n,6y3,a40,a41,a42,a43,6yk,6yl,3su,6yo,6yp,6yq,6yr,6ys,6yt,3t2,3t3,3t4,3t5,3t6,3t7,3t8,3t9,3j2o,3j2p,3j2q,3j2r,3j2s,3j2t,6zi,6zj,gh1,gh2,6zy,6zz,3uf,3ug,70e,70f,3ux,3uy,pzf,t58,pzh,70u,70v,2avy,2e1r,mum,2e27,mv2,2tvs,2tvt,2tvu,2tvv,2tvw,8jbi,2axb,2tw9,2twa,2twb,6s4e,8jbz,a9v,749,aab,74q,aar,757,ab4,ab5,ab6,ab7,75o,75s,75t,75u,75v,75w,75x,406,407,408,409,40a,40b,40c,40d,766,3j9s,3j9t,3j9u,3j9v,3j9w,3j9x,76m,go6,go7,772,773,41k,41l,77i,77j,422,tcb,q6k,tcd,426,427,n26,2u2w,2u2x,2u2y,2u2z,2u30,8jim,2b4f,6sbi,8jj3,agz,7bd,ahf,7bu,7bv,7bw,ahv,7cb,7cc,ai8,ai9,aia,aib,7cs,7ct,7cw,7cx,7cy,7cz,7d0,7d1,7d2,7d3,47c,47d,47e,47f,47g,47h,7da,7db,3jgw,3jgx,3jgy,3jgz,3jh0,3jh1,3jh2,3jh3,7dq,7dr,qco,7e6,7e7,5qih,7ei,7em,7en,qdm,tjf,qdo,qdp,7f2,7f3,2ba6,2efz,n8u,2egf,n9a,8jpq,2bbj,6sim,6sin,ao3,7ih,7ii,aoj,7iy,7iz,aoz,7jf,apc,apd,ape,apf,7jw,7jx,7k0,7k1,7k2,7k3,7k4,7k5,7k6,7k7,7k8,7k9,4ei,4ej,4ek,4el,3jo0,3jo1,3jo2,3jo3,3jo4,3jo5,3jo6,3jo7,5kd4,5kd5,7ku,5kdk,h2h,7la,7lb,qk9,7lm,7lq,7lr,tqi,qkr,tqk,qkt,7m6,7m7,2bha,2bhb,2bhq,2bhr,2bi6,2bi7,6spa,jftb,6spq,6spr,av7,7pl,7pm,avn,7q2,aw3,7qj,awg,awh,awi,awj,7r0,7r4,7r5,7r6,7r7,7r8,7r9,7ra,7rb,7rc,4ll,4lm,4ln,4lo,4lp,7ri,3jv4,3jv5,3jv6,3jv7,3jv8,3jv9,3jva,3jvb,3jvc,7ry,7rz,h9l,7se,7sf,4my,7su,7sv,5kln,txo,5qx9,4ni,4nj,b29,b2a,b2b,7wp,7wq,7wr,b2q,b2r,7x6,b36,b37,7xn,7xo,7xp,b3k,b3l,b3m,b3n,7y4,7y8,7y9,7ya,7yb,7yc,7yd,7ye,7yf,7yg,4sp,4sq,4sr,4ss,4st,3k28,3k29,3k2a,3k2b,3k2c,3k2d,3k2e,3k2f,3k2g,7z2,hgp,7zi,7zj,4u2,7zy,7zz,u4r,qz0,4ul,4um,4un,2uuw,2uux,2uuy,2uvd,b9c,b9d,b9e,b9f,83t,b9s,b9t,b9u,b9v,84a,84b,ba8,ba9,baa,bab,84r,bao,bap,baq,bar,858,859,85c,85d,85e,85f,85g,85h,85i,85j,85k,4zt,4zu,4zv,4zw,4zx,85q,3k9c,3k9d,3k9e,3k9f,3k9g,3k9h,3k9i,3k9j,3k9k,866,867,hnt,86m,86n,2f7d,516,872,873,2f7t,ubv,ubw,51p,51q,51r,2f89,2f8p,2v20,2v21,2v22,2v2g,2v2h,2v2i,2v2x,8ax,8ay,8be,8bf,8bv,8bw,8bx,8cc,8cd,8cg,8ch,8ci,8cj,8ck,8cl,8cm,8cn,8co,8cp,56y,56z,570,571,3kgg,3kgh,3kgi,3kgj,3kgk,3kgl,3kgm,3kgn,3kgo,3kgp,8da,hux,8dq,8dr,58a,8e6,8e7,rd7,rd8,58t,58u,58v,2v94,2v95,2v96,2v9l,8i1,8i2,8ii,8ij,8iz,8j0,8jg,8jh,8ji,8jk,8jl,8jm,8jn,8jo,8jp,8jq,8jr,8js,8jt,5e2,5e3,5e4,8jx,8jy,8jz,3knk,3knl,3knm,3knn,3kno,3knp,3knq,3knr,3kns,3knt,5el,8ke,i21,8ku,8kv,5fe,8la,8lb,uq3,rkc,5fx,5fy,5fz,8p5,8pm,8q3,8qk,8qo,8qp,8qq,8qr,8qs,8qt,8qu,8qv,5l4,5l5,5l6,5l7,5l8,5l9,3kuo,3kup,3kuq,3kur,3kus,3kut,3kuu,3kuv,8ri,8rj,i94,i95,8ry,8rz,5mi,8se,8sf,ux7,ux8,5n1,5n2,5n3,8w9,8wa,8wq,8wr,8x7,8xo,8xp,8xr,8xs,8xt,8xu,8xv,8xw,8xx,8xy,8xz,8y0,5s9,5sa,5sb,5sc,5sd,8y6,8y7,3l1s,3l1t,3l1u,3l1v,3l1w,3l1x,3l1y,3l1z,3l20,8ym,8yn,ig8,8z2,8z3,5tl,5tm,8zi,8zj,ryj,ryk,5u5,5u6,5u7,93d,93u,93v,94b,94s,94w,94x,94y,94z,950,951,5za,5zb,5zc,5zd,956,5zf,5zg,5zh,3l8w,3l8x,3l8y,3l8z,3l90,3l91,imy,95q,95r,ina,inb,inc,966,967,60p,96m,96n,616,s5n,vbg,619,61a,61b,hwgw,hwgx,hwgy,hwgz,hwh0,jhdc,jhdd,jhde,jhdf,jhdg,9ah,9ai,9ay,9bf,9bg,9bw,9bx,9c0,9c1,9c2,9c3,9c4,9c5,66e,66f,66g,66h,66i,66j,66k,66l,9ce,3lg0,3lg1,3lg2,3lg3,3lg4,3lg5,9cu,iue,9da,9db,bl2s,2d85,2d86,sc7,vi0,sc9,9dq,9dr,bl37,2d8k,2d8l,d2ti,vii,vij,scs,68d,68e,68f,a3dc,a3dd,bl3m,2d8z,2d90,d2tx,sdc,sdd,sde,vj7,d2uc;0,0,2,1xjk,1xjl,1xk0,1xk1,6dd,6de,6df,6dm,6dn,1xld,g2fm,1xlf,1o4a,1o4b,3c68,1xlt,1xlu,1xlv,3c6c,3c6d,3c6e,3c6f,1o4o,1o4p,eeeo,9qwh,9qwi,9qwj,b8ms,1o52,1o53,1o5h,1o5s,1o5t,1o5v,1o5w,4kgx,3c82,3c83,3v75,3ydd,2zlu,2zlv,3ydg,3yds,1xox,6l76,6l77,1xp0,3ydx,3v8g,1xpd,1xpg,3v8l,3v8w,1xpt,9r02,9r03,1xpw,2zn9,3v93,6ki,6kp,6kq,3vbm,1obd,1obe,3cdc,1xsx,1xsy,3cdf,3cdg,3cdh,3cdi,1obr,1obs,1xtd,1xtf,1oc6,1ocg,g2o1,g2o3,1ock,1ocl,3ceo,1xu9,1xub,3ces,3cf5,3cf6,3cf7,3vep,2wnl,3yky,3ykz,3yl0,2wo1,2ztu,3ylf,2ztw,3vfp,3vg0,3vg1,3vg2,3vg3,2wok,6rs,6rt,1oig,1oih,3ckg,1y01,3cki,3ckj,3ckk,1oit,1oiu,1oiv,1oj4,hkkx,1y0i,1oj8,1oj9,3clc,1ojl,1y0y,1ojn,3clt,1y1e,3clv,3cma,3ys3,3ys4,3ysj,3010,3vn7,6yv,6yw,1opj,1opk,3crk,3crl,3crm,3crn,3cro,1opx,1opy,1oq8,1oq9,1oqb,1oqc,3csg,3csh,1oqq,3csy,3vub,75y,75z,1owm,1own,1oww,1ox0,1ox1,3cz4,1oxd,1oxe,1oxf,3czl,3czm,7d1,7d2,1p3p,1p3q,1p40,1p41,1p43,1p44,3d68,1p4i,7k0,7k4,7k5,1pao,1pas,1pat,3dcw,1pb5,1pb6,1pb7,3ddc,7r4,7r5,7r7,7r8,1phs,1pht,1phv,1phw,1pia,7y9,7ya,7yb,1pox,1poy,1poz,8jw,46sc,46ss,46t8,46to,46u4,46uk,46v0,8r0,46zg,4724,8y4,476k,4770,477g,477w,478c,478s,4798,9cc,47ks,47l8,47lo,47m4,47mk,47n0,47ng;0,1,2,3v29,2zgi,2zgj,2zgk,3v9d,2znm,2znn,44ws,2zuq,45b0,45p8,463g,463w,464c,46bg,46ho,46i4,46ik,46vw,46wc,46ws,4730,473w,47a4,47b0,47oc,47p8;0,2,2,45xo,45y4,46bw,46cc,46qk,46xo,474c,474s,475o,47j0,47jw;0,4,2,6eo,6f4,6f5,6f6,2aa8,2aa9,2aaa,2aao,2aap,2aaq,2ab4,2ab5,2ab6,g5og,g5oh,6ria,6rio,6rip,6riq,6ls,3gg,6m9,6ma,3gj,2dn5,2ahe,2dnl,2ahu,2do1,2aia,2aio,2aip,d03m,g5w0,6rpt,6rpu,6sg,6sw,3nk,3nl,6te,3nn,2aoi,2aoy,2ape,2aps,2apt,d0aq,2aq8,d0b5,6rwy,g63k,700,3uo,70h,70i,3ur,2e1d,2avm,2e1t,2aw2,2e29,2awi,2aww,2awx,d0hu,2axc,d0i9,6s42,2axs,774,41s,41t,77m,41v,2b2q,2b36,2b3m,2b40,2b41,d0oy,2b4g,d0pd,6sb6,jffk,7e8,48w,7ep,7eq,48z,2efl,2b9u,2eg1,2baa,2egh,2baq,2bb4,2bb5,d0w2,jfm8,6si9,6sia,7kw,7lc,7ls,7lt,7lu,2bgw,2bgx,2bgy,2bhc,2bhd,2bhe,2bhs,2bht,2bhu,jfsw,jfsx,6soy,6spc,6spd,6spe,7sg,4n4,4n5,7zk,4u8,4u9,868,86o,51c,51d,51e,8dc,8ds,58g,58h,58i,8kw,5fk,5fl,5fm,8s0,5mo,5mp,5mq,8y8,8z4,5ts,5tt,968,60w,60x,9dc,680,681;0,0,-a,6dq,3lni,3lny,6ku,4km6,4kmm,6ry,3m1q,3m26,6z2,4l0e,4l0u,766,3mfy,3mge,7da,4lem,4lf2,7ke,3mu6,3mum,7ri,4lsu,4lta,7ym,3n8e,3n8u,85q,4m72,4m7i,8cu,3nmm,3nn2,8jy,4mla,4mlq,8r2,3o0u,3o1a,8y6,4mzi,4mzy,95a,3of2,3ofi,9ce,4ndq,4ne6;0,0,-9,6de,1o42,1o4i,1o4y,1o5e,1o5u,1o6a,1o6q,1o76,7gsy,1ozq,1p6u,1pdy,1pl2,1ps6,1pza,8cm,8cn,8co,8cp,8cq,8cr,8cs,8ct,1q3a,1q3b,1q3c,1q3d,1q3e,1q3f,1q3g,1q3h,1q3q,1q3r,1q3s,1q3t,1q3u,1q3v,1q3w,1q3x,1q46,1q4m,1q52,1q5i,1q5y,1q6e,8jq,8jr,8js,8jt,8ju,8jv,8jw,8jx,1qae,1qaf,1qag,1qah,1qai,1qaj,1qak,1qal,1qau,1qav,1qaw,1qax,1qay,1qaz,1qb0,1qb1,1qba,1qbq,1qc6,1qcm,1qd2,1qdi,8qv,8qw,8qx,8qy,8qz,8r0,8r1,46zb,46zc,46zd,46ze,46zf,46zg,46zh,46zr,46zs,46zt,46zu,46zv,46zw,46zx,4707,4708,4709,470a,470b,470c,470n,470o,470p,470q,4713,4714,4715,471j,471k;0,0,-8,6dg,3ln8,3lno,3v6k,3v6l,3v6m,3v71,3v7h,3v7x,6kk,4klw,4kmc,3vdo,210d,3vdq,6ro,3m1g,3m1w,6ys,4l04,4l0k,75w,3mfo,3mg4,7d0,4lec,4les,3w65,7k4,3mtw,3muc,3wd9,7r8,4lsk,4lt0,3wkd,7yc,3n84,3n8k,85g,4m6s,4m78,8ck,3nmc,3nms,8jo,4ml0,4mlg,8qs,3o0k,3o10,8xw,4mz8,4mzo,950,3oes,3of8,9c4,4ndg,4ndw;0,1,-8,3xvx,23j1,3y2l,3y31;0,0,-7,6di,38zr,38zs,38zt,38zu,38zv,38zw,38zx,38zy,38zz,3906,390m,3912,391i,391j,391k,391l,391m,391n,391o,391p,391q,391r,1o65,1o66,6km,396v,6ko,6kp,6kq,6kr,6ks,6kt,6ku,6kv,397a,397c,397d,397e,397f,397g,397h,397i,397j,397q,397s,397t,397u,397v,397w,397x,397y,397z,3986,3988,3989,398a,398b,398c,398d,398e,398f,398m,398n,398o,398p,398q,398r,398s,398t,398u,398v,1od9,1oda,6rq,39dz,39e0,39e1,39e2,39e3,39e4,39e5,39e6,6rz,39ee,39en,39eu,39f3,39fa,39fj,39fq,39fr,39fs,39ft,39fu,39fv,39fw,39fx,39fy,39fz,1okd,1oke,6yu,6yv,6yw,6yx,6yy,6yz,6z0,6z1,39la,6z3,39li,39lj,39lk,39ll,39lm,39ln,39lo,39lp,39lr,39ly,39lz,39m0,39m1,39m2,39m3,39m4,39m5,39m7,39me,39mf,39mg,39mh,39mi,39mj,39mk,39ml,39mn,39mu,39mv,39mw,39mx,39my,39mz,39n0,39n1,39n2,39n3,1orh,1ori,75y,39s7,39s8,39s9,39sa,39sb,39sc,765,39se,767,39sm,39st,39sv,39t2,39t9,39tb,39ti,39tp,39tr,39ty,39tz,39u0,39u1,39u2,39u3,39u4,39u5,39u6,39u7,1oyl,1oym,7d2,39zb,39zc,39zd,39ze,39zf,39zg,7d9,39zi,7db,39zq,39zx,39zz,3a06,3a0d,3a0f,3a0m,3a0t,3a0v,3a12,3a13,3a14,3a15,3a16,3a17,3a18,3a19,3a1a,3a1b,1p5p,1p5q,7k6,3a6f,7k8,7k9,7ka,7kb,3a6k,7kd,3a6m,7kf,3a6u,3a6w,3a6x,3a6y,3a6z,3a71,3a73,3a7a,3a7c,3a7d,3a7e,3a7f,3a7h,3a7j,3a7q,3a7s,3a7t,3a7u,3a7v,3a7x,3a7z,3a86,3a87,3a88,3a89,3a8a,3a8b,3a8c,3a8d,3a8e,3a8f,1pct,1pcu,7ra,3adj,7rc,3adl,3adm,3adn,3ado,3adp,3adq,7rj,3ady,3ae0,3ae7,3aee,3aeg,3aen,3aeu,3aew,3af3,3afa,3afb,3afc,3afd,3afe,3aff,3afg,3afh,3afi,3afj,1pjx,1pjy,7ye,3akn,7yg,3akp,7yi,7yj,7yk,7yl,7ym,7yn,3al2,3al4,3al6,3al7,3al8,3al9,3ala,3alb,3ali,3alk,3alm,3aln,3alo,3alp,3alq,3alr,3aly,3am0,3am2,3am3,3am4,3am5,3am6,3am7,3ame,3amf,3amg,3amh,3ami,3amj,3amk,3aml,3amm,3amn,1pr1,1pr2,85i,3arr,85k,3art,85m,3arv,3arw,3arx,3ary,3arz,3as6,3as8,3asa,3asm,3aso,3asq,3at2,3at4,3at6,3ati,3atj,3atk,3atl,3atm,3atn,3ato,3atp,3atq,3atr,1py5,1py6,8cm,3ayv,8co,3ayx,8cq,3ayz,8cs,8ct,8cu,8cv,3aza,3azc,3aze,3azg,3azh,3azi,3azj,3azq,3azs,3azu,3azw,3azx,3azy,3azz,3b06,3b08,3b0a,3b0c,3b0d,3b0e,3b0f,3b0m,3b0n,3b0o,3b0p,3b0q,3b0r,3b0s,3b0t,3b0u,3b0v,1q59,1q5a,8jq,3b5z,8js,3b61,8ju,3b63,8jw,3b65,3b66,3b67,3b6e,3b6g,3b6i,3b6k,3b6u,3b6w,3b6y,3b70,3b7a,3b7c,3b7e,3b7g,3b7q,3b7r,3b7s,3b7t,3b7u,3b7v,3b7w,3b7x,3b7y,3b7z,1qcd,1qce,8qu,3bd3,8qw,3bd5,8qy,3bd7,8r0,3bd9,3bda,3bdb,3bdi,3bdk,3bdm,3bdo,3bdy,3be0,3be2,3be4,3bee,3beg,3bei,3bek,3beu,3bev,3bew,3bex,3bey,3bez,3bf0,3bf1,3bf2,3bf3,1qjh,1qji,8xy,3bk7,8y0,3bk9,8y2,3bkb,8y4,3bkd,3bke,3bkf,3bkm,3bko,3bkq,3bks,3bl2,3bl4,3bl6,3bl8,3bli,3blk,3blm,3blo,3bly,3blz,3bm0,3bm1,3bm2,3bm3,3bm4,3bm5,3bm6,3bm7,1qql,1qqm,952,3brb,954,3brd,3bre,3brf,958,3brh,3bri,3brj,3brq,3brs,3brw,3bs6,3bs8,3bsc,3bsm,3bso,3bss,3bt2,3bt3,3bt4,3bt5,3bt6,3bt7,3bt8,3bt9,3bta,3btb,1qxp,1qxq,9c6,3byf,9c8,9c9,3byi,3byj,9cc,3byl,3bym,3byn,3byu,3byw,3byx,3bz0,3bza,3bzc,3bzd,3bzg,3bzq,3bzs,3bzt,3bzw,3c06,3c07,3c08,3c09,3c0a,3c0b,3c0c,3c0d,3c0e,3c0f,1r4t,1r4u;0,0,-6,38zk,38zl,6de,38zn,38zo,38zp,6di,38zr,38zs,38zt,6dm,38zv,38zw,38zx,38zy,38zz,3902,3906,390a,390i,390m,390q,390y,3912,3916,391c,391d,391e,391f,391g,391h,391i,391j,391k,391l,391m,391n,391o,391p,391q,391r,4kgj,4kgk,4kgl,4kgm,4kgo,4kgr,4kgs,4kgv,396o,396p,6ki,396r,396s,396t,6km,396v,396w,396x,6kq,6kr,6ks,6kt,6ku,6kv,3976,397a,397e,397f,397g,397h,397i,397j,397m,397q,397u,397v,397w,397x,397y,397z,3982,3986,398a,398b,398c,398d,398e,398f,398g,398h,398i,398j,398k,398l,398m,398n,398o,398p,398q,398r,398s,398t,398u,398v,4knn,3p1w,3991,4knq,4kns,4knv,4knw,4knz,39ds,39dt,6rm,6rn,6ro,39dx,6rq,39dz,39e0,39e1,39e2,39e3,39e4,39e5,39e6,39e7,39ea,39eb,39ec,39ee,39eq,39er,39es,39eu,39f6,39f7,39f8,39fa,39fk,39fl,39fm,39fn,39fo,39fp,39fq,39fr,39fs,39ft,39fu,39fv,39fw,39fx,39fy,39fz,4kur,39g4,39g5,4kuu,4kuw,4kux,4kuy,4kuz,4kv0,4kv1,4kv2,4kv3,39kw,39kx,39ky,39kz,6ys,39l1,6yu,39l3,39l4,39l5,39l6,39l7,39l8,39l9,39la,39lb,39lg,39li,39lw,39ly,39mc,39me,39mo,39mp,39mq,39mr,39ms,39mt,39mu,39mv,39mw,39mx,39my,39mz,39n0,39n1,39n2,39n3,4l1v,4l1w,4l1x,4l1y,39s0,39s1,39s2,39s3,75w,39s5,75y,39s7,760,761,762,763,764,765,766,767,39sk,39sm,39so,39sp,39sq,39sr,39ss,39st,39su,39sv,39t0,39t2,39t4,39t5,39t6,39t7,39t8,39t9,39ta,39tb,39tg,39ti,39tk,39tl,39tm,39tn,39to,39tp,39tq,39tr,39ts,39tt,39tu,39tv,39tw,39tx,39ty,39tz,39u0,39u1,39u2,39u3,39u4,39u5,39u6,39u7,4l94,4l95,4l9b,39z4,39z5,39z6,39z7,7d0,39z9,39za,39zb,39zc,39zd,39ze,39zf,39zg,39zh,39zi,7db,39zo,39zz,3a04,3a0f,3a0k,3a0v,3a0w,3a0x,3a0y,3a0z,3a10,3a11,3a12,3a13,3a14,3a15,3a16,3a17,3a18,3a19,3a1a,3a1b,4lg8,4lg9,4lga,4lgf,3a68,3a69,3a6a,3a6b,7k4,3a6d,7k6,3a6f,7k8,7k9,7ka,7kb,7kc,7kd,3a6m,3a6n,3a6s,3a6u,3a6w,3a6x,3a6y,3a6z,3a70,3a71,3a78,3a7a,3a7c,3a7d,3a7e,3a7f,3a7g,3a7h,3a7o,3a7q,3a7s,3a7t,3a7u,3a7v,3a7w,3a7x,3a80,3a81,3a82,3a83,3a84,3a85,3a86,3a87,3a88,3a89,3a8a,3a8b,3a8c,3a8d,3a8e,3a8f,4lnc,4lne,4lnf,4lnj,3adc,3add,3ade,3adf,7r8,3adh,7ra,3adj,7rc,7rh,7ri,3adr,3adw,3ady,3ae0,3ae5,3ae6,3aec,3aee,3aeg,3ael,3aem,3aes,3aeu,3aew,3af1,3af2,3af4,3af5,3af6,3af7,3af8,3af9,3afa,3afb,3afc,3afd,3afe,3aff,3afg,3afh,3afi,3afj,4lug,4luj,4luk,4lun,3akf,7y8,7y9,7ya,3akj,7yc,3akl,7ye,3akn,7yg,7ym,3akv,3akw,3akx,3aky,3al0,3al2,3al4,3ala,3alc,3ald,3ale,3alg,3ali,3alk,3alq,3als,3alt,3alu,3alw,3aly,3am0,3am6,3am8,3am9,3ama,3amb,3amc,3amd,3ame,3amf,3amg,3amh,3ami,3amj,3amk,3aml,3amm,3amn,4m1k,4m1o,4m1p,4m1r,3ark,3arl,85e,3arn,85g,3arp,85i,3arr,85k,85q,85r,3as2,3as4,3as6,3as8,3ase,3asf,3asi,3ask,3asm,3aso,3asu,3asv,3asy,3at0,3at2,3at4,3ata,3atb,3atc,3atd,3ate,3atf,3atg,3ath,3ati,3atj,3atk,3atl,3atm,3atn,3ato,3atp,3atq,3atr,4m8o,4m8t,4m8u,4m8v,8cg,3ayp,8ci,3ayr,8ck,3ayt,8cm,3ayv,8co,8cp,8cq,8cr,8cs,8ct,8cu,3az3,3az4,3az6,3az8,3aza,3azc,3azd,3aze,3azf,3azg,3azh,3azi,3azk,3azm,3azo,3azq,3azs,3azt,3azu,3azv,3azw,3azx,3azy,3b00,3b02,3b04,3b06,3b08,3b09,3b0a,3b0b,3b0c,3b0d,3b0e,3b0g,3b0h,3b0i,3b0j,3b0k,3b0l,3b0m,3b0n,3b0o,3b0p,3b0q,3b0r,3b0s,3b0t,3b0u,3b0v,1q4y,8jk,3b5t,8jm,3b5v,8jo,3b5x,3b5y,8jr,8js,3b61,3b62,3b63,3b64,3b65,3b66,3b67,3b68,3b6a,3b6c,3b6f,3b6g,3b6o,3b6q,3b6s,3b6v,3b6w,3b74,3b76,3b78,3b7b,3b7c,3b7k,3b7l,3b7m,3b7n,3b7o,3b7p,3b7q,3b7r,3b7s,3b7t,3b7u,3b7v,3b7w,3b7x,3b7y,3b7z,1qc2,1qc3,1qc4,4mmw,4mmx,4mmy,4mmz,4mn0,4mn1,4mn2,4mn3,8qo,3bcx,8qq,3bcz,8qs,8qt,8qu,8qv,8qw,3bd5,3bd6,3bd7,3bd8,3bd9,8r2,3bdb,3bdc,3bde,3bdg,3bdh,3bdi,3bdj,3bdk,3bdq,3bds,3bdu,3bdw,3bdx,3bdy,3bdz,3be0,3be6,3be8,3bea,3bec,3bed,3bee,3bef,3beg,3bem,3beo,3bep,3beq,3ber,3bes,3bet,3beu,3bev,3bew,3bex,3bey,3bez,3bf0,3bf1,3bf2,3bf3,1qj6,4mu3,4mu7,8xs,3bk1,8xu,3bk3,8xw,8xx,8xy,8xz,8y0,3bk9,3bka,3bkb,3bkc,3bkd,8y6,3bkf,3bkg,3bki,3bkk,3bkl,3bkm,3bkn,3bko,3bku,3bkw,3bky,3bl0,3bl1,3bl2,3bl3,3bl4,3bla,3blc,3ble,3blg,3blh,3bli,3blj,3blk,3blq,3bls,3blt,3blu,3blv,3blw,3blx,3bly,3blz,3bm0,3bm1,3bm2,3bm3,3bm4,3bm5,3bm6,3bm7,4n17,4n1b,94w,3br5,3br6,3br7,3br8,3br9,3bra,3brb,3brc,3brd,3bre,3brf,3brg,3brh,95a,3brj,3brk,3bry,3bs0,3bse,3bsg,3bsu,3bsw,3bsx,3bsy,3bsz,3bt0,3bt1,3bt2,3bt3,3bt4,3bt5,3bt6,3bt7,3bt8,3bt9,3bta,3btb,4n88,4n89,4n8a,4n8b,4n8c,4n8d,4n8e,4n8f,9c0,3by9,9c2,9c3,9c4,9c5,9c6,9c7,9c8,9c9,9ca,9cb,9cc,9cd,9ce,3byn,3byo,3byq,3byr,3bys,3byt,3byu,3byv,3byw,3byx,3byy,3byz,3bz0,3bz1,3bz2,3bz4,3bz6,3bz7,3bz8,3bz9,3bza,3bzb,3bzc,3bzd,3bze,3bzf,3bzg,3bzh,3bzi,3bzk,3bzm,3bzn,3bzo,3bzp,3bzq,3bzr,3bzs,3bzt,3bzu,3bzv,3bzw,3bzx,3bzy,3c00,3c01,3c02,3c03,3c04,3c05,3c06,3c07,3c08,3c09,3c0a,3c0b,3c0c,3c0d,3c0e,3c0f;0,0,-5,38zk,38zl,6de,6df,3ih2,3ryf,6dk,6dl,6dm,1xl7,1xl8,1xl9,1xla,1xlb,3902,3903,3ihk,3ryx,3ryy,390i,390j,3ii0,3ii1,390y,390z,3iig,391c,391d,391e,391f,6kg,396p,6ki,6kj,3io6,3s5j,6ko,6kp,1xsa,1xsb,1xsc,1xsd,1xse,1xsf,3974,3976,3977,3ioo,3iop,397k,397m,397n,3ip4,3980,3982,3983,398g,398h,398i,398j,6rk,39dt,6rm,6rn,3iva,3scn,6rs,6rt,1xze,1xzf,1xzg,1xzh,1xzi,1xzj,39e8,39ea,39eb,3ivs,3ivt,39eo,39eq,39er,3iw8,39f4,39f6,39f7,39fk,39fl,39fm,39fn,6yo,39kx,6yq,6yr,3j2e,3sjr,6yw,6yx,1y6i,1y6j,1y6k,1y6l,1y6m,1y6n,39lc,39le,39lf,3j2w,3j2x,39ls,39lu,39lv,3j3c,39m8,39ma,39mb,gm0o,39mo,39mp,39mq,39mr,75s,39s1,75u,75v,3j9i,3sqv,760,761,1ydm,1ydn,1ydo,1ydp,1ydq,1ydr,39sg,39si,39sj,3ja0,3ja1,39sw,39sy,39sz,3jag,39tc,39te,39tf,3jaw,39ts,39tt,39tu,39tv,gm88,7cw,39z5,7cy,7cz,3jgm,3sxz,1yko,1ykp,1ykq,1ykr,1yks,1ykt,1yku,1ykv,39zk,39zm,39zn,3a00,3a02,3a03,3a0g,3a0i,3a0j,3ji0,3a0w,3a0x,3a0y,3a0z,3jig,7bfc,7k0,3a69,7k2,7k3,3jnq,3t53,7k8,7k9,1yru,1yrv,1yrw,1yrx,1yry,1yrz,3a6o,3a6q,3a6r,3jo8,3jo9,3a74,3a76,3a77,3joo,3a7k,3a7m,3a7n,3jp4,3a80,3a81,3a82,3a83,jp8o,7r4,3add,7r6,7r7,3juu,3tc7,7rc,7rd,1yyy,1yyz,1yz0,1yz1,1yz2,1yz3,3ads,3adu,3adv,3jvc,3jvd,3ae8,3aea,3aeb,3jvs,3aeo,3aeq,3aer,jpfc,3af4,3af5,3af6,3af7,3akg,3akh,7ya,7yb,3k1y,3tjb,7yg,7yh,1z62,1z63,1z64,1z65,1z66,1z67,3aky,3akz,3k2g,3k2h,3ale,3alf,3k2w,3alu,3alv,3am8,3am9,3ama,3amb,85c,85d,85e,85f,3k92,3tqf,85k,85l,1zd6,1zd7,1zd8,1zd9,1zda,1zdb,3as0,3as1,3as2,3as3,3k9k,3k9l,3asg,3ash,3asi,3asj,3ka0,3asw,3asx,3asy,3asz,3atc,3atd,3ate,3atf,3ayo,8ch,3ayq,8cj,3kg6,3txj,8co,8cp,8cq,1zkb,1zkc,1zkd,1zke,1zkf,3az5,3az7,3kgo,3ty1,3ty2,3azl,3azn,3kh4,3kh5,3b01,3b03,3khk,3b0g,3b0h,3b0i,3b0j,3b5s,8jl,3b5u,8jn,3kna,3u4n,8js,1zrd,8ju,8jv,1zrg,1zrh,1zri,1zrj,3b69,3b6b,3kns,3u56,3u57,3b6p,3b6r,3ko8,3u5l,3u5m,3b75,3b77,3koo,3kop,3b7k,3b7l,3b7m,3b7n,3kp4,8qo,8qp,3bcy,8qr,3kue,3ubr,8qw,1zyh,1zyi,3ubv,8r0,1zyl,1zym,1zyn,3bdc,3bdd,3bdf,3kuw,3ucb,3ucc,3bds,3bdt,3bdv,3kvc,3ucq,3ucr,3be8,3be9,3beb,3kvs,3ud5,3ud6,3beo,3bep,3beq,3ber,3kw8,3kw9,3kwo,5fc8,3kzc,8xs,3bk1,3bk2,8xv,3l1i,3uiv,8y0,205l,205m,205n,8y4,8y5,205q,205r,3bkg,3bkj,3l20,3ujg,3ujh,3bkw,3bkz,3l2g,3ujv,3ujw,3blc,3blf,3l2w,3uka,3ukb,3bls,3blt,3blu,3blv,3l3c,3ukp,3ukq,3l3s,3l3t,3l48,5fii,5fiy,3l60,3l61,3l62,3l6g,3l6h,4113,94w,3br5,3br6,94z,3l8m,3upz,954,20cp,20cq,20cr,20cs,959,95a,95b,3brk,3brn,3l94,3uql,3l9a,3l9b,3bs0,3bs3,3l9k,3ur0,3l9p,3bsg,3bsj,3la0,3urf,3la4,3bsw,3bsx,3bsy,3bsz,3lag,3urt,3uru,3laj,3law,3us9,3lay,3lbc,3lbd,3lbs,3lc8,3lco,3ld4,3ld5,3ld6,3ldk,3ldl,3ldm,9c0,3by9,3bya,9c3,3lfq,3ux3,9c8,9c9,9ca,9cb,9cc,9cd,9ce,9cf,3byo,3byr,3lg8,3lg9,3lga,3lgb,3lgc,3lgd,3lge,3lgf,3bz4,3bz7,3lgo,3lgp,3lgq,3lgr,3lgs,3lgt,3lgu,3lgv,3bzk,3bzn,3lh4,3lh5,3lh6,3lh7,3lh8,3lh9,3c00,3c01,3c02,3c03,3lhk,3lhl,3lhm,3lhn,3lho,3li0,3li1,3li2,3li3,3lig,3lih,3lii,3liw,3lix,3ljc,3ljd,3ljs,3ljt,5fx7,3lk8,3lk9,3lka,5fxn,3lko,3lkp,3lkq,3lkr;0,1,-5,3kzs,5fd5,3l08,5fdl,3l0o,3l0p,3l0q,3l6w,5fk9,5fka,3l7c,5fkp,5fkq,3l7s,3l7t,3l7u,3le0,3le1,3le2,3leg,3leh,3lei,3lew,3lex,3ley;0,0,-4,1xkw,1xkx,1xky,1xkz,1xl0,1xl1,1xl2,1xl3,1xl4,1xl5,6dm,6dn,6do,3ih9,3rym,3ryy,3ryz,3iho,3ii3,3ii4,3iik,1xs0,1xs1,1xs2,1xs3,1xs4,1xs5,1xs6,1xs7,1xs8,1xs9,1xsa,6kr,6ks,3iod,3s5q,3ior,3ios,3ip8,1xz4,1xz5,1xz6,1xz7,1xz8,1xz9,1xza,1xzb,1xzc,1xzd,1xze,6rv,6rw,3ivh,3scu,3ivv,3ivw,3iwc,1y68,1y69,1y6a,1y6b,1y6c,1y6d,1y6e,1y6f,1y6g,1y6h,1y6i,6yz,6z0,3j2l,3sjy,3j2z,3j30,3j3g,gm0s,1ydc,1ydd,1yde,1ydf,1ydg,1ydh,1ydi,1ydj,1ydk,1ydl,1ydm,763,764,3j9p,3sr2,3ja3,3ja4,3jak,3jb0,gm8c,1ykg,1ykh,1yki,1ykj,1ykk,1ykl,1ykm,1ykn,1yko,1ykp,1ykq,1ykr,1yks,3jgt,3sy6,3ji4,3jik,7bfg,1yrk,1yrl,1yrm,1yrn,1yro,1yrp,1yrq,1yrr,1yrs,1yrt,1yru,7kb,7kc,3jnx,3t5a,3job,3joc,3jos,3jp8,jp8s,1yyo,1yyp,1yyq,1yyr,1yys,1yyt,1yyu,1yyv,1yyw,1yyx,1yyy,7rf,7rg,3jv1,3tce,3jvf,3jvg,3jvw,jpfg,1z5s,1z5t,1z5u,1z5v,1z5w,1z5x,1z5y,1z5z,1z60,1z61,1z62,7yj,7yk,3k25,3tji,3k2j,3k2k,3k30,1zcw,1zcx,1zcy,1zcz,1zd0,1zd1,1zd2,1zd3,1zd4,1zd5,1zd6,85n,85o,3k99,3tqm,3k9n,3k9o,3ka4,1zk0,1zk1,1zk2,1zk3,1zk4,1zk5,1zk6,1zk7,1zk8,1zk9,8cq,8cr,8cs,3kgd,3txq,3ty2,3ty3,3kgs,3kh7,3kh8,3kho,1zr4,1zr5,1zr6,1zr7,1zr8,1zr9,1zra,1zrb,1zrc,8jt,8ju,8jv,8jw,3knh,3u4u,3u55,3u56,3knv,3knw,3u5m,3kob,3koc,3kor,3kos,3kp8,1zy8,1zy9,1zya,1zyb,1zyc,1zyd,1zye,1zyf,8qw,8qx,1zyi,1zyj,8r0,3kul,3uby,3uc8,3uc9,3kv0,3ucp,3ucq,3kvg,3ud6,3ud7,3kvw,3kwb,3kwc,3kws,5fbw,5fcc,3kzg,205c,205d,205e,205f,205g,205h,205i,8xz,8y0,205l,205m,205n,8y4,3l1p,3uj2,3ujb,3ujc,3l24,3ujs,3ujt,3l2k,3uk9,3uka,3l30,3ukq,3ukr,3l3g,3l3v,3l3w,3l4c,5fii,5fiy,3l62,3l63,3l64,3l6j,3l6k,94w,94x,20ci,94z,950,951,952,953,20co,20cp,20cq,20cr,958,3l8t,3uq6,3l8w,3l8x,3l8z,3l90,3l91,3l92,3uqf,3l98,3l9j,3uqw,3l9o,3la0,3urd,3la4,3lah,3uru,3urv,3lak,3lay,3usb,3lb0,3lbf,3lbg,3lbw,3lcc,3lcs,3ld6,3ld7,3ld8,3ldm,3ldn,3ldo,9c0,9c1,20jm,9c3,9c4,9c5,9c6,9c7,9c8,9c9,9ca,9cb,9cc,3lfx,3uxa,3lg0,3lg1,3lg3,3lg4,3lg5,3lg6,3lg7,3lg8,3lg9,3lga,3lgb,3lgc,3lgg,3lgh,3lgj,3lgk,3lgl,3lgm,3lgn,3lgo,3lgp,3lgq,3lgr,3lgs,91f4,3lgx,3lgy,3lgz,dfg4,3lh3,3lh4,3lh5,3lh6,3lh7,3lh8,91fl,3lhe,dfgj,3lhk,3lhl,3lhm,3lhn,3lho,7dea,3li1,3li2,3li3,3li4,3lii,3lij,3lik,3liz,3lj0,3ljf,3ljg,3ljv,3ljw,5fxl,3lka,3lkb,3lkc,3lkp,3lkq,3lkr,3lks;0,1,-4,3ihe,3iia,3ij6,3iki,3iky,3ile,3ilu,3ioi,3iqa,3iyq,3iz6,3izm,3j02,3sk2,3ski,3sky,3sle,3slu,3ss2,3ssy,3jcy,3jde,3jdu,3jea,3sya,3syq,3sz6,3szm,3t8i,3t8y,3t9e,3t9u,3jv6,3jw2,3jwi,3jwy,3tgi,3k2a,3k36,3k42,3tmq,3tn6,3to2,3k9e,3k9u,3kaa,3kb6,3kjm,3u1e,3u6q,3u82,3kr6,3uc2,3uci,3ucy,3ude,3udu,5fd7,3kzw,5fdn,3l0c,3l0q,3l0r,3l0s,3uky,5fka,5fkb,3l70,5fkq,5fkr,3l7g,3l7u,3l7v,3l7w,3le2,3le3,3le4,3lei,3lej,3lek,3ley,3lez,3lf0;0,2,-4,3if6,3ima,3ite,3j0i,3j7m,3t36,3taa,3the;0,0,-3,6dh,6di,6dj,6dk,6dl,6dm,6dn,6do,6dp,6dq,6dr,7zo5,9jq,9jr,9js,9jt,9ju,9jv,9jw,9jx,1en2,1en3,7zom,9k7,9k8,9k9,9ka,9kb,120c,120d,7zp3,9ko,9kp,9kq,9kr,120s,7zpk,9l5,9l6,9l7,7zq1,9lm,9ln,7zqi,9m3,9m4,9ml,9mm,slb,3io5,6km,6kn,6ko,6kp,6kq,6kr,6ks,6kt,6ku,6kv,7zv9,9qu,9qv,9qw,9qx,9qy,9qz,9r0,1hzx,1eu6,1l5r,7zvq,9rb,9rc,9rd,9re,9rf,127g,7zw7,9rs,9rt,9ru,9rv,7zwo,9s9,9sa,sqz,7zx5,9sq,9sr,7zxm,9t7,9t8,9tp,9u6,9u7,3iv8,3iv9,6rv,6rw,6rx,6ry,6rz,9y3,1i70,1i71,1f1a,1lcv,9yj,sxn,9zf,9zv,jhb,a0b,sz0,jhq,a0t,ji7,a1a,jin,a1r,3j2c,6yz,6z0,6z1,6z2,6z3,a57,a58,1ie5,1f8e,1ljz,a5n,1c30,a63,t57,a6z,a7f,t64,a7x,a8e,a8f,3j6n,3j73,3j7j,3j9f,3j9h,3j9i,3j9j,763,764,765,766,767,acb,acc,acd,1ffi,1ffj,acr,acs,1ca5,ad7,1cak,adn,ae3,aej,aek,af1,af2,af3,3jdb,3jgj,3jgk,7d1,7d7,7d8,7d9,7da,7db,3jh1,ajf,ajg,ajh,aji,1isf,3jhh,ajv,ajw,ajx,1cha,3jhx,akb,akc,1chp,3jid,akr,1ci4,3jit,tjv,3jj9,aln,alo,tkd,alq,alr,3jjp,3jjz,3jk5,3jkl,3jl1,3jlh,3jnn,3jnp,3jnr,3jns,7kc,7kd,7ke,7kf,aqk,aql,aqm,aqn,ar0,ar1,ar2,ar3,arg,arh,ari,tq7,arw,arx,ary,arz,asc,asd,ase,tr3,ass,ast,asu,asv,3juq,3jus,3jut,3juu,3juv,3jv1,7rj,3jvj,3jvz,3jwv,3jxb,3jxr,3k1w,3k1y,3k26,3k27,3k90,3k91,3k9a,3kge,3kgf;0,1,-3,3j0v,3j1b,3j1r,3j27,3j2n,3j33,3j3j,3j3z,3j4f,3j4v,3j5b,3j5r,3j67,3j6n,3j73,3j7j,3jet,3jf9,3jfp,3jg5,3jgl,3jh1,3jhh,3jhx,3jid,3jit,3jj9,3jjp,3jk5,3jkl,3jl1,3jlh;0,2,-3,3j0v,3j1b,3j1r,3j27,3j2n,3j33,3j3j,3j3z,3j4f,3j4v,3j5b,3j5r,3j67,3j6n,3j73,3j7j,3jet,3jf9,3jfp,3jg5,3jgl,3jh1,3jhh,3jhx,3jid,3jit,3jj9,3jjp,3jk5,3jkl,3jl1,3jlh,l0k5,3jmt,3jn9,3jnp,3jo5,3jol,3jp1,3jph,3jpx,3jqd,3jqt,3jr9,3jrp,3js5,3jsl,l0ut,3jxh,3jxx,3jyd,3jyt,3jz9,3jzp;0,3,-3,3j0v,3j1b,3j1r,3j27,3j2n,3j33,3j3j,3j3z,3j4f,3j4v,3j5b,3j5r,3j67,3j6n,3j73,3j7j,3jet,3jf9,3jfp,3jg5,3jgl,3jh1,3jhh,3jhx,3jid,3jit,3jj9,3jjp,3jk5,3jkl,3jl1,3jlh,3jlx,3jmd,3jmt,3jn9,3jnp,3jo5,3jol,3jp1,3jph,3jpx,3jqd,3jqt,3jr9,3jrp,3js5,3jsl,3jt1,3jth,3jtx,3jud,3jut,3jv9,3jvp,3jw5,3jwl,3jx1,3jxh,3jxx,3jyd,3jyt,3jz9,3jzp;0,4,-3,6cv,6d8,6da,6db,6dn,37w,37x,37y,37z,6e1,6e2,38b,6eh,38q,6ew,395,39k,39z,6g6,3at,3au,3av,6go,3ik9,3ika,3ikb,3ikc,3ikd,3ike,3ikf,fyg,6jj,6jy,6jz,3el,3em,3en,6kr,3f0,3ff,6ll,3fu,6m0,3g9,3go,3h3,6n9,6na,3hx,3hy,6nr,3irc,3ird,3ire,3irf,3irg,3irh,3iri,3irj,g5j,6q7,6qn,6r1,3la,3lb,6rf,3lp,6ru,6rv,3m4,6sa,3mj,6sp,3my,6t4,3nd,6tj,3ns,3o7,6ue,3p1,3p2,6uv,3iyg,3iyh,3iyi,3iyj,3iyk,3iyl,3iym,3iyn,gcn,3j0v,6xq,6xr,6y5,3se,6y7,6yk,3st,6yn,3t8,6z3,3tn,6zj,6zs,6zt,3u2,6zz,708,3uh,70f,3uw,70v,712,3vb,71b,71h,71i,71r,3w5,3w6,3j5j,3j5k,3j5l,3j5m,3j5n,3j5o,3j5p,3j5q,3j5r,gjr,3z1,74u,3zi,3zj,75o,3zx,763,40c,76i,40r,76w,416,77c,41l,77r,420,786,42f,78l,78m,439,792,3jcn,3jco,3jcp,3jcq,3jcr,4eyk,3jct,3jcu,3jcv,gqu,7kr0,3jet,3jf9,3jfp,7cd,7ce,3jg5,46z,7cs,471,472,473,39z8,3jgl,47g,3jh1,7dm,47v,3a04,3jhh,7e1,48a,2nw4,3jhx,48p,2nwk,3jid,494,2nx0,3jit,7fa,49j,2nxg,3jj9,7fq,8zhx,3jjq,3jjr,3jjs,3jjt,3jju,3jjv,3jjw,3jjx,3jjy,3jjz,3jlx,3jmd,3jmt,7jh,3jn9,7jx,7jz,3jnp,4ek,4el,4em,4en,2o2c,3jo5,4ez,2o2s,3jol,4fe,3a7o,3jp1,4ft,2o3o,3jph,4g8,3a8k,3jpx,4gn,3a90,3jqd,7mu,8zp1,3jqu,3jqv,3jqw,3jqx,3jqy,3jqz,3jr0,3jr1,3jr2,3jr3,7l54,3jt1,3jth,3jtx,3jud,7r1,3jut,7rg,7rh,7rj,3adw,3jv9,7ru,4m3,4m4,4m5,4m6,4m7,3jvp,4mi,2oac,3jw5,7sn,4mx,3af8,3jwl,7t3,4nc,2ob8,3jx1,4nr,2obo,3jxh,7ty,8zw5,3jxy,3jxz,3jy0,3jy1,3jy2,3jy3,3jy4,3jy5,3jy6,3jy7,7yy,7yz,7z0,7z2,7zd,4tm,4tn,4to,4tp,4tq,4tr,4u1,807,4ug,4uv,812,4vp,4vq,81j,3k54,3k55,4fqy,3k57,3k58,3k59,4fr2,3k5b,hjb,7lje,7lji,863,865,866,86i,86j,86l,86m,86w,515,516,517,518,519,51a,51b,51k,51z,885,886,52t,52u,52v,88o,3kc9,3kca,3kcb,3kcc,3kcd,3kce,3kcf,hqg,57f,57u,8dp,8dq,8dr,8e4,8e5,8e6,8e7,58o,58p,58q,58r,58s,58t,58u,58v,593,8fa,59x,59y,59z,5a0,8ft,8fu,8fv,3kjg,3kjh,3kji,3kjj,hxl,hxm,hxn,5ey,5fi,8lb,8ll,8lm,8lr,5g7,5g8,5g9,5ga,5gb,5gc,5gd,5ge,5gf,8me,5h1,5h2,5h3,5h4,5h5,5h6,5h7,8n0,8n1,8n2,3kqn,i4s,i4t,i4u,2vhx,2vhy,2vhz,5my,8t3,8t8,8th,8ti,8tj,8tk,8tl,8tm,8tn,8to,8tp,8tq,8tr,5o5,8ty,5o7,5o8,5o9,5oa,5ob,5oc,5od,8u6,8u7,2m6e,iby,ibz,2m6u,2m7a,2vp1,2m7q,2vp3,90b,90q,90r,90t,5v9,5va,5vb,5vc,5vd,5ve,5vf,5vg,5vh,5vi,5vj,2vw5,2vw6,2vw7;0,5,-3,2vie;0,0,-2,6dc,6dd,6de,6df,6dg,1emo,1emp,9jm,9jn,9jo,155u,155v,9k4,156b,9kk,sjo,sk4,9lv,9lw,9m8,skx,9ma,6kg,6kh,6ki,6kj,6kk,1l5c,1ett,1hzm,9qr,9qs,15cz,9r8,9ro,9s4,9sk,srn,9t0,9te,9ts,9tt,6rk,6rl,6rm,6rn,6ro,1lcg,1f0x,1i6q,1i6r,9xw,9yc,sxg,9z8,9zo,syr,a04,jhs,a0i,a0x,a1c,6yo,6yp,6yq,6yr,6ys,1ljk,1f81,1idu,a4z,a50,18wz,a5g,a5w,t50,a6s,a77,a78,a7m,a80,a81,75s,75t,75u,75v,75w,75z,760,761,762,1ff4,1ff5,ac2,ac3,ac4,4l7b,gvo8,gvo9,4l7e,1942,1943,ack,194j,ad0,adg,adw,tcz,aec,tdc,aep,aeq,3jcw,7cw,7cx,7cy,7cz,7d0,7d3,4le0,7d5,7d6,1is0,aj5,aj6,aj7,aj8,4lef,4leg,4leh,4lei,19b5,19b6,ajn,ajo,4lev,45m0,45m1,4ley,19bm,19bn,ak4,4lfb,45mg,45mh,4lfe,19c3,akk,4lfr,45mw,45mx,4lfu,al0,4lg7,4lg8,4lg9,4lga,tk0,ald,ale,tk3,alg,7k0,7k1,7k2,7k3,7k4,7k7,4v2g,4v2h,7ka,aq8,aq9,aqa,aqb,aqc,54k7,54k8,54k9,54ka,aqo,aqp,aqq,aqr,aqs,54kn,54kq,ar4,ar5,ar6,ar7,ar8,54l3,54l6,tq8,arl,arm,arn,aro,54lj,54lm,as0,as1,as2,as3,as4,54lz,54m0,54m1,54m2,asg,ash,asi,asj,ask,54mf,54mg,54mh,54mi,3jqo,54mv,54mw,54mx,54my,54nb,54nc,54nd,54ne,7r4,3juq,7ra,4v9j,4v9k,4v9l,4v9m,7rf,3jv4,54ra,57x3,jyvs,jyvt,57x6,54rf,54rq,4yg7,4yga,54rv,3jw0,54s6,4ygn,4ygq,54sb,3jwg,54sm,54sr,54t2,54t7,3jxc,54ti,54tn,54ty,54u3,54ue,5807,5808,5809,580a,54uj,3k1t,7ye,4vgn,4vgo,4vgp,4vgq,7yj,54ye,54yj,54yu,54yz,54za,54zf,54zq,54zv,5506,51ug,550b,550m,550r,5512,51vc,51vd,5517,551i,587b,587c,587d,587e,551n,3k8w,3k8y,85i,4vnr,4vns,4vnt,4vnu,85n,555i,555n,555y,5563,556e,556j,556u,556z,557a,557f,557q,5220,557v,5586,522g,558b,558m,58ef,58eg,58eh,58ei,558r,4vuf,20o,3kg1,3kg2,8cl,4vuu,4vuv,4vuw,4vux,4vuy,4vuz,8cs,55cl,4spi,4spn,55cs,55d1,4spy,4sq3,55d8,55dh,4sqe,4sqj,55do,55dx,4squ,4sqz,55e4,55ed,4sra,4srf,55ek,55et,5292,55f0,55f9,529i,529k,529n,55fg,55fp,58li,58lj,58lk,58ll,58lm,58ln,55fw,27u,4w1n,8jp,4w1y,4w1z,4w20,4w21,4w22,4w23,8jw,55jp,5bva,4swr,55jw,55k5,4sx2,5bvv,55kc,55kl,4sxi,4sxn,55ks,55l1,4sxy,4sy3,55l8,55lh,55lo,55lx,52gb,55m4,55md,52gr,55mk,55mt,58sm,58sn,58so,58sp,58sq,58sr,55n0,8qt,4w92,4w93,4w94,4w95,4w96,4w97,8r0,55qt,4t3q,4t3v,55r0,55r9,4t46,4t4b,55rg,55rp,55rw,55s5,55sc,55sl,52mz,55ss,55t1,52nf,55t8,55th,52nu,52nv,55to,55tx,58zq,58zr,58zs,58zt,58zu,58zv,55u4,8xx,4wg6,4wg7,4wg8,4wg9,4wga,4wgb,8y4,55xx,5c9i,5c9n,55y4,55yd,5c9y,5ca3,55yk,55yt,4tbq,4tbv,55z0,55z9,55zg,55zp,52tz,55zw,5605,52uf,52ug,560c,560l,52uv,560s,5611,596u,596v,596w,596x,596y,596z,5618,951,4wna,4wnb,4wnc,4wnd,4wne,4wnf,958,5651,4thy,4ti3,5658,565h,5ch2,5ch7,565o,565x,5chi,4tiz,5664,566d,4tja,4tjf,566k,566t,5670,5679,567g,567p,567w,5685,59dy,59dz,59e0,59e1,59e2,59e3,568c,9c5,4wue,4wuf,4wug,4wuh,4wui,4wuj,9cc,56c5,5cnq,5cnv,56cc,56cl,4tpi,5cob,56cs,56d1,4tpy,5cor,56d8,56dh,537q,56do,56dx,56e4,56ed,538m,56ek,56et,5392,5397,56f0,56f9,59l2,59l3,59l4,59l5,59l6,59l7,56fg;0,4,-2,6ch,6cw,6cx,6cy,37k,37l,37m,383,38k,391,39i,6fb,39z,6g8,6g9,4e5s,3ik1,3ik2,3ik3,3ik4,3ik5,6gm,3av,3aw,3ax,7jy8,fye,3e8,3e9,3eq,6kj,3f7,3fo,6li,3g5,6ly,3gm,vwq,vwr,3h3,vx5,vx6,vx8,6nc,vxl,vxp,vxq,vxr,3ir4,3ir5,3ir6,3ir7,3ir8,3ir9,6nq,3hz,3i0,6nt,vy2,vy3,cngc,g5i,vyh,vyi,cngr,vyx,g5wp,3kw,3ld,6r6,3lu,3mb,3ms,6sl,3mu,3n9,3nq,6tj,3o7,a0ta,a0tb,6ug,a0to,6rvx,3iy8,3iy9,3iya,3iyb,3iyc,3iyd,3iye,6uv,w54,w55,d0ai,6rwb,el6q,a0ub,a0uc,a0ud,bikm,cnnr,knah,g649,3s0,6xu,3sh,6ya,3sy,6ys,3tf,6z8,3tw,6zp,3ud,706,3uu,70n,713,9evy,9evz,71j,71k,9ewc,65yl,3j5c,3j5d,3j5e,3j5f,3j5g,3j5h,3j5i,71z,wc8,wc9,cnui,65yz,eldu,a11f,a11g,a11h,birq,cnuv,a12x,3z4,3zl,402,75v,40j,410,76t,41h,77a,41y,77r,42f,a17i,a17j,78o,a17w,6sa5,3jcg,3jch,3jci,3jcj,3jck,3jcl,3jcm,793,wjc,wjd,d0oq,6saj,elky,a18j,a18k,a18l,biyu,co1z,hujt,jfg9,7bk,7c0,46o,46p,7ci,476,7d0,47n,7dg,484,48l,7ee,492,wp6,wp7,49j,7fc,wpl,wpm,wpo,7fs,wq1,wq5,wq6,wq7,3jjk,3jjl,3jjm,3jjn,3jjo,3jjp,7g6,4af,4ag,7g9,wqi,wqj,co8s,gxy,wqx,wqy,co97,6sia,wrd,jfmx,7j4,7jk,4e8,4e9,4ea,7k3,4er,7kl,4f8,7l1,4fa,4fp,7lk,4g6,7lz,4g8,7mf,7mv,7mw,7mx,3jqo,3jqp,3jqq,3jqr,3jqs,3jqt,7na,4hj,4hk,4hl,d136,6soz,8jwk,h52,6spd,7r5,7r7,4ls,4lt,4lu,4lv,7ro,4mc,7s5,4mt,4na,7t3,4nr,7tk,7u0,3jxs,3jxt,3jxu,3jxv,3jxw,3jxx,7ue,4on,4oo,4op,d1aa,6sw3,8k3o,hc6,6swh,7y8,4sh,7yo,7yr,7ys,4tc,4td,4te,7z7,4tg,7za,7zb,4tv,4tx,7zq,4ue,807,4uv,80o,814,3k4w,3k4x,3k4y,3k4z,3k50,3k51,4vr,4vs,4vt,hja,85d,85t,868,869,86a,50w,50x,50y,50z,510,511,87a,51y,51z,87s,888,889,3kc0,3kc1,3kc2,88j,88k,52u,52v,52w,52x,hqb,hqc,hqd,2v3p,2v3q,2v3r,2v3s,2v3t,8dg,8ds,8dt,8dw,8dx,58g,58h,58i,58j,58k,8ed,58m,591,593,8ew,8fc,3kj4,3kj5,8fm,59v,59w,59x,59y,59z,5a0,5a1,hxe,2vat,2vau,2vav,2vaw,2vax,8k5,8k6,8kl,8km,8l1,8le,8lf,8lh,5g0,5g1,5g2,5g3,5g4,5g5,5g6,5g7,8m0,8mg,8mh,3kq8,3kq9,8mq,5gz,5h0,5h1,5h2,8mv,5h4,5h5,i4i,2lzb,2lzr,2m07,2vhx,2vhy,2m0n,2vi0,2vi1,8sl,8sw,8sx,8sy,8t1,8t2,8t3,8tc,8td,8te,8tf,8tg,8th,8ti,8tj,8tk,3kxc,8tt,5o2,5o3,5o4,5o5,5o6,5o7,5o8,5o9,ibk,ibl,2vp1,2vp2,2vp3,2vp4,2vp5,900,90g,90j,90k,5v4,5v5,5v6,5v7,5v8,5v9,5va,5vb,5vc,5vd,2vw5,2vw6,2vw7,2vw8,2vw9;0,5,-2,6ryh,2ux2,2ux3,2ux4,2v45,2v46,2v47,2v48,2v49,2v4n,2v53,2vb9,2vba,2vbb,2vbc,2vbd,2vbq,2vbr,2vbs,2vc6,2vc7,2vc8,2vid,2vie,2vif,2vig,2vih,2viv,2vjb,2vpi,2vpj,2vpk;0,0,-1,1ufb,1ufc,1ufd,1ufr,1uft,m7b,m7d,1ugn,1ugo,1ugp,fzbb,fzbc,fzbd,1ume,1oav,1oaw,1oax,1umi,1umu,1umy,mee,mei,1unq,1unr,1uns,1unt,1unu,fzie,1uo7,1uo8,1uo9,fzii,fziv,fziw,fzix,1uti,1ohz,1oi0,1oi1,1utm,1uty,1uu0,1uu2,mli,1uug,mlm,1uuu,1uuv,1uuw,1uux,1uuy,1uva,1uvb,1uvc,1uvd,1uve,fzpy,1uvr,1uvs,1uvt,fzq2,fzqf,fzqg,fzqh,6yr,6ys,6yt,6yu,1op3,1op4,1op5,6yy,6yz,6z0,6z1,5wer,5wes,5wet,5weu,5wey,5wez,5wf0,5wf1,5wf7,5t9g,5t9h,5t9i,5t9m,5t9n,5t9o,5wfh,5wfn,5t9w,5wfp,5wfq,5wfu,5wfv,5ta4,5wfx,5wg3,5tac,5wg5,5wg6,5wg7,5wg8,5wg9,5wga,5wgb,5tak,5wgd,5wgj,5tas,5wgl,5wgm,5wgn,5wgo,5wgp,5wgq,5wgr,5tb0,5wgt,5wgz,5tb8,5wh1,5wh2,5wh3,5wh4,5wh5,5wh6,5wh7,5tbg,5wh9,5whf,5tbo,5whh,5whi,5whj,5whk,5whl,5whm,5whn,5tbw,5whp,5whv,5tc4,5whx,5why,5whz,5wi0,5wi1,5wi2,5wi3,5tcc,5wi5,5wib,5tck,5wid,5wie,5wif,5wig,5wih,5wii,5wij,5tcs,5wil,5wir,5td0,5wit,5wiu,5wiv,5wiw,5wix,5wiy,5wiz,5td8,5wj1,5wj7,5tdg,5wj9,5wja,5wjb,5wjc,5wjd,5wje,5wjf,5tdo,5wjh,75v,5dms,5dmt,5dmu,5dmv,5dmw,5dmx,5dmy,5dmz,5dn0,765,5wlv,5wm5,5tgj,5tgt,5tgz,5th9,5thf,5thp,5thv,5thw,5thx,5thy,5thz,5ti0,5ti1,5ti2,5ti3,5ti4,5ti5,5tib,5til,5tir,5tj1,5tj7,5tjh,5tjn,5tjx,5tk3,5tk4,5tk5,5tk6,5tk7,5tk8,5tk9,5tka,5tkb,5tkc,5tkd,5tkj,5tkt,7cz,5dtw,5dtx,5dty,5dtz,5du0,5du1,5du2,5du3,5du4,7d9,5wsz,5wt9,5tnn,5tnx,5wtv,5wu5,5wub,5wul,5wur,5tp0,5wut,5wuu,5wuv,5wuw,5wux,5wuy,5wuz,5tp8,5wv1,5wv7,5wvh,5wvn,5wvx,5ww3,5wwd,5wwj,5wwt,5wwz,5tr8,5wx1,5wx2,5wx3,5wx4,5wx5,5wx6,5wx7,5trg,5wx9,5wxf,5wxp,7k3,5e10,5e11,5e12,5e13,5e14,5e15,5e16,5e17,5e18,5wzx,5x03,5x0d,5tur,5tv1,5x0z,5x19,5x1f,5x1p,5x1v,5tw4,5x1x,5x1y,5x1z,5x20,5x21,5x22,5x23,5twc,5x25,5x2b,5x2l,5x2r,5x31,5x37,5x3h,5x3n,5x3x,5x43,5tyc,5x45,5x46,5x47,5x48,5x49,5x4a,5x4b,5tyk,5x4d,5x4j,5x4t,7r7,5e84,5e85,5e86,5e87,5e88,5e89,5e8a,5e8b,5e8c,7rh,5x77,5x7h,5u1v,5u25,5x83,5x8d,5x8j,5x8t,5x8z,5u38,5x91,5x92,5x93,5x94,5x95,5x96,5x97,5u3g,5x99,5x9f,5x9p,5x9v,5xa5,5xab,5xal,5xar,5xb1,5xb7,5u5g,5xb9,5xba,5xbb,5xbc,5xbd,5xbe,5xbf,5u5o,5xbh,5xbn,5xbx,7yb,5ef8,5ef9,5efa,5efb,5efc,5efd,5efe,5eff,5efg,7yl,5xeb,5xel,5u8z,5u99,5xf7,5xfh,5xfn,5xfx,5xg3,5uac,5xg5,5xg6,5xg7,5xg8,5xg9,5xga,5xgb,5uak,5xgd,5xgj,5xgt,5xgz,5xh9,5xhf,5xhp,5xhv,5xi5,5xib,5uck,5xid,5xie,5xif,5xig,5xih,5xii,5xij,5ucs,5xil,5xir,5xj1,85f,5emc,5emd,5eme,5emf,5emg,5emh,5emi,5emj,5emk,85p,5xlf,5xlp,5ug3,5ugd,5xmb,5xml,5xmr,5xn1,5xn7,5uhg,5xn9,5xna,5xnb,5xnc,5xnd,5xne,5xnf,5uho,5xnh,5xnn,5xnx,5xo3,5xod,5xoj,5xot,5xoz,5xp9,5xpf,5ujo,5xph,5xpi,5xpj,5xpk,5xpl,5xpm,5xpn,5ujw,5xpp,5xpv,5xq5,8cj,5etg,5eth,5eti,5etj,5etk,5etl,5etm,5etn,5eto,8ct,5xsj,409j,409l,5xst,5un7,409z,40a1,5unh,5xtf,40af,ibg8,40ah,5xtp,5xtv,40av,40aw,40ax,5xu5,5xub,5uok,5xud,5xue,40bb,40bc,40bd,5xui,5xuj,5uos,5xul,5xur,40br,40bt,5xv1,5xv7,40c7,40c9,5xvh,5xvn,40cn,ibig,40cp,5xvx,5xw3,40d3,40d4,40d5,5xwd,5xwj,5uqs,5xwl,5xwm,40dj,40dk,40dl,5xwq,5xwr,5ur0,5xwt,5xwz,40dz,40e1,5xx9,8jn,5f0k,5f0l,5f0m,5f0n,5f0o,5f0p,5f0q,5f0r,5f0s,5xzh,5xzn,40gn,3xaw,40gp,5xzx,5uub,40h3,3xbc,40h5,5uul,5uur,40hj,3xbs,40hl,5uv1,5uv7,40hz,40i0,40i1,5uvh,5uvn,5uvo,5uvp,5uvq,40if,40ig,40ih,5uvu,5uvv,5uvw,5uvx,5uw3,40iv,3xd4,40ix,5uwd,5uwj,40jb,3xdk,40jd,5uwt,5uwz,40jr,3xe0,40jt,5ux9,5uxf,40k7,3xeg,40k9,5uxp,5uxv,5uxw,5uxx,5uxy,40kn,3xew,40kp,5uy2,5uy3,5uy4,5uy5,5uyb,40l3,3xfc,40l5,5uyl,8qr,8qs,8qt,8qu,8qv,8qw,8qx,8qy,8qz,8r0,8r1,5y6r,5y6s,5y6t,5y6u,5y6v,5y6w,5y6x,5y6y,5y6z,5y70,5y71,5y77,5v1g,5v1h,5v1i,5v1j,5v1k,5v1l,5v1m,5v1n,5v1o,5y7h,5y7n,5v1w,5y7p,5y7q,5y7r,5y7s,5y7t,5y7u,5y7v,5v24,5y7x,5y83,5v2c,5y85,5y86,5y87,5y88,5y89,5y8a,5y8b,5v2k,5y8d,5y8j,5v2s,5y8l,5y8m,5y8n,5y8o,5y8p,5y8q,5y8r,5v30,5y8t,5y8z,5v38,5y91,5y92,5y93,5y94,5y95,5y96,5y97,5v3g,5y99,5y9f,5v3o,5y9h,5y9i,5y9j,5y9k,5y9l,5y9m,5y9n,5v3w,5y9p,5y9v,5v44,5y9x,5y9y,5y9z,5ya0,5ya1,5ya2,5ya3,5v4c,5ya5,5yab,5v4k,5yad,5yae,5yaf,5yag,5yah,5yai,5yaj,5v4s,5yal,5yar,5v50,5yat,5yau,5yav,5yaw,5yax,5yay,5yaz,5v58,5yb1,5yb7,5v5g,5yb9,5yba,5ybb,5ybc,5ybd,5ybe,5ybf,5v5o,5ybh;0,1,-1,5wcj,5t6s,5wcl,5wcm,5wcn,5wco,5wcp,5wcq,5wcr,5t70,5wct,5wcz,5t78,5wd1,5wd2,5wd3,5wd4,5wd5,5wd6,5wd7,5t7g,5wd9,5wdf,5t7o,5wdh,5wdi,5wdj,5wdk,5wdl,5wdm,5wdn,5t7w,5wdp,5wdv,5t84,5wdx,5wdy,5wdz,5we0,5we1,5we2,5we3,5t8c,5we5,5web,5t8k,5wed,5wee,5wef,5weg,5weh,5wei,5wej,5t8s,5wel,5wer,5t90,5wet,5weu,5wev,5wew,5wex,5wey,5wez,5t98,5wf1,5wf7,5t9g,5wf9,5wfa,5wfb,5wfc,5wfd,5wfe,5wff,5t9o,5wfh,5wfn,5t9w,5wfp,5wfq,5wfr,5wfs,5wft,5wfu,5wfv,5ta4,5wfx,5wg3,5tac,5wg5,5wg6,5wg7,5wg8,5wg9,5wga,5wgb,5tak,5wgd,5wgj,5tas,5wgl,5wgm,5wgn,5wgo,5wgp,5wgq,5wgr,5tb0,5wgt,5wgz,5tb8,5wh1,5wh2,5wh3,5wh4,5wh5,5wh6,5wh7,5tbg,5wh9,5whf,5tbo,5whh,5whi,5whj,5whk,5whl,5whm,5whn,5tbw,5whp,5whv,5tc4,5whx,5why,5whz,5wi0,5wi1,5wi2,5wi3,5tcc,5wi5,5wib,5tck,5wid,5wie,5wif,5wig,5wih,5wii,5wij,5tcs,5wil,5wir,5td0,5wit,5wiu,5wiv,5wiw,5wix,5wiy,5wiz,5td8,5wj1,5wj7,5tdg,5wj9,5wja,5wjb,5wjc,5wjd,5wje,5wjf,5tdo,5wjh,5tdv,5te5,5teb,5tel,5ter,5tf1,5tf7,5tf8,5tf9,5tfa,5tfb,5tfc,5tfd,5tfe,5tff,5tfg,5tfh,5tfn,5tfx,5tg3,5tgd,5tgj,5tgt,5tgz,5th9,5thf,5thg,5thh,5thi,5thj,5thk,5thl,5thm,5thn,5tho,5thp,5thv,5ti5,5tib,5til,5tir,5tj1,5tj7,5tjh,5tjn,5tjo,5tjp,5tjq,5tjr,5tjs,5tjt,5tju,5tjv,5tjw,5tjx,5tk3,5tkd,5tkj,5tkt,5wqr,5wr1,5wr7,5wrh,5wrn,5wrx,5ws3,5tmc,5ws5,5ws6,5ws7,5ws8,5ws9,5wsa,5wsb,5tmk,5wsd,5wsj,5wst,5wsz,5wt9,5wtf,5wtp,5wtv,5wu5,5wub,5tok,5wud,5wue,5wuf,5wug,5wuh,5wui,5wuj,5tos,5wul,5wur,5wv1,5wv7,5wvh,5wvn,5wvx,5ww3,5wwd,5wwj,5tqs,5wwl,5wwm,5wwn,5wwo,5wwp,5wwq,5wwr,5tr0,5wwt,5wwz,5wx9,5wxf,5wxp,5wxv,5wy5,5wyb,5wyl,5wyr,5wz1,5wz7,5ttg,5wz9,5wza,5wzb,5wzc,5wzd,5wze,5wzf,5tto,5wzh,5wzn,5wzx,5x03,5x0d,5x0j,5x0t,5x0z,5x19,5x1f,5tvo,5x1h,5x1i,5x1j,5x1k,5x1l,5x1m,5x1n,5tvw,5x1p,5x1v,5x25,5x2b,5x2l,5x2r,5x31,5x37,5x3h,5x3n,5txw,5x3p,5x3q,5x3r,5x3s,5x3t,5x3u,5x3v,5ty4,5x3x,5x43,5x4d,5x4j,5x4t,5x4z,5x59,5x5f,5x5p,5x5v,5x65,5x6b,5u0k,5x6d,5x6e,5x6f,5x6g,5x6h,5x6i,5x6j,5u0s,5x6l,5x6r,5x71,5x77,5x7h,5x7n,5x7x,5x83,5x8d,5x8j,5u2s,5x8l,5x8m,5x8n,5x8o,5x8p,5x8q,5x8r,5u30,5x8t,5x8z,5x99,5x9f,5x9p,5x9v,5xa5,5xab,5xal,5xar,5u50,5xat,5xau,5xav,5xaw,5xax,5xay,5xaz,5u58,5xb1,5xb7,5xbh,5xbn,5xbx,5xc3,5xcd,5xcj,5xct,5xcz,5xd9,5xdf,5u7o,5xdh,5xdi,5xdj,5xdk,5xdl,5xdm,5xdn,5u7w,5xdp,5xdv,5xe5,5xeb,5xel,5xer,5xf1,5xf7,5xfh,5xfn,5u9w,5xfp,5xfq,5xfr,5xfs,5xft,5xfu,5xfv,5ua4,5xfx,5xg3,5xgd,5xgj,5xgt,5xgz,5xh9,5xhf,5xhp,5xhv,5uc4,5xhx,5xhy,5xhz,5xi0,5xi1,5xi2,5xi3,5ucc,5xi5,5xib,5xil,5xir,5xj1,5xj7,5xjh,5xjn,5xjx,5xk3,5xkd,5xkj,5ues,5xkl,5xkm,5xkn,5xko,5xkp,5xkq,5xkr,5uf0,5xkt,5xkz,5xl9,5xlf,5xlp,5xlv,5xm5,5xmb,5xml,5xmr,5uh0,5xmt,5xmu,5xmv,5xmw,5xmx,5xmy,5xmz,5uh8,5xn1,5xn7,5xnh,5xnn,5xnx,5xo3,5xod,5xoj,5xot,5xoz,5uj8,5xp1,5xp2,5xp3,5xp4,5xp5,5xp6,5xp7,5ujg,5xp9,5xpf,5xpp,5xpv,5xq5,5xqb,407b,407d,5xql,5xqr,407r,ibdk,407t,5xr1,5xr7,4087,4088,4089,5xrh,5xrn,5ulw,5xrp,5xrq,408n,408o,408p,5xru,5xrv,5um4,5xrx,5xs3,4093,4095,5xsd,5xsj,409j,409l,5xst,5xsz,409z,ibfs,40a1,5xt9,5xtf,40af,40ag,40ah,5xtp,5xtv,5uo4,5xtx,5xty,40av,40aw,40ax,5xu2,5xu3,5uoc,5xu5,5xub,40bb,40bd,5xul,5xur,40br,40bt,5xv1,5xv7,40c7,ibi0,40c9,5xvh,5xvn,40cn,40co,40cp,5xvx,5xw3,5uqc,5xw5,5xw6,40d3,40d4,40d5,5xwa,5xwb,5uqk,5xwd,5xwj,40dj,40dl,5xwt,5xwz,40dz,40e1,5xx9,5urn,40ef,3x8o,40eh,5urx,5us3,40ev,3x94,40ex,5usd,5usj,40fb,3x9k,40fd,5ust,5usz,5ut0,5ut1,5ut2,40fr,3xa0,40ft,5ut6,5ut7,5ut8,5ut9,5utf,40g7,3xag,40g9,5utp,5utv,40gn,3xaw,40gp,5uu5,5uub,40h3,3xbc,40h5,5uul,5uur,40hj,3xbs,40hl,5uv1,5uv7,5uv8,5uv9,5uva,40hz,3xc8,40i1,5uve,5uvf,5uvg,5uvh,5uvn,40if,3xco,40ih,5uvx,5uw3,40iv,3xd4,40ix,5uwd,5uwj,40jb,3xdk,40jd,5uwt,5uwz,40jr,3xe0,40jt,5ux9,5uxf,5uxg,5uxh,5uxi,40k7,3xeg,40k9,5uxm,5uxn,5uxo,5uxp,5uxv,40kn,3xew,40kp,5uy5,5uyb,40l3,3xfc,40l5,5uyl,5y4j,5uys,5y4l,5y4m,5y4n,5y4o,5y4p,5y4q,5y4r,5uz0,5y4t,5y4z,5uz8,5y51,5y52,5y53,5y54,5y55,5y56,5y57,5uzg,5y59,5y5f,5uzo,5y5h,5y5i,5y5j,5y5k,5y5l,5y5m,5y5n,5uzw,5y5p,5y5v,5v04,5y5x,5y5y,5y5z,5y60,5y61,5y62,5y63,5v0c,5y65,5y6b,5v0k,5y6d,5y6e,5y6f,5y6g,5y6h,5y6i,5y6j,5v0s,5y6l,5y6r,5v10,5y6t,5y6u,5y6v,5y6w,5y6x,5y6y,5y6z,5v18,5y71,5y77,5v1g,5y79,5y7a,5y7b,5y7c,5y7d,5y7e,5y7f,5v1o,5y7h,5y7n,5v1w,5y7p,5y7q,5y7r,5y7s,5y7t,5y7u,5y7v,5v24,5y7x,5y83,5v2c,5y85,5y86,5y87,5y88,5y89,5y8a,5y8b,5v2k,5y8d,5y8j,5v2s,5y8l,5y8m,5y8n,5y8o,5y8p,5y8q,5y8r,5v30,5y8t,5y8z,5v38,5y91,5y92,5y93,5y94,5y95,5y96,5y97,5v3g,5y99,5y9f,5v3o,5y9h,5y9i,5y9j,5y9k,5y9l,5y9m,5y9n,5v3w,5y9p,5y9v,5v44,5y9x,5y9y,5y9z,5ya0,5ya1,5ya2,5ya3,5v4c,5ya5,5yab,5v4k,5yad,5yae,5yaf,5yag,5yah,5yai,5yaj,5v4s,5yal,5yar,5v50,5yat,5yau,5yav,5yaw,5yax,5yay,5yaz,5v58,5yb1,5yb7,5v5g,5yb9,5yba,5ybb,5ybc,5ybd,5ybe,5ybf,5v5o,5ybh;0,2,-1,5wcj,5t6s,5wcl,5wcm,5wcn,5wco,5wcp,5wcq,5wcr,5t70,5wct,5wcz,5t78,5wd1,5wd2,5wd3,5wd4,5wd5,5wd6,5wd7,5t7g,5wd9,5wdf,5t7o,5t7p,5wdi,5wdj,5wdk,5wdl,5wdm,5t7v,5t7w,5wdp,5wdv,5wdw,5t85,5t86,5wdz,5we0,5we1,5t8a,5t8b,5we4,5we5,5web,5wec,5wed,5t8m,5t8n,5weg,5t8p,5t8q,5wej,5wek,5wel,5wer,5wes,5wet,5weu,5t93,5t94,5t95,5wey,5wez,5wf0,5wf1,5wf7,5wf8,5wf9,5wfa,5wfb,5t9k,5wfd,5wfe,5wff,5wfg,5wfh,5wfn,5wfo,5wfp,5wfq,5wfr,5wfs,5wft,5wfu,5wfv,5wfw,5wfx,7tz7,h1tw,h1tx,h1ty,h1tz,h1u0,h1u1,h1u2,h1u3,h1u4,7tzh,5tdv,5te5,5teb,5tel,5ter,5tes,5tet,5teu,5tev,5tew,5tex,5tey,5tez,5tf0,5tf1,5tf7,5tfh,5wlf,5wlp,5wlv,5wm5,5wmb,5wml,5wmr,5wn1,9bwj,5thg,5thh,5thi,5thj,5thk,5thl,5thm,5thn,5tho,dt3h,7u6s,h21h,h21i,h21j,h21k,h21l,h21m,h21n,7u70,5wqr,5wr1,5wr7,5wrh,5wrn,5tlw,5wrp,5wrq,5wrr,5wrs,5wrt,5wru,5wrv,5tm4,5wrx,5tmb,5tml,5tmr,5tn1,5wsz,5wt9,5wtf,5wtp,5wtv,5wu5,9c3n,5tok,5tol,5tom,5ton,5too,5top,5toq,5tor,5tos,dtal,9c44,5tp1,5tp2,5tp3,5tp4,5tp5,5tp6,5tp7,dtb0,7ued,h292,h293,h294,h295,h296,7uej,5wxv,5wy5,5wyb,5wyl,5wyr,5tt0,5wyt,5wyu,5wyv,5wyw,5wyx,5wyy,5wyz,5tt8,5wz1,5wz7,5wzh,5ttv,5tu5,5tub,5tul,5x0j,5x0t,5x0z,5x19,9car,5tvo,5tvp,5tvq,5tvr,5tvs,5tvt,5tvu,5tvv,5tvw,dthp,9cb8,5tw5,5twb,dti4,9cbp,5twm,5twn,5two,5twp,5twq,dtij,7uly,h2gn,h2go,h2gp,7um2,5x4z,5x59,5x5f,5x5p,5x5v,5u04,5x5x,5x5y,5x5z,5x60,5x61,5x62,5x63,5u0c,5x65,5x6b,5x6l,5x6r,5x71,5u1f,5u1p,5u1v,5u25,5x83,5x8d,9chv,5u2s,5u2t,5u2u,5u2v,5u2w,5u2x,5u2y,5u2z,5u30,dtot,9cic,5u39,5u3f,dtp8,9cit,5u3q,5u3r,5u3s,5u3t,5u3u,dtpn,9cja,5u47,5u48,5u49,dtq2,9cjr,h2o8,dtqh,5xc3,5xcd,5xcj,5xct,5xcz,5u78,5xd1,5xd2,5xd3,5xd4,5xd5,5xd6,5xd7,5u7g,5xd9,5xdf,5xdp,5xdv,5xe5,5u8j,5u8t,5u8z,5u99,5xf7,5xfh,9coz,5u9w,5u9x,5u9y,5u9z,5ua0,5ua1,5ua2,5ua3,5ua4,dtvx,9cpg,5uad,5uaj,dtwc,9cpx,5uau,5uav,5uaw,5uax,5uay,dtwr,9cqe,5ubb,5ubc,5ubd,dtx6,9cqv,k2bs,dtxl,5xj7,5xjh,5xjn,5xjx,5xk3,5uec,5xk5,5xk6,5xk7,5xk8,5xk9,5xka,5xkb,5uek,5xkd,5xkj,5xkt,5uf7,5ufh,5ufn,5ufx,5xlv,5xm5,5xmb,5xml,9cw3,5uh0,5uh1,5uh2,5uh3,5uh4,5uh5,5uh6,5uh7,5uh8,du31,9cwk,5uhh,5uhn,du3g,9cx1,5uhy,5uhz,5ui0,5ui1,5ui2,du3v,7v7a,k2if,k2ig,k2ih,7v7e,5xqb,407b,ibd4,407d,5xql,5xqr,407r,407s,407t,5xr1,5xr7,5ulg,5xr9,5xra,4087,4088,4089,5xre,5xrf,5ulo,5xrh,5ulv,408n,408p,5um5,5umb,4093,4095,5uml,5xsj,409j,ibfc,409l,5xst,5xsz,409z,40a0,40a1,5xt9,5xtf,40af,40ag,40ah,5xtp,9d37,5uo4,5uo5,5uo6,5uo7,5uo8,5uo9,5uoa,5uob,5uoc,dua5,9d3o,5uol,5uom,5uon,5uoo,5uop,5uoq,5uor,duak,7vdx,k2p2,k2p3,k2p4,k2p5,k2p6,7ve3,5urn,40ef,3x8o,40eh,5urx,5us3,40ev,3x94,40ex,5usd,5usj,5usk,5usl,5usm,40fb,3x9k,40fd,5usq,5usr,5uss,5ust,5usz,40fr,3xa0,40ft,5ut9,5xz7,40g7,3xag,40g9,5xzh,5xzn,40gn,3xaw,40gp,5xzx,5y03,40h3,3xbc,40h5,5y0d,5y0j,40hj,40hk,40hl,5y0t,9dab,5uv8,5uv9,5uva,5uvb,5uvc,5uvd,5uve,5uvf,5uvg,duh9,7vkk,k2vp,k2vq,k2vr,k2vs,k2vt,k2vu,k2vv,7vks,5y4j,5uys,5y4l,5y4m,5y4n,5y4o,5y4p,5y4q,5y4r,5uz0,5y4t,5y4z,5uz8,5y51,5y52,5y53,5y54,5y55,5y56,5y57,5uzg,5y59,5y5f,5uzo,5uzp,5y5i,5y5j,5y5k,5y5l,5y5m,5uzv,5uzw,5y5p,5y5v,5y5w,5v05,5v06,5y5z,5y60,5y61,5v0a,5v0b,5y64,5y65,5y6b,5y6c,5y6d,5v0m,5v0n,5y6g,5v0p,5v0q,5y6j,5y6k,5y6l,5y6r,5y6s,5y6t,5y6u,5v13,5v14,5v15,5y6y,5y6z,5y70,5y71,5y77,5y78,5y79,5y7a,5y7b,5v1k,5y7d,5y7e,5y7f,5y7g,5y7h,5y7n,5y7o,5y7p,5y7q,5y7r,5y7s,5y7t,5y7u,5y7v,5y7w,5y7x,7vr7,k32c,k32d,k32e,k32f,k32g,k32h,k32i,k32j,k32k,7vrh;0,4,-1,6e7,6em,6en,6f1,6f2,6f3,39p,6fi,9lb,6fv,3a4,6fy,9lr,6gb,6ge,3ay,3az,3b0,3b1,6gu,6gv,2jta,iytr,6kv,6la,6lb,6lr,6m6,6m7,vwo,vwp,3gt,6mm,9sf,vww,vwx,vwy,vwz,vx0,vx3,vx5,vx6,3h8,6n2,9sv,cnfk,89es,vxh,vxi,vxj,vxm,6nf,6ni,89fb,vy0,vy1,vy2,6nv,3i4,3i5,sse,ssf,89ft,vyi,vyj,vyz,g5wr,6su,6sv,6ta,6tb,a0sh,a0si,a0sj,3nx,6tq,9zj,6rv4,6rv8,a0t1,a0t2,3oc,6u6,9zz,6rvr,a0tk,6uj,6um,sz3,6rw9,8j3u,w57,3p8,3p9,ptq,ptr,knaj,g64b,6zz,70d,70e,70f,9ev5,9ev6,9ev7,70s,3v1,70u,a6n,65xs,65xw,9evp,9evq,3vg,71a,a73,65yf,9ew8,71n,71q,65yx,89tm,wcb,3wc,3wd,3we,5q67,a12z,767,76n,771,772,773,77h,77i,77j,a16p,a16q,a16r,77v,77w,425,77y,adr,6s9c,6s9g,a179,a17a,78b,42k,78e,ae7,6s9z,a17s,78r,78u,6sah,8ji2,wjf,43g,43h,43i,q7z,hujv,jfgb,7cv,7e5,7e6,7e7,7em,7en,wp4,wp5,499,7f2,akv,wpc,wpd,wpe,wpf,wpg,wpj,wpl,wpm,49o,7fi,alb,co80,8a78,wpx,wpy,wpz,wq2,7fv,7fy,8a7r,wqg,wqh,wqi,7gb,4ak,4al,tku,5k8v,8a89,wqy,wqz,wrf,jfmz,7la,7lb,7lp,7lq,7lr,4gd,7m6,arz,4gs,7mm,asf,7mz,7n2,asv,4hm,4hn,4ho,qm5,try,qm7,7sf,7su,7sv,4nh,7ta,az3,4nw,7tq,azj,7u3,7u6,azz,4oq,4or,4os,tz1,qta,tz3,7yn,7z2,7z3,7zi,7zj,7zy,4u7,80c,4ul,80e,4v0,80u,817,81a,b73,4vu,4vv,u64,r0d,u66,4vz,6t4t,6t4u,6t4v,86m,86n,872,51b,51n,87g,51p,87i,524,87y,88b,88e,52x,52y,52z,530,ud9,r7i,533,6tbw,6tbx,6tby,6tbz,8da,8dq,8dr,8e6,58f,8ej,8ek,58t,8em,8ez,598,8f2,8fd,8fe,8ff,8fi,5a1,5a2,5a3,8fw,rel,rem,ukf,2fgs,2fh8,2fho,2fhp,2fhq,2fhr,6tiz,6tj0,g7p9,g7pa,g7pb,8kf,8ku,8kv,8la,5fj,5fx,8lq,8m3,8m4,8m6,8mj,8mk,5gt,5gu,5gv,5h5,5h6,5h7,8n0,2fnw,ogs,2fos,2fot,2fou,2fov,6tq2,6tq3,8kxo,8rj,8rz,8se,8sf,8st,8su,8sv,8t7,8t8,5nh,5ni,5nj,8tn,8to,5o9,5oa,5ob,8u4,2fv0,onw,2fvw,2fvx,2fvy,2fvz,6tx6,6tx7,8l4s,8yn,8z3,8zi,5tr,5u5,5u6,90b,90c,90r,90s,5vd,5ve,5vf,918,2g24,ov0,2g30,2g31,2g32,2g33,6u4a,6u4b,8lbw,967,96m,60v,619,61a,97g,97v,97w,62h,62i,62j,98c,2g98,2g99,2g9a,2g9b,2g9o,p25,p26,p27,2ga4,2ga5,2ga6,2ga7,6ubf,6ubg,jhfh,jhfi,jhfj,9cv,9db,9dq,67z,9e4,68d,68e,9ej,9ek,9ez,9f0,69m,69n,69o,69p,69q,69r,6uik,6uil,6uim,6uin;0,5,-1,6ryj,a231,a232,a233,a2a4,hvkd,hvke,hvkf,g7j2,a2h7,bk7g,kowd,kowe,bk7j,2cda,a2ob,bkek,bkel,bkem,bken,8kyk,2ckd,2cke,2ckf,2cku,a2vf,bklo,hw5p,hw5q,hw5r,2cri,a32k,kphp,kphq,kphr,jh9a,a39p,a39q,a39r;0,a,-1,m7m,meq,mlu,msy,n02,n76,nea,nle,nsi,nzm,o6q,odu,oky,os2,oz6,p6a;1,0,0,1xl9,1xla,1xsd,1xse,3iof,1xze,1xzj,1y6h,1y6l,1y6m,1y6n,1ydj,1ydk,1ydl,1ydp,1ydq,3j9r,1yko,1yks,1ykt,1yku,1ykv,1yrs,1yrt,1yrw,1yrx,1yry,1yrz,1yyy,1yz1,1yz3,1z63,1z64,1z66,1z67,1zd6,1zdb,1zka,1zkf,1zr6,1zy9,1zyb,1zyc,1zyf,205d,205h,205i,8y7,3xpb,3xpr,3xq7,3xqn,3xr3,3xrj,3l4v,3xsf,3xsv,3l67,3xtr,20cl,95a,95b,3xwe,3xwf,3xwu,3xwv,3xxa,3xxb,3xxq,3xxr,3xy6,3xy7,3lbi,3xyn,3xz2,3xz3,3xzi,3xzj,3xzy,3xzz,3lda,3y0f,3y0u,3y0v,20jk,20jl,20jm,20jo,20jq,9cd,9ce,1r2n,3y3h,3y3i,3y3x,3y3y,3y4d,3y4e,3y4t,3y4u,3li5,3y5a,3y5p,3y5q,3y65,3y66,3y6l,3y6m,1xhr,3y71,3y72,1xi7,3lkd,3y7i,1xin,3y7x,3y7y;1,1,0,3jhp,3ji5,3jil,3jj1,3jjh,3jjx,3jkd,bvto,3jkt,3jl8,3jl9,3jlo,3jlp,3xn3,3l0f,3xnz,3l1b,3xu6,3xu7,3xum,3xun,3l7y,3xv3,3l8e,3l8f,3y19,3y1a,3y1p,3y1q,3y25,3y26,3lfh,3y2m,3y2n,3lfy,3lfz;1,2,0,3jf0,3jf1,3jfg,3jfh,3jfw,3jfx,3jgc,3jgd,3jgs,3jgt,3jh8,3jh9,3jho,3jhp,3ji4,3ji5,3jik,3jil,3jj0,3jj1,3jjg,3jjh,3jjw,3jjx,f1ku,3jkc,3jkd,3jke,3jks,3jkt,3jku,f1lr,3jl8,3jl9,3jla,3jlb,3jlo,3jlp,3jlq,3jlr;1,3,0,6ig,6ii,6ij,6il,6im,6pi,6pk,6pp,3jf0,3jf1,3jf2,3jf3,3jfg,3jfh,3jfi,3jfj,3jfw,3jfx,3jfy,3jfz,3jgc,3jgd,3jge,3jgf,3jgs,3jgt,3jgu,3jgv,3jh8,3jh9,3jha,3jhb,3jho,3jhp,3jhq,3jhr,3ji4,3ji5,3ji6,3ji7,3jik,3jil,3jim,3jin,3jj0,3jj1,3jj2,3jj3,bvsb,3jjg,3jjh,3jji,3jjj,3jjv,3jjw,3jjx,3jjy,3jjz,3jkb,3jkc,3jkd,3jke,3jkf,3jkr,3jks,3jkt,3jku,3jkv,3jl7,3jl8,3jl9,3jla,3jlb,3jln,3jlo,3jlp,3jlq,3jlr,2o6m,2o6z,2o71,2o72,3aim;1,4,0,6bp,6bq,6br,6bs,6bt,6bu,6bv,6bw,6bx,6by,6bz,6c4,6cj,6cy,6dc,6dd,6de,6df,37o,37p,37q,37r,6dk,6dl,6dm,6dn,6do,6dp,6dq,6dr,6ds,6dt,9jm,9jn,fvc,3ihl,3ihm,3ihn,3iho,3ihp,3ihq,3ihr,6e8,6e9,9k2,9k3,fvs,6eo,6ep,9ki,9kj,393,2a9k,2a9l,ekqi,6f4,6f5,9ky,9kz,39h,39i,8io8,2aa1,2aa2,ekqz,6fk,6fl,9le,39w,8iop,2aai,2aaj,ekrg,a0f1,a0f2,a0f3,6g0,6g1,3aa,3ab,8ip6,pez,sks,skt,pf2,pf3,3ao,3ap,2t9z,6iu,6j1,6j8,6j9,6ja,6jb,6jc,6jd,6je,6jf,6jg,6jh,6ji,6jj,6jn,6k2,6kh,3eq,3er,3es,3et,3eu,3ev,6ko,6kp,6kq,6kr,6ks,6kt,6ku,6kv,6kw,3f5,g2g,3iop,3ioq,3ior,3ios,3iot,3iou,3iov,3fk,g2w,3g7,3gl,3gm,3h0,3hf,kn1n,kn1o,kn1p,kn1q,kn1r,3hs,3ht,3hu,2th2,2th3,2th4,g5vf,g5vg,g5vh,g5vi,g5vj,2thj,6q1,6qf,6qg,6qh,6qi,6ql,6qn,6qr,6qs,6qt,6qu,6qv,6qw,6qx,6qy,6qz,6r0,6r1,6r2,6r3,6r5,6r6,6r7,6rk,6rl,3lu,3lv,3lw,3lx,3ly,3lz,6rs,6rt,6ru,6rv,6rw,6rx,6ry,6rz,6s0,3m9,3ivs,3ivt,3ivu,3ivv,3ivw,3ivx,3ivy,3ivz,3mo,ga0,6t3,3np,3nq,2dtz,3o4,2duf,3oj,2duv,3ow,3ox,3oy,2to5,2to6,2dvb,2to8,2to9,2tom,2ton,2too,2tp3,6xj,6xl,6xr,6xw,6xz,6y0,6y1,6y4,6y6,6y7,6ya,6yb,6yc,6yd,6ye,6yf,6yg,6yh,6yi,6yj,6yk,6yl,6ym,6yn,6yp,3sy,3sz,3t0,3t1,3t2,3t3,6yw,6yx,6yy,6yz,6z0,6z1,6z2,6z3,6z4,3td,ggo,3j2x,3j2y,3j2z,3j30,3j31,3j32,3j33,3ts,gh4,gh5,3uf,3ut,3uu,3v8,3vn,3w0,3w1,3w2,2tva,2tvb,2tvc,2tvr,751,75b,75f,75h,75j,75k,75t,402,403,404,405,406,407,408,409,762,763,764,765,766,767,768,40h,3ja2,3ja3,3ja4,3ja5,3ja6,3ja7,40w,go9,goa,41j,41k,41x,41y,42c,42r,434,435,436,2u2f,71tc,3jez,3jf0,3jf1,3jf2,3jf3,3jff,3jfg,3jfh,3jfi,3jfj,3jfv,3jfw,3jfx,3jfy,3jfz,3jgb,3jgc,3jgd,3jge,3jgf,7cy,7d0,7d1,7d3,7d5,3jgr,3jgs,3jgt,3jgu,3jgv,7dc,7dd,7de,7df,7dg,7dh,7di,7dj,7dk,7dl,7dm,jp0b,jp0c,jp0d,jp0e,jp0f,7ds,7dt,7du,7dv,7dw,7dx,7dy,7dz,7e0,7e1,gve,7e8,7e9,7ea,7eb,7ec,7ed,7ee,7ef,48o,48p,7eo,7ep,7eq,7er,7es,491,492,493,7f4,7f5,7f6,7f7,49g,7fk,7fl,7fm,49v,4a8,4a9,4aa,720g,720h,3a4s,2o0d,3a4u,3a4v,2o0s,3a59,3a5a,3a5b,3a5o,2o1a,2o1o,3a65,2o1q,3a67,7k9,2o24,2o25,2o26,2o27,7kh,7ki,7kj,7kk,7km,7kp,2o2m,4f4,4f5,4f6,4f7,4f8,4f9,4fa,4fb,7l4,4fd,4fe,4fs,4g0,4g1,4g2,7lv,4g4,4g5,4g6,4g7,4gj,4gy,4hc,4hd,727k,3ad9,7rd,2o99,7s0,7s1,7s2,7s3,7s6,7s8,7sg,7sh,7si,7sj,7sk,7sl,7sm,7sn,4mw,4n4,4n5,4n6,7sz,4n8,4n9,4na,4nb,4nn,4o2,4og,4oh,7z9,7zl,7zo,7zp,800,801,802,803,4uc,4ud,4ue,4uf,80g,80h,80i,4ur,80w,80x,4v6,4vk,4vl;1,0,1,1xjk,h,1xjm,1xk0,x,1xk2,1xkh,1xkw,1xkx,1xqo,7l,1xqq,1xr4,81,1xr6,1xrl,3io0,1xs1,1xs2,1xxs,ep,1xxu,1xy8,f5,1xya,1xyp,3iv4,1xz5,1xz6,1xz7,1y4w,lt,1y4y,1y5c,m9,1y5e,1y5t,1y68,3j29,3j2a,3j2b,1yc0,sx,1yc2,1ycg,td,1yci,1ycx,3j9c,3j9d,3j9e,1ydf,1ydg,1ydi,1ydj,1yj4,101,1yj6,1yjk,10h,1yjm,1yk1,1ykg,7cx,3jgi,1ykk,1ykm,3jgx,3jhd,3jht,3ji9,3jip,3jj5,3jjl,3jk1,3jkh,3jkx,3jld,1yq8,175,1yqa,1yqo,17l,1yqq,1yr5,3jnk,1yrl,3jnm,1yrn,1yrr,1yxc,1e9,1yxe,1yxs,1ep,1yxu,1yy9,1yyo,1yyp,3jur,1yys,1yyu,1yyv,1yyx,1z4g,1ld,1z4i,1z4w,1lt,1z4y,1z5d,1z5s,3k1t,3k1u,1z5v,1z5x,1z5y,1z61,1zbk,1sh,1zbm,1zc0,1sx,1zc2,1zch,1tg,1zcw,1zcz,1zd0,1zd1,1zd2,1zd3,1zd6,1zio,1zl,1ziq,1zj4,201,1zj6,1zjl,20j,1zk0,1zk1,1zk2,1zk3,1zk4,1zk5,1zk6,1zk9,1zps,26p,1zpu,1zq8,275,1zqa,1zqp,27n,1zr5,1zr6,1zr7,1zr8,1zr9,1zrb,1zrc,1zww,2dt,1zwy,1zxc,2e9,1zxe,1zxt,1zy9,1zye,2040,2kx,2042,204g,2ld,204i,204x,8xs,205d,8xu,8xv,205p,205r,3l1s,3l1u,3xoz,3l28,3l2a,3xpf,3l2o,3l2p,3l2q,3xpv,3xq8,3l35,3xqa,3xqb,3xqo,3l3l,3xqq,3xqr,3xr4,3l41,3xr6,3xr7,3xrk,3l4h,3xrm,3l4j,3l4w,443l,3l4y,3xs3,4440,3l5d,4442,3xsj,444g,3l5t,444i,3l5v,444w,3l69,444y,3xtf,20b4,2s1,20b6,20bk,2sh,20bm,20c1,94w,20ch,94y,94z,950,20ct,20cu,20cv,3xw0,3xw2,3xw3,3xw4,3xwg,3xwi,3xwj,3xwk,3xww,3xwx,3xwy,3xwz,3xx0,3xxc,3xxd,3xxe,3xxf,3xxg,3xxs,3xxt,3xxu,3xxv,3xxw,3xy8,3xy9,3xya,3xyb,3lb8,3xyo,3xyp,3xyq,3xyr,3xys,3xz4,3xz5,3xz6,3xz7,3xz8,3xzk,3xzl,3xzm,3xzn,3xzo,3y00,3y01,3y02,3y03,3ld0,3y0g,3y0h,3y0i,3y0j,3y0k,20i8,2z5,20ia,20io,2zl,20iq,20j5,1r28,20jl,1r2a,1r2b,9c4,9c5,20jt,20ju,20jw,20jx,20jy,20jz,3y38,3y39,3y3o,3y3p,3y44,3y45,3y4k,3y4l,3y50,3lhx,3y5g,3y5h,3y5w,3y5x,1xhe,3y6c,3y6d,1xht,1xhv,3y6s,3y6t,1xi8,1xi9,1xib,3y78,3lk5,1xir,3y7o,3y7p;1,1,1,3jep,3jf5,3jfl,3jg1,3jgh,3jgx,3jhd,3jht,3ji9,3jip,3jj5,3jjl,3jk1,3jkh,3jkx,3jld,3kzk,43y9,3kzm,3xmr,3xn4,3xn5,3xn6,3l03,3xnk,3xnl,3xnm,3xnn,3l0w,3l0x,3l0y,3l0z,3xts,3xtt,3xtu,3xtv,3xtw,3xu8,3xu9,3xua,3xub,3xuc,3xuo,3xup,3xuq,3xur,3l7o,3l80,3l81,3l82,3l83,3l84,3l8h,1xc2,3y10,3y11,1xch,3y1g,3y1h,1xcw,1xcx,3y1w,3y1x,3y28,3y29,3y2a,3y2b,3y2c,3lf9,3lfk,3lfl,3lfm,3lfn,3lfo,3lg1;1,2,1,3jep,3jf5,3jfl,3jg1,3jgh,3jgx,3jhd,3jht,3ji9,3jip,3jj5,3jjl,3jk1,3jkh,3jkx,3jld;1,3,1,6i8,6ic,6id,6if,6ig,6pg,bvnk,3jep,3jf4,3jf5,3jfk,3jfl,f1gi,3jg0,3jg1,3jg2,3jgg,3jgh,3jgi,3jgw,3jgx,3jgy,3jhc,3jhd,3jhe,3jhs,3jht,3jhu,3ji8,3ji9,3jia,3jio,3jip,3jiq,3jj4,3jj5,3jj6,3jjk,3jjl,3jjm,3jk0,3jk1,3jk2,3jkg,3jkh,3jki,3jkw,3jkx,3jky,3jlc,3jld,3jle,2o5t,2o5u,3aao,3aap,2o6o,3ab6,3ahs,3aia;1,4,1,6bk,6bl,6bm,6bn,6bo,6bp,6bq,6br,6bs,6bt,6bu,6c2,6c3,6c4,6ca,6cr,6cs,6d8,6dc,6dd,6de,6df,6dg,6dh,37q,37r,37s,37t,37u,37v,37w,37x,6dq,3ihc,3ihd,3ihe,3ihf,3ihg,3ihh,6e6,6e7,fvq,6em,6en,bi44,2a9h,2a9i,sjb,pdk,sjd,sje,6f2,6f3,bi4j,2a9w,2a9x,czuu,pe2,sjv,pe4,39p,39q,39r,a0eo,a0ep,bi4y,2aab,2aac,czv9,skg,pep,ski,per,czvo,2tax,2tay,2taz,2tb0,6iq,6is,6iv,6j4,6j5,6j6,6j7,6j8,6j9,6ja,6jb,6jc,6jd,6je,6jf,6jn,6jv,6jw,6kc,6kg,6kh,6ki,6kj,6kk,6kl,3eu,3ev,3ew,3ex,3ey,3ez,3f0,3f1,6ku,3iog,3ioh,3ioi,3ioj,3iok,3iol,6la,g2t,g2u,6lq,6lr,3g7,6m6,6m7,3go,3gp,3gq,3gr,3gs,3gt,3gu,3gv,kn1c,kn1d,kn1e,kn1f,kn1g,g5v4,g5v5,g5v6,g5v7,g5v8,2ti0,2ti1,2ti2,2ti3,2ti4,2ti5,2tii,2tij,6pu,6pw,6q2,6q8,6qb,6qd,6qf,6qg,6qi,6qo,6qp,6qq,6qr,6qs,6qt,6qu,6qv,6qw,6qx,6qy,6qz,6rg,6rk,6rl,6rm,6rn,6ro,6rp,3ly,3lz,3m0,3m1,3m2,3m3,3m4,3m5,6ry,3ivk,3ivl,3ivm,3ivn,3ivo,3ivp,6se,6sf,g9x,6su,6sv,3na,3nb,6ta,6tb,3ns,3nt,6tm,6tn,3nw,3nx,3ny,3nz,2dui,2duj,2duy,2duz,2dve,2dvf,2dvu,2dvv,2tp4,2tp5,2tp6,2tp7,2tp8,2tp9,2tpl,2tpm,2tpn,2tpo,2tq2,2tq3,6x0,6xv,6xw,6xx,6xy,6y0,6y2,6y8,6y9,6ya,6yb,6yc,6yd,6ye,6yf,6yg,6yh,6yi,6yj,6yk,6yo,6yp,6yq,6yr,6ys,6yt,3t2,3t3,3t4,3t5,3t6,3t7,3t8,3t9,3j2o,3j2p,3j2q,3j2r,6z8,ggl,6zi,gh0,gh1,6zy,6zz,3ue,70e,70f,3uv,3uw,3ux,70q,70r,3v0,3v1,3v2,3v3,2e1m,2e1n,2e22,2e23,2e2i,2e2j,2e2y,2e2z,2tw8,2tw9,2twa,2twb,2twc,2twd,2twp,2twq,2twr,2tws,2tx6,2tx7,744,75h,75i,75j,75s,75t,75u,75v,404,405,406,407,408,409,40a,40b,40c,40d,766,3j9s,3j9t,3j9u,3j9v,76m,go3,go4,772,773,41h,41i,77i,77j,41z,420,421,422,423,424,425,426,427,2u3c,2u3d,2u3e,2u3f,2u3g,2u3h,2u3u,2u3v,3jeo,3jep,3jeq,3jf4,3jf5,3jf6,3jfk,3jfl,3jfm,3jg0,3jg1,3jg2,3jgg,3jgh,3jgi,7d3,7d6,7d7,jp00,jp01,jp02,7df,7dg,7dh,7di,7dj,7dk,7dl,7dm,7dn,7do,7dp,7dq,gv7,7dw,7dx,7dy,7dz,7e0,7e1,7e2,7e3,7e4,7e5,7e6,7e7,48k,48l,48m,7ef,7eg,7eh,7ei,7ej,7ek,7el,7em,7en,493,494,495,496,497,498,499,49a,49b,2uah,2uai,2uaj,2uak,2o00,3a4h,2o02,3a4w,3a4y,2o0w,2o0x,2o1c,3a5t,2o1e,2o1s,2o1t,2o1u,7kl,7ko,7kp,7kq,7kr,7ks,4f7,7l0,7l1,7l2,4fb,4fc,4fd,4fe,4ff,4fg,4fh,7la,4fo,4fp,4fq,7lq,7lr,4g7,4g8,4g9,4ga,4gb,4gc,4gd,4ge,4gf,2o82,7rx,7sd,4mt,7sm,7sn,7so,7sp,7sq,7sr,7ss,7st,7su,4na,4nb,4nc,4nd,4ne,4nf,4ng,4nh,4ni,4nj,7zh,7zt,7zu,7zw,4uh,4ui,4uj,4uk;1,0,2,6do,44m4,44os,6ks,44t8,44to,44u4,44uk,44v0,44vg,44vw,454s,6z0,457g,457w,458c,458s,4598,459o,45a4,764,45ek,45h8,45j0,7d8,45lo,45m4,45mk,45n0,45ng,45nw,45oc,45x8,7rg,45zw,460c,460s,4618,461o,4624,462k,468c,46bg,85o,46e4,46ek,46f0,46fg,46fw,46gc,46gs,46po,8jw,46sc,46ss,46t8,46to,46u4,46uk,46v0,1zya,470s,4724,473w,205e,205g,205h,8y4,476k,4770,477g,477w,478c,478s,4798,20cg,20ch,20ck,47i4,20jn,47n0,47ng;1,1,2,44po,44q4,44qk,453w,454s,45b0,45bg,45bw,45ek,45p8,45q4,45ss,45wc,45ws,45x8,464s,4658,465o,4664,4670,46ak,46bg,46cc,46ho,46i4,46ik,46j0,46jg,46jw,46kc,46l8,46lo,46m4,46mk,46to,46vw,46wc,46ws,46x8,46xo,46y4,46yk,46zg,46zw,470c,470s,473w,474s,477w,47a4,47ak,47b0,47bg,47bw,47cc,47cs,47do,47e4,47ek,47f0,47oc,47os,47p8;1,2,2,44jw,44kc,44sc,44yk,4558,455o,456k,4570,457w,458c,45ek,45fg,45jw,45ks,45l8,45lo,45m4,45mk,45qk,45r0,45z0,45zg,460c,460s,4658,4670,467w,46bw,46cc,46d8,46do,46e4,46ek,46f0,46q4,46qk,46rg,46rw,46ss,46t8,46zg,474c,474s,475o,4764,476k,4770,477g,47j0,47jw,47kc,47ks,47l8,47lo;1,4,2,6eo,39c,39d,6ls,3gg,3gh,6sw,3nk,3nl,700,3uo,774,41s,7e8,48w;1,0,-a,6dq,3lni,3lny,6ku,6kv,4km6,3lun,4kmm,3lv3;1,0,-9,6kg,6kh,6ki,6kj,6kk,6kl,6km,6kn,6ko,6kp,6kq,6kr,6ks,6kt,6ku,6kv,4kls,3lu9,4klu,3lub,4klw,3lud,4kly,3luf,4km0,3luh,4km2,3luj,4km4,3lul,4km6,3lun,4km8,3lup,4kma,3lur,4kmc,3lut,4kme,3luv,4kmg,3lux,4kmi,3luz,4kmk,3lv1,4kmm,3lv3;1,0,-8,6dg,3ln8,3lno,6kg,6kh,6ki,6kj,6kk,4kls,3lu9,4klu,3lub,4klw,4km8,3lup,4kma,3lur,4kmc;1,1,-8,3v3h,3v3x,3va5,3val,3vh8,3vh9,3vha,3vho,3vhq,3vi4,3vi6,3voc,3voe,3vos,3vou,3vp8,3vpa,3vvg,3vvi,3vvw,3vvy,3vwc,3vwe,3w2k,3w2l,3w2m,3w30,3w32,3w3g,3w3i,3w9o,3w9q,3wa4,3wa6,3wak,3wam,3wgs,3wgt,3wgu,3wh8,3wha,3who,3whq,3wnw,3wny,3woc,3woe,3wos,3wou,3wv0,3wv1,3wv2,3wvg,3wvi,3wvw,3wvy,3x24,3x26,3x2k,3x2m,3x30,3x32,3x98,3x9a,3x9o,3x9q,3xa4,3xa6,3xgc,3xge,3xgs,3xgu,3xh8,3xha,3xng,3xni,3xnw,3xny,3xoc,3xoe,3xuk,3xul,3xum,3xv0,3xv2,3xvg,3xvi,3y1p;1,0,-7,6di,38zr,38zs,6dl,38zu,38zv,6do,38zx,38zy,38zz,3906,3909,390c,390m,390p,390s,3912,3915,3918,391i,391j,391k,391l,391m,391n,391o,391p,391q,391r,1o65,1o66,6km,396v,396w,6kp,6kq,6kr,6ks,3971,3972,3973,397a,397d,397e,397f,397g,397q,397t,397u,397v,397w,3986,3989,398a,398b,398c,398m,398n,398o,398p,398q,398r,398s,398t,398u,398v,1od9,1oda,6rq,39dz,39e0,39e1,39e2,39e3,39e4,39e5,39e6,39e7,39ee,39eu,39fa,39fq,39fr,39fs,39ft,39fu,39fv,39fw,39fx,39fy,39fz,1okd,1oke,6yu,39l3,6yw,6yx,6yy,6yz,6z0,6z1,6z2,6z3,39li,39lk,39ll,39lm,39ln,39lo,39lp,39lq,39lr,39ly,39m0,39m1,39m2,39m3,39m4,39m5,39m6,39m7,39me,39mg,39mh,39mi,39mj,39mk,39ml,39mm,39mn,39mu,39mv,39mw,39mx,39my,39mz,39n0,39n1,39n2,39n3,1orh,1ori,75y,39s7,760,39s9,39sa,39sb,39sc,39sd,39se,767,39sm,39so,39sv,39t2,39t4,39tb,39ti,39tk,39tr,39ty,39tz,39u0,39u1,39u2,39u3,39u4,39u5,39u6,39u7,1oyl,1oym,7d2,39zb,7d4,39zd,7d6,7d7,7d8,7d9,39zi,7db,39zq,39zs,39zu,39zv,39zw,39zx,39zz,3a06,3a08,3a0a,3a0b,3a0c,3a0d,3a0f,3a0m,3a0o,3a0q,3a0r,3a0s,3a0t,3a0v,3a12,3a13,3a14,3a15,3a16,3a17,3a18,3a19,3a1a,3a1b,1p5p,1p5q,7k6,3a6f,7k8,3a6h,7ka,3a6j,3a6k,3a6l,3a6m,7kf,3a6u,3a6w,3a6y,3a73,3a7a,3a7c,3a7e,3a7j,3a7q,3a7s,3a7u,3a7z,3a86,3a87,3a88,3a89,3a8a,3a8b,3a8c,3a8d,3a8e,3a8f,1pct,1pcu,7ra,3adj,7rc,3adl,7re,7rf,7rg,7rh,7ri,7rj,3ady,3ae0,3ae2,3ae3,3ae4,3ae5,3ae6,3ae7,3aee,3aeg,3aei,3aej,3aek,3ael,3aem,3aen,3aeu,3aew,3aey,3aez,3af0,3af1,3af2,3af3,3afa,3afb,3afc,3afd,3afe,3aff,3afg,3afh,3afi,3afj,1pjx,1pjy,7ye,3akn,7yg,3akp,3akq,3akr,3aks,3akt,3aku,3akv,3al2,3al4,3ali,3alk,3aly,3am0,3ame,3amf,3amg,3amh,3ami,3amj,3amk,3aml,3amm,3amn,1pr1,1pr2,1pr3,85i,3arr,85k,85l,85m,85n,85o,85p,85q,85r,3as6,3as8,3as9,3asa,3asb,3asc,3asd,3ase,3asf,3asm,3aso,3asp,3asq,3asr,3ass,3ast,3asu,3asv,3at2,3at4,3at5,3at6,3at7,3at8,3at9,3ata,3atb,3ati,3atj,3atk,3atl,3atm,3atn,3ato,3atp,3atq,3atr,1py5,1py6,1py7,3ayn,8cm,3ayv,3ayw,3ayx,3ayy,3ayz,3az0,3az1,3az2,3az3,3aza,3azq,3b06,3b0m,3b0n,3b0o,3b0p,3b0q,3b0r,3b0s,3b0t,3b0u,3b0v,8jq,8jr,8js,8jt,8ju,8jv,8jw,8jx,8jy,8jz,3b6e,3b6f,3b6g,3b6h,3b6i,3b6j,3b6k,3b6l,3b6m,3b6n,3b6u,3b6v,3b6w,3b6x,3b6y,3b6z,3b70,3b71,3b72,3b73,3b7a,3b7b,3b7c,3b7d,3b7e,3b7f,3b7g,3b7h,3b7i,3b7j,3b7q,3b7r,3b7s,3b7t,3b7u,3b7v,3b7w,3b7x,3b7y,3b7z;1,0,-6,6dc,38zl,38zm,38zn,38zo,38zp,38zq,38zr,6dk,38zt,38zu,38zv,38zw,38zx,38zy,38zz,3900,3908,390g,390o,390w,3914,391c,391d,391e,391f,391g,391h,391i,391j,391k,391l,391m,391n,391o,391p,391q,391r,4kgo,4kgp,4kgq,4kgr,4kgs,4kgt,4kgu,4kgv,6kg,6kh,6ki,6kj,6kk,6kl,6km,396v,6ko,396x,6kq,6kr,6ks,6kt,6ku,6kv,3974,3975,3976,3977,3978,3979,397a,397c,397e,397f,397g,397h,397i,397j,397k,397l,397m,397n,397o,397p,397q,397s,397u,397v,397w,397x,397y,397z,3980,3981,3982,3983,3984,3985,3986,3988,398a,398b,398c,398d,398e,398f,398g,398h,398i,398j,398k,398l,398m,398n,398o,398p,398q,398r,398s,398t,398u,398v,4knz,fv,39ds,39dt,39du,39dv,39dw,39dx,6rq,39dz,6rs,39e1,6ru,39e3,39e4,39e5,39e6,39e7,39ee,39eg,39ei,39eu,39ew,39ey,39fa,39fc,39fe,39fk,39fl,39fm,39fn,39fo,39fp,39fq,39fr,39fs,39ft,39fu,39fv,39fw,39fx,39fy,39fz,4kv3,39kw,6yp,6yq,6yr,6ys,6yt,6yu,39l3,6yw,39l5,6yy,39l7,6z0,6z1,6z2,6z3,39ld,39le,39lf,39lg,39lh,39li,39lk,39lm,39lo,39lp,39lq,39lr,39lt,39lu,39lv,39lw,39lx,39ly,39m0,39m2,39m4,39m5,39m6,39m7,39m9,39ma,39mb,39mc,39md,39me,39mg,39mi,39mk,39ml,39mm,39mn,39mo,39mp,39mq,39mr,39ms,39mt,39mu,39mv,39mw,39mx,39my,39mz,39n0,39n1,39n2,39n3,4l1v,4l1w,4l1x,4l1y,4l20,4l21,4l22,4l23,4l24,4l25,4l26,4l27,39s0,75t,39s2,39s3,39s4,39s5,39s6,39s7,760,39s9,762,39sb,764,39sd,39se,39sf,39sh,39so,39sq,39ss,39sx,39t4,39t6,39t8,39td,39tk,39tm,39to,39ts,39tt,39tu,39tv,39tw,39tx,39ty,39tz,39u0,39u1,39u2,39u3,39u4,39u5,39u6,39u7,4l8z,39uc,39ud,4l92,4l9b,39z4,7cx,39z6,7cz,7d0,7d1,7d2,7d3,7d4,39zd,7d6,39zf,7d8,39zh,7da,39zj,39zl,39zn,39zo,39zp,39zq,39zr,39zs,39zu,39zw,39zy,3a01,3a03,3a04,3a05,3a06,3a07,3a08,3a0a,3a0c,3a0e,3a0h,3a0j,3a0k,3a0l,3a0m,3a0n,3a0o,3a0q,3a0s,3a0u,3a0w,3a0x,3a0y,3a0z,3a10,3a11,3a12,3a13,3a14,3a15,3a16,3a17,3a18,3a19,3a1a,3a1b,4lg3,3a1g,3pud,4lg6,4lgf,3a68,7k1,3a6a,7k3,7k8,3a6h,7ka,3a6j,7kc,3a6l,7ke,3a6n,3a6p,3a6r,3a6w,3a6y,3a70,3a72,3a75,3a77,3a7c,3a7e,3a7g,3a7i,3a7l,3a7n,3a7s,3a7u,3a7w,3a7y,3a80,3a81,3a82,3a83,3a84,3a85,3a86,3a87,3a88,3a89,3a8a,3a8b,3a8c,3a8d,3a8e,3a8f,4ln7,4ln8,4ln9,4lna,4lnc,4lnd,4lne,4lnf,4lng,4lnh,4lni,4lnj,1eq,1f6,3adc,7r5,3ade,7r7,7r8,7r9,7rc,3adl,7re,3adn,7rg,3adp,7ri,3adr,3adt,3adv,3adw,3adx,3ae0,3ae2,3ae4,3ae6,3ae9,3aeb,3aec,3aed,3aeg,3aei,3aek,3aem,3aep,3aer,3aes,3aet,3aew,3aey,3af0,3af2,3af4,3af5,3af6,3af7,3af8,3af9,3afa,3afb,3afc,3afd,3afe,3aff,3afg,3afh,3afi,3afj,4iov,3ajn,3ak2,3ak3,3akg,7y9,3aki,3akj,3akk,7yd,7yg,3akp,7yi,3akr,7yk,3akt,7ym,3akv,3akx,3al1,3al4,3al6,3al8,3ala,3ald,3alh,3alk,3alm,3alo,3alq,3alt,3alx,3am0,3am2,3am4,3am6,3am8,3am9,3ama,3amb,3amc,3amd,3ame,3amf,3amg,3amh,3ami,3amj,3amk,3aml,3amm,3amn,1pqo,1pqp,1pqq,85c,85d,85e,85f,85g,85h,85i,85j,85k,3art,85m,3arv,85o,3arx,85q,85r,3as0,3as1,3as2,3as3,3as4,3as5,3as6,3as7,3as8,3asa,3asc,3ase,3asf,3asg,3ash,3asi,3asj,3ask,3asl,3asm,3asn,3aso,3asq,3ass,3asu,3asv,3asw,3asx,3asy,3asz,3at0,3at1,3at2,3at3,3at4,3at6,3at8,3ata,3atb,3atc,3atd,3ate,3atf,3atg,3ath,3ati,3atj,3atk,3atl,3atm,3atn,3ato,3atp,3atq,3atr,1pxs,1pxt,1pxu,4j2y,4j2z,4j30,4j31,4j32,4j33,3axk,1zx,3ay0,20d,3ayg,20t,20u,3ayo,3ayp,3ayq,3ayr,3ays,3ayt,3ayu,3ayv,3ayw,3ayx,3ayy,3ayz,3az0,3az1,3az2,3az3,3b0g,3b0h,3b0i,3b0j,3b0k,3b0l,3b0m,3b0n,3b0o,3b0p,3b0q,3b0r,3b0s,3b0t,3b0u,3b0v,8jk,8jl,8jm,8jn,8jo,8jp,8jq,8jr,8js,8jt,8ju,8jv,8jw,8jx,8jy,8jz,3b68,3b69,3b6a,3b6b,3b6c,3b6d,3b6e,3b6f,3b6g,3b6h,3b6i,3b6j,3b6k,3b6l,3b6m,3b6n,3b6o,3b6p,3b6q,3b6r,3b6s,3b6t,3b6u,3b6v,3b6w,3b6x,3b6y,3b6z,3b70,3b71,3b72,3b73,3b74,3b75,3b76,3b77,3b78,3b79,3b7a,3b7b,3b7c,3b7d,3b7e,3b7f,3b7g,3b7h,3b7i,3b7j,3b7k,3b7l,3b7m,3b7n,3b7o,3b7p,3b7q,3b7r,3b7s,3b7t,3b7u,3b7v,3b7w,3b7x,3b7y,3b7z,4jhb,952,953,954,955,956,957,958,959,3exi,3exj,3exk,3exl,3exm,3exn,3exo,3exp,3bs6,3bs7,3bs8,3bs9,3bsa,3bsb,3bsc,3bsd,3i46,3i47,3i48,3i49,3i4a,3i4b,3i4c,3i4d,3lae,3laf,3lag,3lah,3lai,3laj,3lak,3lal,3ogm,3ogn,3ogo,3ogp,3ogq,3ogr,3ogs,3ogt,3rmu,3rmv,3rmw,3rmx,3rmy,3rmz,3rn0,3rn1,3ut2,3ut3,3ut4,3ut5,3ut6,3ut7,3ut8,3ut9,3xza,3xzb,3xzc,3xzd,3xze,3xzf,3xzg,3xzh,415i,415j,415k,415l,415m,415n,415o,415p,44bq,44br,44bs,44bt,44bu,44bv,44bw,44bx,47hy,47hz,47i0,47i1,47i2,47i3,47i4,47i5,9c6,20jr,20js,20jt,20ju,20jv,20jw,9cd,3f4m,3f4t,3bza,3bzh,3iba,3ibd,3ibe,3ibf,3ibh,3lhi,3lhp,3onq,3ont,3onu,3onx,3rty,3ru4,3ru5,3v06,3v0d,3y6e,3y6l,41cm,41cn,41co,41cr,41ct,44iu,44iz,44j1,47p2,47p9;1,1,-6,9q44,9q45,9q46,9q47,9q48,9q49,9q4a,9q4b,9q4c,9q4d,9q4e,9q4f,9q4k,9q4l,9q4m,9q4n,9q4o,9q4p,9q4q,9q4r,9q4s,9q4t,9q4u,9q4v,1x0l,1x0m,1x0n,1x0o,1x0p,1x0q,1x0r,1x0s,1x0t,1x0u,9qb8,9qbj,9qbo,9qbz,4ah2,4ah3,4ah4,4ah5,4ah6,4ah7,4ah8,4ah9,4dna,4dnb,4dnc,4dnd,4dne,4dnf,4dng,4dnh,4gti,4gtj,4gtk,4gtl,4gtm,4gtn,4gto,4gtp,4jzq,4jzr,4jzs,4jzt,4jzu,4jzv,4jzw,4jzx,3upy,3upz,3uq0,3uq1,3uq2,3uq3,3uq4,3uq5,4n6e,4n6f,4n6g,4n6h,4n6i,4n6j,4n6k,4n6l,1x7p,1x7q,1x7r,1x7s,1x7t,1x7u,1x7v,1x7w,1x7x,1x7y,9qic,9qin,9qis,9qj3,4ao6,4aod,4due,4dul,4h0m,4h0t,4k6u,4k6y,4k71,3ux2,3ux5,3ux9,4ndi,4ndp,1xet,1xeu,1xf1,1xf2,9qpg,9qpr,9qpw,9qq7;1,0,-5,6dc,6dd,38zm,6df,3ih2,3ryf,3ih4,3ih5,3ih6,3ih7,3ih8,3ih9,3iha,3ihb,3900,3901,3903,390g,390h,390j,390w,390x,390z,391c,391d,391e,391f,6kg,6kh,396q,6kj,3io6,3s5j,3s5k,3s5l,3s5m,3s5n,3s5o,3s5p,3s5q,3s5r,3974,3975,3977,397k,397l,397n,3980,3981,3983,398g,398h,398i,398j,39ds,39dt,39du,6rn,39eb,39er,39f5,39f7,39fk,39fl,39fm,39fn,6yo,6yp,39ky,6yr,39lc,39ld,39lf,39ls,39lt,39lv,39m8,39m9,39mb,39mo,39mp,39mq,39mr,75s,75t,39s2,75v,39sg,39sh,39sj,39sw,39sx,39sz,39tc,39td,39tf,39ts,39tt,39tu,39tv,7cw,7cx,39z6,7cz,39zk,39zl,39zn,3a00,3a01,3a03,3a0g,3a0h,3a0j,3a0w,3a0x,3a0y,3a0z,7k0,7k1,3a6a,7k3,3a6o,3a6p,3a6r,3a74,3a75,3a77,3a7k,3a7l,3a7n,3a80,3a81,3a82,3a83,3adc,3add,3ade,7r7,3adv,3aeb,3aer,3af4,3af5,3af6,3af7,4iog,3akg,3akh,3aki,7yb,3akz,3alf,3alv,3am8,3am9,3ama,3amb,4ivk,4ivl,85c,85d,85e,85f,3as0,3as1,3as2,3as3,3asg,3ash,3asi,3asj,3asw,3asx,3asy,3asz,3atc,3atd,3ate,3atf,4j2o,4j2p,4j2q,3ayo,3ayp,3ayq,3ayr,3b0g,3b0h,3b0i,3b0j,4j9s,4j9t,8jk,8jl,8jm,8jn,3b68,3b69,3b6a,3b6b,3b6o,3b6p,3b6q,3b6r,3b74,3b75,3b76,3b77,3b7k,3b7l,3b7m,3b7n,4jgw,9c9,9ca,9cb,9cc,9cd,9ce,9cf,20k9,20ka,20kb,20kc,20kd,20ke,20kf;1,0,-4,3igw,3igx,3igy,3igz,3ih0,3ih1,3ih2,3ih3,3ih4,3ih5,3ih6,3ih7,3ih8,3ih9,3rym,3s5c,3s5d,3s5e,3s5f,3s5g,3s5h,3s5i,3s5j,3s5k,3s5l,3s5m,3s5n,3s5o,3s5p,3s5q,766,767,4bq6,4bq7,7d9,4bx9,4bxq,4bxr,7kc,4c4c,3a7g,4c4t,4c4u,3a7w,4c59,4c5b,3a8c,7rg,4cbg,3aek,4cbx,4lto,4ccd,4cce,4ccf,3afg,4cct,7yj,7yk,4cij,4cik,3alo,3am4,4cjh,4cji,4cjj,3amk,4cjz,ie9b,85n,4cpn,4cq4,4cql,4cr2,4cr3,4crj,4crz,8cr,4cwr,3azw,4cx9,3b0c,4cxp,3b0s,4cy6,4cy7,4cyn,8jv,8jw,8jx,4d3v,4d3w,4d3x,3b70,4d4d,4mm4,4d4t,4d4u,3b7w,4d59,4d5b,8r0,4db0,3be4,4dbh,3bek,4dbx,4dby,4dbz,3bf0,8xt,8y4,g501,4di4,4dil,4dim,4dj3,94x,959,20cx,4dp9,g57l,4dpq,4dpr,9c0,9c1,9ce,9cf,20k0,20k1,4dwe,4dwf,20kh,g5f5;1,0,-3,6ks,6kt,6ku,6kv,gorg,gllp,gllq,gorj,i6i4,i6i7,gosc,gosf,i6j0,agel,agem,i6j3,6ru,6rv,6rw,6rx,6ry,6rz,3sd6,3sd7,3sd8,3ivx,3ivy,3sdb,3sdm,3sdn,3sdo,3sdr,3se2,3se3,jrlo,jrlr,3sei,3cln,l30s,aglp,aglq,l30v,3sey,3sez,3cm4,3cm5,3cm6,3cm7,3sfe,3sff,3sfg,3fsd,3fse,3sfj,6yy,6yz,6z0,6z1,6z2,6z3,3ska,3skb,3pek,3pel,3pem,3pen,3skq,3skr,3sl6,3csq,3sm2,3smi,3smj,3fzg,3fzh,3fzi,3fzj,7b23,gm2k,gm2l,gm2m,gm2n,75s,75t,761,762,763,764,765,766,767,4bps,4bpt,92e1,3sre,3ja3,3plo,3mfx,3mfy,3plr,byp5,3sru,92ex,dgfu,byq1,f4i2,3d0a,3stm,3g6j,3g6k,3g6l,3g6m,3g6n,8zaz,jovx,7b9o,gma5,gma6,7b9r,7cy,7d5,7d6,7d7,7d8,7d9,7da,7db,4bwy,8zfd,bvq2,3jh7,3pss,3mn1,3mn2,3psv,4bxc,4bxd,ah6x,ah6y,3d7e,3gdm,3gdn,3gdo,3gdp,3gdq,3gdr,8zi3,8zik,gmh9,ddji,ddjj,8zj1,ddjy,4dv,18j,7k9,7ka,7kb,7kc,7kd,7ke,7kf,4c43,92s9,3t5m,3job,3pzw,3mu5,3mu6,3pzz,4c4h,4c4i,bz3d,3t62,4c4w,92t5,dgu2,bz49,f4wa,3dei,3t7u,3gkr,3gks,3gkt,3gku,3gkv,8zp7,jpa4,7bnw,jpal,jpam,7bnz,7r7,7re,7rf,7rg,7rh,7ri,7rj,4cb7,3tcq,3tcr,3q70,3q71,3q72,3q73,4cbm,3td6,3td7,4cc0,4cc1,3tdm,3dl6,3tei,3tey,3tez,3grw,3grx,3gry,3grz,7buj,jph8,jph9,jpha,jphb,7ya,7yc,7yi,7yj,7yk,7yl,7ym,7yn,4cia,4cic,3tju,3tjv,3tjw,3k2l,3k2m,3tjz,4ciq,4cir,3tka,3tkb,3tkc,3tkf,4cj5,3tkq,3tkr,gq64,gq67,4cjk,3tl6,3dsb,i7ws,ahsd,ahse,i7wv,3tlm,3tln,3dss,3dst,3dsu,3dsv,3tm2,3tm3,3tm4,3gz1,3gz2,3tm7,85g,85o,85p,85q,85r,4cpg,jsyk,jpst,jpsu,jsyn,4cpv,l4do,l4dr,4cq9,4cqa,jszg,jszj,4cqo,l4ek,l4el,l4em,l4en,8ck,4cwk,4cwz,4cxd,4cxe,4cxs,8jo,4d3o,4d42,4d43,4d4h,4d4w,8qr,4dar,4db6,4dbk,4dbl,8xv,4dhv,4di9,4dia,4dio,94y,4doy,4dpc,4dpd,9c0,9c1,4dw0,4dw1;1,0,-2,6dh,4tvq,4tvr,4tvs,4tvt,4tvu,4tvv,6do,53dh,4qqe,4qqj,53do,53dx,4qqu,4qqz,53e4,53ed,53ek,53et,53f0,53f9,509i,53fg,53fp,50a2,53fw,53g5,50ae,50ai,50aj,53gc,53gl,56me,56mf,56mg,56mh,56mi,56mj,53gs,6kl,4u2u,4u2v,4u2w,4u2x,4u2y,4u2z,6ks,53kl,59w6,4qxn,53ks,53l1,59wm,59wr,53l8,53lh,4qye,4qyj,53lo,53lx,53m4,53md,50gp,53mk,53mt,50h5,53n0,53n9,50hi,50hl,53ng,53np,56ti,56tj,56tk,56tl,56tm,56tn,53nw,6rk,6rl,6rp,4u9y,4u9z,4ua0,4ua1,4ua2,4ua3,6rw,3scw,3scx,53rp,5a3a,4r4r,53rw,3sdc,3sdd,53s5,4r52,5a3v,53sc,3sds,3sdt,53sl,4r5i,4r5n,53ss,3clc,3se9,53t1,4r5y,4r63,53t8,3seo,3sep,53th,53to,3sf4,3sf5,53tx,53u4,53ud,50on,50oo,50op,53uk,53ut,570m,570n,570o,570p,570q,570r,53v0,6yo,6yp,6yt,4uh2,4uh3,4uh4,4uh5,4uh6,4uh7,6z0,3sk0,3sk1,53yt,4rbq,5aaj,53z0,3skg,3skh,53z9,4rc6,4rcb,53zg,3skx,53zp,4rcm,4rcr,53zw,3csh,5405,540c,3slt,540l,540s,3sm8,3sm9,5411,5418,7b1s,541h,50vs,50vt,541o,541x,577q,577r,577s,577t,577u,577v,5424,75s,75t,75u,75x,4uo6,4uo7,4uo8,4uo9,4uoa,4uob,764,3j9s,3sr5,dgeq,545x,4riu,4riz,5464,3srl,f4gy,546d,4rja,4rjf,546k,92ep,dgfm,546t,5470,bypt,f4hu,5479,547g,3d01,547p,5120,547w,3g68,3std,5485,512h,548c,ddbk,548l,512w,512x,512y,548s,5491,57eu,57ev,57ew,57ex,57ey,57ez,5498,112,7cw,7cx,7cy,7d1,4uva,4uvb,4uvc,4uvd,4uve,4uvf,7d8,3jgw,3jgx,ddg2,54d1,dmxi,7r6f,dmxk,95qx,7r6i,95qz,54d8,54dh,fazq,4y1z,4y20,4y21,4y22,c223,54do,54dx,dmye,95rr,attk,attl,dmyi,95rv,54e4,ah6p,ah6q,54ed,fb0m,attz,atu0,atu1,atu2,c22z,54ek,3d75,54et,54f0,3gdc,3gdd,54f9,54fg,ddio,54fp,51a2,54fw,54g5,57ly,57lz,57m0,57m1,57m2,57m3,54gc,186,7k0,7k1,7k2,7k5,4v2e,7k7,7k8,7k9,7ka,7kb,7kc,3jo0,3t5d,dgsy,54k5,54k6,54k7,54k8,54k9,54ka,54kb,54kc,3t5t,f4v6,54kl,54km,54kn,54ko,54kp,54kq,54kr,54ks,92sx,dgtu,54l1,54l2,54l3,54l4,54l5,54l6,54l7,54l8,bz41,f4w2,54lh,54li,54lj,54lk,54ll,54lm,54ln,54lo,3de9,54lx,54ly,54lz,54m0,54m1,54m2,54m3,54m4,3gkg,3t7l,54md,54me,54mf,54mg,54mh,54mi,54mj,54mk,ddps,54mt,54mu,54mv,54mw,54mx,54my,54mz,54n0,54n9,54na,54nb,54nc,54nd,54ne,54nf,54ng,7r4,7r5,3tcg,3tch,3tcw,3tcx,3tdd,3dkx,3te9,3teo,3tep,7bu8,7y8,7y9,3tjk,3tjl,3tk0,3tk1,3tkg,3tkh,3ds0,3tkx,3tlc,3tld,3tls,3tlt,a09x,htk6,htk7,htk8,htk9,htka,htkb,htkc,htkd,htke,htkf;1,0,-1,205p,2t5,20cu,20cv,309,20jz,a09s;1,4,-1,6en,6f1,6f2,6f3,6fh,6fi,6fj,3a4,6fx,6fy,6fz,6ga,6gb,6gd,6ge,6gf,3ay,3az,3b0,3b1,3b2,3b3,6rjx,6rjy,6rjz,6lb,6lq,6lr,6m6,3gf,3gt,3gu,3h8,6nf,3i3,3i4,3i5,3i6,3i7,6sv,6t9,6ta,3nj,3nx,6tq,6u2,6u3,3oc,3oe,3oq,6uj,3p7,3p8,3p9,3pa,3pb,71fi,6zy,6zz,70c,70d,70e,3un,70s,3v1,70u,3vg,71a,71n,71q,3wb,3wc,3wd,3we,3wf,71ml,71mm,71mn,773,77i,41r,425,77y,78b,42k,78e,78r,78u,43e,43f,43g,43h,43i,43j,71to,71tp,i0vy,71tr,7e7,7el,7em,7en,7f0,499,7f2,7f3,49o,7fi,7fj,7fv,7fy,7fz,4aj,4ak,4al,7ge,4an,2eha,2ehq,2ei6,720r,720s,bpj1,2ubi,es5b,7lb,7lq,7lr,4gd,4ge,4gf,4gs,4h6,4h7,4ho,4hp,4hq,4hr,727w,727x,kuf2,727z,7sf,7st,7su,7sv,4nh,4ni,4nj,4nw,4ob,4os,4ot,4ou,4ov,72f1,72f2,72f3,80d,80e,80f,80s,80t,80u,80v,4vf,818,819,81a,81b,4vw,4vx,4vy,4vz,72m6;1,5,-1,71n1,gfta,71n3,i0pq,71u4,8pvx,bpce,d72n,bpct,8pwe,erz3,2u5q,7219,jlzi,721b,ku8u,728e;1,a,-1,m7m,meq,mlu,msy,n02,n76,nea,nle,nsi,nzm,o6q,odu,oky,os2,oz6,p6a;2,0,0,1f,1xkx,1xkz,1xl1,1xl2,1xl4,6do,6dp,1o3y,1o3z,3v4s,3v4t,3v58,3v59,3v5o,3v5p,3ij0,3v65,3v6k,3v6l,3v70,3v71,1ui6,3v7g,3v7h,1uim,3v7w,3v7x,1uj2,3v8c,3v8d,3ilo,3v8t,3v98,3v99,1xs2,1xs7,6kr,6ks,1ob1,1ob2,1rgv,3vbv,3vbw,3vcb,3vcc,3ipn,3vcs,3vd7,3vd8,1uoe,1uof,3vdn,3vdo,1uou,3ve3,3ve4,1up9,3vej,3vek,3vez,3vf0,3vff,3vfg,3isr,3vfw,3vgb,3vgc,1xza,1xzd,6rv,6rw,1oi5,1rny,1rnz,3viz,3vj0,3iwb,3vjg,3vjv,3vjw,3vkb,3vkc,1uvi,1uvj,3vkr,3vks,3vl7,3vl8,3vln,3vlo,3vm3,3vm4,1ux9,3vmj,3vmk,1uxp,3izv,3vn0,3vnf,3vng,1uyl,1y69,1y6d,1y6f,1y6g,1y6h,1y6i,1y6j,1y6k,1y6l,1y6m,1y6n,422j,3vr0,422z,3vrg,423f,3vrw,423v,3vsc,424b,3vss,1v3x,424r,3vt8,4257,3vto,425n,3vu4,1v59,4263,3vuk,1v5p,1ydd,1ydh,1ydk,1ydl,763,764,1owd,1s26,1s27,3vx7,3vx8,3jaj,3vxo,3vy3,3vy4,3vyj,3vyk,1v9r,3vyz,3vz0,3vzf,3vzg,3vzv,3vzw,3w0b,3w0c,1vbh,3w0r,3w0s,3je3,3w18,3w1n,3w1o,1yki,1ykj,1ykk,1ykl,1yko,7d7,7d8,1p3h,1p3i,1s9b,3w4b,3w4c,3w4r,3w4s,3ji3,3w58,3w5n,3w5o,1vgu,1vgv,3w63,3w64,1vh9,1vha,3w6j,3w6k,1vhp,3w6z,3w70,1vi5,3w7f,3w7g,1vil,3w7v,3w7w,3jl7,3w8c,3w8r,3w8s,1yrm,1yrn,1yro,1yrq,1yrr,1yrs,1yrt,7kc,7kd,1pam,1pan,3wbg,3wbh,3wbw,3wbx,3wcc,3wcd,3jpo,3wct,3wd8,3wd9,3wdo,3wdp,3we4,3we5,3wek,3wel,3wf0,3wf1,3jsc,3wfh,3wfw,3wfx,1yyp,1yyt,1yyu,1yyv,7rh,7ri,1phr,3wil,3wim,3wj1,3wj2,3wjh,3wji,3wjx,3wjy,3jx9,3wke,3wkt,3wku,3wl9,3wla,3wlp,3wlq,3wm5,3wm6,3jzh,3wmm,3wn1,3wn2,1z5s,1z5t,1z5u,1z5w,1z5y,7ym,7yn,3wpq,3wpr,3wq6,3wq7,3wqm,3wqn,3wr2,3wr3,3wri,3wrj,3k4u,3wrz,3wse,3wsf,3wsu,3wsv,3wta,3wtb,3k6m,3wtr,3wu6,3wu7,1zcm,1zcx,1zcz,1zd1,1zd2,85r,3wwv,3wxb,3wxr,3wy7,3wyn,3wz3,3kcf,3wzz,3x0f,3kdr,3x1b,1zk0,1zk1,1zk2,1zk7,1zr5,1zrd,1zrj,2ez,1zy7,1zye,1zyg,1zyh,1zyj,1zyk,1zym,1zyn,205j,205m,205o,205p,205q,205r,2ta,20cs,20ct,20cu,20cv,20ju,20jw,20jx,20jy;2,1,0,3v2k,3v2l,3v30,3v31,3v3g,3v3h,3igs,3v3x,3v3y,1uf3,3ih9,3iha,3v4f,3ihr,3v9n,3v9o,3va3,3va4,3vaj,3vak,3inv,3inw,3vb1,3iod,3vbi,3vbj,3iou,3iov,3vgr,3vgs,1urx,3vh7,3vh8,3vhn,3vho,3iuz,3iv0,3vi5,3ivh,3vim,3ivy,3vj3,3iwf,41zf,3vnw,41zv,3voc,1uzh,420b,3vos,3j23,3j24,3vp9,1v0e,3j2k,3j2l,3vpq,1v0v,3j31,3j32,3vq7,3j3i,3j3j,3j3z,1v3z,1v4e,1v4f,1v4u,1v5a,1v5r,3vuz,3vv0,3vvf,3vvg,3vvv,3vvw,1v71,3j97,3j98,3vwd,1v7i,3j9p,3vwu,3ja6,3vxb,3jan,3w23,3w24,3w2j,3w2k,3w2z,3w30,3jgb,3jgc,3w3h,3jgt,3w3y,3w3z,3jha,3jhb,3w98,3w99,3w9o,3w9p,3wa4,3wa5,3jng,3wal,3wam,3jnx,3jny,3wb3,3jof,3wgd,3wge,3wgt,3wgu,3wh9,3wha,3jul,3whq,3whr,3jv2,3jv3,3wni,3wnj,3wny,3wnz,3k1a,3wof,3k1q,3k1r,3wun,3k7z,3wvj,3k8v;2,e,0,390c,390d,390e,390f,397f,397g,397h,397i,397j,39ek,39el,39em,39en,39lo,39lq,39lr;2,f,0,1uhq,1uhr,1ui6,1ui7,1uim,1uin,1uj2,1uj3,1uji,20v3,1ujy,1uou,1uov,1upa,1upb,1upq,1upr,1uq6,1uq7,2126,1uqn,1uvy,1uvz,1uwe,1uwf,1uwu,1uwv,1uxa,1uxb,1uxq,1uxr,1uy6,1v32,1v33,1v3i,1v3j,1v3y,1v3z,1v4e,1v4f,21ge,1v4v,1va6,1va7,1vam,1van,1vb2,1vb3,1vbi,1vbj,1vby,1vbz,1vce,1vha,1vhb,1vhq,1vhr,1vi6,1vi7,1vim,1vin,21um,1vj3,1voe,1vof,1vou,1vov,1vpa,1vpb,1vpq,1vpr,1vq6,221r,1vqm;2,0,1,1xjk,h,1xjm,1xk0,x,1xk2,1xkh,1xkq,1n,1xkt,1r9c,1xkx,1r9e,1o3n,1o3o,6dh,6di,1xl6,1xl8,1xl9,1xlb,3v4l,3v4m,3v51,3v52,3v5h,3v5i,3v5x,3iiu,3v6d,3v6e,3v6t,3v6u,3v79,3v7a,3v7p,3v7q,3v85,3v86,3v8l,3ili,3v91,3v92,1xqo,7l,1xqq,1xr4,81,1xr6,1xrl,1rgg,1xs1,1rgi,1rgj,1oas,1oat,6km,6kn,1xs9,1xsa,1xsb,3vbq,3vbr,3vc6,3vc7,3vcm,3ipj,1uo2,1uo3,3vd2,3vd3,1uoj,1uok,3vdi,3vdj,3vdy,3vdz,3vee,3vef,3veu,3vev,1uqd,3vfa,3vfb,1uqt,3vfq,3isn,3vg6,3vg7,1xxs,ep,1xxu,1xy8,f5,1xya,1xyp,1ohs,1oht,1ohu,1rnn,1rno,1ohx,6rq,6rr,1xzd,1xzi,1xzj,1xzk,1xzl,1xzm,3viu,3viv,1y00,1y01,1y02,3vja,3iw7,1y0g,1y0h,1y0i,3vjq,3vjr,1uv4,1uv6,3vk6,3vk7,1uvo,3vkm,3vkn,1uw4,1uw5,3vl2,3vl3,3vli,3vlj,1ux1,3vly,3vlz,3vme,3vmf,3vmu,3izr,1uyd,3vna,3vnb,1y4w,lt,1y4y,1y5c,m9,1y5e,1y5t,1oow,n5,1ooy,1y6b,1y6c,1y6d,1y6e,1y6f,1y6g,1y6h,1y6i,1y6n,1y6o,1y6q,1y74,1y76,1y7k,1y7l,1y7m,3vqu,422f,3vra,422v,3vrq,423b,1v39,3vs6,423r,1v3p,3vsm,4247,3vt2,424n,3vti,4253,3vty,425j,1v5h,3vue,425z,1yc1,1ych,1ow0,1ow1,1ow2,1s1v,1s1w,1ow5,75y,75z,1ydk,1ydl,1ydm,1ydo,1yds,1ydt,1ydu,3vx2,3vx3,1ye8,1ye9,1yea,3vxi,3jaf,1yeo,1yep,1yeq,3vxy,3vxz,1v9c,1v9e,1v9f,3vye,3vyf,3vyu,3vyv,3vza,3vzb,3vzq,3vzr,3w06,3w07,3w0m,3w0n,1vc5,3w12,3jdz,3w1i,3w1j,1s8w,1ykh,1s8y,1s8z,1p38,1p39,7d2,7d3,1ykp,1ykq,1ykr,3w46,3w47,3w4m,3w4n,3w52,3jhz,1vgj,3w5i,3w5j,3w5y,3w5z,3w6e,3w6f,1vhw,3w6u,3w6v,1vid,3w7a,3w7b,1vit,3w7q,3w7r,3w86,3jl3,3w8m,3w8n,1sg0,1yrl,1sg2,1pab,1pac,7k5,7k6,1yrt,1yrv,1yry,3wb9,3wba,3wbp,3wbq,3wc5,3wc6,1vnn,1vno,3wcl,3jpi,1vo4,3wd1,3wd2,1vok,3wdh,3wdi,1vp0,3wdx,3wdy,3wed,3wee,3wet,3weu,3wf9,3js6,3wfp,3wfq,1phc,1yyp,1phe,1phf,7r8,7r9,1yyz,1yz0,1yz1,1yz3,3wic,3wid,3wis,3wit,3wj8,3wj9,3wjo,3wjp,3wk4,3jx1,3wkk,3wkl,1vw3,3wl0,3wl1,1vwi,3wlg,3wlh,1vwx,1vwy,3wlw,3wlx,1vxf,3wmc,3jz9,1vxu,3wms,3wmt,1ml,7y8,1z5t,7ya,7yb,7yc,1z62,1z63,1z65,3wpc,3wpe,3wpf,3wpg,3wps,3wpu,3wpv,3wpw,3wq8,3wq9,3wqa,3wqb,3wqc,3wqo,3wqp,3wqq,3wqr,3wqs,3wr4,3wr5,3wr6,3wr7,3wr8,3wrk,3wrl,3wrm,3wrn,3k4k,3ws0,3ws1,3ws2,3ws3,3ws4,3wsg,3wsh,3wsi,3wsj,3wsk,3wsw,3wsx,3wsy,3wsz,3wt0,3wtc,3wtd,3wte,3wtf,3k6c,3wts,3wtt,3wtu,3wtv,3wtw,85c,1zcx,85e,85f,1zd6,1zd8,3k9c,3k9e,3wwj,3k9s,3k9u,3wwz,3ka8,3ka9,3kaa,3wxf,3wxs,3kap,3wxu,3wxv,3wy8,3kb5,3wya,3wyb,3wyo,3kbl,3wyq,3wyr,3wz4,3kc1,3wz6,3kc3,3kcg,43b5,3kci,3wzn,43bk,3kcx,43bm,3x03,43c0,3kdd,43c2,3kdf,43cg,3kdt,43ci,3x0z,1zk0,1zk1,1zkc,27m,1zr4,1zr6,1zrh,1zya,1zyb,1zyc,1zyi,1zyj,205h,205l,205o,205p,20cg,20ck,20cl,20co,20cr,20ct,20jk,20jl,20jp,20jq,20jr,20js,20jv,20jw,20jx;2,1,1,3v2d,3v2e,3v2t,3v2u,3v39,3v3a,1ueo,1uep,3v3o,3v3p,3igm,3v40,3v41,3v42,3v43,3ih0,3ih1,3ihc,3ihd,3ihe,3ihf,3iht,1uip,1uj5,1ujl,3v9i,3v9j,3v9y,3v9z,3vae,3vaf,3vat,3inq,3inr,1um9,3vb7,3vb8,3io5,3vbk,3vbl,3vbm,3ioj,3iok,3iow,3iox,3ioy,3ipd,1upd,1upt,1uqp,1ur5,3vgm,3vgn,3vh2,3vh3,3vhi,3vhj,3vhx,3iuu,3iuv,3vic,3iv9,1utt,1utu,3vir,3ivo,3vj4,3vj5,3vj6,3iw3,3iwg,3iwh,3iwi,3iwx,1uw1,1uwh,218g,218h,218i,218w,218x,218y,219c,219d,219e,1uy9,1uyt,3vnq,41zb,3vo6,41zr,3vom,4207,3vp1,3j1y,3j1z,1v0j,3vpg,3j2d,3j2e,1v0w,1v0y,3vpv,3j2s,3j2t,3vq8,1v1d,3vqa,3j37,3j38,3j3k,1v1t,3j3m,3j3n,3j40,1v29,3j42,1v2p,1v34,1v35,1v36,1v3k,1v3l,1v3m,1v3n,21fk,21fl,21fm,1v43,1v44,21g0,21g1,21g2,1v4k,21gg,21gh,21gi,1v4z,1v50,1v5c,21gx,1v5e,1v5f,1v5x,3vuu,3vuv,1v6d,3vva,3vvb,3vvq,3vvr,1v78,3vw5,3j92,3j93,3vwk,3j9h,1v81,3vwz,3j9w,3vxc,3vxd,3vxe,3jab,3jao,3jap,3jaq,3jb5,1va9,1vap,21mo,21mp,21mq,21n4,21n5,21n6,21nk,21nl,21nm,1vch,3w1y,3w1z,3w2e,3w2f,1vdx,3w2u,3w2v,1ve9,1vec,3w39,3jg6,3jg7,1vep,3w3n,3w3o,3jgl,3w40,3w41,3w42,3jgz,3jh0,3jhc,3jhd,3jhe,3jht,1vht,1vi9,1vj5,1vjl,3w91,3w92,3w9h,3w9i,3w9x,3w9y,1vlc,1vld,3wac,3wad,3jna,3wao,3wap,3waq,3war,3jno,3jnp,3jo0,3jo1,3jo2,3jo3,3joh,1vpd,1vpt,1vq9,1vr5,1vr6,3wg4,3wg5,1vrk,3wgk,3wgl,1vs1,3wh0,3wh1,3whc,3whd,3whe,3whf,3whg,3jud,3juo,3jup,3juq,3jur,3jus,3jv5,3wn4,3wn5,3wn6,3wn7,3wn8,3wnk,3wnl,3wnm,3wnn,3wno,3wo0,3wo1,3wo2,3wo3,3k10,3k1c,3k1d,3k1e,3k1f,3k1g,3k1t,3k74,435t,3k76,3wub,3wuo,3wup,3wuq,3k7n,3wv4,3wv5,3wv6,3wv7,3k8g,3k8h,3k8i,3k8j;2,2,1,21a9,21ap,21b5,21bl,21c1,21ch,21cx,21dd,21dt,21e9,21ep,21f5,21fl,21g1,21gh,21gx;2,3,1,21a9,21ap,21b5,21bl,21c1,21ch,21cx,21dd,21dt,21e9,21ep,21f5,21fl,21g1,21gh,21gx;2,4,1,21a9,21ap,21b5,21bl,21c1,21ch,21cx,21dd,21dt,21e9,21ep,21f5,21fl,21g1,21gh,21gx;2,5,1,21a9,21ap,21b5,21bl,21c1,21ch,21cx,21dd,21dt,21e9,21ep,21f5,21fl,21g1,21gh,21gx;2,6,1,21a9,21ap,21b5,21bl,21c1,21ch,21cx,21dd,21dt,21e9,21ep,21f5,21fl,21g1,21gh,21gx;2,7,1,21a9,21ap,21b5,21bl,21c1,21ch,21cx,21dd,21dt,21e9,21ep,21f5,21fl,21g1,21gh,21gx;2,8,1,21a9,21ap,21b5,21bl,21c1,21ch,21cx,21dd,21dt,21e9,21ep,21f5,21fl,21g1,21gh,21gx;2,9,1,21a9,21ap,21b5,21bl,21c1,21ch,21cx,21dd,21dt,21e9,21ep,21f5,21fl,21g1,21gh,21gx;2,a,1,21a9,21ap,21b5,21bl,21c1,21ch,21cx,21dd,21dt,21e9,21ep,21f5,21fl,21g1,21gh,21gx;2,b,1,21a9,21ap,21b5,21bl,21c1,21ch,21cx,21dd,21dt,21e9,21ep,21f5,21fl,21g1,21gh,21gx;2,c,1,21a9,21ap,21b5,21bl,21c1,21ch,21cx,21dd,21dt,21e9,21ep,21f5,21fl,21g1,21gh,21gx;2,d,1,21a9,21ap,21b5,21bl,21c1,21ch,21cx,21dd,21dt,21e9,21ep,21f5,21fl,21g1,21gh,21gx;2,e,1,3974,39e8,21a9,21ap,21b5,21bl,21c1,21ch,21cx,21dd,21dt,21e9,21ep,21f5,21fl,21g1,21gh,21gx;2,f,1,1uhc,1uhd,1uhe,1uhf,1uhg,1uhs,1uht,1uhu,1uhv,1uhw,1ui8,1ui9,1uia,1uib,1uic,1uio,1uip,1uiq,1uir,1uis,1uj4,20up,1uj6,20ur,1uj8,1ujk,1ujm,1ujo,1uog,1uoh,1uoi,1uoj,1uok,1uow,1uox,1uoy,1uoz,1up0,1upc,1upd,1upe,1upf,1upg,1ups,1upt,1upu,1upv,1upw,1uq8,1uq9,1uqa,1uqb,211w,1uvk,1uvl,1uvm,1uvn,1uvo,1uw0,1uw1,1uw2,1uw3,1uw4,1uwg,1uwh,1uwi,1uwj,1uwk,1uww,1uwx,1uwy,1uwz,1ux0,1uxc,1uxd,1uxe,1uxf,1uxg,1uxw,21a9,21ap,21b5,21bl,21c1,21ch,21cx,21dd,21dt,1v2o,1v2p,1v2q,1v2r,1v2s,1v34,1v35,1v36,1v37,1v38,1v3k,1v3l,1v3m,1v3n,1v3o,1v40,1v41,1v42,1v43,1v44,1v4g,1v4h,1v4i,1v4j,21g4,1v9s,1v9t,1v9u,1v9v,1v9w,1va8,1va9,1vaa,1vab,1vac,1vao,1vap,1vaq,1var,1vas,1vb4,1vb5,1vb6,1vb7,1vb8,1vbk,1vbl,1vbm,1vbn,1vbo,1vc4,1vgw,1vgx,1vgy,1vgz,1vh0,1vhc,1vhd,1vhe,1vhf,1vhg,1vhs,1vht,1vhu,1vhv,1vhw,1vi8,1vi9,1via,1vib,1vic,1vio,1vip,1viq,1vir,21uc,1vo0,1vo1,1vo2,1vo3,1vo4,1vog,1voh,1voi,1voj,1vok,1vow,1vox,1voy,1voz,1vp0,1vpc,1vpd,1vpe,1vpf,1vpg,1vps,221d,1vpu,221f,1vpw,1vq8,1vqa,1vqc;2,0,2,1xkw,1xkx,1xky,1xkz,44nw,44oc,44qk,1xs1,6ks,44t8,44to,44u4,44uk,44v0,44xo,1xz6,4524,452k,454s,1y69,459o,45a4,1ydc,1ykg,1yrl,1yrm,1yyo,1yyq,1z5s,1z5t,1z5v,7yg,7yh,7yi,7yj,7yk,7yl,7ym,7yn,5r2w,5r2x,5r2y,5r2z,5r30,5r31,5r32,5r33,1zd0,85k,5r9l,5r9m,5r9n,5r9o,5r9p,5r9q,5r9r,5ra0,8co,8cp,8cq,8cr,8cs,8ct,8cu,8cv,5rh4,5rh5,5rh6,5rh7,5rh8,5rh9,5rha,5rhb,8js,1qa1,1qa2,1qa3,1qa4,1qa5,1qa6,1qa7,5ro8,5lcs,3knx,3kny,3knz,af7f,7cln,8qw,1qh5,1qh6,1qh7,1qh8,3kul,4jm6,4jm7,5rvc,bx3w,deu5,3kvg,bx4r,dl6k,8y0,1qo9,1qoa,1qob,1qoc,3l1p,4jta,4jtb,5s2g,bxb0,df19,3l2k,bxbv,dldo,954,1qvd,1qve,1qvf,1qvg,1qvh,1qvi,1qvj,5s9k,5ly4,3l99,3l9a,3l9b,afsr,7d6z,661,662,663,664,665,667,9c8,30p,30q,30r,30s,30t,1r2m,30v,5sgo,5sgp,5sgq,5sgr,5sgs,5sgt,5sgu,5sgv;2,1,2,44l8,44m4,44mk,44n0,44ng,44po,44qk,44r0,44rg,44rw,44sc,44to,44uk,44ws,44xo,44zg,450c,450s,4518,451o;2,2,2,44kc,44l8,44n0,44r0,44rg,44sc,44ss,44t8,44to,44u4;2,0,3,7y8,7y9,7ya,7yb,7yc,7yd,7ye,7yf,7yg,7yh,7yi,7yj,7yk,7yl,7ym,7yn,5r2o,5r2p,5r2q,5r2r,5r2s,5r2t,5r2u,5r2v,5r2w,5r2x,5r2y,5r2z,5r30,5r31,5r32,5r33,5r9c,5r9d,5r9e,5r9f,5r9g,5r9h,5r9i,5r9j,5r9k,5r9l,5r9m,5r9n,5r9o,5r9p,5r9q,5r9r,8cg,8ch,8ci,8cj,8ck,8cl,8cm,8cn,8co,8cp,8cq,8cr,8cs,8ct,8cu,8cv,5rgw,5rgx,5rgy,5rgz,5rh0,5rh1,5rh2,5rh3,5rh4,5rh5,5rh6,5rh7,5rh8,5rh9,5rha,5rhb,1q9s,1q9t,1q9u,1q9v,1q9w,1q9x,1q9y,1q9z,1qa0,1qa1,1qa2,1qa3,1qa4,1qa5,1qa6,1qa7,3knk,5lch,7ck3,1qgw,1qgx,1qgy,1qgz,1qh0,1qh1,1qh2,1qh3,1qh4,1qh5,1qh6,1qh7,1qh8,1qh9,1qha,1qhb,3kuo,3kup,4jma,dl5f,cg2p,1qo0,1qo1,1qo2,1qo3,1qo4,1qo5,1qo6,1qo7,1qo8,1qo9,1qoa,1qob,1qoc,1qod,1qoe,1qof,3l1s,3l1t,4jte,dlcj,cg9t,5oy0,5oyg,5oyw,5ozc,5ozs,5p08,5p0o,1qv4,1qv5,1qv6,1qv7,1qv8,1qv9,1qva,1qvb,1qvc,1qvd,1qve,1qvf,1qvg,1qvh,1qvi,1qvj,3l8w,5lxt,7d5f,5p54,3rmg,5p60,3ohk,5p6w,4k48,5p7s,65s,65t,65u,65x,65y,65z,660,661,662,663,664,665,666,667,30g,30h,30i,5sg3,1r2c,30l,30m,30n,30o,30p,30q,30r,30s,30t,30u,30v,5sgg,5sgh,5sgi,5sgj,5sgk,5sgl,5sgm,5sgn,5sgo,5sgp,5sgq,5sgr,5sgs,5sgt,5sgu,5sgv,5pbc,5pbs,5pc8,5pco,5pd4,5pdk,5pe0,5peg,5pew;2,0,4,7y8,7y9,7ya,7yb,7yc,7yd,7ye,7yf,7yg,7yh,7yi,7yj,7yk,7yl,7ym,7yn,5r2o,5r2p,5r2q,5r2r,5r2s,5r2t,5r2u,5r2v,5r2w,5r2x,5r2y,5r2z,5r30,5r31,5r32,5r33,5r9c,5r9d,5r9e,5r9f,5r9g,5r9h,5r9i,5r9j,5r9k,5r9l,5r9m,5r9n,5r9o,5r9p,5r9q,5r9r,8cg,8ch,8ci,8cj,8ck,8cl,8cm,8cn,8co,8cp,8cq,8cr,8cs,8ct,8cu,8cv,5rgw,5rgx,5rgy,5rgz,5rh0,5rh1,5rh2,5rh3,5rh4,5rh5,5rh6,5rh7,5rh8,5rh9,5rha,5rhb,1q9s,1q9t,1q9u,1q9v,1q9w,1q9x,1q9y,1q9z,1qa0,1qa1,1qa2,1qa3,1qa4,1qa5,1qa6,1qa7,1qgw,1qgx,1qgy,1qgz,1qh0,1qh1,1qh2,1qh3,1qh4,1qh5,1qh6,1qh7,1qh8,1qh9,1qha,1qhb,1qo0,1qo1,1qo2,1qo3,1qo4,1qo5,1qo6,1qo7,1qo8,1qo9,1qoa,1qob,1qoc,1qod,1qoe,1qof,1qv4,1qv5,1qv6,1qv7,1qv8,1qv9,1qva,1qvb,1qvc,1qvd,1qve,1qvf,1qvg,1qvh,1qvi,1qvj,65s,65t,65u,65v,65w,65x,65y,65z,660,661,662,663,664,665,666,667,30g,30h,30i,30j,30k,30l,30m,30n,30o,30p,30q,30r,30s,30t,30u,30v,5sgg,5sgh,5sgi,5sgj,5sgk,5sgl,5sgm,5sgn,5sgo,5sgp,5sgq,5sgr,5sgs,5sgt,5sgu,5sgv;2,0,5,7y8,7y9,7ya,7yb,7yc,7yd,7ye,7yf,7yg,7yh,7yi,7yj,7yk,7yl,7ym,7yn,5r2o,5r2p,5r2q,5r2r,5r2s,5r2t,5r2u,5r2v,5r2w,5r2x,5r2y,5r2z,5r30,5r31,5r32,5r33,5r9c,5r9d,5r9e,5r9f,5r9g,5r9h,5r9i,5r9j,5r9k,5r9l,5r9m,5r9n,5r9o,5r9p,5r9q,5r9r,8cg,8ch,8ci,8cj,8ck,8cl,8cm,8cn,8co,8cp,8cq,8cr,8cs,8ct,8cu,8cv,5rgw,5rgx,5rgy,5rgz,5rh0,5rh1,5rh2,5rh3,5rh4,5rh5,5rh6,5rh7,5rh8,5rh9,5rha,5rhb,1q9s,1q9t,1q9u,1q9v,1q9w,1q9x,1q9y,1q9z,1qa0,1qa1,1qa2,1qa3,1qa4,1qa5,1qa6,1qa7,1qgw,1qgx,1qgy,1qgz,1qh0,1qh1,1qh2,1qh3,1qh4,1qh5,1qh6,1qh7,1qh8,1qh9,1qha,1qhb,1qo0,1qo1,1qo2,1qo3,1qo4,1qo5,1qo6,1qo7,1qo8,1qo9,1qoa,1qob,1qoc,1qod,1qoe,1qof,1qv4,1qv5,1qv6,1qv7,1qv8,1qv9,1qva,1qvb,1qvc,1qvd,1qve,1qvf,1qvg,1qvh,1qvi,1qvj,65s,65t,65u,65v,65w,65x,65y,65z,660,661,662,663,664,665,666,667,30g,30h,30i,30j,30k,30l,30m,30n,30o,30p,30q,30r,30s,30t,30u,30v,5sgg,5sgh,5sgi,5sgj,5sgk,5sgl,5sgm,5sgn,5sgo,5sgp,5sgq,5sgr,5sgs,5sgt,5sgu,5sgv;2,0,6,7y8,7y9,7ya,7yb,7yc,7yd,7ye,7yf,7yg,7yh,7yi,7yj,7yk,7yl,7ym,7yn,5r2o,5r2p,5r2q,5r2r,5r2s,5r2t,5r2u,5r2v,5r2w,5r2x,5r2y,5r2z,5r30,5r31,5r32,5r33,5r9b,5r9c,5r9d,5r9e,5r9f,5r9g,5r9h,5r9i,5r9j,5r9k,5r9l,5r9m,5r9n,5r9o,5r9p,5r9q,5r9r,8cg,8ch,8ci,8cj,8ck,8cl,8cm,8cn,8co,8cp,8cq,8cr,8cs,8ct,8cu,8cv,5rgw,5rgx,5rgy,5rgz,5rh0,5rh1,5rh2,5rh3,5rh4,5rh5,5rh6,5rh7,5rh8,5rh9,5rha,5rhb,1q9s,1q9t,1q9u,1q9v,1q9w,1q9x,1q9y,1q9z,1qa0,1qa1,1qa2,1qa3,1qa4,1qa5,1qa6,1qa7,1qgw,1qgx,1qgy,1qgz,1qh0,1qh1,1qh2,1qh3,1qh4,1qh5,1qh6,1qh7,1qh8,1qh9,1qha,1qhb,1qo0,1qo1,1qo2,1qo3,1qo4,1qo5,1qo6,1qo7,1qo8,1qo9,1qoa,1qob,1qoc,1qod,1qoe,1qof,1qv4,1qv5,1qv6,1qv7,1qv8,1qv9,1qva,1qvb,1qvc,1qvd,1qve,1qvf,1qvg,1qvh,1qvi,1qvj,65s,65t,65u,65v,65w,65x,65y,65z,660,663,664,665,666,30g,30h,30i,30j,30k,30l,30m,30n,30o,5sg9,1r2i,30r,30s,30t,30u,5sgf,5sgg,5sgh,5sgi,5sgj,5sgk,5sgl,5sgm,5sgn,5sgo,5sgp,5sgq,5sgr,5sgs,5sgt,5sgu,5sgv;2,0,7,7y8,7y9,7ya,7yb,7yc,7yd,7ye,7yf,7yg,7yh,5r2i,5r2o,5r2p,5r2q,5r2r,5r2s,5r2t,5r2u,5r2v,5r2w,5r2x,5r2y,1sw,5r8w,5r9c,5r9d,5r9e,5r9f,5r9g,5r9h,5r9i,5r9j,5r9k,5r9l,5r9m,8cg,8ch,8ci,8cj,8ck,8cl,8cm,8cn,8co,8cp,8cq,5rgw,5rgx,5rgy,5rgz,5rh0,5rh1,5rh2,5rh3,5rh4,5rh5,5rh6,1q9s,1q9t,1q9u,1q9v,1q9w,1q9x,1q9y,1q9z,1qa0,1qa1,1qa2,5rru,5rsa,5rsq,1qgw,1qgx,1qgy,1qgz,1qh0,1qh1,1qh2,1qh3,1qh4,1qh5,1qh6,5ryy,3bhm,1qm2,1qo0,1qo1,1qo2,1qo3,1qo4,1qo5,1qo6,1qo7,1qo8,1qo9,1qoa,5s62,3boq,1qt6,1qv4,1qv5,1qv6,1qv7,1qv8,1qv9,1qva,1qvb,1qvc,1qvd,1qve,5sd6,3bvu,1r0a,65s,65u,65w,65x,65y,65z,660,30g,5sg1,30i,1r2b,30k,30l,30m,30n,30o,5sg9,9ca,5sgg,5sgh,5sgi,5sgj,5sgk,5sgl,5sgm,5sgn,5sgo,5sgp,5sgq,5sh6,5shm,5si2,5sii,5siy,5sje,5sju,5ska,3c2y,3c3e;2,1,7,5rm2,5rmi,5rmy,3bbe,3bbu,5ru2,3bii,1qmy,5s16,3bpm,1qu2,5s8a,3bwq,3bx6,5sfe;2,0,-8,3xtp,3xzh,3y0d,3y0t,3y6l,3y71,3y7h;2,1,-8,3v31,3va5,3vh9,3vod,3vvh,3w2l,3w9p,3wgt,3wnx,3wv1,3x25,3x99,3xfx,3xgd,3xn1;2,1,-7,3w94,3w9k,3wa0,3wag,3wg8,3whk,3wna,3wnb,3wnc,3wnd,3wne,3wnq,3n6g,3wnu,3wo6,3n6w,3woa,3wom,3won,3woo,3wop,3woq,3wug,3x1k,3x8o,3xfs,3xg8,3xgo,3xmw,3xnc,3xns,3xu0,3y14;2,0,-6,6di,1xl3,1xl4,1xl5,1xl6,1xl7,1xl8,6dp,6dq,6dr,3c5y,3c65,1xlq,1xlr,390m,390t,1xm6,3fcm,3fcp,3fct,1xmm,3iiu,3ij1,3lp2,3lp6,3lp9,3ova,3ovf,3ovg,3ovh,3s1i,3s1j,3s1p,3v7q,3v7x,3ydy,3ye0,3ye3,3ye5,41k6,41kd,44qe,44ql,3int,3inu,6km,1xs7,1xs8,95,96,1xsb,1xsc,1xsd,1xse,1xsf,3cd2,397q,397r,397s,3fjq,3fjt,3fjx,1xtq,3ipy,3iq0,3iq3,3iq4,3iq5,3lw6,3lwd,3p2e,3p2k,3p2l,3s8m,3s8n,3s8o,3s8t,3veu,3vf1,3yl2,3yl9,41ra,41rg,41rh,44xi,41rw,44xp,3iux,3iuy,6rq,1xzb,1xzc,g9,ga,1xzf,1xzg,1xzh,1xzi,1xzj,3ck6,39eu,3fqu,3fr1,1y0u,3ix2,3ix3,3ix4,3ix7,3ix9,3m3a,3m3h,3p9i,3p9p,3sfq,3sfx,3vly,3vm5,3ys6,3ysd,41ye,41yl,454m,454r,454t,6yu,1y6f,1y6g,1y6h,1y6i,1y6j,1y6k,6z1,6z2,6z3,3cra,3crh,1y72,1y73,39ly,39m3,39m4,39m5,1y7i,3fxy,3fy5,1y7y,3j46,3j49,3j4d,3mae,3mal,3pgm,3pgn,3pgt,3smu,3smx,3smy,3sn1,3vt2,3vt3,3vt4,3vt9,3yza,3yzf,3yzg,3yzh,425i,425m,425p,45bq,45bs,45bw,45bx,75y,1ydj,1ydk,1ydl,1ydm,1ydn,1ydo,765,3cye,3cyl,39t2,39t8,39t9,3g52,3g59,3jba,3jbc,3jbd,3jbh,3mhi,3mhp,3pnq,3pnx,3sty,3stz,3su1,3su2,3su3,3su5,3w06,3w08,3w0d,3z6e,3z6l,42cm,42cq,42ct,45iu,45iw,45j1,7d2,7d3,7d4,7d5,7d6,7d7,7d8,7d9,3d5i,3d5j,3d5k,3d5l,3d5m,3d5n,3d5o,3d5p,3a06,3a07,3a08,3a09,3a0a,3a0b,3a0c,3a0d,3gc6,3gc7,3gc8,3gc9,3gca,3gcb,3gcc,3gcd,3jie,3jif,3jig,3jih,3jii,3jij,3jik,3jil,3mom,3mon,3moo,3mop,3moq,3mor,3mos,3mot,3puu,3puv,3puw,3pux,3puy,3puz,3pv0,3pv1,3t12,3t13,3t14,3t15,3t16,3t17,3t18,3t19,3w7a,3w7b,3w7c,3w7d,3w7e,3w7f,3w7g,3w7h,3zdi,3zdj,3zdk,3zdl,3zdm,3zdn,3zdo,3zdp,42jq,42jr,42js,42jt,42ju,42jv,42jw,42jx,45py,45pz,45q0,45q1,45q2,45q3,45q4,45q5;2,1,-6,47pi,47po,47pp,4avq,4avx,4e1y,4e25,4h86,4h8b,4h8c,4h8d,3rye,3ryh,3ryl,4keu,4kf1,1ug5,1ug6,1ugd,1uge,9nqs,9nr3,9nr8,hh1r,fzbz,47wm,47wt,4b2u,4b31,4e92,4e93,4e94,4e99,4hfa,4hfh,1um7,3s5i,3s5l,3s5p,1umm,1umn,4kly,4km5,1un2,cwv3,1un9,1una,1unh,cwvi,9nxw,9nyc,kdjj,1xun,g2pb,483q,483x,4b9y,4ba4,4ba5,4eg6,4egd,4hme,4hml,1utb,3scm,3scr,3scs,3sct,1utq,1utr,4kt2,4kt9,1uu6,cx27,1uud,1uue,1uul,cx2m,9o50,9o5g,hhfz,1y1r,jbu7,48au,48ay,48b1,4bh2,4bh7,4bh8,4bh9,4ena,4enc,4enh,4hti,4htp,3sjq,3sjx,4l06,4l0d,1v1h,1v1i,1v1p,1v1q,9oc4,9ocf,9ock,kdxr,j8v3,48hy,48i2,48i5,4bo6,4bod,4eue,4eug,4eul,4i0m,4i0t,3squ,3sqy,3sr1,4l7a,4l7h,1v8l,1v8m,1v8t,1v8u,9oj8,9ojj,9ojo,9ojz,48p2,48p3,48p4,48p5,48p6,48p7,48p8,48p9,4bva,4bvb,4bvc,4bvd,4bve,4bvf,4bvg,4bvh,4f1i,4f1j,4f1k,4f1l,4f1m,4f1n,4f1o,4f1p,4i7q,4i7r,4i7s,4i7t,4i7u,4i7v,4i7w,4i7x,3sxy,3sxz,3sy0,3sy1,3sy2,3sy3,3sy4,3sy5,4lee,4lef,4leg,4leh,4lei,4lej,4lek,4lel,1vfp,1vfq,1vfr,1vfs,1vft,1vfu,1vfv,1vfw,1vfx,1vfy,9oqc,9oqn,9oqs,9or3,1vmt,1vmu,1vmv,1vmw,1vmx,1vmy,1vmz,1vn0,1vn1,1vn2,9oxg,9oxr,9oxw,9oy7,9p4k,9p4l,9p4m,9p4n,9p4o,9p4p,9p4q,9p4r,9p4s,9p4t,9p4u,9p4v,9p50,9p51,9p52,9p53,9p54,9p55,9p56,9p57,9p58,9p59,9p5a,9p5b;2,0,-5,6dc,6dd,6de,6df,6dg,6dh,6di,6dj,6dk,6dl,1xl6,1xl7,1xl8,1xl9,1xla,1xlb,1xlc,1xld,1xle,1xlf,1xlg,1xlh,1xli,1xlj,1xlk,1xll,1xs0,1xs1,1xs2,1xs3,1xs4,1xs5,1xs6,1xs7,1xs8,1xs9,1xsa,1xsb,1xsc,6kt,6ku,6kv,1un1,1un2,cwv3,1ung,1unh,cwvi,1unv,1unw,cwvx,1uoa,1uob,cwwc,1uop,1uoq,cwwr,1up4,1up5,cwx6,1upj,1upk,cwxl,1upy,1upz,cwy0,1uqd,1uqe,cwyf,1uqs,1uqt,cwyu,1ur7,1ur8,cwz9,1xz4,1xz5,1xz6,1xz7,1xz8,1xz9,1xza,1xzb,1xzc,1xzd,1xze,1xzf,1xzg,gd,6ry,6rz,1uu5,1uu6,cx27,1uuk,1uul,cx2m,1uuz,1uv0,cx31,1uve,1uvf,cx3g,1uvt,1uvu,cx3v,1uw8,1uw9,cx4a,1uwn,1uwo,cx4p,1ux2,1ux3,cx54,1uxh,1uxi,cx5j,1uxw,1uxx,cx5y,1uyb,1uyc,cx6d,6yo,6yp,6yq,6yr,6ys,6yt,6yu,6yv,6yw,6yx,1y6i,1y6j,1y6k,1y6l,1y6m,1y6n,1y6o,1y6p,1y6q,1y6r,1y6s,1y6t,1y6u,1y6v,1y6w,1y6x,761,762,763,764,765,766,767,1ye1,1ye2,1ye3,1ye4,1ye5,1ye6,1ye7;2,1,-5,1uki,1ukj,cwsk,1ukx,1uky,cwsz,1ulc,1uld,cwte,1uls,cwtt,cwu8,1urm,1urn,cwzo,1us1,1us2,cx03,1usg,1ush,cx0i,1usw,cx0x,cx1c;2,0,-4,1xkw,1xkx,jbdd,kggx,jbe9,g2gx,1xs0,1xs1,kgox,g2oh,1xz4,1xz5,hkld,jbtd,1y68,1y69,g30x,hkrl,g31t,jc01,75s,75t,765,766,767,1yds,1ydt,zml,zmm,zmn,1ye9,zn1,zn2,zn3,jc6p,znh,zni,znj,znx,zny,znz,zod,zoe,zof,zot,zou,zov,zpa,zpb,7cx,7d9,1p3i,1p3j,1ykx,ztp,1p3y,jcdd,zu5,zul,4i9q,zv1,3d72,zvh,3mou,zvx,zwd,zwe,zwv,7k1,7kd,1pam,1pan,jck1,100t,1pb2,1pb3,1019,1pbi,4igf,101p,3ddr,1025,102l,1031,103h,103y,103z,7rh,1phq,1phr,107x,1pi6,1pi7,108d,1pim,3dkf,108t,4iny,1099,3dla,109p,3n32,10a5,10al,10b2,10bj,10bz,10cf,7yl,1pou,1pov,10f1,1ppa,1ppb,10fh,4ium,4iun,10fx,3dry,10gd,3n9q,10gt,10h9,10hp,10i6,10in,10j3,10jj,85p,1pvy,1pvz,10m5,1pwe,10ml,1pwu,3dyn,10n1,3dz2,10nh,3ngu,10nx,3nha,10od,3nhq,10ot,10pa,10pb,8ct,1q32,1q33,10t9,3e5a,3e5b,10tp,3nn2,3nn3,10u5,3nni,3nnj,10ul,3nny,10v1,10vh,10vx,10vy,10wf,8jx,8jy,8jz,110d,110e,110f,110t,110u,110v,1119,111a,111b,111p,111q,111r,1125,1126,1127,112l,112m,112n,1132,1133;2,1,-4,105r,1067,106n,1073,107j,107z,108f,108v,109b,3wkf,3wkv,3wlb,3wlq,3wlr,3wm5,3wm6,310f,3wml,10cv,10db,10dr,10e7,10en,10f3,10fj,10fz,10gf,3wtp,3wu5,405r,4067,31f3;2,2,-4,319b,2y3z,2y4f;2,0,-3,75s,75t,75u,75v,75w,zm8,zm9,zma,zmb,zmc,zmo,zmp,zmq,zmr,zms,zn4,zn5,zn6,zn7,zn8,znk,znl,znm,znn,zno,zo0,zo1,zo2,zo3,zo4,zog,zoh,zoi,zoj,zok,zow,zox,zoy,zoz,1p34,1p35,1p36,1p37,7d0,1p3k,4i8h,4i8i,j2vo,3d5t,3mnl,kb5g,3mo1,zus,e939,zv8,zvo,zw3,zw4,zwg,zwh,zwi,1pa8,1pa9,1paa,1pab,7k4,1pao,1pap,3mtu,69n8,4ig1,3ddd,9ilw,3mv5,101w,e9ad,102c,102s,1038,103m,103n,1040,1041,104g,104h,104w,104x,1phc,1phd,1phe,1phf,7r8,4imo,1pht,4imq,69uc,4in5,3dk2,9it0,1090,e9hh,109g,109w,10ac,10ar,10b6,10bm,10c2,1pog,1poh,1poi,1poj,7yc,4its,1pox,3dqq,6a1g,4iu8,4iu9,3n8i,3n8w,3drm,9j04,10g4,e9ol,10gk,10h0,10hg,10hv,10ia,10iq,10j6,1pvk,1pvl,1pvm,1pvn,85g,1pw0,1pw1,4j0y,6a8k,4j1c,3dy9,3dya,4j1u,9j78,3ngi,10n8,e9vp,10no,10o4,10ok,10oy,10oz,10pc,10pd,10ps,10pt,10q8,10q9,1q2o,1q2p,1q2q,1q2r,8ck,4j80,4j82,6afo,3e5c,3nn4,hfuc,10uc,ea2t,10us,10v8,10vn,10vo,10w0,10w1,10w2,8jk,8jl,8jm,8jn,8jo,1100,1101,1102,1103,1104,110g,110h,110i,110j,110k,110w,110x,110y,110z,1110,111c,111d,111e,111f,111g,111s,111t,111u,111v,111w,1128,1129,112a,112b,112c,112o,112p,112q,112r;2,1,-3,zy8,zy9,zyo,zyp,zz4,zz5,zzk,zzl,1000,1001,100g,100h,100w,100x,101c,101d,101s,101t,3zjk,3zkg,2xo1,105e,105u,106a,106q,1076,107m,1082,108i,3wjl,108y,30y8,3zpt,30yo,3zqo,3zr4,3wls,2xu9,310g,2xup,310w,2xv5,10ci,10cy,10de,10du,10ea,10eq,10f6,10fm,314w,3wqp,10g2,315c,3zxc,3wrl,3zxs,3zxt,3zy8,3wsh,3174,3wsx,317k,3180,10jk,10jl,10k0,10k1,10kg,10kh,10kw,10kx,10lc,10ld,10ls,10lt,10m8,10m9,10mo,10mp,10n4,10n5,3wyp,404w,3wz5,405c,3wzl,31e8,2y8h,2y8x,31f4,3x69,2ygh;2,2,-3,30n4,3w9c,3w9s,311c,2xwg,2y2o,400g,2ygy;2,0,-2,6di,6dj,6dk,6dl,6dm,6dn,6do,6dp,6dq,6dr,vo6,2def,vo8,vo9,2dei,2dej,voc,vod,2dem,vof,vom,2dev,voo,vop,2dey,2dez,vos,vot,2df2,vov,vp2,2dfb,vp4,vp5,2dfe,2dff,vp8,vp9,2dfi,vpb,vpi,2dfr,vpk,vpl,2dfu,2dfv,vpo,vpp,2dfy,vpr,vpy,2dg7,vq0,vq1,2dga,2dgb,vq4,vq5,2dge,vq7,vqe,2dgn,vqg,vqh,2dgq,2dgr,vqk,vql,2dgu,vqn,vqu,2dh3,vqw,vqx,2dh6,2dh7,vr0,vr1,2dha,vr3,vra,2dhj,vrc,vrd,2dhm,2dhn,vrg,vrh,2dhq,vrj,vrq,vrr,vrs,vrt,vru,vrv,vrw,vrx,vry,vrz,bf1h,276u,276v,276w,276x,276y,276z,2770,2771,2772,2773,6km,2gqv,2gqw,2gqx,2gqy,2gqz,2gr0,2gr1,2gr2,2dlb,2dli,5z6f,pjs,2n2x,2n2y,2n2z,2n30,pjx,5z6m,2dlr,2dly,74a1,74a2,74a3,74a4,2dm7,2dme,2dmn,2dmu,pl5,pl6,pl7,pl8,2dn3,2dna,plm,pln,2dnj,2dnq,pm2,pm3,2dnz,2do6,2dof,2dom,2dov,vyu,vz3,bf8l,27dy,27dz,27e0,27e1,27e2,27e3,27e4,27e5,27e6,27e7,6rq,2gxz,2gy0,2gy1,2gy2,2gy3,2gy4,2gy5,2gy6,6rz,w2e,5zdj,pqw,2na1,2na2,2na3,2na4,pr1,5zdq,w2n,w2u,w33,w3a,w3j,w3q,ps9,psa,psb,psc,w3z,w46,psq,psr,w4f,w4m,pt6,pt7,w4v,w52,w5b,w5i,w5r,w5y,w67,bffp,27l2,27l3,27l4,27l5,27l6,27l7,27l8,27l9,27la,27lb,6yu,2h53,2h54,2h55,2h56,2h57,2h58,2h59,2h5a,6z3,2dzq,5zkn,py0,2nh5,2nh6,2nh7,2nh8,py5,5zku,2dzz,2e06,pyg,pyl,2e0f,2e0m,pyw,pz1,2e0v,2e12,pzd,pze,pzf,pzg,2e1b,2e1i,pzu,pzv,2e1r,2e1y,q0a,q0b,2e27,2e2e,2e2n,2e2u,2e33,wd2,wdb,bfmt,27s6,27s7,27s8,27s9,27sa,27sb,27sc,27sd,27se,27sf,75y,2hc7,2hc8,2hc9,2hca,2hcb,2hcc,2hcd,2hce,767,wgm,5zrr,q54,2no9,2noa,2nob,2noc,q59,5zry,wgv,wh2,q5k,q5p,whb,whi,q60,q65,whr,why,q6h,q6i,q6j,q6k,wi7,wie,q6y,q6z,win,wiu,q7e,q7f,wj3,wja,wjj,wjq,wjz,wk6,wkf,bftx,27za,27zb,27zc,27zd,27ze,27zf,27zg,27zh,27zi,27zj,2edi,2hjb,2hjc,2hjd,2hje,2hjf,2hjg,2hjh,2hji,2edr,2edy,5zyv,qc8,k7yx,k7yy,k7yz,k7z0,qcd,5zz2,2ee7,2eee,qco,qct,2een,2eeu,qd4,e2rd,awzg,qd9,2ef3,2efa,870o,qdl,qdm,qdn,qdo,chvx,2efj,2efq,8715,qe2,qe3,chwc,2efz,2eg6,itgq,itgr,2egf,2egm,2egv,2eh2,2ehb,wra,wrj,bg11,286e,286f,286g,286h,286i,286j,286k,286l,286m,286n,7k6,2hqf,2hqg,2hqh,2hqi,2hqj,2hqk,2hql,2hqm,7kf,wuu,qjc,78ex,78ey,78ez,78f0,qjh,wv3,wva,wvj,wvq,wvz,ww6,wwf,wwm,wwv,wx2,wxb,wxi,wxr,wxy,wy7,wye,wyn,bg85,28di,28dj,28dk,28dl,28dm,28dn,28do,28dp,28dq,28dr,7ra,2hxj,2hxk,2hxl,2hxm,2hxn,2hxo,2hxp,2hxq,7rj,2es6,2esf,2esm,2esv,2et2,2etb,2eti,2etr,2ety,2eu7,2eue,2eun,2euu,2ev3,2eva,2evj,x5i,x5r,bgf9,28km,28kn,28ko,28kp,28kq,28kr,28ks,28kt,28ku,28kv,2eyu,2i4n,2i4o,2i4p,2i4q,2i4r,2i4s,2i4t,2i4u,7yn,2eza,x9b,2ezq,x9r,2f06,xa7,2f0m,xan,2f12,xb3,2f1i,xbj,2f1y,xbz,2f2e,xcf,xcm,xcv,bgmd,28rq,28rr,28rs,28rt,28ru,28rv,28rw,28rx,28ry,28rz,85i,2ibr,2ibs,2ibt,2ibu,2ibv,2ibw,2ibx,2iby,85r,xg6,2f6n,xgm,2f73,xh2,2f7j,xhi,2f7z,xhy,2f8f,xie,2f8v,xiu,2f9b,xja,2f9r,xjq,xjz,bgth,28yu,28yv,28yw,28yx,28yy,28yz,28z0,28z1,28z2,28z3,8cm,2iiv,2iiw,2iix,2iiy,2iiz,2ij0,2ij1,2ij2,8cv,2fdi,xnj,2fdy,xnz,2fee,xof,2feu,xov,2ffa,xpb,2ffq,xpr,2fg6,xq7,2fgm,xqn,xqu,xr3,bh0l,295y,295z,2960,2961,2962,2963,2964,2965,2966,2967,8jq,2ipz,2iq0,2iq1,2iq2,a5or,2iq4,2iq5,2iq6,8jz,xue,2fkv,xuu,2flb,xva,2flr,xvq,2fm7,xw6,2fmn,xwm,2fn3,xx2,2fnj,xxi,2fnz,xxy,2fof,bh7p,29d2,29d3,29d4,29d5,29d6,29d7,29d8,29d9,29da,29db,8qu,2ix3,2ix4,2ix5,2ix6,2ix7,2ix8,2ix9,2ixa,2ixb,2frq,fs62,fs63,2fs6,2fsm,2ft2,2fti,2fty,2fue,2fuu,y52,bhet,29k6,29k7,29k8,29k9,29ka,29kb,29kc,29kd,29ke,29kf,8xy,2j47,2j48,2j49,2j4a,2j4b,2j4c,2j4d,2j4e,2j4f,y8m,y8q,y8r,y92,fsdm,fsdn,y9i,y9y,yae,yau,yba,ybq,yc6,bhlx,29ra,29rb,29rc,29rd,29re,29rf,29rg,29rh,29ri,29rj,952,2jbb,2jbc,2jbd,2jbe,2jbf,2jbg,2jbh,2jbi,95b,2g5y,yfu,yfv,2g67,2g6e,yga,ygb,2g6n,2g6u,fsl6,fsl7,2g73,2g7a,2g7j,2g7q,2g7z,2g86,2g8f,2g8m,2g8v,2g92,2g9b,yja,2g9r,bht1,29ye,29yf,29yg,29yh,29yi,29yj,29yk,29yl,29ym,29yn,9c6,9c7,9c8,9c9,2jii,2jij,9cc,9cd,9ce,9cf,ymu,2gd3,ymw,2gd5,ymy,ymz,2gd8,yn1,2gda,yn3,yna,2gdj,ync,2gdl,yne,ynf,2gdo,ynh,2gdq,ynj,ynq,2gdz,yns,2ge1,ynu,ynv,2ge4,ynx,2ge6,ynz,yo6,2gef,yo8,2geh,68ay,68az,2gek,yod,2gem,yof,yom,2gev,yoo,2gex,2gf0,yot,2gf2,yov,yp2,2gfb,yp4,2gfd,a08a,a08b,2gfg,yp9,2gfi,ypb,ypi,2gfr,ypk,2gft,ypm,ypn,2gfw,ypp,2gfy,ypr,ypy,2gg7,yq0,2gg9,yq2,yq3,2ggc,yq5,2gge,yq7,yqe,yqf,yqg,yqh,yqi,yqj,yqk,yql,yqm,yqn,bi05,2a5i,2a5j,2a5k,2a5l,2a5m,2a5n,2a5o,2a5p,2a5q,2a5r;2,0,-1,1xlb,ehnk,1xsd,1xse,ehuo,1xzi,ei1s,ei8w,eig0,ein4,eiu8,ej1c,ej8g,9yw5,hs6e,hs6f,hs6g,hs6h,hs6i,hs6j,hs6k,hs6l,9ywe,85i,85j,85k,85l,85m,85n,85o,85p,1zdb,xg6,2f6f,2f6g,2f6h,2f6i,2f6j,2f6k,xgd,xgm,2f6v,2f6w,2f6x,2f6y,2f6z,2f70,xgt,xh2,2f7b,2f7c,2f7d,2f7e,2f7f,2f7g,xh9,xhi,2f7r,2f7s,2f7t,2f7u,2f7v,2f7w,xhp,xhy,2f87,2f88,2f89,2f8a,2f8b,2f8c,xi5,xie,2f8n,2f8o,2f8p,2f8q,2f8r,2f8s,xil,xiu,2f93,2f94,2f95,2f96,2f97,2f98,xj1,xja,2f9j,2f9k,2f9l,2f9m,2f9n,2f9o,xjh,xjq,2f9z,2fa0,2fa1,2fa2,2fa3,2fa4,xjx,ejfk,bgth,28yu,28yv,28yw,28yx,28yy,28yz,28z0,28z1,ejfy,8cm,8cn,8co,8cp,8cq,8cr,8cs,8ct,1zke,2fdi,4pjr,4pjs,4pjt,4pju,4pjv,4pjw,2fdp,2fdy,4pk7,4pk8,4pk9,4pka,4pkb,4pkc,2fe5,2fee,4pkn,4pko,4pkp,4pkq,4pkr,4pks,2fel,2feu,4pl3,4pl4,4pl5,4pl6,4pl7,4pl8,2ff1,2ffa,4plj,4plk,4pll,4plm,4pln,4plo,2ffh,2ffq,4plz,4pm0,4pm1,4pm2,4pm3,4pm4,2ffx,2fg6,4pmf,4pmg,4pmh,4pmi,4pmj,4pmk,2fgd,2fgm,4pmv,4pmw,4pmx,4pmy,4pmz,4pn0,2fgt,2fh2,4pnb,4pnc,4pnd,4pne,4pnf,4png,2fh9,9za8,hskh,hski,hskj,hskk,9zad,295y,295z,2960,2961,2962,2963,2964,2965,ejn2,8jk,8jl,8jm,8jn,8jo,8jp,8jq,2ipz,2iq0,2iq1,2iq2,2iq3,8jw,8jx,2fkg,2fkh,2fki,2fkj,2fkk,2fkl,xue,4pr0,2fkt,2fkw,2fkx,2fky,2fkz,2fl0,2fl1,xuu,4prg,2fl9,2flc,2fld,2fle,2flf,2flg,2flh,xva,4prw,2flp,2fls,2flt,2flu,2flv,2flw,2flx,xvq,4psc,2fm5,2fm8,2fm9,2fma,2fmb,2fmc,2fmd,xw6,4pss,2fml,2fmo,2fmp,2fmq,2fmr,2fms,2fmt,xwm,4pt8,2fn1,2fn4,2fn5,2fn6,2fn7,2fn8,2fn9,xx2,4pto,2fnh,2fnk,2fnl,2fnm,2fnn,2fno,2fnp,xxi,4pu4,2fnx,2fo0,2fo1,2fo2,2fo3,2fo4,2fo5,xxy,4puk,2fod,29cw,29cx,29cy,29cz,29d0,29d1,29d2,29d3,29d4,29d5,29d6,29d7,29d8,29d9,eju6,2iww,2iwx,2iwy,2iwz,2ix0,2ix1,2ix2,2ix3,2ix4,8qx,8qy,2ix7,8r0,8r1,2cm1,1zyy,4py4,2frx,4pyk,2fsd,4pz0,2fst,4pzg,2ft9,4pzw,2ftp,4q0c,2fu5,4q0s,2ful,4q18,2fv1,4q1o,2fvh,29k0,29k1,29k2,29k3,29k4,29k5,29k6,29k7,29k8,29k9,29ka,29kb,29kc,29kd,ek1a,2j40,2j41,2j42,2j43,2j44,2j45,2j46,2j47,2j48,8y1,8y2,2j4b,8y4,8y5,2061,2ct6,4q58,2fz1,4q5o,2fzh,4q64,2fzx,4q6k,2g0d,4q70,2g0t,4q7g,2g19,4q7w,2g1p,4q8c,2g25,4q8s,2g2l,29r4,29r5,29r6,29r7,29r8,29r9,29ra,29rb,29rc,29rd,29re,29rf,29rg,29rh,ek8e,94w,94x,94y,94z,950,951,952,2jbb,2jbc,2jbd,2jbe,2jbf,958,959,2g5s,2g5t,2g5u,2g5v,2g5w,2g5x,yfq,4qcc,2g65,2g68,2g69,2g6a,2g6b,2g6c,2g6d,yg6,4qcs,2g6l,2g6o,2g6p,2g6q,2g6r,2g6s,2g6t,ygm,4qd8,2g71,2g74,2g75,2g76,2g77,2g78,2g79,yh2,4qdo,2g7h,2g7k,2g7l,2g7m,2g7n,2g7o,2g7p,yhi,4qe4,2g7x,2g80,2g81,2g82,2g83,2g84,2g85,yhy,4qek,2g8d,2g8g,2g8h,2g8i,2g8j,2g8k,2g8l,yie,4qf0,2g8t,2g8w,2g8x,2g8y,2g8z,2g90,2g91,yiu,4qfg,2g99,2g9c,2g9d,2g9e,2g9f,2g9g,2g9h,yja,4qfw,2g9p,29y8,29y9,29ya,29yb,29yc,29yd,29ye,29yf,29yg,29yh,29yi,29yj,29yk,29yl,ekfi,9c6,9c7,9c8,9c9,9ca,9cb,9cc,9cd,2gd2,4qjb,4qjc,4qjd,4qje,4qjf,4qjg,2gd9,2gdi,4qjr,4qjs,4qjt,4qju,4qjv,4qjw,2gdp,2gdy,4qk7,4qk8,4qk9,4qka,4qkb,4qkc,2ge5,2gee,4qkn,4qko,4qkp,4qkq,4qkr,4qks,2gel,2geu,4ql3,4ql4,4ql5,4ql6,4ql7,4ql8,2gf1,2gfa,4qlj,4qlk,4qll,4qlm,4qln,4qlo,2gfh,2gfq,4qlz,4qm0,4qm1,4qm2,4qm3,4qm4,2gfx,2gg6,4qmf,4qmg,4qmh,4qmi,4qmj,4qmk,2ggd,2ggm,4qmv,4qmw,4qmx,4qmy,4qmz,4qn0,2ggt,kmow,kmox,kmoy,kmoz,kmp0,a09x,2a5i,2a5j,2a5k,2a5l,2a5m,2a5n,2a5o,2a5p,ekmm;2,a,-1,m7m,meq,mlu,msy,n02,n76,nea,nle,nsi,nzm,o6q,odu,oky,os2,oz6,p6a;3,0,0,1xl7,1xl8,1xlb,1xsa,1xsb,1xsf,1xzj,1y6n,1ydr,1yku,1ykv,9c0,9c1,9c2,9c3,9c4,9c5,9c6,9c7,9c8,3byo,3byp,3byq,3byr,3bys,3byt,3byu,3byv,3byw,3bz4,3bz5,3bz6,3bz7,3bz8,3bz9,3bza,3bzb,3bzc,3bzk,3bzl,3bzm,3bzn,3bzo,3bzp,3bzq,3bzr,3bzs,3c00,3c01,3c02,3c03,3c04,3c05,3c06,3c07,3c08,3c0g,3c0h,3c0i,3c0j,3c0k,3c0l,3c0m,3c0n,3c0o,3c0w,3c0x,3c0y,3c0z,3c10,3c11,3c12,3c13,3c14,3c1c,3c1d,3c1e,3c1f,3c1g,3c1h,3c1i,3c1j,3c1k,3c1s,3c1t,3c1u,3c1v,3c1w,3c1x,3c1y,3c1z,3c20,3c28,3c29,3c2a,3c2b,3c2c,3c2d,3c2e,3c2f,3c2g,3c2o,3c2p,3c2q,3c2r,3c2s,3c2t,3c2u,3c2v,3c2w,3c34,3c35,3c36,3c37,3c38,3c39,3c3a,3c3b,3c3c;3,1,0,3bwh,3bwi,3bwj,3bwk,3bwl,3bwm,3bwn,3bwo,3bwy,3bwz,3bx0,3bx1,3bx2,3bx3,3bx4,3bxf,3bxg,3bxh,3bxi,3bxj,3bxk,3bxw,3bxx,3bxy,3bxz,3by0,3byd,3bye,3byf,3byg,3byu,3byv,3byw,3bzb,3bzc;3,0,1,1xl2,1xl4,1xl9,1xla,8p,1xs6,1xs7,1xs9,1xyz,1xz4,1xzb,1xzd,1xzf,mu,1y61,1y6e,1y6h,1y6i,1ydc,1ydj,114,1ykk,1ykl,1ykm,1ykn,1yko,1yro,1yrp,1yrq,1yrr,1yyt,1yyu,1yyv,1yyw,1me,7ya,7yb,1z5w,1z5y,fuj6,fuj7,85e,85f,1pw2,1pw3,fuqq,fuqr,1q3m,1q3n,fuya,fuyb,1qaq,1qar,1qb6,1qb7,fv5u,fv5v,1qia,1qib,1qiq,1qir,fvde,fvdf,1qpu,1qpv,1qqa,1qqb,952,953,954,5is6,5is7,drvc,5isl,5ism,drvr,5it0,5it1,drw6,5itf,5itg,drwl,5itu,5itv,drx0,5j0y,5j0z,5j10,1r4y,1r5e;3,0,2,6dk,1o3t,1o3u,1o3v,1o3w,1o3x,1o3y,1o3z,5pi0,5j6k,1ra5,1ra6,1ra7,9kl7,6etn,6ko,1oax,1oay,1oaz,1ob0,1rgt,1rgu,1rgv,5pp4,b2ho,ctp9,1rho,b2ij,ctq4,6rs,1oi1,1oi2,1oi3,1oi4,1rnx,1rny,1rnz,5pw8,b2os,ctwd,1ros,b2pn,ctx8,6yw,1op5,1op6,1op7,1op8,1op9,1opa,1opb,5q3c,5jrw,1rvh,1rvi,1rvj,9l6j,6fez,760,761,762,763,764,765,766,767,5qag,5qah,5qai,5qaj,5qak,5qal,5qam,5qan,7d4,5qh5,5qh6,5qh7,5qh8,5qh9,5qha,5qhb,5qhk,7k8,5qo9,7ka,7kb,7kc,7kd,7ke,7kf,5qoo,5qop,5qoq,5qor,5qos,5qot,5qou,5qov;3,0,3,1o3k,1o3l,1o3m,1o3n,1o3o,1o3p,1o3q,1o3r,1o3s,1o3t,1o3u,1o3v,1o3w,1o3x,1o3y,1o3z,1r9s,5j69,6es3,5mdk,3ouw,5meg,3lq0,5mfc,4hco,5mg8,1oao,1oap,1oaq,1oar,1oas,1oat,1oau,1oav,1oaw,1oax,1oay,1oaz,1ob0,1ob1,1ob2,1ob3,1rgw,1rgx,1rgy,ctoz,cdwh,5mko,5ml4,5mlk,5mm0,5mmg,5mmw,5mnc,1ohs,1oht,1ohu,1ohv,1ohw,1ohx,1ohy,1ohz,1oi0,1oi1,1oi2,1oi3,1oi4,1oi5,1oi6,1oi7,1ro0,1ro1,1ro2,ctw3,ce3l,1oow,1oox,1ooy,1ooz,1op0,1op1,1op2,1op3,1op4,1op5,1op6,1op7,1op8,1op9,1opa,1opb,1rv4,5jrl,6fdf,75s,75t,75u,75v,75w,75x,75y,75z,760,761,762,763,764,765,766,767,5qa8,5qa9,5qaa,5qab,5qac,5qad,5qae,5qaf,5qag,5qah,5qai,5qaj,5qak,5qal,5qam,5qan,5qgw,5qgx,5qgy,5qgz,5qh0,5qh1,5qh2,5qh3,5qh4,5qh5,5qh6,5qh7,5qh8,5qh9,5qha,5qhb,7k0,7k1,7k2,7k3,7k4,7k5,7k6,7k7,7k8,7k9,7ka,7kb,7kc,7kd,7ke,7kf,5qog,5qoh,5qoi,5qoj,5qok,5qol,5qom,5qon,5qoo,5qop,5qoq,5qor,5qos,5qot,5qou,5qov,2zj;3,0,4,1o3k,1o3l,1o3m,1o3n,1o3o,1o3p,1o3q,1o3r,1o3s,1o3t,1o3u,1o3v,1o3w,1o3x,1o3y,1o3z,1oao,1oap,1oaq,1oar,1oas,1oat,1oau,1oav,1oaw,1oax,1oay,1oaz,1ob0,1ob1,1ob2,1ob3,1ohs,1oht,1ohu,1ohv,1ohw,1ohx,1ohy,1ohz,1oi0,1oi1,1oi2,1oi3,1oi4,1oi5,1oi6,1oi7,1oow,1oox,1ooy,1ooz,1op0,1op1,1op2,1op3,1op4,1op5,1op6,1op7,1op8,1op9,1opa,1opb,75s,75t,75u,75v,75w,75x,75y,75z,760,761,762,763,764,765,766,767,5qa8,5qa9,5qaa,5qab,5qac,5qad,5qae,5qaf,5qag,5qah,5qai,5qaj,5qak,5qal,5qam,5qan,11b,5qgw,5qgx,5qgy,5qgz,5qh0,5qh1,5qh2,5qh3,5qh4,5qh5,5qh6,5qh7,5qh8,5qh9,5qha,5qhb,7k0,7k1,7k2,7k3,7k4,7k5,7k6,7k7,7k8,7k9,7ka,7kb,7kc,7kd,7ke,7kf,5qog,5qoh,5qoi,5qoj,5qok,5qol,5qom,5qon,5qoo,5qop,5qoq,5qor,5qos,5qot,5qou,5qov,2kx,2s0,2s1,2z4,2z5;3,0,5,1o3k,1o3l,1o3m,1o3n,1o3o,1o3p,1o3q,1o3r,1o3s,1o3t,1o3u,1o3v,1o3w,1o3x,1o3y,1o3z,1oao,1oap,1oaq,1oar,1oas,1oat,1oau,1oav,1oaw,1oax,1oay,1oaz,1ob0,1ob1,1ob2,1ob3,1ohs,1oht,1ohu,1ohv,1ohw,1ohx,1ohy,1ohz,1oi0,1oi1,1oi2,1oi3,1oi4,1oi5,1oi6,1oi7,1oow,1oox,1ooy,1ooz,1op0,1op1,1op2,1op3,1op4,1op5,1op6,1op7,1op8,1op9,1opa,1opb,75s,75t,75u,75v,75w,75x,75y,75z,760,761,762,763,764,765,766,767,5qa8,5qa9,5qaa,5qab,5qac,5qad,5qae,5qaf,5qag,5qah,5qai,5qaj,5qak,5qal,5qam,5qan,101,10g,10h,10i,10w,10x,10y,5qgw,5qgx,5qgy,5qgz,5qh0,5qh1,5qh2,5qh3,5qh4,5qh5,5qh6,5qh7,5qh8,5qh9,5qha,5qhb,7k0,7k1,7k2,7k3,7k4,7k5,7k6,7k7,7k8,7k9,7ka,7kb,7kc,7kd,7ke,7kf,5qog,5qoh,5qoi,5qoj,5qok,5qol,5qom,5qon,5qoo,5qop,5qoq,5qor,5qos,5qot,5qou,5qov;3,0,6,1o3k,1o3l,1o3m,1o3n,1o3o,1o3p,1o3q,1o3r,1o3s,1o3t,1o3u,1o3v,1o3w,1o3x,1o3y,1o3z,1oao,1oap,1oaq,1oar,1oas,1oat,1oau,1oav,1oaw,1oax,1oay,1oaz,1ob0,1ob1,1ob2,1ob3,1ohs,1oht,1ohu,1ohv,1ohw,1ohx,1ohy,1ohz,1oi0,1oi1,1oi2,1oi3,1oi4,1oi5,1oi6,1oi7,1oow,1oox,1ooy,1ooz,1op0,1op1,1op2,1op3,1op4,1op5,1op6,1op7,1op8,1op9,1opa,1opb,75s,75t,75u,75v,75w,75x,75y,75z,760,761,762,763,764,765,766,767,5qa8,5qa9,5qaa,5qab,5qac,5qad,5qae,5qaf,5qag,5qah,5qai,5qaj,5qak,5qal,5qam,5qan,5qgw,5qgx,5qgy,5qgz,5qh0,5qh1,5qh2,5qh3,5qh4,5qh5,5qh6,5qh7,5qh8,5qh9,5qha,5qhb,7k0,7k1,7k2,7k3,7k4,7k5,7k6,7k7,7k8,7k9,7ka,7kb,7kc,7kd,7ke,7kf,5qog,5qoh,5qoi,5qoj,5qok,5qol,5qom,5qon,5qoo,5qop,5qoq,5qor,5qos,5qot,5qou,5qov;3,0,7,1o3k,1o3l,1o3m,1o3n,1o3o,1o3p,1o3q,1o3r,1o3s,1o3t,1o3u,5plm,394a,1o8q,1oao,1oap,1oaq,1oar,1oas,1oat,1oau,1oav,1oaw,1oax,1oay,5psq,39be,1ofu,1ohs,1oht,1ohu,1ohv,1ohw,1ohx,1ohy,1ohz,1oi0,1oi1,1oi2,5pzu,39ii,1omy,1oow,1oox,1ooy,1ooz,1op0,1op1,1op2,1op3,1op4,1op5,1op6,5q6y,5q7e,5q7u,75s,75t,75u,75v,75w,75x,75y,75z,760,761,762,5qa8,5qa9,5qaa,5qab,5qac,5qad,5qae,5qaf,5qag,5qah,5qai,5qgw,5qgx,5qgy,5qgz,5qh0,5qh1,5qh2,5qh3,5qh4,5qh5,5qh6,7k0,7k1,7k2,7k3,7k4,7k5,7k6,7k7,7k8,7k9,7ka,5qog,5qoh,5qoi,5qoj,5qok,5qol,5qom,5qon,5qoo,5qop,5qoq;3,1,7,38y2,1o2i,5pgq,3956,1o9m,5pnu,39ca,39cq,5puy,5q16,5q1m,5q22;3,0,-8,3v7x,3v8d,3vel,3vf1,3vlp,3vst,3vzx,3w71,3we5,3wl9,3wsc,22f1,3wse;3,1,-7,3v2g,3v9k,3vgo,3vns,3vuw,3vvc,3vvs,3w20,3w94,3wg8,3wn6,3wn8,22a0,3wnm,3wno,3wo2,3wo4,3woi,3wok,3wua,3wuc,22h2,3wuf,3wug,3wuh,3wui,3wuj,3wuk,3wul,3wum,3wun,3wve,3wvj,3wvo,3x1e,3x1g,3x1u,3x1w,3x2a,3x2c,3x2q,3x2s;3,1,-6,3wu8,3wu9,3wua,3wub,3wuc,3wud,3wue,3wuf,3wug,3wuh,3wui,3wuj,3wuk,3wul,3wum,3wun,3wvb;3,0,-5,3wz9,3wza,3wzc,3wze,3wzg,3wzi,3wzo,3wzp,3x03,3x04,3x0i,3x0j,3x0x,3x0y;3,1,-5,3wu8,3wu9,22hc;3,0,-4,3wxb,3wxo,3wxr,3wy0,3wy4,3wy7,3wyd,3wyg,3wyk,3wyq,3wyt,3wz4,3wz6,22m8;3,0,-3,3wi2,3wi3,3wi4,3wi5,3wi6,3wor,3wos,3wot,3wp6,1mz,1n0,1n1,3wpa,3wvv,3wvw,3wvx,3wwa,1u3,1u4,1u5,3wwe,al3w,3wwy,3wx2,3wx5,7fcc,3wxe,3wxi,3x2z,3x30,3x31,3x3e,217,218,219,3x3i,3xai,3xaj,3xak,3xal,3xam,8y5,8y6,8y7,2mal,2j4u,2j4v,2mb1,ory,orz,2mbh,2j5q,2j5r,2mbx,2j66,2j67,2mcd,ota,otb,2mcu,2mcv,959,35fy,35fz,2jbx,oz1,2jct,2jcu,2jcv,2jd9,p0d,2mjx,2mke,2mkf,9ca,9cb,9cc,9cd,35n2,35n3,2moq,2jiz,2jj0,2mot,2mp6,p63,p64,2mp9,2mpm,2jjv,2jjw,2jjx,2jjy,2jjz,2mq2,2jkb,2jkc,2mqi,p7f,p7g,2mqz,2mr0,2mrh,2mri,2mrz;3,0,-2,6dm,6dn,voa,vob,voq,vor,9xb9,kjqe,kjqf,kjqg,kjqh,kjqi,kjqj,kjqk,kjql,kjqm,kjqn,6kq,6kr,vve,vvf,iyy2,iyy3,6ru,6rv,iz4q,iz4r,7yd,7ye,7yf,7yg,7yh,7yi,7yj,a53p,hydy,hydz,hye0,hye1,hye2,a53v,85h,85i,85j,85k,85l,85m,85n,bn11,85y,85z,860,861,862,epnf,kti,ktj,ktk,ktl,ktm,kty,ktz,ku0,ku1,ku2,8cl,8cm,8cn,8co,8cp,8cq,8cr,2lp1,2ija,2ijb,2ijc,2ijd,2ije,2lp7,2lph,2ijq,2ijr,2ijs,2ijt,2iju,2lpn,2lpx,2ik6,2ik7,2ik8,2ik9,2ika,2lq3,2lqd,2ikm,2ikn,2iko,2ikp,2ikq,2lqj,2lqt,o7q,o7r,o7s,o7t,o7u,2lqz,2lra,2lrb,2lrc,2lrd,2lre,8jp,8jq,8jr,8js,8jt,8ju,8jv,2iqd,4pqu,4pqv,4pqw,4pqx,4pqy,2iqj,2iqt,4pra,4prb,4prc,4prd,4pre,2iqz,2ir9,2ira,2irb,2irc,2ird,2ire,2irf,2irp,ewee,ac1z,ac20,ac21,btsa,2irv,oet,4mmv,4mmw,4mmx,oez,2lyd,4mnb,4mnc,4mnd,2lyj,2lyu,2lyv,2lyw,2lyx,2lyy,8qo,8qp,8qq,8qr,8qs,8qt,8qu,351j,351k,351l,8qy,8qz,2m34,2ixd,2ixe,2ixf,2ixg,2m39,4pxy,4py2,2ixn,2m3k,okh,oki,okj,okk,2m3p,4pye,4pyi,2iy3,2m40,2iy9,2iya,2iyb,2iyc,2iyd,2iye,2iyf,2iyg,2iyh,2iyi,2iyj,2m4g,2iyp,2iyq,2iyr,2iys,2iyt,ewli,ac93,ac94,ac95,btze,2iyz,2m4w,olt,olu,olv,olw,olx,om3,2m5c,2m5d,2m5e,2m5f,2m5g,2m5n,2m5x,2m5y,2m62,2m6f,2m6g,2m6h,2m9s,358h,358i,358j,358k,8xx,8xy,358n,358o,358p,8y2,8y3,8y4,8y5,2ma8,4q4x,4q4y,4q4z,4q50,8od1,4q52,2060,4q56,2maj,2j4s,2mal,2mao,4q5d,4q5e,4q5f,4q5g,bntx,4q5i,4q5m,2maz,orw,2mb1,2j5c,2j5d,2j5e,2j5f,2j5g,2j5h,2j5i,2j5j,2j5k,2j5l,2j5m,2j5n,2j5o,2mbh,jwy0,2j64,2mbx,l8d4,ot8,2mcd,2mcs,2mcw,2mcx,2mcy,2mcz,2md0,2md1,2md6,2md7,2mdi,2mdj,2mdk,2mdl,2mdz,2me0,35fk,35fl,35fm,35fn,35fo,951,952,35fr,35fs,35ft,956,957,35fw,959,8ok5,4qc6,4qca,d5qz,26os,2jbx,bo11,4qcm,4qcq,eqnf,oz1,2jcg,2jch,2jci,2jcj,2jck,2jcl,2jcm,2jcn,2jco,2jcp,2jcq,2jcr,2jcs,2jct,35hj,70js,35hl,2jd9,p0d,2mjx,2mk0,2mkb,2mkc,2mkh,2mki,2mkj,2mkk,2mkl,2mkm,2mkn,2mko,2mkp,2mkq,2ml2,2ml3,2ml4,2ml5,35mo,35mp,35mq,35mr,35ms,9c5,9c6,35mv,35mw,35mx,9ca,9cb,35n0,9cd,kswh,kswi,kswj,kswk,6xjp,jknq,jknu,6xjv,2jj1,a6hx,ksx2,ksx6,a6i3,p65,2jjk,2jjl,2jjm,2jjn,2jjo,2jjp,2jjq,2jjr,2jjs,2jjt,2jju,2jjv,2jjw,2jjx,2pvr,35oo,2pvt,2jkd,gexj,35p4,gexl,p7h,2mr1,2mrg,2mrk,2mrl,2mrm,2mrn,2mro,2mrp,2mrq,2mrr,2mrs,2mrt,2mru,2mrv,2ms1,2ms2,2ms3,2ms4,2ms5,2ms6,2ms7,2ms8,2ms9,2msa;3,0,-1,6di,6dj,6dk,6dl,6dm,6dn,6do,6dp,vo6,2def,2deg,2deh,2dei,2dej,2dek,vod,vom,2dev,2dew,2dex,2dey,2dez,2df0,vot,vp2,2dfb,2dfc,2dfd,2dfe,2dff,2dfg,vp9,2t8h,2t8i,2t8j,vpi,2dfr,2dfs,2dft,2dfu,2dfv,2dfw,vpp,vpy,2dg7,2dg8,2dg9,2dga,2dgb,2dgc,vq5,vqe,2dgn,2dgo,2dgp,2dgq,2dgr,2dgs,vql,vqu,2dh3,2dh4,2dh5,2dh6,2dh7,2dh8,vr1,vra,2dhj,2dhk,2dhl,2dhm,2dhn,2dho,vrh,vrq,2dhz,2di0,2di1,2di2,2di3,2di4,vrx,9xb4,bf1h,276u,276v,276w,276x,276y,276z,2770,2771,ehny,2tfk,2tfl,2tfm,2tfn,2tfo,2tg1,2tg2,2tg3,9xid,kjxi,kjxj,kjxk,kjxl,kjxm,kjxn,kjxo,kjxp,9xim,6rm,2dsi,2dsy,2dte,2tmo,2tmp,2dtu,2tmr,2tms,2tmy,2tmz,2tn0,2tn5,2tn6,2tn7,2tnm,2tts,2ttt,2ttu,2ttv,2ttw,2tu1,2tu2,2tu3,2tu4,2tu5,2tu9,2tua,2tub,2tuj,763,2e6z,2e7f,2e7v,2u0x,2u0y,2u0z,2u15,2u16,2u17,2u18,2u19,2u1m,2u1n,2u1o,2u23,2u89,2u8a,2u8b,2u8c,2u8d,2u8r,2ufe,2uff,2ufg,9c7,9c8,9c9,9ca,9cb,9cc,9cd,9ce,20jz,3byv,3byw,3byx,3byy,3byz,3bz0,3bz1,3bz2,m07,3bzc,3bzd,3bze,3bzf,3bzg,3bzh,3bzi,m0n,3bzs,3bzt,3bzu,3bzv,3bzw,3bzx,3bzy,3bzz,3c09,3c0a,3c0b,3c0c,3c0d,3c0e,3c0f,3c0q,3c0r,3c0s,3c0t,3c0u,3c0v,3c17,3c18,3c19,3c1a,3c1b,3c1o,3c1p,3c1q,3c1r,3c25,3c26,3c27,3c2m,3c2n,3c33;3,a,-1,m7m,meq,mlu,msy,n02,n76,nea,nle,nsi,nzm,o6q,odu,oky,os2,oz6,p6a;4,0,0,6dc,6dk,3900,3908,390g,390o,390w,3914,391k,3920,392g,392w,393c,393k,393s,8s80,3941,3948,8s8h,394i,394o,6kg,6kh,6ki,6kj,6kk,6kl,6km,6ko,3974,3975,3976,3977,3978,3979,397a,397c,397k,397l,397m,397n,397o,397p,397q,397s,3980,3981,3982,3983,3984,3985,3986,3988,398g,398h,398i,398j,398k,398l,398m,398o,398w,398x,398y,398z,3990,3991,3992,3994,399c,399d,399e,399f,399g,399h,399i,399k,399s,399t,399u,399v,399w,399x,399y,39a0,39a8,39a9,39aa,39ab,39ac,39ad,39ae,39ag,39ao,39ap,39aq,39ar,39as,39at,39au,39aw,39b4,39b5,39b6,39b7,39b8,39b9,39ba,39bc,39bk,39bl,39bm,39bn,39bo,39bp,39bq,39bs,4hmo,1xz5,4hmq,4hmr,1xz8,1xz9,6rq,6rs,39ee,39eg,39eu,39ew,39fa,39fc,39fq,39fs,39g6,39g8,39gm,39go,39h2,39h4,39hi,39hk,39hy,39i0,39ic,39id,39ie,39ig,39iu,39iw,4hts,1y69,4htu,1y6b,1y6c,1y6d,6yu,6yw,39li,39lk,39ly,39m0,39me,39mg,39mu,39mw,39na,39nc,39nq,39ns,39o6,39o8,39om,39oo,39p2,39p4,39pe,39pf,39pg,39pi,39pk,39py,39q0,4i0w,1ydd,1yde,4i0z,1ydg,4i11,75y,760,39sm,39so,39t2,39t4,39ti,39tk,39ty,39u0,39ue,39ug,39uu,39uw,39va,39vc,39vq,39vs,39w6,39w8,39wh,39wi,39wm,39wo,39x2,39x4,1ykg,1ykh,4i82,1ykj,4i84,4i85,7d2,7d4,39zq,39zs,3a06,3a08,3a0m,3a0o,3a12,3a14,3a1i,3a1k,3a1y,3a20,3a2e,3a2g,3a2u,3a2w,3a3a,3a3c,3a3k,3a3l,3a3q,3a3s,3a46,3a48,3jn4,3jn5,18g,18h,1yrm,1yrn,1yro,1yrp,7k6,7k8,3a6u,3a6w,3a7a,3a7c,3a7q,3a7s,3a86,3a88,3a8m,3a8o,3a92,3a94,3a9i,3a9k,3a9y,3aa0,3aae,3aag,3aao,3aau,3aaw,3aba,3abc,3jts,7bqo,3ju9,1fk,1fl,1yyq,4imb,4imc,4imd,7ra,7rb,7rc,3ady,3adz,3ae0,3aee,3aef,3aeg,3aeu,3aev,3aew,3afa,3afc,3afq,3afs,3ag6,3ag8,3agm,3ago,3ah2,3ah4,3ahi,3ahk,3ahy,3ai0,3aie,3aig,3k0w,8zzk,3k1d,1mo,9001,1z5u,1z5v,1z5w,1z5x,1z5y,1z5z,1z60,3aly,3alz,3am0,3ame,3amg,3amu,3amw,3ana,3anc,3anq,3ans,3ao6,3ao8,3aom,3aoo,3aox,3aoy,3ap2,3ap4,3api,3apk,3k80,7c4w,3k8h,1ts,1tt,1zcy,4j0j,4j0k,4j0l,85i,85j,85k,3as6,3as7,3as8,3asm,3asn,3aso,3at2,3at3,3at4,3ati,3atk,3aty,3au0,3aue,3aug,3auu,3auw,3ava,3avc,3avq,3avs,3aw2,3aw3,3aw6,3aw8,3awm,3awo,3kfk,3kfl,20w,20x,1zk2,1zk3,1zk4,1zk5,8cm,8co,3aza,3azc,3azq,3azs,3b06,3b08,3b0m,3b0o,3b12,3b14,3b1i,3b1k,3b1y,3b20,3b2e,3b2g,3b2u,3b2w,3b37,3b38,3b3a,3b3c,3b3q,3b3s,1zr4,1zr5,4jeq,1zr7,4jes,4jet,8jq,8js,3b6e,3b6g,3b6u,3b6w,3b7a,3b7c,3b7q,3b7s,3b86,3b88,3b8m,3b8o,3b92,3b94,3b9i,3b9k,3b9y,3ba0,3ba8,3bab,3bac,3bae,3bag,3bau,3baw,4jls,1zy9,1zya,4jlv,1zyc,4jlx,8qu,8qw,8r2,8r3,3bdi,3bdk,9aam,5ie7,3bdy,3be0,9ab3,3bee,3beg,3beu,3bew,3bfa,3bfc,3bfq,3bfs,3bg6,3bg8,3bgm,3bgo,3bh2,3bh4,3bhc,3bhg,3bhh,3bhi,3bhk,3bhy,3bi0,4jsw,205d,4jsy,205f,205g,205h,8xy,8y0,3bkm,3bko,3bl2,3bl4,3bli,3blk,3bly,3bm0,3bme,3bmg,3bmu,3bmw,3bna,3bnc,3bnq,3bns,3bo6,3bo8,3bog,3bom,3boo,3bp2,3bp4,4k00,20ch,4k02,4k03,20ck,20cl,952,954,3brq,3brs,3bs6,3bs8,3bsm,3bso,3bt2,3bt4,3bti,3btk,3bty,3bu0,3bue,3bug,3buu,3buw,3bva,3bvc,3bvk,3bvq,3bvs,3bw6,3bw8,9c0,9c1,9c2,9c3,9c4,9c5,9c6,9c8,3byo,3byp,3byq,3byr,3bys,3byt,3byu,3byw,3bz4,3bz5,3bz6,3bz7,3bz8,3bz9,3bza,3bzc,3bzk,3bzl,3bzm,3bzn,3bzo,3bzp,3bzq,3bzs,3c00,3c01,3c02,3c03,3c04,3c05,3c06,3c08,3c0g,3c0h,3c0i,3c0j,3c0k,3c0l,3c0m,3c0o,3c0w,3c0x,3c0y,3c0z,3c10,3c11,3c12,3c14,3c1c,3c1d,3c1e,3c1f,3c1g,3c1h,3c1i,3c1k,3c1s,3c1t,3c1u,3c1v,3c1w,3c1x,3c1y,3c20,3c28,3c29,3c2a,3c2b,3c2c,3c2d,3c2e,3c2g,3c2o,3c2p,3c2q,3c2r,3c2s,3c2t,3c2u,3c2w,3c34,3c35,3c36,3c37,3c38,3c39,3c3a,3c3c;4,1,0,8s1u,38xv,38y0,8s2b,38yc,38yg,8s2s,38yt,38yw,8s39,38za,38zb,38zc,8s3q,38zr,38zs,3908,390o,394w,394x,394y,394z,3950,3951,3952,3954,395c,395d,395e,395f,395g,395h,395i,395k,395s,395t,395u,395v,395w,395x,395y,3960,3968,3969,396a,396b,396c,396d,396e,396g,396o,396p,396q,396r,396s,396t,396u,396v,396w,3974,3975,3976,3977,3978,3979,397a,gifr,397c,397k,397l,397m,397n,397o,397p,397q,397s,3980,3981,3982,3983,3984,3985,3986,398g,398h,398i,398j,398k,398l,398m,398w,398x,398y,398z,3990,3991,3992,399c,399d,399e,399f,399g,399h,399i,399s,399t,399u,399v,399w,399x,399y,39a8,39a9,39aa,39ab,39ac,39ad,39ae,39ao,39ap,39aq,39ar,39as,39at,39au,39b4,39b5,39b6,39b7,39b8,39b9,39ba,39bk,39bl,39bm,39bn,39bo,39bp,39bq,39c6,39c8,39cm,39co,39cw,39d2,39d4,39di,39dk,39dy,39e0,39ee,39ef,39eg,39eu,ginb,39ew,39f7,39f8,39fa,39fc,39fq,39g6,39gm,39h2,39hi,39hy,39ie,39iu,39ja,39jc,39jq,39js,39k0,39k6,39k8,39km,39ko,39l2,39l4,39li,39lk,39ly,39lz,39m0,39mc,39me,giuv,39mg,39mu,39mw,39na,39nq,39o6,39om,39p2,39pi,39py,39qe,39qg,39qu,39qw,39r4,39ra,39rc,39rq,39rs,39s6,39s8,39sm,39so,39t2,39t4,39tf,39tg,39ti,39tj,39tk,39ty,gj2f,39u0,39ue,39ug,39uu,39va,39vq,39w6,39wm,39x2,39xi,39xk,39xy,39y0,39y8,39ye,39yg,39yu,39yw,39za,39zc,39zq,39zs,3a06,3a08,3a0j,3a0m,3a0o,3a0z,3a12,3a13,3a14,3a1i,gj9z,3a1k,3a1y,3a20,3a2e,3a2u,3a3a,3a3q,3a46,3a4m,3a4o,3a52,3a54,3a5c,3a5d,3a5e,3a5f,3a5g,3a5h,3a5i,3a5k,3a5y,3a60,3a6e,3a6g,3a6u,3a6w,3a7a,3a7c,3a7q,3a7s,3a82,3a83,3a86,3a88,3a8m,3a8n,3a8o,3a92,gjhj,3a94,3a9i,3a9k,3a9y,3aae,3aau,3aba,3abq,3abs,3ac6,3ac8,3acg,3acm,3aco,3ad2,3ad4,3adi,3adk,3ady,3ae0,3aee,3aeg,3aeu,3aew,3afa,3afc,3afq,3afs,3ag6,3ag7,3ag8,3agm,gjp3,3ago,3agw,3agx,3agy,3agz,3ah0,3ah1,3ah2,3ah4,3ahi,3ahy,3aie,3aiu,3aiw,3aja,3ajc,3ajq,3ajs,3ak6,3ak8,3akm,3ako,3akz,3al2,3al4,3ali,3alk,3aly,3am0,3am9,3ama,3amb,3amc,3amd,3ame,3amg,3amu,3amw,3ana,3anc,3anq,3anr,3ans,3ao1,3ao6,gjwn,3ao8,3aom,3aoo,3ap2,3api,3apy,3aq0,3aqe,3aqg,3aqo,3aqu,3aqw,3ara,3arc,3arq,3ars,3as3,3as6,3as8,3asm,3aso,3at2,3at4,3ati,3atk,3aty,3au0,3aue,3aug,3auu,3auw,3av4,3ava,3avb,3avc,3avq,gk47,3avs,3aw6,3aw8,3awm,3ax2,3ax4,3axi,3axk,3axs,3axy,3ay0,3aye,3ayg,3ayu,3ayw,3az7,3aza,3azc,3azq,3azs,3b06,3b08,3b0m,3b0o,3b12,3b14,3b1i,3b1k,3b1y,3b20,3b2e,3b2g,3b2u,3b2v,3b2w,3b3a,gkbr,3b3c,3b3q,3b3s,3b46,3b48,3b4m,3b4o,3b4w,3b52,3b54,3b5i,3b5k,3b5y,3b60,3b6b,3b6e,3b6g,3b6u,3b6w,3b7a,3b7c,3b7q,3b7s,3b86,3b88,3b8m,3b8o,3b8w,3b92,3b94,3b9i,3b9k,3b9y,3ba0,3bae,3baf,3bag,3bau,gkjb,3baw,3bba,3bbc,3bbq,3bbs,3bc0,3bc6,3bc8,3bcm,3bco,3bd2,3bd4,3bdd,3bde,3bdf,3bdg,3bdi,3bdk,3bdy,3be0,3bee,3beg,3beu,3bew,3bfa,3bfc,3bfq,3bfs,3bg6,3bg8,3bgm,3bgo,3bgy,3bgz,3bh0,3bh1,3bh2,3bh4,3bhi,3bhk,3bhy,3bhz,3bi0,3bie,3big,3biu,3biw,3bj4,3bja,3bjc,3bjq,3bjs,3bk6,3bk8,3bkh,3bkm,3bko,3bl2,3bl4,3bli,3blk,3bly,3bm0,3bme,3bmg,3bmu,3bmw,3bna,3bnc,3bnq,3bns,3bo4,3bo6,3bo8,3bom,3boo,3bp2,3bp4,3bpi,3bpk,3bpy,3bq0,3bq8,3bqe,3bqg,3bqu,3bqw,3bra,3brc,3brl,3brq,3brs,3bs6,3bs8,3bsm,3bso,3bt2,3bt4,3bti,3btk,3bty,3bu0,3bue,3bug,3buu,3buw,3bv8,3bv9,3bva,3bvc,3bvq,3bvs,3bw6,3bw8,3bwg,3bwh,3bwi,3bwj,3bwk,3bwl,3bwm,3bwo,3bww,3bwx,3bwy,3bwz,3bx0,3bx1,3bx2,3bx4,3bxc,3bxd,3bxe,3bxf,3bxg,3bxh,3bxi,3bxk,3bxs,3bxt,3bxu,3bxv,3bxw,3bxx,3bxy,3by0,3by8,3by9,3bya,3byb,3byc,3byd,3bye,3byg,3byo,3byp,3byq,3byr,3bys,3byt,3byu,3byw,3bz4,3bz5,3bz6,3bz7,3bz8,3bz9,3bza,3bzc,3bzk,3bzl,3bzm,3bzn,3bzo,3bzp,3bzq,3bzs,3c00,3c01,3c02,3c03,3c04,3c05,3c06,3c08,3c0g,3c0h,3c0i,3c0j,3c0k,3c0l,3c0m,3c0o,3c0w,3c0x,3c0y,3c0z,3c10,3c11,3c12,3c14,3c1c,3c1d,3c1e,3c1f,3c1g,3c1h,3c1i,3c1j,3c1k,3c1s,3c1t,3c1u,3c1v,3c1w,3c1x,3c1y,3c20,3c28,3c29,3c2a,3c2b,3c2c,3c2d,3c2e,3c2g,3c2o,3c2p,3c2q,3c2r,3c2s,3c2t,3c2u,3c2w,3c34,3c35,3c36,3c37,3c38,3c39,3c3a,3c3c;4,2,0,a9tc,a9td,a9te,a9tf,a9tg,a9th,a9ti,a9tj,3900,3901,3902,3903,3904,3905,3906,3907,390g,390h,390i,390j,390k,390l,390m,390n,m7k,m7l,m7m,m7n,m7o,m7p,m7q,m7r,m80,m81,m82,m83,m84,m85,m86,m87,m8g,m8h,m8i,m8j,m8k,m8l,m8m,m8n,m8w,m8x,m8y,m8z,m90,m91,m92,m93,m9c,m9d,m9e,m9f,m9g,m9h,m9i,m9j,m9s,m9t,m9u,m9v,m9w,m9x,m9y,m9z,ma8,ma9,maa,mab,mac,mad,mae,394w,394x,394y,394z,3950,3951,3952,395c,395d,395e,395f,395g,395h,395i,395s,395t,395u,395v,395w,395x,395y,3968,3969,396a,396b,396c,396d,396e,aa0n,397b,397r,mev,mfb,mfr,mg7,mgn,mh3,mhj,mhs,mht,mhu,mhv,mhw,mhx,mhy,39c6,39cm,39d2,39di,aa7r,39ef,39ev,mlz,mmf,mmv,mnb,mnr,mo7,mon,mp2,mpc,mpd,mpe,mpf,mpg,mph,39ja,39jq,39k6,39km,aaev,39lj,39lz,mt3,mtj,mtz,muf,muv,mvb,mvr,mw6,mwl,39qe,39qu,39ra,39rq,aalz,39sn,39t3,n07,n0n,n13,n1j,n1z,n2f,n2v,n3a,n3p,39xi,39xy,39ye,39yu,aat3,39zr,3a07,n7b,n7r,n87,n8n,n93,n9j,n9z,nae,nat,3a4m,3a52,3a5i,3a5y,ab07,3a6v,3a7b,nef,nev,nfb,nfr,ng7,ngn,nh3,nhi,nhx,3abq,3ac6,3acm,3ad2,ab7b,3adz,3aef,nlj,nlz,nmf,nmv,nnb,nnr,no7,nom,np1,3aiu,3aja,3ajq,3ak6,abef,3al3,3alj,3alz,3amf,3amv,3anb,3anr,3ao7,3aom,3aon,3ap1,3ap2,3apg,3aph,3apy,3aqe,3aqu,3ara,ablj,3as7,3asn,nzr,o07,o0n,o13,o1j,o1z,o2f,o2u,o39,3ax2,3axi,3axy,3aye,absn,3azb,3azr,o6v,o7b,o7r,o87,o8n,o93,o9j,o9y,oad,3b46,3b48,3b4m,3b52,3b5i,3b6f,3b6v,odz,oef,oev,ofb,ofr,og7,ogn,oh2,ohh,3bba,gkjr,3bbc,3bbq,3bbs,3bc6,3bcm,3bdj,3bdz,ol3,olj,olz,omf,omv,onb,onr,oo6,ool,3bie,3bif,3big,3biu,gkrb,3biw,3bja,3bjc,3bjq,3bkn,3bl3,os7,osn,ot3,otj,otz,ouf,ouv,ova,ovp,3bpi,3bpk,3bpy,3bpz,3bq0,3bqe,gkyv,3bqg,3bqu,3bqw,3brr,3bs7,ozb,ozr,p07,p0n,p13,p1j,p1z,p2e,p2o,p2p,p2q,p2r,p2s,p2t,3bwg,3bwh,3bwi,3bwj,3bwk,3bwl,3bwm,3bwo,3bww,3bwx,3bwy,3bwz,3bx0,3bx1,3bx2,3bx4,3bxc,3bxd,3bxe,3bxf,3bxg,3bxh,3bxi,3bxj,3bxk,3bxs,3bxt,3bxu,3bxv,3bxw,3bxx,3bxy,3by0,3byg,3bzb,p6f,p6v,p7b,p7r,p87,p8n,p93,p9c,p9d,p9e,p9f,p9g,p9h,p9i;4,3,0,mps,mpt,mpu,mpv,mpw,mx0,mxc,mxd,mxe,mxf,n44,n4j,n4w,n4x,n4y,nb8,nbn,nc2,ncg,nch,nic,nir,nj6,njk,njl,nk0,3air,3ais,3aj6,3aj7,3ajl,3ajm,3ak0,3ak1,3akg,3als,3alt,3alu,3alv,3alw,3alx,3aly,3alz,3am0,3am1,3am2,3am3,3am4,3am5,3am6,1z7o,1z7p,1z7q,1z7r,1z7v,4ivk,1z84,1z87,1z8b,4iw1,1z8k,1z8n,1z8r,4iwh,1z90,1z93,1z97,1z98,1z99,1z9g,1z9j,1z9n,1z9q,1z9w,1z9z,1za3,1za6,1zac,1zad,1zae,1zaf,1zaj,1zak,1zal,1zam,nwk,nwz,nxe,nxs,nxt,ny8,o3o,o43,o4i,o4w,oas,ob7,obk,obl,obm,ohw,oi8,oi9,oia,oib,oow,oox,ooy,ooz,op0;4,4,0,3n74,3n75,3n76,4lz4,4lz5,3n7m,3n7n,4lzk,3akx,4lzm,3n83,4iu8,4iu9,4m02,3n8j,3als,4m0h,4m0i,3n8z,4m0w,4m0x,3n9e,3n9f,3n9s,3n9t,3n9u,3n9v,4m1s,3an5,3an6,3nab,3nao,3nap,3naq;4,0,1,5g2a,5g2b,5g2c,1xnm,1xo2,1o76,5g9e,5g9f,5g9g,1ode,1odu,5ggi,5ggj,5ggk,1y1u,1y2a,1ole,5gnm,5gnn,5gno,1orm,1os2,5guq,5gur,5gus,1yg2,1ygi,1ozm,5h1u,5h1v,5h1w,1p5u,1p6a,5h8y,5h8z,5h90,1yua,1yuq,1pdu,5hg2,5hg3,5hg4,1pk2,1pki,5hn6,5hn7,5hn8,5hua,5hub,5huc,5i1e,5i1f,5i1g,h02q,h02r,h02s,5i8i,5i8j,5i8k,5i8y,5i8z,5i90,8qo,5ids,5ie8,5ie9,9ab4,5iep,5ieq,9abl,5if6,5if7,9ac2,5ifn,5ifo,5ig3,5ig4,2sz,9c4,5iz8,5izo,5j04,5j0k,5j10,5j1g,5j1w,5j2c,5j2s,5j38,5j3o;4,1,1,5ix0,5ixg,5ixw,5iyc,5iys,5iz8,5izo,5j04,5j0k,5j10,5j1g,5j1w,5j2c,5j2s,5j38,5j3o;4,2,1,5ix0,5ixg,5ixw,5iyc,5iys,5iz8,5izo,5j04;4,0,2,7r9,7ra,7rb,7rc,7rd,7re,7rf,7rg,5e8l,5e8m,5e8n,5e8o,5e8p,5e8q,5e8r,5e8s,1li,1lj,1lk,1ll,1lm,1ln,1lo,1ly,1lz,1m0,1m1,1m2,1m3,1m4,1me,1mf,1mg,1mh,1mi,1mj,1mk,7yd,1mu,1mv,1mw,1mx,1my,1mz,7yk,7yl,7ym,7yn,5efp,5efw,5efx,5efy,5efz,1sm,1sn,1so,1sp,1sq,1sr,1ss,1st,1su,1sv,1t2,1t3,1t4,1t5,1t6,1t7,1t9,1ta,1tb,1ti,1tj,1tk,1tl,1tm,1tn,1tp,1tq,1tr,85h,1ty,1tz,1u0,1u1,1u2,1u3,85o,1u5,1u6,1u7,5emt,5en0,1zq,1zr,1zs,1zt,1zu,1zv,1zw,1zx,1zy,1zz,206,207,208,209,20a,20b,20d,20e,20f,20m,20n,20o,20p,20q,20r,20t,20u,20v,8cl,212,213,214,215,216,217,8cs,219,21a,21b,5etx,5eu4,26u,26v,26w,26x,26y,26z,271,272,273,27a,27b,27c,27d,27e,27f,27h,27i,27j,27q,27r,27s,27t,27u,27v,27x,27y,27z,8jp,286,287,288,289,28a,28b,8jw,28d,28e,28f,5f11,5f18,2dy,2dz,2e0,2e1,2e2,2e3,2e5,2e6,2e7,2ee,2ef,2eg,2eh,2ei,2ej,2el,2em,2en,2eu,2ev,2ew,2ex,2ey,2ez,2f1,2f2,2f3,8qt,2fa,2fb,2fc,2fd,2fe,2ff,8r0,2fh,2fi,2fj,5f85,5f8c,2l2,2l3,2l4,2l5,2l6,2l7,2l9,2la,2lb,2li,2lj,2lk,2ll,2lm,2ln,2lp,2lq,2lr,2ly,2lz,2m0,2m1,2m2,2m3,2m5,2m6,2m7,8xx,2me,2mf,2mg,2mh,2mi,2mj,8y4,2ml,2mm,2mn,5ff9,5ffg,2s6,2s7,2s8,2s9,2sa,2sb,2sd,2se,2sf,2sm,2sn,2so,2sp,2sq,2sr,2st,2su,2sv,2t2,2t3,2t4,2t5,2t6,2t7,2t9,2ta,2tb,951,2ti,2tj,2tk,2tl,2tm,2tn,958,2tp,2tq,2tr,5fmd,5fmk,2za,2zb,2zc,2zd,2ze,2zf,2zq,2zr,2zs,2zt,2zu,2zv,306,307,308,309,30a,30b,9c5,30m,30n,30o,30p,30q,30r,9cc,9cd,9ce,9cf,5fth,5fto,5ftp,5ftq,5ftr;4,0,3,t,u,v,1b,6dg,6dh,6di,6dj,6dk,6dl,6dm,6dn,6do,6dp,6dq,6dr,5cus,5cut,5cuu,5cuv,5cuw,5cux,5cuy,5cuz,5cv0,5cv1,5cv2,5cv3,7p,7q,7r,7s,7t,7u,7v,7w,7x,7y,7z,85,86,87,88,89,8a,8b,8c,8d,8e,8f,8l,8m,8n,8o,8p,8q,8r,8s,8t,8u,8v,6kk,91,92,93,94,95,96,97,98,99,9a,9b,5d1w,et,eu,ev,ew,ex,ey,ez,f0,f1,f2,f3,f9,fa,fb,fc,fd,fe,ff,fg,fh,fi,fj,fp,fq,fr,fs,ft,fu,fv,fw,fx,fy,fz,6ro,g5,g6,g7,g8,g9,ga,gb,gc,gd,ge,gf,5d90,lx,ly,lz,m0,m1,m2,m3,m4,m5,m6,m7,md,me,mf,mg,mh,mi,mj,mk,ml,mm,mn,mt,mu,mv,mw,mx,my,mz,n0,n1,n2,n3,6ys,n9,na,nb,nc,nd,ne,nf,ng,nh,ni,nj,5dg4,t1,t2,t3,t4,t5,t6,t7,t8,t9,ta,tb,th,ti,tj,tk,tl,tm,tn,to,tp,tq,tr,tx,ty,tz,u0,u1,u2,u3,u4,u5,u6,u7,75w,ud,ue,uf,ug,uh,ui,uj,uk,ul,um,un,5dn8,105,106,107,108,109,10a,10b,10c,10d,10e,10f,10l,10m,10n,10o,10p,10q,10r,10s,10t,10u,10v,111,112,113,114,115,116,117,118,119,11a,11b,7d0,11h,11i,11j,11k,11l,11m,11n,11o,11p,11q,11r,5duc,179,17a,17b,17c,17d,17e,17f,17g,17h,17i,17j,17p,17q,17r,17s,17t,17u,17v,17w,17x,17y,17z,185,186,187,188,189,18a,18b,18c,18d,18e,18f,7k4,18l,18m,18n,18o,18p,18q,18r,18s,18t,18u,18v,5e1g,1ed,1ee,1ef,1eg,1eh,1ei,1ej,1ek,1el,1em,1en,1es,1et,1eu,1ev,1ew,1ex,1ey,1ez,1f0,1f1,1f2,1f3,1f8,1f9,1fa,1fb,1fc,1fd,1fe,1ff,1fg,1fh,1fj,7r8,1fp,1fq,1fr,1fs,1ft,1fu,1fv,1fw,1fx,7ri,1fz,5e8k,5e8u,5e8v,1lg,1lh,1li,1lj,1lk,1ll,1lm,1ln,1lo,1lp,1lq,1lr,1lw,1lx,1ly,1lz,1m0,1m1,1m2,1m3,1m4,1m5,1m7,1md,1me,1mf,1mg,1mh,1mi,1mj,1mk,1ml,1mn,7y8,7y9,7ya,7yb,7yc,1mt,1mu,1mv,1mw,1mx,1my,1mz,1n0,1n1,7ym,1n3,5efk,5efl,5efm,5efn,5efo,5efy,1sg,1sh,1si,1sj,1sk,1sl,1sm,1sn,1so,1sp,1sq,1sr,1ss,1st,1sv,1sw,1sx,1sy,1sz,1t1,1t2,1t3,1t4,1t5,1t6,1t7,1t8,1t9,1tb,1tc,1td,1te,1tf,1th,1ti,1tj,1tk,1tl,1tm,1tn,1to,1tp,1tr,1ts,1tt,1tu,1tv,85g,1tx,1ty,1tz,1u0,1u1,1u2,1u3,1u4,1u5,85q,1u7,5ems,5en2,1zk,1zl,1zm,1zn,1zp,1zq,1zr,1zs,1zt,1zu,1zv,1zw,1zx,1zz,200,201,202,203,205,206,207,208,209,20a,20b,20c,20d,20f,20g,20h,20i,20j,20l,20m,20n,20o,20p,20q,20r,20s,20t,20v,20w,20x,20y,20z,8ck,211,212,213,214,215,216,217,218,219,8cu,21b,5etw,5eu6,26o,26p,26q,26r,26t,26u,26v,26w,26x,26y,26z,270,271,273,274,275,276,277,279,27a,27b,27c,27d,27e,27f,27g,27h,27j,27k,27l,27m,27n,27p,27q,27r,27s,27t,27u,27v,27w,27x,27z,280,281,282,283,8jo,285,286,287,288,289,28a,28b,28c,28d,8jy,28f,5f10,5f1a,2ds,2dt,2du,2dv,2dx,2dy,2dz,2e0,2e1,2e2,2e3,2e4,2e5,2e7,2e8,2e9,2ea,2eb,2ed,2ee,2ef,2eg,2eh,2ei,2ej,2ek,2el,2en,2eo,2ep,2eq,2er,2et,2eu,2ev,2ew,2ex,2ey,2ez,2f0,2f1,2f3,2f4,2f5,2f6,2f7,8qs,2f9,2fa,2fb,2fc,2fd,2fe,2ff,2fg,2fh,8r2,2fj,5f84,5f8e,2kw,2kx,2ky,2kz,2l1,2l2,2l3,2l4,2l5,2l6,2l7,2l8,2l9,2la,2lb,2lc,2ld,2le,2lf,2lh,2li,2lj,2lk,2ll,2lm,2ln,2lo,2lp,2lq,2lr,2ls,2lt,2lu,2lv,2lx,2ly,2lz,2m0,2m1,2m2,2m3,2m4,2m5,2m6,2m7,2m8,2m9,2ma,2mb,8xw,2md,2me,2mf,2mg,2mh,2mi,2mj,2mk,2ml,2mm,2mn,5ff8,5ffi,2s0,2s1,2s2,2s3,2s5,2s6,2sa,2sc,2sf,2sg,2sh,2si,2sj,2sl,2sv,2sw,2sx,2sy,2sz,2t1,2tb,2tc,2td,2te,2tf,950,951,952,953,954,955,956,957,958,959,95a,2tr,5fmc,5fmd,5fme,5fmf,5fmg,5fmh,5fmi,5fmj,5fmk,5fml,5fmm,2zj,2zz,30f,9c0,9c1,9c2,9c3,9c4,9ce,30v,5ftc,5ftd,5fte,5ftf,5ftg,5ftq;4,0,4,g,h,w,6dc,6dd,6de,5cuo,5cup,5cuq,7k,7l,80,81,8g,8h,8i,8w,8x,6ki,5d1u,eo,ep,eq,er,f4,f5,fk,fl,fm,g0,g1,6rm,5d8y,ls,lt,lu,m8,m9,ma,mo,mp,mq,n4,n5,6yq,5dg2,sw,sx,sy,tc,td,te,ts,tt,tu,u8,u9,75u,5dn6,100,101,102,10g,10h,10i,10w,10x,10y,11c,11d,7cy,5dua,174,175,176,17k,17l,17m,180,181,182,18g,18h,18i,5e1e,1e8,1e9,1ea,1eo,1ep,1eq,1f4,1f5,1f6,1fk,1fl,1fm,7r7,7r8,7r9,7ra,7rb,7rc,7rd,5e8g,5e8h,5e8i,5e8j,5e8k,5e8l,5e8m,5e8n,5e8o,5e8p,1lc,1ld,1le,1lf,1lg,1lh,1li,1lj,1lk,1ls,1lt,1lu,1lv,1lw,1lx,1ly,1lz,1m0,1m8,1m9,1ma,1mb,1mc,1md,1me,1mf,1mg,1mo,1mp,1mq,1mr,1ms,1mt,1mu,1mv,1mw,7yh,5eft,1sg,1sh,1si,1sj,1sk,1sl,1sm,1sn,1so,1sw,1sx,1sy,1sz,1t0,1t1,1t2,1t3,1t4,1tc,1td,1te,1tf,1tg,1th,1ti,1tj,1tk,1ts,1tt,1tu,1tv,1tw,1tx,1ty,1tz,1u0,85l,85m,85n,85o,85p,85q,85r,5emx,5emy,5emz,5en0,5en1,5en2,5en3,1zk,1zl,1zm,1zn,1zo,1zp,1zq,1zr,1zs,1zt,1zu,1zv,1zw,1zx,1zy,1zz,200,201,202,203,204,205,206,207,208,209,20a,20b,20c,20d,20e,20f,20g,20h,20i,20j,20k,20l,20m,20n,20o,20p,20q,20r,20s,20t,20u,20v,20w,20x,20y,20z,210,211,212,213,214,215,216,217,218,219,21a,21b,5eu1,26o,26p,26q,26r,26s,26t,26u,26v,26w,26y,26z,270,271,272,273,274,275,276,277,278,279,27a,27b,27c,27e,27f,27g,27h,27i,27j,27k,27l,27m,27n,27o,27p,27q,27r,27s,27u,27v,27w,27x,27y,27z,280,281,282,283,284,285,286,287,288,8jt,28a,28b,28c,28d,28e,28f,5f15,2ds,2dt,2du,2dv,2dw,2dx,2dy,2dz,2e0,2e2,2e3,2e4,2e5,2e6,2e7,2e8,2e9,2ea,2eb,2ec,2ed,2ee,2ef,2eg,2ei,2ej,2ek,2el,2em,2en,2eo,2ep,2eq,2er,2es,2et,2eu,2ev,2ew,2ey,2ez,2f0,2f1,2f2,2f3,2f4,2f5,2f6,2f7,2f8,2f9,2fa,2fb,2fc,8qx,2fe,2ff,2fg,2fh,2fi,2fj,5f89,2kw,2kx,2ky,2kz,2l0,2l1,2l2,2l3,2l4,2l6,2l7,2l8,2l9,2la,2lb,2lc,2ld,2le,2lf,2lg,2lh,2li,2lj,2lk,2lm,2ln,2lo,2lp,2lq,2lr,2ls,2lt,2lu,2lv,2lw,2lx,2ly,2lz,2m0,2m2,2m3,2m4,2m5,2m6,2m7,2m8,2m9,2ma,2mb,2mc,2md,2me,2mf,2mg,8y1,2mi,2mj,2mk,2ml,2mm,2mn,5ffd,2s0,2s1,2s2,2s3,2s4,2s5,2s6,2s7,2s8,2sa,2sb,2sc,2sd,2se,2sf,2sg,2sh,2si,2sj,2sk,2sl,2sm,2sn,2so,2sq,2sr,2ss,2st,2su,2sv,2sw,2sx,2sy,2sz,2t0,2t1,2t2,2t3,2t4,2t6,2t7,2t8,2t9,2ta,2tb,2tc,2td,2te,2tf,2tg,2th,2ti,2tj,2tk,955,2tm,2tn,2to,2tp,2tq,2tr,5fmh,2z4,2z5,2z6,2z7,2z8,2z9,2za,2zb,2zc,2zd,2ze,2zf,2zg,2zh,2zi,2zj,2zk,2zl,2zm,2zn,2zo,2zp,2zq,2zr,2zs,2zt,2zu,2zv,2zw,2zx,2zy,2zz,300,301,302,303,304,305,306,307,308,309,30a,30b,30c,30d,30e,30f,30g,30h,30i,30j,30k,30l,30m,30n,30o,30p,30q,30r,30s,30t,30u,30v,5ftl;4,0,5,85c,85d,85e,85f,85g,85h,85i,5emo,5emp,5emq,5emr,5ems,5emt,5emu,1zk,1zl,1zm,1zn,1zo,1zp,1zq,200,201,202,203,204,205,206,20g,20h,20i,20j,20k,20l,20w,20x,20y,20z,210,211,8cm,5ety,26o,26p,26q,26r,26s,26t,26u,26v,274,275,276,277,278,279,27a,27k,27l,27m,27n,27o,27p,280,281,282,283,284,285,8jq,5f12,2ds,2dt,2du,2dv,2dw,2dx,2dy,2dz,2e8,2e9,2ea,2eb,2ec,2ed,2ee,2eo,2ep,2eq,2er,2es,2et,2eu,2f4,2f5,2f6,2f7,2f8,2f9,8qu,5f86,2kw,2kx,2ky,2kz,2l0,2l1,2l2,2l3,2lc,2ld,2le,2lf,2lg,2lh,2li,2lj,2ls,2lt,2lu,2lv,2lw,2lx,2ly,2m8,2m9,2ma,2mb,2mc,2md,8xy,5ffa,2s0,2s1,2s2,2s3,2s4,2s5,2s6,2sg,2sh,2si,2sj,2sk,2sl,2sm,2sw,2sx,2sy,2sz,2t0,2t1,2tc,2td,2te,2tf,2tg,2th,952,5fme,2z4,2z5,2z6,2z7,2z8,2z9,2za,2zk,2zl,2zm,2zn,2zo,2zp,2zq,300,301,302,303,304,305,30g,30h,30i,30j,30k,30l,9c6,5fti;4,0,-6,1e9,1ea,1eb,1ep,1eq,1er,1f5,1f6,1f7,1fl,1fm,1fn,1ld,1le,1lf,1lt,1lu,1lv,1m9,1ma,1mb,1mp,1mq,1mr,7ye,7yl,1z6a,1z6e,1z6l,1z6u,1z71,1z7a,1z7h,1z7x,1z8d,1z8t,1z99,1z9p,1za5,1zal,1zb1,1sh,1si,1sj,1sx,1sy,1sz,1td,1te,1tf,1tt,1tu,1tv;4,1,-6,1z4d,1z4t,1z59,1z5p,1z65,1z6l,1z71,1z7h,1z7x,1z8d,1z8t,1z99,1z9p,1za5,1zal;4,0,-5,7yd,7yk,1z6d,1z6k,1z6t,1z70,1z79,1z7g,1z7p,1z7w,1z85,1z8c,1z8l,1z8s,1z91,1z98,1z9h,1z9o,1z9x,1za4,1zad,1zak,1zat,1zb0;4,1,-5,1z45,1z4c,1z4l,1z4s,1z51,1z58,1z5h,1z5o,1z5x,1z64,1z6d,1z6k,1z6t,1z70,1z79,1z7g,1z7p,1z7w,1z85,1z8c,1z8l,1z8s,1z91,1z98,1z9h,1z9o,1z9x,1za4,1zad,1zak,1zat,1zb0;4,2,-5,1z45,1z4c,1z4l,1z4s,1z51,1z58,1z5h,1z5o,1z5x,1z64,1z6d,1z6k,1z6t,1z70,1z79,1z7g,1z7p,1z7w,1z85,1z8c,1z8l,1z8s,1z91,1z98,1z9h,1z9o,1z9x,1za4,1zad,1zak,1zat,1zb0;4,3,-5,1z4c,1z4s,1z58,1z5o,1z64,1z6k,1z70,1z7g,1z7w,1z8c,1z8s,1z98,1z9o,1za4,1zak;4,0,-4,7yf,1z6f,1z6v,1z7b,1z7r,1z87,1z8n,1z93,1z9j,1z9z,1zaf,1zav;4,1,-4,1z47,1z4n,1z53,1z5j,1z5z,1z6f,1z6v,1z7b,1z7r,1z87,1z8n,1z93,1z9j,1z9z,1zaf,1zav;4,2,-4,1z47,1z4n,1z53,1z5j,1z5z,1z6f,1z6v,1z7b,1z7r,1z87,1z8n,1z93,1z9j,1z9z,1zaf,1zav;4,3,-4,1z47,1z4n,1z53,1z5j,1z5z,1z6f,1z6v,1z7b,1z7r,1z87,1z8n,1z93,1z9j,1z9z,1zaf,1zav;4,4,-4,1z47,1z4n,1z53,1z5j,1z5z,1z6f,1z6v,1z7b,1z7r,1z87,1z8n,1z93,1z9j,1z9z,1zaf,1zav;4,5,-4,1z47,1z4n,1z53,1z5j,1z5z,1z6f,1z6v,1z7b,1z7r,1z87,1z8n,1z93,1z9j,1z9z,1zaf,1zav;4,6,-4,1z47,1z4n,1z53,1z5j,1z5z,1z6f,1z6v,1z7b,1z7r,1z87,1z8n,1z93,1z9j,1z9z,1zaf,1zav;4,7,-4,1z47;4,0,-3,6dm,32ob,32oc,32od,32oe,32of,2gka,kpy3,kpy4,kpy5,m7e,2gl6,2gl7,2gl8,2gl9,2gla,2glb,2glm,2glq,2glr,m8q,2jsa,2jsr,2jss,2jst,2jta,2jtb,2jtr,6kq,32vf,32vg,32vh,32vi,32vj,2gre,mei,2gsa,2gsb,2gsc,2gsd,2gse,2gsf,2gsq,2gsr,7n9q,2gsv,mfu,4knv,2jze,4kob,2jzv,2k0c,2k0d,2k0e,2k0f,2k0u,2k0v,3322,332i,332j,332k,332l,332m,332n,2gze,2gzf,2gzg,2gzh,2gzi,2gzj,2gzu,2gzv,7ngu,2gzz,mmy,4kuz,2k6i,4kvf,2k6z,f7b0,2k7g,2k7h,2k7i,2k7j,2k7x,2k7y,2k7z,6yy,339n,339o,339p,339q,339r,2h5m,msq,2h6i,2h6j,2h6k,2h6l,2h6m,2h6n,2h6y,2h6z,7nny,2h73,mu2,4l23,2kdm,4l2j,2ke3,2kek,2kel,2kem,2ken,762,33gr,33gs,33gt,33gu,33gv,2hcq,hxln,hxlo,hxlp,hxlq,mzu,i3xn,2hdm,2hdn,2hdo,2hdp,2hdq,2hdr,2he2,2he6,2he7,n16,2kkq,2kl7,2kl8,2kl9,2kla,2klr,7d6,7d7,7d8,7d9,7da,33nz,2kpm,2hjv,2hjw,2hjx,2kpq,2kq2,n6z,n70,n71,2kq6,2kqi,2hkr,2hks,2hkt,2hku,2hkv,2kqy,2hl7,2hl8,2hl9,d40e,2kre,n8b,n8c,n8d,2krv,2krw,2krx,2kse,2ksf,7ke,33v3,2hr2,2hr3,ne6,2hry,2hrz,2hse,nfi,2kz2,2kzj,7ri,3427,2hy6,7of3,nla,2hz2,2hz3,2hzi,nmm,2l66,2l6n,7ym,349b,2i5a,7om7,nse,2i66,2i67,2i6m,ntq,2lda,2ldr,85q,34gf,2ice,7otb,nzi,2ida,2idb,2idq,o0u,2lke,2lkv,8cu,34nj,2iji,2ijj,o6m,2ike,2ikf,2iku,o7y,arof,2lri,hyun,2lrz,8jy,8jz,2lwe,2iqn,2lwu,odr,2lxa,2irj,2lxq,2irz,2ly6,of3,2lyn,9c6,9c8,9ca,9cc,9cd,9ce,9cf,20k6,20k8,20ka,20kc,20kd,20ke,20kf;4,0,-2,32o0,32o1,a6o2,32o3,32o4,32o5,32o6,32o7,32o8,32o9,32oa,32ob,32oc,6dp,2gkd,m7h,2gkw,2gkx,2gky,2gkz,2gl0,2gl1,2gl2,2gl3,2gl4,2gl5,2gl6,2gl7,2gl8,2gl9,2glc,2gld,391e,3oue,3ouf,3oug,3ouh,3oui,2glp,2gls,2glt,391u,3ouu,3ouv,3ouw,3oux,3ouy,m8t,392a,3ova,3ovb,3ovc,3ovd,3ove,2jsd,392q,3ovq,3ovr,3ovs,3ovt,3ovu,2jss,2jsw,2jsx,2jsy,2jsz,2jt0,2jt1,2jt2,2jt3,2jt4,2jt5,2jt6,2jt7,2jtc,2jtd,2jte,2jtf,2jtg,2jth,2jti,2jtj,2jtk,2jtl,2jtm,32v4,32v5,32v6,32v7,32v8,32v9,32va,32vb,32vc,32vd,32ve,32vf,32vg,6kt,2grh,mel,2gs0,2gs1,2gs2,2gs3,2gs4,2gs5,2gs6,2gs7,2gs8,2gs9,2gsa,2gsb,2gsc,2gsd,2gsg,2gsh,398i,4kna,4knb,4knc,4knd,4kne,a3rf,hx1o,2gst,7n9s,2gsx,398y,4knq,4knr,4kns,4knt,4knu,mfx,399e,4ko6,4ko7,4ko8,4ko9,4koa,2jzh,399u,4kom,4kon,4koo,4kop,4koq,2jzw,2k00,2k01,2k02,2k03,2k04,2k05,2k06,2k07,2k08,2k09,2k0a,2k0b,2k0g,2k0h,2k0i,2k0j,2k0k,2k0l,2k0m,2k0n,2k0o,2k0p,2k0q,fu,3328,3329,332a,332b,332c,332d,332e,332f,332g,332h,332i,332j,332k,6rx,2gyl,mlp,2gz4,2gz5,2gz6,2gz7,2gz8,2gz9,2gza,2gzb,2gzc,2gzd,2gze,2gzf,2gzh,2gzk,2gzl,39fm,blor,2gzx,7ngw,2h01,39g2,mn1,39gi,2k6l,39gy,2k70,2k74,2k75,2k76,2k77,2k78,2k79,2k7a,2k7b,2k7c,2k7d,2k7e,2k7f,2k7k,2k7l,2k7m,2k7n,2k7o,2k7p,2k7q,2k7r,2k7s,2k7t,2k7u,339c,339d,339e,339f,339g,339h,339i,339j,339k,339l,339m,339n,339o,6z1,2h5n,g9cs,2h5p,2h63,mst,2h68,2h69,2h6a,2h6b,2h6c,2h6d,2h6e,2h6f,2h6g,2h6h,2h6i,2h6j,2h6l,2h6o,2h6p,39mq,blvv,2h71,7no0,2h75,39n6,mu5,39nm,2kdp,39o2,2ke4,2ke8,2ke9,2kea,2keb,2kec,2ked,2kee,2kef,2keg,2keh,2kei,2kej,2keo,2kep,2keq,2ker,2kes,2ket,2keu,2kev,2kew,2kex,2key,33gg,33gh,33gi,33gj,33gk,33gl,33gm,33gn,33go,33gp,33gq,33gr,33gs,765,2hcr,2hcs,2hct,2hd7,g9kc,mzx,2hdc,2hdd,2hde,2hdf,2hdg,2hdh,2hdi,2hdj,2hdk,2hdl,2hdm,2hdn,2hdp,2hds,2hdt,39tu,bm2z,2he5,2he8,2he9,39ua,n19,39uq,2kkt,39v6,2kl8,2klc,2kld,2kle,2klf,2klg,2klh,2kli,2klj,2klk,2kll,2klm,2kln,2kls,2klt,2klu,2klv,2klw,2klx,2kly,2klz,2km0,2km1,2km2,33nk,33nl,33nm,33nn,33no,33np,33nq,33nr,33ns,33nt,33nu,33nv,33nw,7d9,2hjv,2hjw,2hjx,2hkb,2hkc,n71,2hkg,2hkh,2hki,2hkj,2hkk,2hkl,2hkm,2hkn,2hko,2hkp,2hkq,2hkr,g9rw,2hkt,2hl2,2hl3,2hl4,2hl5,2hl9,n8d,2krx,2ksb,2ksc,2ksg,2ksh,2ksi,2ksj,2ksk,2ksl,2ksm,2ksn,2kso,2ksp,2ksq,2ksx,2ksy,2ksz,2kt0,2kt1,2kt2,2kt3,2kt4,33uo,33up,33uq,33ur,33us,33ut,33uu,33uv,33uw,33ux,33uy,7kb,7kc,7kd,2kwr,2hr0,2kwt,2kx7,2hrg,2kx9,2hrk,2hrl,2hrm,2hrn,2hro,2hrp,2hrq,2hrr,2hrs,2hrt,2hru,2hrv,2hrw,2kxp,2hs0,hy0x,hy0y,hy0z,2hs4,2hs6,7o93,7o94,2hs9,2hsc,2ky5,nfg,2kyl,2kz0,2kze,2kzf,2kzk,2kzl,2kzm,2kzn,2kzo,2kzp,2kzq,2kzr,2kzs,2kzt,2l01,2l02,2l03,2l04,2l05,2l06,2l07,2l08,341s,341t,341u,341v,341w,341x,341y,341z,3420,3421,3422,7rf,2hxt,2hxu,2hy3,nl7,2hyo,2hyp,2hyq,2hyr,2hys,2hyt,2hyu,2hyv,2hyw,2hyx,2hyy,2hyz,bmo0,51mp,51mq,51mr,epac,2hzf,nmj,2l63,2l6i,2l6o,2l6p,2l6q,2l6r,2l6s,2l6t,2l6u,2l6v,2l6w,2l6x,2l75,2l76,2l77,2l78,2l79,2l7a,2l7b,2l7c,348w,348x,348y,348z,3490,3491,3492,3493,3494,3495,3496,7yj,2i4x,2i4y,2i57,nsb,2i5s,2i5t,2i5u,2i5v,2i5w,2i5x,2i5y,2i5z,2i60,2i61,2i62,2i63,bmv4,51tt,51tu,51tv,ephg,2i6j,ntn,2ld7,2ldm,2lds,2ldt,2ldu,2ldv,2ldw,2ldx,2ldy,2ldz,2le0,2le1,2le9,2lea,2leb,2lec,2led,2lee,2lef,2leg,34g0,34g1,34g2,34g3,34g4,34g5,34g6,34g7,34g8,34g9,34ga,85n,9vtg,hp3p,hp3q,hp3r,hp3s,hp3t,hp3u,2icb,nzf,2icw,2icx,2icy,2icz,2id0,2id1,2id2,2id3,2id4,2id5,2id6,2id7,bn28,520x,520y,520z,epok,cs5i,hfnr,hfns,8e4p,2idn,e9w6,b0yh,o0r,cs6e,8e5l,2lkb,e9x2,b0zd,2lkq,2lkw,2lkx,2lky,2lkz,2ll0,2ll1,2ll2,10p3,10p4,2ll5,10pj,10pk,406g,406v,3x14,34n4,34n5,34n6,34n7,34n8,8cl,8cm,8cn,8co,8cp,8cq,8cr,7p00,7p01,7p02,2ij7,bdqs,1q39,25w6,rbr,rbs,25w9,1q3e,2ijf,6dlx,6q92,60yv,60yw,6q95,6dm2,o6j,2ik0,2ik1,2ik2,2ik3,2ik4,2ik5,10ty,10tz,10u0,10u1,2ika,2ikb,2ikg,5281,5282,5283,2ikk,10ue,3nnr,3e6g,10uh,2ikr,6zrl,6zrm,6zrn,aro5,10uu,f5p3,8xaw,10ux,o7v,hyud,10va,ezdz,i8bs,10vd,2lrf,2lrk,2lrl,2lrm,2lrn,2lro,2lrp,10vq,3x6f,3x6g,10vt,2lru,10w6,3x6v,10w9,10wm,10wp,3x7q,3x7s,8jk,8jl,8jm,8jn,8jo,8jp,8jq,8jr,8js,8jt,8ju,8jv,2iq8,2iq9,2iqa,2iqb,2iqc,2iqd,2iqe,2iqf,2iqg,2iqh,2iqi,2lwb,odc,odd,ode,odf,odg,odh,odi,odj,odk,odl,odm,2lwr,2ir4,2ir5,2ir6,2ir7,2ir8,2ir9,2ira,1113,1114,2ird,2ire,2lx7,2irk,2irl,2irm,2irn,2iro,2irp,2irq,111j,111k,2irt,2iru,2lxn,oeo,oep,oeq,oer,oes,oet,oeu,111z,1120,oex,oey,2ly3,2ly8,2ly9,2lya,2lyb,2lyc,2lyd,2lye,112f,112g,2lyh,2lyi,112v,112w,113b,113c,113r,113s,40km,40ko,3xfb,40l4,8qt,8qu,8qv,8qw,8qx,8qy,2ixh,2ixi,2ixj,2ixk,2ixl,2ixm,2ixx,2ixy,2ixz,2iy0,2iy1,2iy2,2iyd,2iye,2iyf,2iyg,2iyh,2iyi,2iyu,2iyv,2iyw,2iyx,2izb,2izc,2m5j,2m5k,3xm0,40s8,9c1,9c3,9c5,9c7,9c8,9c9,9ca,20k1,20k3,20k5,20k7,20k8,20k9,20ka;4,1,-2,3zt3,4m4n,3wug,400l,400n,400o,4013,3wvc,4m5z,4mbp,407a,407b,407p,4mc7,4085,4087,4miu,40ef,3xfs;4,0,-1,6dj,6dk,6dq,1xlb,8s47,3908,390e,8s4o,390p,390u,8s55,3916,391a,391b,8s5m,391n,8s63,3924,8s6k,392l,8s71,3932,8s7i,393j,8s7z,6kn,6ko,6kp,6kq,6kr,6ks,6kt,6ku,1xsf,397b,397c,397d,397e,397f,397g,397h,397i,j8n,397s,397t,397u,397v,397w,397x,397y,j93,3988,3989,398a,398b,398c,398d,398e,398f,398o,398p,398q,398r,398s,398t,398u,398v,3994,3995,3996,3997,3998,3999,399a,399b,399k,399l,399m,399n,399o,399p,399q,399r,39a0,39a1,39a2,39a3,39a4,39a5,39a6,39a7,39ag,39ah,39ai,39aj,39ak,39al,39am,39an,39aw,39ax,39ay,39az,39b0,39b1,39b2,39b3,39bc,39bd,39be,39bf,39bg,39bh,39bi,39bj,39bs,39bt,39bu,39bv,39bw,39bx,39by,39bz,6rs,1xzd,1xze,4hmz,4hn0,1xzh,4hn2,1xzj,39eg,39ew,39fc,39fs,39g8,39go,39h4,39hk,39i0,39ig,39iw,6yw,1y6h,1y6i,1y6j,4hu4,1y6l,4hu6,1y6n,39lk,39m0,39mg,39mw,39nc,39ns,39o8,39oo,39p4,39pk,39q0,760,4i15,1ydm,4i17,1ydo,1ydp,4i1a,1ydr,39so,39t4,39tk,39u0,39ug,39uw,39vc,39vs,39w8,39wo,39x4,7d4,4i89,4i8a,1ykr,4i8c,1ykt,1yku,1ykv,39zs,3a08,3a0o,3a14,3a1k,3a20,3a2g,3a2w,3a3c,3a3s,3a48,3jnh,3jni,3jnj,7k8,1yrt,1yru,1yrv,1yrw,18t,18u,jp73,3a6w,3a7c,3a7s,3a88,3a8o,3a94,3a9k,3aa0,3aag,3aaw,3ab3,3abc,3ju6,3ju7,3jul,7br2,jpdr,7rc,4imh,4imi,4imj,1yz0,1fx,1fy,1fz,3ae0,3aeg,3aew,3afc,3afs,3ag8,3ago,3ah4,3ahk,3ai0,3ai3,3ai7,3aig,3k1a,3k1b,1mi,3k1p,de0u,7by7,1z60,1z61,1z62,1z63,1z64,de19,1n2,1n3,3am0,3amg,3amw,3anc,3ans,3ao8,3aoo,3ap4,3ap5,3ap6,3ap7,3ap8,3ap9,3apa,3apb,3apk,3k8e,3k8f,3k8t,7c5a,gn5r,85k,4j0p,4j0q,4j0r,1zd8,1u5,1u6,1u7,3as8,3aso,3at4,3atk,3au0,3aug,3auw,3avc,3avs,3aw8,3awd,3awe,3awo,3kfx,3kfy,3kfz,8co,1zk9,1zka,1zkb,1zkc,219,21a,gndb,3azc,3azs,3b08,3b0o,3b14,3b1k,3b20,3b2g,3b2w,3b3c,3b3i,3b3s,8js,4jex,4jey,1zrf,4jf0,1zrh,1zri,1zrj,3b6g,3b6w,3b7c,3b7s,3b88,3b8o,3b94,3b9k,3ba0,3bag,3ban,3baw,8qw,4jm1,1zyi,4jm3,1zyk,1zyl,4jm6,1zyn,3bdk,3be0,3beg,3bew,3bfc,3bfs,3bg8,3bgo,3bh4,3bhk,3bi0,2m7,8y0,205l,205m,205n,4jt8,205p,4jta,205r,3bko,3bl4,3blk,3bm0,3bmg,3bmw,3bnc,3bns,3bo8,3boo,3bp4,954,20cp,20cq,4k0b,4k0c,20ct,4k0e,20cv,3brs,3bs8,3bso,3bt4,3btk,3bu0,3bug,3buw,3bvc,3bvs,3bw8,9c8,9c9,9ca,9cb,9cc,9cd,9ce,20jz,3byw,3byx,3byy,3byz,3bz0,3bz1,3bz2,3bzc,3bzd,3bze,3bzf,3bzg,3bzh,3bzi,3bzs,3bzt,3bzu,3bzv,3bzw,3bzx,3bzy,3bzz,3c08,3c09,3c0a,3c0b,3c0c,3c0d,3c0e,3c0f,3c0o,3c0p,3c0q,3c0r,3c0s,3c0t,3c0u,3c0v,3c14,3c15,3c16,3c17,3c18,3c19,3c1a,3c1b,3c1k,3c1l,3c1m,3c1n,3c1o,3c1p,3c1q,3c1r,3c20,3c21,3c22,3c23,3c24,3c25,3c26,3c27,3c2g,3c2h,3c2i,3c2j,3c2k,3c2l,3c2m,3c2n,3c2w,3c2x,3c2y,3c2z,3c30,3c31,3c32,3c33,3c3c,3c3d,3c3e,3c3f,3c3g,3c3h,3c3i,3c3j;4,1,-1,3954,3955,3956,3957,3958,3959,395a,395b,395k,395l,395m,395n,395o,395p,395q,395r,3960,3961,3962,3963,3964,3965,3966,3967,396g,396h,396i,396j,396k,396l,396m,396n,396w,396x,396y,396z,3970,3971,3972,3973,397c,397d,397e,397f,397g,397h,397i,397j,397s,397t,397u,397v,397w,397x,397y,397z,3988,3989,398a,398b,398c,398d,398e,398f,398o,398p,398q,398r,398s,398t,398u,398v,3994,3995,3996,3997,3998,3999,399a,399b,399k,399l,399m,399n,399o,399p,399q,399r,39a0,39a1,39a2,39a3,39a4,39a5,39a6,39a7,39ag,39ah,39ai,39aj,39ak,39al,39am,39an,39aw,39ax,39ay,39az,39b0,39b1,39b2,39b3,39bc,39bd,39be,39bf,39bg,39bh,39bi,39bj,39bs,39bt,39bu,39bv,39bw,39bx,39by,39bz,39c8,39co,39d4,39dk,39e0,39eg,39ek,39ew,39fc,39fs,39g8,39ge,39go,39h4,39hk,39hr,39i0,39ig,39iw,39jc,39js,39k8,39ko,39l4,39lk,39lo,39m0,39mg,39mw,39nc,39nh,39ni,39ns,39o8,39oo,39ov,39p4,39pk,39q0,39qg,39qw,39rc,39rs,39s8,39so,39ss,39t4,39t5,39t6,39tk,39u0,39ug,39uk,39ul,39uw,39vc,39vs,39vz,39w8,39wo,39x4,39xk,39y0,39yg,39yw,39zc,39zs,3a08,3a0o,3a14,3a1k,3a20,3a2g,3a2w,3a32,3a33,3a3c,3a3s,3a48,3a4o,3a54,3a5k,3a60,3a6g,3a6w,3a7c,3a7s,3a88,3a8d,3a8o,3a94,3a9k,3aa0,3aa5,3aa7,3aag,3aaw,3abc,3abs,3ac8,3aco,3ad4,3adk,3ae0,3ae4,3aeg,3aew,3afc,3afg,3afi,3afj,3afs,3ag8,3ago,3ah4,3ah9,3aha,3ahb,3ahk,3ai0,3aig,3aiw,3ajc,3ajs,3ak8,3ako,3al4,3alk,3am0,3amg,3amh,3ami,3amj,3amk,3amn,3amw,3amx,3anc,3ans,3ao8,3aoe,3aof,3aoo,3ap4,3apk,3aq0,3aqg,3aqw,3arc,3ars,3as8,3aso,3at4,3atk,3atp,3atq,3au0,3aug,3auw,3avc,3avj,3avs,3aw8,3awo,3ax4,3axk,3ay0,3ay4,3ay5,3ay6,3ay7,3ayg,3ayw,3azc,3azs,3b08,3b0o,3b0t,3b14,3b1k,3b20,3b2g,3b2h,3b2i,3b2j,3b2k,3b2w,3b3c,3b3s,3b48,3b4o,3b54,3b58,3b5k,3b60,3b6g,3b6w,3b7c,3b7s,3b7x,3b88,3b8o,3b94,3b9b,3b9k,3ba0,3bag,3baw,3bbc,3bbs,3bc8,3bca,3bcb,3bcc,3bco,3bd4,3bdk,3be0,3be1,3be2,3beg,3bel,3bew,3bf1,3bfc,3bfs,3bg8,3bge,3bgf,3bgo,3bh4,3bhk,3bi0,3big,3biw,3bjc,3bjd,3bje,3bjs,3bk8,3bko,3bl4,3blk,3blp,3bm0,3bmg,3bmw,3bnc,3bni,3bns,3bo8,3boo,3bp4,3bpk,3bq0,3bqg,3bqw,3brc,3brs,3bs8,3bso,3bst,3bt4,3btk,3bu0,3bug,3bul,3bum,3buw,3bvc,3bvs,3bw8,3bwo,3bwp,3bwq,3bwr,3bws,3bwt,3bwu,3bwv,3bx4,3bx5,3bx6,3bx7,3bx8,3bx9,3bxa,3bxb,3bxk,3bxl,3bxm,3bxn,3bxo,3bxp,3bxq,3bxr,3by0,3by1,3by2,3by3,3by4,3by5,3by6,3by7,3byg,3byh,3byi,3byj,3byk,3byl,3bym,3byn,3byw,3byx,3byy,3byz,3bz0,3bz1,3bz2,3bz3,3bzc,3bzd,3bze,3bzf,3bzg,3bzh,3bzi,3bzj,3bzs,3bzt,3bzu,3bzv,3bzw,3bzx,3bzy,3bzz,3c08,3c09,3c0a,3c0b,3c0c,3c0d,3c0e,3c0f,3c0o,3c0p,3c0q,3c0r,3c0s,3c0t,3c0u,3c0v,3c14,3c15,3c16,3c17,3c18,3c19,3c1a,3c1b,3c1k,3c1l,3c1m,3c1n,3c1o,3c1p,3c1q,3c1r,3c20,3c21,3c22,3c23,3c24,3c25,3c26,3c27,3c2g,3c2h,3c2i,3c2j,3c2k,3c2l,3c2m,3c2n,3c2w,3c2x,3c2y,3c2z,3c30,3c31,3c32,3c33,3c3c,3c3d,3c3e,3c3f,3c3g,3c3h,3c3i,3c3j;4,2,-1,a9tj,a9tk,a9tl,a9tm,a9tn,a9to,a9tp,a9tq,a9tr,3907,3908,3909,390a,390b,390c,390d,390e,390f,390n,390o,390p,390q,390r,390s,390t,390u,390v,m7r,m7s,m7t,m7u,m7v,m7w,m7x,m7y,391b,m87,m88,m89,m8a,m8b,m8c,m8d,m8e,391r,m8n,m8o,m8p,m8q,m8r,m8s,m8t,m8u,3927,m93,m94,m95,m96,m97,m98,m99,m9a,392n,m9j,m9k,m9l,m9m,m9n,m9o,m9p,m9q,3933,m9z,ma0,ma1,ma2,ma3,ma4,ma5,ma6,393j,mag,mah,mai,maj,mak,mal,mam,393z,3954,3955,3956,3957,3958,3959,395a,395b,395k,395l,395m,395n,395o,395p,395q,395r,3960,3961,3962,3963,3964,3965,3966,3967,aa0n,396g,396h,396i,396j,396k,396l,396m,396n,397b,397r,mev,mfb,mfr,mg7,mgn,mh3,mhj,39b3,mi0,mi1,mi2,mi3,mi4,mi5,mi6,39bj,39c8,39co,39d4,aa7r,39dk,39ef,39ev,mlz,mmf,mmv,mnb,mnr,mo7,mon,mp4,39in,mpl,mpm,mpn,mpo,mpp,mpq,39j3,39jc,39js,39k8,aaev,39ko,39lj,39lz,mt3,mtj,mtz,muf,muv,mvb,mvr,mw8,mwp,39q7,39qg,39qw,39rc,aalz,39rs,39sn,39t3,n07,n0n,n13,n1j,n1z,n2f,n2v,n3c,n3t,39xk,39y0,39yg,aat3,39yw,39zr,3a07,n7b,n7r,n87,n8n,n93,n9j,n9z,nag,nax,3a4o,3a54,3a5k,ab07,3a60,3a6v,3a7b,nef,nev,nfb,nfr,ng7,ngn,nh3,nhk,ni1,3abs,3ac8,3aco,ab7b,3ad4,3adz,3aef,nlj,nlz,nmf,nmv,nnb,nnr,no7,noo,np5,3aiw,3ajc,3ajs,abef,3ak8,3al3,3alj,3alz,3amf,3amv,3anb,3anr,3ao7,3aon,3aoo,3ap4,3ap5,3apl,3apm,3aq0,3aqg,3aqw,ablj,3arc,3as7,3asn,nzr,o07,o0n,o13,o1j,o1z,o2f,o2w,o3d,3ax4,3axk,3ay0,absn,3ayg,3azb,3azr,o6v,o7b,o7r,o87,o8n,o93,o9j,oa0,oah,3b48,3b4o,3b54,abzr,3b5k,3b6f,3b6v,odz,oef,oev,ofb,ofr,og7,ogn,oh4,ohl,3bbc,3bbs,3bc8,ac6v,3bco,3bdj,3bdz,ol3,olj,olz,omf,omv,onb,onr,oo8,oop,3big,3biw,3bjc,acdz,3bjs,3bkn,3bl3,os7,osn,ot3,otj,otz,ouf,ouv,ovc,ovt,3bpb,3bpk,3bq0,3bqg,acl3,3bqw,3brr,3bs7,ozb,ozr,p07,p0n,p13,p1j,p1z,p2g,3bvz,p2w,p2x,p2y,p2z,p30,p31,p32,3bwf,3bwo,3bwp,3bwq,3bwr,3bws,3bwt,3bwu,3bwv,3bx4,3bx5,3bx6,3bx7,3bx8,3bx9,3bxa,3bxb,3bxk,3bxl,3bxm,3bxn,3bxo,3bxp,3bxq,3bxr,acs7,3by0,3by1,3by2,3by3,3by4,3by5,3by6,3by7,3byv,3bzb,p6f,p6v,p7b,p7r,p87,p8n,p93,3c2n,p9k,p9l,p9m,p9n,p9o,p9p,p9q,3c33;4,3,-1,mq2,mq3,mq4,mq5,mq6,39jj,mx6,39qn,mxn,mxo,mxp,mxq,39r3,n4a,n4r,39y7,n58,n59,n5a,39yn,nbe,nbv,ncc,ncd,nce,3a5r,ncu,3a67,nii,niz,njg,njh,njx,njy,3adb,nke,3adr,3aiy,3aiz,3ajf,3ajg,3ajw,3ajx,3akd,3ake,3akf,3aku,3akv,3alb,3alr,3als,3alt,3alu,3alv,3alw,3alx,3aly,3alz,3am0,3am1,3am2,3am3,3am4,3am5,3am6,3am7,1z7k,1z7l,1z7m,1z7n,1z7r,1z7u,4ivj,1z80,1z84,1z87,1z8a,4ivy,4ivz,1z8g,1z8k,1z8n,1z8q,4iwd,4iwf,1z8w,1z90,1z93,1z94,1z95,4iwt,4iwv,1z9c,1z9g,1z9j,1z9m,4ixb,1z9s,1z9w,1z9z,1za2,4ixr,1za8,1za9,1zaa,1zab,1zaf,1zag,1zah,4iy7,4iyn,nwq,nx7,nxo,ny5,ny6,3arj,nym,3arz,o3u,o4b,o4s,3ay7,o59,o5a,3ayn,oay,obf,3b4v,obw,obx,oby,3b5b,oi2,3bbj,oij,oik,oil,oim,3bbz,op6,op7,op8,op9,opa,3bin;4,4,-1,4irz,4isf,4isv,3n7g,3n7h,3n7i,3n7j,3n7v,3n7w,4lzh,4lzi,4lzj,3n8b,4lzw,3al9,4lzy,3alb,3n8r,4m0c,4iul,4ium,4iun,3n97,4m0s,4m0t,3am6,4m0v,3n9n,3n9o,4m19,4m1a,4m1b,3na3,3na4,3na5,3na6,3na7,3naj,3ang,3anh,4m26,3nan,3nb0,3nb1,3nb2,3nb3;4,a,-1,m7m,meq,mlu,msy,n02,n76,nea,nle,nsi,nzm,o6q,odu,oky,os2,oz6,p6a;5,0,0,6dh,6dk,3905,3908,390l,390o,3911,3914,391h,391k,391x,3920,392d,392g,392t,392w,3939,393c,393p,393s,3945,3948,394l,394o,6kl,6km,6kn,6ko,3979,397a,397b,397c,397p,397q,397r,397s,3985,3986,3987,3988,398l,398m,398n,398o,3991,3992,3993,3994,399h,399i,399j,399k,399x,399y,399z,39a0,39ad,39ae,39af,39ag,39at,39au,39av,39aw,39b9,39ba,39bb,39bc,39bp,39bq,39br,39bs,85h,85k,3as5,3as8,3asl,3aso,3at1,3at4,3ath,3atk,3atx,3au0,3aud,3aug,3aut,3auw,3av9,3avc,3avp,3avs,3aw5,3aw8,3awl,3awo;5,1,0,38xx,38y0,38yd,38yg,38yt,38yw,38z9,38zc,38zp,38zs,3905,3908,390l,390o,3911,3914,391h,391k,391x,3920,392d,392g,392t,392w,3939,393c,393p,393s,3945,3948,394l,394o,3951,3952,3953,3954,395h,395i,395j,395k,395x,395y,395z,3960,396d,396e,396f,396g,396t,396u,396v,396w,3979,397a,397b,397c,397p,397q,397r,397s,3985,3986,3987,3988,398l,398m,398n,398o,3991,3992,3993,3994,399h,399i,399j,399k,399x,399y,399z,39a0,39ad,39ae,39af,39ag,39at,39au,39av,39aw,39b9,39ba,39bb,39bc,39bp,39bq,39br,39bs,3apx,3aq0,3aqd,3aqg,3aqt,3aqw,3ar9,3arc,3arp,3ars,3as5,3as8,3asl,3aso,3at1,3at4,3ath,3atk,3atx,3au0,3aud,3aug,3aut,3auw,3av9,3avc,3avp,3avs,3aw5,3aw8,3awl,3awo;5,2,0,38xx,38y0,38yd,38yg,38yt,38yu,38yv,38yw,a9tc,a9td,a9te,a9tf,a9tg,38z9,d99y,38zc,38zp,38zs,3900,3901,3902,3903,3904,3905,3908,390g,390h,390i,390j,390k,390l,390m,390n,390o,m7k,m7l,m7m,m7n,m7o,m7p,m7q,m7r,m80,m81,m82,m83,m84,m85,m86,m87,m8g,m8h,m8i,m8j,m8k,m8l,m8m,m8n,m8w,m8x,m8y,m8z,m90,m91,m92,m93,m9c,m9d,m9e,m9f,m9g,m9h,m9i,m9j,m9s,m9t,m9u,m9v,m9w,m9x,m9y,m9z,ma8,ma9,maa,mab,mac,mad,mae,3951,3952,3953,3954,395h,395i,395j,395k,395x,395y,395z,3960,396d,396e,396f,396g,396t,396w,39d1,39d4,39dh,39di,39dj,39dk,mkl,mko,39jp,39js,39k5,39k8,39kl,39km,39kn,39ko,mrp,mrs,39qt,39qw,39r9,39rc,39ro,3met,39rq,39rr,3mew,39rt,mys,myx,39xx,39y0,39yd,i42u,i42v,39yg,39yr,39ys,3mlx,39yu,39yv,3mm0,39yx,39yy,n5v,n62,3a51,3a54,3a5h,3a5i,3a5j,3a5k,3a5v,3a5w,3mt1,3mt2,3mt3,3mt4,3a61,3a62,ncz,nd6,3ac5,3ac8,3acl,kxly,kxlz,3aco,3acz,3ad0,3n05,3ad2,3ad3,3n08,3ad5,3ad6,nk3,nka,i4n9,i4nc,3aj9,3ajc,3ajp,3ajs,3ak3,3ak4,3n79,3ak6,3ak7,3n7c,3ak9,3aka,nr7,nre,3apx,3aq0,3aqd,3aqg,3aqt,3aqw,3ar8,3ar9,3ara,3arb,3arc,3ard,nyc,nyh,ky6t,ky6w,3axx,3ay0,3ayd,3aye,3ayf,3ayg,o5h,o5i,o5j,o5k;5,0,1,6dg,5g0k,5g10,5g1g,5g1w,5g2c,5g2s,5g38,5g3o,5g44,5g4k,5g50,6kk,5g7o,5g84,5g8k,5g90,5g9g,5g9w,5gac,5gas,5gb8,5gbo,5gc4,6ro,5ges,5gf8,5gfo,5gg4,5ggk,5gh0,5ghg,5ghw,5gic,5gis,5gj8,6ys,5glw,5gmc,5gms,5gn8,5gno,5go4,5gok,5gp0,5gpg,5gpw,5gqc,75w,5gt0,5gtg,5gtw,5guc,5gus,5gv8,5gvo,5gw4,5gwk,5gx0,5gxg,7d0,5h04,5h0k,5h10,5h1g,5h1w,5h2c,5h2s,5h38,5h3o,5h44,5h4k,7k4,5h78,5h7o,5h84,5h8k,5h90,5h9g,5h9w,5hac,5has,5hb8,5hbo,7r8,5hec,5hes,5hf8,5hfo,5hg4,5hgk,5hh0,5hhg,5hhw,5hic,5his,7yc,5hlg,5hlw,5hmc,5hms,5hn8,5hno,5ho4,5hok,5hp0,5hpg,5hpw,85g,5hsk,5ht0,5htg,5htw,5huc,5hus,5hv8,5hvo,5hw4,5hwk,5hx0,8ck,5hzo,5i04,5i0k,5i10,5i1g,5i1w,5i2c,5i2s,5i38,5i3o,5i44,8jo,5i6s,5i78,5i7o,5i84,5i8k,5i90,5i9g,5i9w,5iac,5ias,5ib8,8qs,5idw,5iec,5ies,5if8,5ifo,5ig4,5igk,5ih0,5ihg,5ihw,5iic,8xw,5il0,5ilg,5ilw,5imc,5ims,5in8,5ino,5io4,5iok,5ip0,5ipg,950,5is4,5isk,5it0,5itg,5itw,5iuc,5ius,5iv8,5ivo,5iw4,5iwk,9c4,5iz8,5izo,5j04,5j0k,5j10,5j1g,5j1w,5j2c,5j2s,5j38,5j3o;5,1,1,5fyc,5fys,5fz8,5fzo,5g04,5g0k,5g10,5g1g,5g1w,5g2c,5g2s,5g38,5g3o,5g44,5g4k,5g50,5g5g,5g5w,5g6c,5g6s,5g78,5g7o,5g84,5g8k,5g90,5g9g,5g9w,5gac,5gas,5gb8,5gbo,5gc4,5gck,5gd0,5gdg,5gdw,5gec,5ges,5gf8,5gfo,5gg4,5ggk,5gh0,5ghg,5ghw,5gic,5gis,5gj8,5gjo,5gk4,5gkk,5gl0,5glg,5glw,5gmc,5gms,5gn8,5gno,5go4,5gok,5gp0,5gpg,5gpw,5gqc,5gqs,5gr8,5gro,5gs4,5gsk,5gt0,5gtg,5gtw,5guc,5gus,5gv8,5gvo,5gw4,5gwk,5gx0,5gxg,5gxw,5gyc,5gys,5gz8,5gzo,5h04,5h0k,5h10,5h1g,5h1w,5h2c,5h2s,5h38,5h3o,5h44,5h4k,5h50,5h5g,5h5w,5h6c,5h6s,5h78,5h7o,5h84,5h8k,5h90,5h9g,5h9w,5hac,5has,5hb8,5hbo,5hc4,5hck,5hd0,5hdg,5hdw,5hec,5hes,5hf8,5hfo,5hg4,5hgk,5hh0,5hhg,5hhw,5hic,5his,5hj8,5hjo,5hk4,5hkk,5hl0,5hlg,5hlw,5hmc,5hms,5hn8,5hno,5ho4,5hok,5hp0,5hpg,5hpw,5hqc,5hqs,5hr8,5hro,5hs4,5hsk,5ht0,5htg,5htw,5huc,5hus,5hv8,5hvo,5hw4,5hwk,5hx0,5hxg,5hxw,5hyc,5hys,5hz8,5hzo,5i04,5i0k,5i10,5i1g,5i1w,5i2c,5i2s,5i38,5i3o,5i44,5i4k,5i50,5i5g,5i5w,5i6c,5i6s,5i78,5i7o,5i84,5i8k,5i90,5i9g,5i9w,5iac,5ias,5ib8,5ibo,5ic4,5ick,5id0,5idg,5idw,5iec,5ies,5if8,5ifo,5ig4,5igk,5ih0,5ihg,5ihw,5iic,5iis,5ij8,5ijo,5ik4,5ikk,5il0,5ilg,5ilw,5imc,5ims,5in8,5ino,5io4,5iok,5ip0,5ipg,5ipw,5iqc,5iqs,5ir8,5iro,5is4,5isk,5it0,5itg,5itw,5iuc,5ius,5iv8,5ivo,5iw4,5iwk,5ix0,5ixg,5ixw,5iyc,5iys,5iz8,5izo,5j04,5j0k,5j10,5j1g,5j1w,5j2c,5j2s,5j38,5j3o;5,2,1,5fyc,5fys,5fz8,5fzo,5g04,5g0k,5g10,5g1g,5g5g,5g5w,5g6c,5g6s,5g78,5g7o,5g84,5g8k,5gck,5gd0,5gdg,5gdw,5gec,5ges,5gf8,5gfo,5gjo,5gk4,5gkk,5gl0,5glg,5glw,5gmc,5gms,5gqs,5gr8,5gro,5gs4,5gsk,5gt0,5gtg,5gtw,5gxw,5gyc,5gys,5gz8,5gzo,5h04,5h0k,5h10,5h50,5h5g,5h5w,5h6c,5h6s,5h78,5h7o,5h84,5hc4,5hck,5hd0,5hdg,5hdw,5hec,5hes,5hf8,5hj8,5hjo,5hk4,5hkk,5hl0,5hlg,5hlw,5hmc,5hqc,5hqs,5hr8,5hro,5hs4,5hsk,5ht0,5htg,5hxg,5hxw,5hyc,5hys,5hz8,5hzo,5i04,5i0k,5i4k,5i50,5i5g,5i5w,5i6c,5i6s,5i78,5i7o,5ibo,5ic4,5ick,5id0,5idg,5idw,5iec,5ies,5iis,5ij8,5ijo,5ik4,5ikk,5il0,5ilg,5ilw,5ipw,5iqc,5iqs,5ir8,5iro,5is4,5isk,5it0,5ix0,5ixg,5ixw,5iyc,5iys,5iz8,5izo,5j04;5,0,2,m,n,o,p,q,r,s,t,u,v,12,13,14,15,16,17,18,19,1a,1b,1i,1j,1k,1l,1m,1n,1o,1p,1q,1r,6dh,1y,1z,20,21,22,23,24,25,26,27,5cut,7q,7r,7s,7t,7u,7v,7w,7x,7y,7z,86,87,88,89,8a,8b,8c,8d,8e,8f,8m,8n,8o,8p,8q,8r,8s,8t,8u,8v,6kl,92,93,94,95,96,97,98,99,9a,9b,5d1x,eu,ev,ew,ex,ey,ez,f0,f1,f2,f3,fa,fb,fc,fd,fe,ff,fg,fh,fi,fj,fq,fr,fs,ft,fu,fv,fw,fx,fy,fz,6rp,g6,g7,g8,g9,ga,gb,gc,gd,ge,gf,5d91,ly,lz,m0,m1,m2,m3,m4,m5,m6,m7,me,mf,mg,mh,mi,mj,mk,ml,mm,mn,mu,mv,mw,mx,my,mz,n0,n1,n2,n3,6yt,na,nb,nc,nd,ne,nf,ng,nh,ni,nj,5dg5,t4,t5,t6,t7,t8,t9,ta,tb,tk,tl,tm,tn,to,tp,tq,tr,u0,u1,u2,u3,u4,u5,u6,u7,75x,75y,75z,ug,uh,ui,uj,uk,ul,um,un,5dn9,5dna,5dnb,5dnc,5dnd,5dne,5dnf,5dng,5dnh,5dni,5dnj,108,109,10a,10b,10c,10d,10e,10f,10o,10p,10q,10r,10s,10t,10u,10v,114,115,116,117,118,119,11a,11b,7d3,11k,11l,11m,11n,11o,11p,11q,11r,5duf,17c,17d,17e,17f,17g,17h,17i,17j,17s,17t,17u,17v,17w,17x,17y,17z,188,189,18a,18b,18c,18d,18e,18f,7k7,18o,18p,18q,18r,18s,18t,18u,18v,5e1j,1eg,1eh,1ei,1ej,1ek,1el,1em,1en,1ew,1ex,1ey,1ez,1f0,1f1,1f2,1f3,1fc,1fd,1fe,1ff,1fg,1fh,1fi,1fj,7rb,1fs,1ft,1fu,1fv,1fw,1fx,1fy,1fz,5e8n,1lk,1ll,1lm,1ln,1lo,1lp,1lq,1lr,1m0,1m1,1m2,1m3,1m4,1m5,1m6,1m7,1mg,1mh,1mi,1mj,1mk,1ml,1mm,1mn,7yf,1mw,1mx,1my,1mz,1n0,1n1,1n2,1n3,5efr,1so,1sp,1sq,1sr,1ss,1st,1su,1sv,1t4,1t5,1t6,1t7,1t8,1t9,1ta,1tb,1tk,1tl,1tm,1tn,1to,1tp,1tq,1tr,85j,1u0,1u1,1u2,1u3,1u4,1u5,1u6,1u7,5emv,1zs,1zt,1zu,1zv,1zw,1zx,1zy,1zz,208,209,20a,20b,20c,20d,20e,20f,20o,20p,20q,20r,20s,20t,20u,20v,8cn,214,215,216,217,218,219,21a,21b,5etz,26r,26s,26t,26u,26v,26w,26x,26y,26z,270,271,272,273,27c,27f,27g,27h,27i,27j,27s,27z,8jl,8jm,8jn,8jo,8jp,8jq,8jr,288,8jt,8ju,8jv,8jw,8jx,8jy,28f,5f0x,5f0y,5f0z,5f10,5f11,5f12,5f13,5f14,5f15,5f16,5f17,5f18,5f19,5f1a,5f1b,2du,2dv,2dw,2dx,2dy,2dz,2e0,2e1,2e2,2e3,2e4,2e5,2e6,2e7,2ea,2eb,2ec,2ed,2ee,2ef,2eg,2eh,2ei,2ej,2ek,2el,2em,2en,2eq,2er,2es,2et,2eu,2ev,2ew,2ex,2ey,2ez,2f0,2f1,2f2,2f3,8qp,2f6,2f7,2f8,2f9,2fa,2fb,2fc,2fd,2fe,2ff,2fg,2fh,2fi,2fj,5f81,2ky,2kz,2l0,2l1,2l2,2l3,2l4,2l5,2l6,2l7,2l8,2l9,2la,2lb,2le,2lf,2lg,2lh,2li,2lj,2lk,2ll,2lm,2ln,2lo,2lp,2lq,2lr,2lu,2lv,2lw,2lx,2ly,2lz,2m0,2m1,2m2,2m3,2m4,2m5,2m6,2m7,8xt,2ma,2mb,2mc,2md,2me,2mf,2mg,2mh,2mi,2mj,2mk,2ml,2mm,2mn,5ff5,2s2,2s3,2s4,2s5,2s6,2s7,2s8,2s9,2sa,2sb,2sc,2sd,2se,2sf,2si,2sj,2sk,2sl,2sm,2sn,2so,2sp,2sq,2sr,2ss,2st,2su,2sv,2sy,2sz,2t0,2t1,2t2,2t3,2t4,2t5,2t6,2t7,2t8,2t9,2ta,2tb,94x,2te,2tf,2tg,2th,2ti,2tj,2tk,2tl,2tm,2tn,2to,2tp,2tq,2tr,5fm9,2z6,2z7,2z8,2z9,2za,2zb,2zc,2zd,2ze,2zf,2zg,2zh,2zi,2zj,2zm,2zn,2zo,2zp,2zq,2zr,2zs,2zt,2zu,2zv,2zw,2zx,2zy,2zz,302,303,304,305,306,307,308,309,30a,30b,30c,30d,30e,30f,9c1,30i,30j,30k,30l,30m,30n,30o,30p,30q,30r,30s,30t,30u,30v,5ftd;5,0,3,g,h,5ct1,5ct2,5ct3,5ct4,5ct5,5ct6,5ct7,5ct8,w,y,z,5cth,5cti,5ctj,5ctk,5ctl,5ctm,5ctn,5cto,1c,1d,1e,1f,1g,5ctx,5cty,5ctz,5cu0,5cu1,5cu2,5cu3,5cu4,1s,1t,1u,1v,1w,5cud,5cue,5cuf,5cug,5cuh,5cui,5cuj,5cuk,6dp,6dq,6dr,5cup,5cus,5cut,5cuu,5cuv,5cuw,5cux,5cuy,5cuz,5cv0,5cv1,5cv2,5cv3,7k,7l,7m,7n,7o,7p,7q,7r,7s,7t,7u,7v,7w,7x,7y,7z,80,81,82,83,84,85,86,87,88,89,8a,8b,8c,8d,8e,8f,8g,8h,8i,8j,8k,8l,8m,8n,8o,8p,8q,8r,8s,8t,8u,8v,8w,8x,8y,8z,90,91,92,93,94,95,96,97,98,99,9a,9b,5d1t,5d1w,mdx,mdy,mdz,me0,me1,me2,me3,me4,5d25,5d27,eo,ep,er,es,et,eu,ev,ew,ex,ey,ez,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,fa,fb,fc,fd,fe,ff,fg,5d7x,fk,fl,fm,fn,fo,fp,fq,fr,fs,ft,fu,fv,fw,5d8d,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,ga,gb,gc,5d8t,6rz,5d8x,5d90,ml1,ml2,ml3,ml4,ml5,ml6,ml7,ml8,5d99,5d9b,ls,lt,lu,lv,lw,lx,ly,lz,m0,m1,m2,m3,m4,5del,m8,m9,ma,mb,mc,md,me,mf,mg,mh,mi,mj,mk,5df1,mo,mp,mq,mr,ms,mt,mu,mv,mw,mx,my,mz,n0,5dfh,n4,n5,n6,n7,n8,n9,na,nb,nc,nd,ne,nf,ng,5dfx,6z3,5dg1,5dg4,ms5,ms6,ms7,ms8,ms9,msa,msb,msc,5dgd,5dgf,sw,5dlg,t1,t2,t3,t4,t5,t6,t7,t8,5dlp,tb,tc,td,te,tf,5dlw,th,ti,tj,tk,tl,tm,tn,to,5dm5,ts,tt,3zm,3zn,5dmc,tx,ty,tz,u0,u1,u2,u3,u4,5dml,u8,u9,ua,ub,5dms,ud,ue,uf,ug,uh,ui,uj,uk,5dn1,767,5dn4,5dn5,5dn8,mz9,mza,mzb,mzc,mzd,mze,mzf,mzg,5dnh,5dnj,100,5dsk,105,106,107,108,109,10a,10b,10c,5dst,10e,10f,10g,5dt0,10l,10m,10n,10o,10p,10q,10r,10s,5dt9,5dtg,111,112,113,114,115,116,117,118,5dtp,7cw,5dtw,11h,11i,11j,11k,11l,11m,11n,11o,5du5,7db,5du8,5duc,n6d,n6e,n6f,n6g,n6h,n6i,n6j,n6k,5dul,5dun,174,5dzo,179,17a,17b,17c,17d,17e,17f,17g,17h,17i,17j,5e04,17p,17q,17r,17s,17t,17u,17v,17w,5e0d,5e0k,185,186,187,188,189,18a,18b,18c,5e0t,7k0,5e10,18l,18m,18n,18o,18p,18q,18r,18s,5e19,7kf,5e1c,5e1g,ndh,ndi,ndj,ndk,ndl,ndm,ndn,ndo,5e1p,5e1r,1e8,1e9,1ea,5e6s,1ed,1ee,1ef,1eg,1eh,1ei,1ej,1ek,5e71,1em,1en,1eo,5e78,1et,1eu,1ev,1ew,1ex,1ey,1ez,1f0,5e7h,5e7o,1f9,1fa,1fb,1fc,1fd,1fe,1ff,1fg,5e7x,7r4,5e84,1fp,1fq,1fr,1fs,1ft,1fu,1fv,1fw,5e8d,7rj,5e8g,5e8k,nkl,nkm,nkn,nko,nkp,nkq,nkr,nks,5e8t,5e8v,1lc,5edw,1lh,1li,1lj,1lk,1ll,1lm,1ln,1lo,1lp,1lq,1lr,1ls,5eec,1lx,1ly,1lz,1m0,1m1,1m2,1m3,1m4,5eel,1m7,5ees,1md,1me,1mf,1mg,1mh,1mi,1mj,1mk,5ef1,7y8,5ef8,1mt,1mu,1mv,1mw,1mx,1my,1mz,1n0,5efh,7yn,5efk,5efo,nrp,nrq,nrr,nrs,nrt,nru,nrv,nrw,5efx,5efz,1sg,5el0,1sl,1sm,1sn,1so,1sp,1sq,1sr,1ss,1st,1su,1sv,5elg,1t1,1t2,1t3,1t4,1t5,1t6,1t7,1t8,1t9,1ta,1tb,5elw,1th,1ti,1tj,1tk,1tl,1tm,1tn,1to,1tp,1tq,1tr,85c,5emc,1tx,1ty,1tz,1u0,1u1,1u2,1u3,1u4,1u5,1u6,1u7,5emo,5ems,nyt,nyu,nyv,nyw,nyx,nyy,nyz,nz0,5en1,5en3,1zk,1zl,1zm,1zn,1zo,5es5,1zq,5es7,5es8,1zt,1zu,5esb,5esc,200,201,202,203,204,5esl,206,5esn,5eso,209,20a,5esr,5ess,20g,20h,20i,20j,5et1,20m,5et3,5et4,20p,20q,5et7,5et8,20w,20x,20y,8ck,5eth,212,5etj,5etk,215,216,5etn,5eto,8ct,8cv,5etw,5etx,5ety,5etz,5eu0,5eu1,5eu2,5eu3,5eu4,5eu5,5eu7,26u,26y,27a,27d,27e,27q,27t,27u,8jk,8jl,8jm,286,289,28a,5f0w,5f0x,5f0y,2ds,2dt,2dy,2dz,2e0,2e1,2e2,2e8,2e9,2ee,2ef,2eg,2eh,2ei,2eo,2ep,2eu,2ex,2ey,2f4,2f5,8qq,8qt,2fa,8qv,8qw,2fd,2fe,8qz,8r1,8r2,8r3,5f82,5f85,5f86,5f87,5f88,5f89,5f8a,5f8b,5f8d,5f8e,5f8f,2kw,2kx,2l2,2l3,2l4,2l5,2l6,2l7,2l8,2l9,2la,2lb,2lc,2ld,2li,2lj,2lk,2ll,2lm,2ln,2lo,2lp,2lq,2lr,2ls,2lt,2ly,2lz,2m0,2m1,2m2,2m3,2m4,2m5,2m6,2m7,2m8,2m9,8xu,8xx,2me,2mf,2mg,2mh,2mi,2mj,2mk,2ml,2mm,2mn,5ff6,5ff9,5fff,5ffh,2s0,2s1,2s6,2s7,2s8,2s9,2sa,2sc,2sd,2se,2sf,2sg,2sh,2sm,2sn,2so,2sp,2sq,2ss,2st,2su,2sv,2sw,2sx,2t2,2t3,2t4,2t5,2t6,2t7,2t8,2t9,2ta,2tb,2tc,2td,94y,951,2ti,2tj,2tk,2tl,2tm,957,959,2tq,2tr,5fma,5fmd,5fmj,5fml,2z4,2z5,2za,2zb,2zc,2zd,2ze,2zg,2zh,2zi,2zj,2zk,2zl,2zq,2zr,2zs,2zt,2zu,2zw,2zx,2zy,2zz,300,301,306,307,308,309,30a,30b,30c,30d,30e,30f,30g,30h,9c2,9c5,30m,30n,30o,30p,30q,9cb,9cd,30u,30v,5fte,5fth,5ftn,5ftp;5,0,4,g,n,o,p,q,r,s,t,u,v,w,14,15,16,17,18,19,1a,1b,1c,1k,1l,1m,1n,1o,1p,1q,1r,1s,6dd,6de,6df,6dg,6dh,6di,6dj,20,21,22,23,24,25,26,27,5cuo,5cup,5cuq,5cur,5cus,5cut,5cuu,5cuv,5cuw,5cux,7k,7l,7m,7n,7o,7p,7q,7r,7s,7t,7u,7v,7w,7x,7y,7z,80,81,82,83,84,85,86,87,88,89,8a,8b,8c,8d,8e,8f,8g,8h,8i,8j,8k,8l,8m,8n,8o,8p,8q,8r,8s,8t,8u,8v,8w,8x,8y,8z,90,91,92,93,94,95,96,97,98,99,9a,9b,eo,ep,eq,er,es,et,eu,ev,ew,ex,ey,ez,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,fa,fb,fc,fd,fe,ff,fg,fh,fi,fj,fk,fl,fm,fn,fo,fp,fq,fr,fs,ft,fu,fv,fw,fx,fy,fz,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,ga,gb,gc,gd,ge,gf,ls,lt,lu,lv,lw,lx,ly,lz,m0,m1,m2,m3,m4,m5,m6,m7,m8,m9,ma,mb,mc,md,me,mf,mg,mh,mi,mj,mk,ml,mm,mn,mo,mp,mq,mr,ms,mt,mu,mv,mw,mx,my,mz,n0,n1,n2,n3,n4,n5,n6,n7,n8,n9,na,nb,nc,nd,ne,nf,ng,nh,ni,nj,sw,sx,sy,sz,t0,t1,t2,t3,t4,t5,t6,t7,t8,t9,ta,tb,tc,td,te,tf,tg,th,ti,tj,tk,tl,tm,tn,to,tp,tq,tr,ts,tt,tu,tv,tw,tx,ty,tz,u0,u1,u2,u3,u4,u5,u6,u7,u8,u9,ua,ub,uc,ud,ue,uf,ug,uh,ui,uj,uk,ul,um,un,100,101,102,103,104,105,106,107,108,109,10a,10b,10c,10d,10e,10f,10g,10h,10i,10j,10k,10l,10m,10n,10o,10p,10q,10r,10s,10t,10u,10v,10w,10x,10y,10z,110,111,112,113,114,115,116,117,118,119,11a,11b,11c,11d,11e,11f,11g,11h,11i,11j,11k,11l,11m,11n,11o,11p,11q,11r,174,175,176,177,178,179,17a,17b,17c,17d,17e,17f,17g,17h,17i,17j,17k,17l,17m,17n,17o,17p,17q,17r,17s,17t,17u,17v,17w,17x,17y,17z,180,181,182,183,184,185,186,187,188,189,18a,18b,18c,18d,18e,18f,18g,18h,18i,18j,18k,18l,18m,18n,18o,18p,18q,18r,18s,18t,18u,18v,1e8,1e9,1ea,1eb,1ec,1ed,1ee,1ef,1eg,1eh,1ei,1ej,1ek,1el,1em,1en,1eo,1ep,1eq,1er,1es,1et,1eu,1ev,1ew,1ex,1ey,1ez,1f0,1f1,1f2,1f3,1f4,1f5,1f6,1f7,1f8,1f9,1fa,1fb,1fc,1fd,1fe,1ff,1fg,1fh,1fi,1fj,1fk,1fl,1fm,1fn,1fo,1fp,1fq,1fr,1fs,1ft,1fu,1fv,1fw,1fx,1fy,1fz,1lc,1ld,1le,1lf,1lg,1lh,1li,1lj,1lk,1ll,1lm,1ln,1lo,1lp,1lq,1lr,1ls,1lt,1lu,1lv,1lw,1lx,1ly,1lz,1m0,1m1,1m2,1m3,1m4,1m5,1m6,1m7,1m8,1m9,1ma,1mb,1mc,1md,1me,1mf,1mg,1mh,1mi,1mj,1mk,1ml,1mm,1mn,1mo,1mp,1mq,1mr,1ms,1mt,1mu,1mv,1mw,1mx,1my,1mz,1n0,1n1,1n2,1n3,1sg,1sh,1si,1sj,1sk,1sl,1sm,1sn,1so,1sp,1sq,1sr,1ss,1st,1su,1sv,1sw,1sx,1sy,1sz,1t0,1t1,1t2,1t3,1t4,1t5,1t6,1t7,1t8,1t9,1ta,1tb,1tc,1td,1te,1tf,1tg,1th,1ti,1tj,1tk,1tl,1tm,1tn,1to,1tp,1tq,1tr,1ts,1tt,1tu,1tv,1tw,1tx,1ty,1tz,1u0,1u1,1u2,1u3,1u4,1u5,1u6,1u7,1zk,1zl,1zm,1zn,1zo,1zv,1zw,200,201,202,203,204,20b,20c,20g,20r,20s,20w,8ch,8ci,8cj,8ck,8cl,8cm,8cn,8co,8cp,8cq,8cr,218,8ct,8cu,8cv,5ets,5ett,5etu,5etv,5etw,5etx,5ety,5etz,5eu0,5eu1,5eu2,5eu3,5eu4,5eu5,5eu6,5eu7,26o,26p,26q,26r,26s,26y,26z,270,271,272,273,274,275,276,277,278,27f,27g,27k,27v,27w,5dq,280,28c,28e,8jz,5f1b,2ds,2dt,2du,2dv,2dw,2e3,2e4,2e5,2e6,2e7,2e8,2e9,2ea,2eb,2ec,2ej,2ek,2el,2eo,2ep,2ez,2f0,2f4,8qp,8qq,8qr,8qs,8qt,8qu,8qv,8qw,8qx,8qy,8qz,2fg,8r1,8r3,5f80,5f81,5f82,5f83,5f84,5f85,5f86,5f87,5f88,5f89,5f8a,5f8b,5f8c,5f8d,5f8f,2kw,2kx,2ky,2kz,2l0,2l1,2l2,2l3,2l4,2l5,2l6,2l7,2l8,2l9,2la,2lb,2lc,2ld,2le,2lf,2lg,2lh,2li,2lj,2lk,2ll,2lm,2ln,2lo,2lp,2lq,2lr,2ls,2lt,2lu,2lv,2lw,2lx,2ly,2lz,2m0,2m1,2m2,2m3,2m4,2m5,2m6,2m7,2m8,2m9,2ma,2mb,2mc,2md,2me,2mf,2mg,2mh,2mi,2mj,2mk,2ml,2mm,2mn,5ffh,5ffj,2s0,2s1,2s2,2s3,2s4,2s5,2s6,2s7,2s8,2s9,2sa,2sb,2sc,2sd,2se,2sf,2sg,2sh,2si,2sj,2sk,2sl,2sm,2sn,2so,2sp,2sq,2sr,2ss,2st,2su,2sv,2sw,2sx,2sy,2sz,2t0,2t1,2t2,2t3,2t4,2t5,2t6,2t7,2t8,2t9,2ta,2tb,2tc,2td,2te,2tf,2tg,2th,2ti,2tj,2tk,2tl,2tm,2tn,2to,2tp,2tq,2tr,5fml,5fmn,2z4,2z5,2z6,2z7,2z8,2z9,2za,2zb,2zc,2zd,2ze,2zf,2zg,2zh,2zi,2zj,2zk,2zl,2zm,2zn,2zo,2zp,2zq,2zr,2zs,2zt,2zu,2zv,2zw,2zx,2zy,2zz,300,301,302,303,304,305,306,307,308,309,30a,30b,30c,30d,30e,30f,30g,30h,30i,30j,30k,30l,30m,30n,30o,30p,30q,30r,30s,30t,30u,30v,5ftp,5ftr;5,0,5,g,h,i,j,k,l,m,w,x,y,z,10,11,12,1c,1d,1e,1f,1g,1h,1s,1t,1u,1v,1w,1x,6di,5cuu,7k,7l,7m,7n,7o,7p,7q,80,81,82,83,84,85,86,8g,8h,8i,8j,8k,8l,8w,8x,8y,8z,90,91,6km,5d1y,eo,ep,eq,er,es,et,f4,f5,f6,f7,f8,f9,fk,fl,fm,fn,fo,fp,g0,g1,g2,g3,g4,g5,6rq,5d92,ls,lt,lu,lv,lw,lx,m8,m9,ma,mb,mc,md,mo,mp,mq,mr,ms,mt,n4,n5,n6,n7,n8,n9,6yu,5dg6,sw,sx,sy,sz,t0,t1,tc,td,te,tf,tg,th,ts,tt,tu,tv,tw,tx,u8,u9,ua,ub,uc,ud,75y,5dna,100,101,102,103,104,105,10g,10h,10i,10j,10k,10l,10w,10x,10y,10z,110,111,11c,11d,11e,11f,11g,11h,7d2,5due,174,175,176,177,178,179,17k,17l,17m,17n,17o,17p,180,181,182,183,184,185,18g,18h,18i,18j,18k,18l,7k6,5e1i,1e8,1e9,1ea,1eb,1ec,1ed,1eo,1ep,1eq,1er,1es,1et,1f4,1f5,1f6,1f7,1f8,1f9,1fk,1fl,1fm,1fn,1fo,1fp,7ra,5e8m,1lc,1ld,1le,1lf,1lg,1lh,1ls,1lt,1lu,1lv,1lw,1lx,1m8,1m9,1ma,1mb,1mc,1md,1mo,1mp,1mq,1mr,1ms,1mt,7ye,5efq,1sg,1sh,1si,1sj,1sk,1sl,1sw,1sx,1sy,1sz,1t0,1t1,1t2,1tc,1td,1te,1tf,1tg,1th,1ts,1tt,1tu,1tv,1tw,1tx,85i,5emu,1zk,1zl,1zm,1zn,1zo,1zp,200,201,202,203,204,205,20g,20h,20i,20j,20k,20l,20w,20x,20y,20z,210,211,8cm,5ety,26o,26p,26q,26r,26s,26t,274,275,276,277,278,279,27k,27l,27m,27n,27o,27p,280,281,282,283,284,285,8jq,5f12,2ds,2dt,2du,2dv,2dw,2dx,2dy,2e8,2e9,2ea,2eb,2ec,2ed,2eo,2ep,2eq,2er,2es,2et,2f4,2f5,2f6,2f7,2f8,2f9,8qu,5f86,2kw,2kx,2ky,2kz,2l0,2l1,2lc,2ld,2le,2lf,2lg,2lh,2li,2ls,2lt,2lu,2lv,2lw,2lx,2ly,2m8,2m9,2ma,2mb,2mc,2md,8xy,5ffa,2s0,2s1,2s2,2s3,2s4,2s5,2sg,2sh,2si,2sj,2sk,2sl,2sw,2sx,2sy,2sz,2t0,2t1,2tc,2td,2te,2tf,2tg,2th,952,5fme,2z4,2z5,2z6,2z7,2z8,2z9,2zd,2zk,2zl,2zm,2zn,2zo,2zp,2zs,2zt,300,301,302,303,304,305,30g,30h,30i,30j,30k,30l,9c6,5fti;5,0,-4,6kr,244b,244r,244s,244t,244u,244v,32wr,32ws,32wt,32wu,32wv,24bv,24bw,24bx,24by,24bz,333v,333w,333x,333y,333z,24iz,24j0,24j1,24j2,24j3,33az,33b0,33b1,33b2,33b3,24q3,24q4,24q5,24q6,24q7,33i3,33i4,33i5,33i6,33i7,24x7,24x8,24x9,24xa,24xb,33p7,33p8,33p9,33pa,33pb,254b,254c,254d,254e,254f,33wb,33wc,33wd,33we,33wf,25bf,25bg,25bh,25bi,25bj,343f,343g,343h,343i,343j,25ij,25ik,25il,25im,25in,34aj,34ak,34al,34am,34an,25pn,25po,25pp,25pq,25pr,2oor,2oos,2oot,2oou,2oov,25wr,25ws,25wt,25wu,25wv,2ovv,5ev0,5ev1,5ev2,5ev3,263v,263w,263x,263y,263z,2p2z,5f24,5f25,5f26,5f27,8qz,26aj,26az,26b0,26b1,26b2,26b3,2pa3,2pa4,2pa5,2pa6,2pa7;5,0,-3,6di,6dk,6dm,6do,1xli,1xlk,1xlm,1xlo,6kh,6km,6ko,6kq,6ks,6kt,6ku,2441,1xsm,1xso,1xsq,1xss,1xst,1xsu,244g,244h,32wg,32wh,6rq,6rs,6ru,6rw,1xzq,1xzs,1xzu,1xzw,24bk,24bl,333k,333l,6yu,6yw,6yy,6z0,1y6u,1y6w,1y6y,1y70,24io,24ip,33ao,33ap,75y,75z,760,761,762,764,765,766,767,1ydy,1ydz,1ye0,1ye1,1ye2,1ye4,1ye5,1ye6,1ye7,24ps,24pt,33hs,33ht,24ww,24wx,33ow,33ox,7k6,7k7,7ka,7kc,7ke,7kf,1vme,1vmf,1vmi,1vmk,1vmm,1vmn,2540,2541,1vmu,1vmw,1vmy,1vn0,1vn2,33w0,33w1,1vna,1vnc,1vne,1vng,1vni,1vnq,1vnr,1vnu,1vnw,1vny,1vo6,1vo7,1voa,1vob,1voe,1vom,1voo,1voq,1vos,1vou,1vp2,1vp4,1vp6,1vp8,1vpa,1vpi,1vpj,1vpm,1vpn,1vpo,1vpq,25b4,25b5,3434,3435,25i8,25i9,34a8,34a9,25pc,25pd,2oog,2ooh,25wg,25wh,5euo,2ovl,263k,263l,5f1s,2p2p,8qp,26a9,26ao,26ap,2p9s,2p9t;5,0,-2,6dd,6df,6dh,6dj,1xld,1xlf,1xlh,1xlj,6kh,6kj,6kl,6kn,6ko,6kp,1xsh,1xsj,1xsl,1xsn,1xso,1xsp,6rl,6rn,6rp,6rr,1xzl,1xzn,1xzp,1xzr,6yp,6yr,6yt,6yv,1y6p,1y6r,1y6t,1y6v,75t,75u,75v,75w,75x,75z,760,761,762,1ydt,1ydu,1ydv,1ydw,1ydx,1ydz,1ye0,1ye1,1ye2,7k0,7k1,7k3,7k6,1vm8,1vm9,1vmb,1vme,1vmp,1vmr,1vmu,1vn5,1vn7,1vna,1vnl,1vnn,1vno,1vnp,1vnq,1vo1,1vo3,1vo6,1voh,1voj,1vom,1vox,1voz,1vp2,1vpd,1vpf,1vpi;5,2,-1,a9tj,a9tk,a9tl,a9tm,a9tn,a9to,a9tp,a9tq,a9tr,3907,3908,3909,390a,390b,390c,390d,390e,390f,390n,390o,390p,390q,390r,390s,390t,390u,390v,m7r,m7s,m7t,m7u,m7v,m7w,m7x,m7y,391b,m87,m88,m89,m8a,m8b,m8c,m8d,m8e,391r,m8n,m8o,m8p,m8q,m8r,m8s,m8t,m8u,3927,m93,m94,m95,m96,m97,m98,m99,m9a,392n,m9j,m9k,m9l,m9m,m9n,m9o,m9p,m9q,3933,m9z,ma0,ma1,ma2,ma3,ma4,ma5,ma6,393j,mag,mah,mai,maj,mak,mal,mam,393z,mgc,mgs,mgt;5,a,-1,m7m,meq,mlu,msy,n02,n76,nea,nle,nsi,nzm,o6q,odu,oky,os2,oz6,p6a;6,0,1,6dg,5g0k,5g10,5g1g,5g1w,5g2c,5g2s,5g38,5g3o,5g44,5g4k,5g50,6kk,5g7o,5g84,5g8k,5g90,5g9g,5g9w,5gac,5gas,5gb8,5gbo,5gc4,6ro,5ges,5gf8,5gfo,5gg4,5ggk,5gh0,5ghg,5ghw,5gic,5gis,5gj8,6ys,5glw,5gmc,5gms,5gn8,5gno,5go4,5gok,5gp0,5gpg,5gpw,5gqc,75w,5gt0,5gtg,5gtw,5guc,5gus,5gv8,5gvo,5gw4,5gwk,5gx0,5gxg,7d0,5h04,5h0k,5h10,5h1g,5h1w,5h2c,5h2s,5h38,5h3o,5h44,5h4k,183,7k4,5h78,5h7o,5h84,5h8k,5h90,5h9g,5h9w,5hac,5has,5hb8,5hbo,7r8,5hec,5hes,5hf8,5hfo,5hg4,5hgk,5hh0,5hhg,5hhw,5hic,5his,7yc,5hlg,5hlw,5hmc,5hms,5hn8,5hno,5ho4,5hok,5hp0,5hpg,5hpw,85g,5hsk,5ht0,5htg,5htw,5huc,5hus,5hv8,5hvo,5hw4,5hwk,5hx0,8ck,5hzo,5i04,5i0k,5i10,5i1g,5i1w,5i2c,5i2s,5i38,5i3o,5i44,8jo,5i6s,5i78,5i7o,5i84,5i8k,5i90,5i9g,5i9w,5iac,5ias,5ib8,8qs,5idw,5iec,5ies,5if8,5ifo,5ig4,5igk,5ih0,5ihg,5ihw,5iic,8xw,5il0,5ilg,5ilw,5imc,5ims,5in8,5ino,5io4,5iok,5ip0,5ipg,950,5is4,5isk,5it0,5itg,5itw,5iuc,5ius,5iv8,5ivo,5iw4,5iwk,9c4,5iz8,5izo,5j04,5j0k,5j10,5j1g,5j1w,5j2c,5j2s,5j38,5j3o;6,1,1,5fyc,5fys,5fz8,5fzo,5g04,5g0k,5g10,5g1g,5g1w,5g2c,5g2s,5g38,5g3o,5g44,5g4k,5g50,5g5g,5g5w,5g6c,5g6s,5g78,5g7o,5g84,5g8k,5g90,5g9g,5g9w,5gac,5gas,5gb8,5gbo,5gc4,5gck,5gd0,5gdg,5gdw,5gec,5ges,5gf8,5gfo,5gg4,5ggk,5gh0,5ghg,5ghw,5gic,5gis,5gj8,5gjo,5gk4,5gkk,5gl0,5glg,5glw,5gmc,5gms,5gn8,5gno,5go4,5gok,5gp0,5gpg,5gpw,5gqc,5gqs,5gr8,5gro,5gs4,5gsk,5gt0,5gtg,5gtw,5guc,5gus,5gv8,5gvo,5gw4,5gwk,5gx0,5gxg,5gxw,5gyc,5gys,5gz8,5gzo,5h04,5h0k,5h10,5h1g,5h1w,5h2c,5h2s,5h38,5h3o,5h44,5h4k,5h50,5h5g,5h5w,5h6c,5h6s,5h78,5h7o,5h84,5h8k,5h90,5h9g,5h9w,5hac,5has,5hb8,5hbo,5hc4,5hck,5hd0,5hdg,5hdw,5hec,5hes,5hf8,5hfo,5hg4,5hgk,5hh0,5hhg,5hhw,5hic,5his,5hj8,5hjo,5hk4,5hkk,5hl0,5hlg,5hlw,5hmc,5hms,5hn8,5hno,5ho4,5hok,5hp0,5hpg,5hpw,5hqc,5hqs,5hr8,5hro,5hs4,5hsk,5ht0,5htg,5htw,5huc,5hus,5hv8,5hvo,5hw4,5hwk,5hx0,5hxg,5hxw,5hyc,5hys,5hz8,5hzo,5i04,5i0k,5i10,5i1g,5i1w,5i2c,5i2s,5i38,5i3o,5i44,5i4k,5i50,5i5g,5i5w,5i6c,5i6s,5i78,5i7o,5i84,5i8k,5i90,5i9g,5i9w,5iac,5ias,5ib8,5ibo,5ic4,5ick,5id0,5idg,5idw,5iec,5ies,5if8,5ifo,5ig4,5igk,5ih0,5ihg,5ihw,5iic,5iis,5ij8,5ijo,5ik4,5ikk,5il0,5ilg,5ilw,5imc,5ims,5in8,5ino,5io4,5iok,5ip0,5ipg,5ipw,5iqc,5iqs,5ir8,5iro,5is4,5isk,5it0,5itg,5itw,5iuc,5ius,5iv8,5ivo,5iw4,5iwk,5ix0,5ixg,5ixw,5iyc,5iys,5iz8,5izo,5j04,5j0k,5j10,5j1g,5j1w,5j2c,5j2s,5j38,5j3o;6,2,1,5fyc,5fys,5fz8,5fzo,5g04,5g0k,5g10,5g1g,5g5g,5g5w,5g6c,5g6s,5g78,5g7o,5g84,5g8k,5gck,5gd0,5gdg,5gdw,5gec,5ges,5gf8,5gfo,5gjo,5gk4,5gkk,5gl0,5glg,5glw,5gmc,5gms,5gqs,5gr8,5gro,5gs4,5gsk,5gt0,5gtg,5gtw,5gxw,5gyc,5gys,5gz8,5gzo,5h04,5h0k,5h10,5h50,5h5g,5h5w,5h6c,5h6s,5h78,5h7o,5h84,5hc4,5hck,5hd0,5hdg,5hdw,5hec,5hes,5hf8,5hj8,5hjo,5hk4,5hkk,5hl0,5hlg,5hlw,5hmc,5hqc,5hqs,5hr8,5hro,5hs4,5hsk,5ht0,5htg,5hxg,5hxw,5hyc,5hys,5hz8,5hzo,5i04,5i0k,5i4k,5i50,5i5g,5i5w,5i6c,5i6s,5i78,5i7o,5ibo,5ic4,5ick,5id0,5idg,5idw,5iec,5ies,5iis,5ij8,5ijo,5ik4,5ikk,5il0,5ilg,5ilw,5ipw,5iqc,5iqs,5ir8,5iro,5is4,5isk,5it0,5ix0,5ixg,5ixw,5iyc,5iys,5iz8,5izo,5j04;6,0,2,i,j,k,l,m,n,u,y,z,10,11,12,13,1a,1e,1f,1g,1h,1i,1j,1q,6dd,1u,1v,1w,1x,1y,1z,6dk,6dl,6dm,6dn,6do,6dp,26,6dr,5cup,5cuw,5cux,5cuy,5cuz,5cv0,5cv1,5cv2,5cv3,7m,7n,7o,7p,7q,7r,7y,82,83,84,85,86,87,8e,8i,8j,8k,8l,8m,8n,8u,6kh,8y,8z,90,91,92,93,6ko,9a,5d1t,5d20,eq,er,es,et,eu,ev,f2,f6,f7,f8,f9,fa,fb,fi,fm,fn,fo,fp,fq,fr,fy,6rl,g2,g3,g4,g5,g6,g7,6rs,ge,5d8x,5d94,lu,lv,lw,lx,ly,lz,m6,ma,mb,mc,md,me,mf,mm,mq,mr,ms,mt,mu,mv,n2,6yp,n6,n7,n8,n9,na,nb,6yw,6z1,ni,6z3,5dg1,5dg8,5dgd,5dge,5dgf,ta,tb,tq,tr,u6,u7,75t,75u,75v,75w,75x,75y,75z,760,765,um,un,5dn5,5dn6,5dn7,5dn8,5dn9,5dna,5dnb,5dnc,5dnh,10e,10f,10u,10v,11a,11b,7d9,11q,11r,5dul,17i,17j,17y,17z,18e,18f,7kd,18u,18v,5e1p,1em,1en,1f2,1f3,1fi,1fj,7rh,1fy,1fz,5e8t,1lq,1lr,1m6,1m7,1mm,1mn,7yl,1n2,1n3,5efx,1su,1sv,1ta,1tb,1tq,1tr,85p,1u6,1u7,5en1,1zy,1zz,20e,20f,20u,20v,8ct,21a,21b,5eu5,272,273,27i,27j,27y,27z,8jx,28e,28f,5f19,8r1,8r2,8r3,5f8d,5f8e,5f8f;6,0,3,h,m,n,o,p,q,s,u,v,x,12,13,14,15,16,18,19,1a,1b,1d,1i,1j,1k,1l,1m,1o,1p,1q,1r,6dc,1t,6de,6dh,1y,1z,20,21,22,6dn,6dp,26,27,5cuo,5cup,5cuq,5cut,5cuz,5cv1,7l,7q,7r,7s,7t,7u,7y,7z,81,86,87,88,89,8a,8d,8e,8f,8h,8m,8n,8o,8p,8q,8t,8u,8v,8x,6kl,92,93,94,95,96,6kr,6kt,9a,9b,5d1x,5d23,5d25,ep,er,eu,ev,ew,ex,ey,ez,f0,f1,f2,f3,f5,f7,fa,fb,fc,fd,fe,ff,fg,fh,fi,fj,fl,fn,fq,fr,fs,ft,fu,fv,fw,fx,fy,fz,g1,6rp,g6,g7,g8,g9,ga,gb,gc,gd,ge,gf,5d91,5d97,5d99,lt,lv,lw,ly,lz,m0,m1,m2,m6,m7,m9,mb,mc,me,mf,mg,mh,mi,mm,mp,mr,ms,mu,mv,mw,mx,my,n2,6yo,n5,6yq,n7,n8,6yt,na,nb,nc,nd,ne,6yz,6z1,6z2,6z3,5dg0,5dg1,5dg2,5dg3,5dg4,5dg5,5dgb,5dgd,5dge,5dgf,sw,sx,sy,sz,t0,t1,t2,t3,t4,t5,t6,tc,td,te,tf,tg,th,ti,tj,tk,tl,tm,ts,tt,tu,tv,tw,tx,ty,tz,u0,u1,u2,u8,u9,ua,ub,uc,ud,ue,uf,ug,uh,ui,763,5dnf,100,101,102,103,104,105,106,107,108,109,10a,10e,10g,10h,10i,10j,10k,10l,10m,10n,10o,10p,10q,10u,10w,10x,10y,10z,110,111,112,113,114,115,116,11a,11c,11d,11e,11f,11g,11h,11i,11j,11k,11l,11m,7d7,7d8,7d9,11q,7db,5duj,5duk,5dul,5dum,5dun,174,175,176,177,178,179,17a,17b,17c,17d,17e,17f,17g,17h,17i,17k,17l,17m,17n,17o,17p,17q,17r,17s,17t,17u,17v,17w,17x,17y,180,181,182,183,184,185,186,187,188,189,18a,18b,18c,18d,18e,18g,18h,18i,18j,18k,18l,18m,18n,18o,18p,18q,18r,18s,18t,18u,7kf,5e1r,1e8,1e9,1ea,1eb,1ec,1ed,1ee,1ef,1eg,1eh,1ei,1ej,1ek,1el,1em,1eo,1ep,1eq,1er,1es,1et,1eu,1ev,1ew,1ex,1ey,1ez,1f0,1f1,1f2,1f4,1f5,1f6,1f7,1f8,1f9,1fa,1fb,1fc,1fd,1fe,1ff,1fg,1fh,1fi,1fk,1fl,1fm,1fn,1fo,1fp,1fq,1fr,1fs,1ft,1fu,1fv,1fw,1fx,1fy,7rj,5e8v,1lc,1ld,1le,1lf,1lg,1lh,1li,1lj,1lk,1ll,1lm,1ln,1lo,1lp,1lq,1ls,1lt,1lu,1lv,1lw,1lx,1ly,1lz,1m0,1m1,1m2,1m3,1m4,1m5,1m6,1m8,1m9,1ma,1mb,1mc,1md,1me,1mf,1mg,1mh,1mi,1mj,1mk,1ml,1mm,1mo,1mp,1mq,1mr,1ms,1mt,1mu,1mv,1mw,1mx,1my,1mz,1n0,1n1,1n2,7yn,5efz,1sg,1sh,1si,1sj,1sk,1sl,1sm,1sn,1so,1sp,1sq,1sr,1ss,1st,1su,1sw,1sx,1sy,1sz,1t0,1t1,1t2,1t3,1t4,1t5,1t6,1t7,1t8,1t9,1ta,1tc,1td,1te,1tf,1tg,1th,1ti,1tj,1tk,1tl,1tm,1tn,1to,1tp,1tq,1ts,1tt,1tu,1tv,1tw,1tx,1ty,1tz,1u0,1u1,1u2,1u3,1u4,1u5,1u6,85r,5en3,1zk,1zl,1zm,1zn,1zo,1zp,1zq,1zr,1zs,1zt,1zu,1zv,1zw,1zx,1zy,200,201,202,203,204,205,206,207,208,209,20a,20b,20c,20d,20e,20g,20h,20i,20j,20k,20l,20m,20n,20o,20p,20q,20r,20s,20t,20u,20w,20x,20y,20z,210,211,212,213,214,215,216,217,218,219,21a,8cv,5eu7,26o,26p,26q,26r,26s,26t,26u,26v,26w,26x,26y,26z,270,271,272,274,275,276,277,278,279,27a,27b,27c,27d,27e,27f,27g,27h,27i,27k,27l,27m,27n,27o,27p,27q,27r,27s,27t,27u,27v,27w,27x,27y,280,281,282,283,284,285,286,287,288,289,28a,28b,28c,28d,28e,8jz,5f1b,8qo,8qp,8qq,8qr,8qs,8qt,8qu,8qv,8qw,8qx,8qy,8qz,8r0,8r1,8r2,8r3,5f80,5f81,5f82,5f83,5f84,5f85,5f86,5f87,5f88,5f89,5f8a,5f8b,5f8c,5f8d,5f8e,5f8f;6,0,4,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,y,z,10,11,12,13,14,15,16,17,18,19,1a,1b,1c,1d,1e,1f,1g,1h,1i,1j,1k,1l,1m,1n,1o,1p,1q,1r,1s,1t,1u,1v,1w,1x,1y,1z,20,21,22,23,24,25,26,27,5cv1,5cv3,7k,7l,7m,7n,7o,7p,7q,7r,7s,7t,7u,7v,7w,7x,7y,7z,80,81,82,83,84,85,86,87,88,89,8a,8b,8c,8d,8g,8h,8i,8j,8k,8l,8m,8n,8o,8p,8q,8r,8s,8w,8x,8y,8z,90,91,92,93,94,95,96,97,98,6kt,6kv,5d25,5d27,eo,ep,eq,er,es,et,eu,ev,ew,ex,ey,ez,f0,f4,f5,f6,f7,f8,f9,fa,fb,fc,fd,fe,ff,fg,fk,fl,fm,fn,fo,fp,fq,fr,fs,ft,fu,fv,fw,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,ga,gb,gc,6rx,5d99,ls,m0,m1,m2,m3,m4,mg,mh,mi,mj,mk,mw,mx,my,mz,n0,6yo,6yp,6yq,6yr,6ys,6yt,6yu,6yv,nc,nd,ne,nf,ng,6z1,5dg0,5dg1,5dg2,5dg3,5dg4,5dg5,5dg6,5dg7,5dgd,t4,t5,t6,t7,t8,tk,tl,tm,tn,to,u0,u1,u2,u3,u4,75z,ug,uh,ui,uj,uk,765,5dnb,5dnh,108,109,10a,10b,10c,10o,10p,10q,10r,10s,114,115,116,117,118,7d3,11k,11l,11m,11n,11o,7d9,5duf,5dul,17c,17d,17e,17f,17g,17s,17t,17u,17v,17w,188,189,18a,18b,18c,7k7,18o,18p,18q,18r,18s,7kd,5e1j,5e1p,1eg,1eh,1ei,1ej,1ek,1ew,1ex,1ey,1ez,1f0,1fc,1fd,1fe,1ff,1fg,7rb,1fs,1ft,1fu,1fv,1fw,7rh,5e8n,5e8t,1lk,1ll,1lm,1ln,1lo,1m0,1m1,1m2,1m3,1m4,1mg,1mh,1mi,1mj,1mk,7yf,1mw,1mx,1my,1mz,1n0,7yl,5efr,5efx,1so,1t4,1tk,85j,85k,85l,85m,85n,85o,85p,5emv,5emw,5emx,5emy,5emz,5en0,5en1;6,0,5,g,h,i,j,k,l,w,x,y,z,10,11,12,13,14,1c,1d,1e,1f,1g,1h,1s,1t,1u,1v,1w,1x,6di,5cuu,7k,7l,7m,7n,7o,7p,7q,80,81,82,83,84,85,8i,8j,6kg,6kh,6ki,6kj,6kk,6kl,6km,5d1s,5d1t,5d1u,5d1v,5d1w,5d1x,5d1y,eo,ep,eq,er,es,et,eu,f6,f7,f8,f9,ls,lt,lu,lv,lw,lx,ly,ma,mb,mc,sz,t0,t1,104;6,0,-9,8jz,4mlb,4mlr,4mm7,8r2,5f7z,4mse,4msu,4mta,1wun,8y6,1qof,4mzi,4mzy,4n0e,1x1r,959,1qvi,5fm7,4n6l,4n71,4n7h,1x8u,1x8v,1x9b,9cc,1r2l,5fta,1r2n,4ndo,4ne4,4nek,1xfx,1xfy,1xfz,1xge,1xgf,1xgv;6,0,-8,7yb,7yc,7yd,1pom,7yf,7yg,7yh,4lzn,4lzo,4lzp,4lzr,4lzs,4lzt,4m03,4m04,4m05,4m07,4m08,4m09,4m0j,4m0k,4m0l,4m0m,4m0n,4m0o,4m0p,85d,85e,1pvn,5emc,1pvp,5eme,1pvr,5emg,1pvt,85m,85n,4m6p,4m6q,4m6y,4m6z,4m75,4m76,4m7e,4m7f,4m7l,4m7m,4m7u,4m7v,1w8z,1w90,1w91,1w92,1w93,1w94,1w95,8cg,5etd,1q2q,5etf,1q2s,5eth,1q2u,5etj,1q2w,5etl,1q2y,5etn,8cs,4mds,4me4,4me8,4mek,4meo,4mf0,1wg1,1wg2,1wg3,1wg4,1wg5,1wg6,1wg7,1wg8,1wg9,1wga,1wgb,1wgj,1wgk,1wgl,1wgm,1wgn,1wgo,1wgp,5f0g,1q9t,5f0i,1q9v,5f0k,1q9x,5f0m,1q9z,5f0o,1qa1,5f0q,1qa3,5f0s,8jx,4ml9,4mlp,4mm5,1wn4,1wn5,1wn6,1wn7,1wn8,1wn9,1wna,1wnb,1wnc,1wnd,1wne,1wnf,1wng,1wnl,1wnm,1wnn,1wno,1wnp,1wnq,1wnr,1wns,1wnt,1wnu,1wnv,1wo3,1wo4,1wo5,1wo6,1wo7,1wo8,1wo9,1qgw,5f7l,1qgy,5f7n,1qh0,5f7p,1qh2,5f7r,1qh4,5f7t,1qh6,5f7v,1qh8,5f7x,8r2,4mse,4msu,4mta,1wu8,1wu9,1wua,1wub,1wuc,1wud,1wue,1wuf,1wug,1wuh,1wui,1wuj,1wuk,1wul,1wuo,1wup,1wuq,1wur,1wus,1wut,1wuu,1wuv,1wuw,1wux,1wuy,1wuz,1wv0,1wv5,1wv6,1wv7,1wv8,1wv9,1wva,1wvb,1wvc,1wvd,1wve,1wvf,1wvn,1wvo,1wvp,1wvq,1wvr,1wvs,1wvt,5feo,1qo1,5feq,1qo3,5fes,1qo5,5feu,1qo7,5few,1qo9,5fey,1qob,5ff0,1qod,8y6,4mzi,4mzy,4n0e,1x1c,1x1d,1x1e,1x1f,1x1g,1x1h,1x1i,1x1j,1x1k,1x1l,1x1m,1x1n,1x1o,1x1p,1x1s,1x1t,1x1u,1x1v,1x1w,1x1x,1x1y,1x1z,1x20,1x21,1x22,1x23,1x24,1x29,1x2a,1x2b,1x2c,1x2d,1x2e,1x2f,1x2g,1x2h,1x2i,1x2j,1x2q,1x2r,1x2s,1x2t,1x2u,1x2v,1x2w,1x2x,1x2y,1qv4,5flt,1qv6,5flv,1qv8,5flx,1qva,5flz,1qvc,5fm1,1qve,5fm3,1qvg,5fm5,1qvi,95b,4n6n,4n73,4n7j,1x8g,1x8h,1x8i,1x8j,1x8k,1x8l,1x8m,1x8n,1x8o,1x8p,1x8q,1x8r,1x8s,1x8t,1x8u,1x8w,1x8x,1x8y,1x8z,1x90,1x91,1x92,1x93,1x94,1x95,1x96,1x97,1x98,1x99,1x9c,1x9d,1x9e,1x9f,1x9g,1x9h,1x9i,1x9j,1x9k,1x9l,1x9m,1x9n,1x9o,1x9t,1x9u,1x9v,1x9w,1x9x,1x9y,1x9z,1xa0,1xa1,1xa2,1xa3,1xad,1xae,1xaf,5fsw,1r29,5fsy,1r2b,5ft0,1r2d,5ft2,5ft3,5ft4,1r2h,5ft6,1r2j,5ft8,1r2l,5fta,1r2n,6kwn,1xfk,1xfl,1xfm,1xfn,1xfo,1xfp,1xfq,1xfr,1xfs,1xft,1xfu,1xfv,1xfw,1xfx,1xfy,1xfz,1xg0,1xg1,1xg2,1xg3,1xg4,1xg5,1xg6,1xg7,1xg8,1xg9,1xga,1xgb,1xgc,1xgd,1xge,1xgg,1xgh,1xgi,1xgj,1xgk,1xgl,1xgm,1xgn,1xgo,1xgp,1xgq,1xgr,1xgs,1xgt,1xgw,1xgx,1xgy,1xgz,1xh0,1xh1,1xh2,1xh3,1xh4,1xh5,1xh6,1xh7,1xh8,1xhg,1xhh,1xhi,1xhj,1xhk,1xhx,1xhy,1xhz,1xid,1xie,1xif,1xit,1xiu,1xiv;6,1,-8,9pvl,hj5u,hj5v,hj5w,hj5x,hj5y,hj5z,hj60,hj61,hj62,9pvv,1wlt,1wlu,1wlv,1wlw,1wlx,1wly,1wlz,1wm0,1wm1,1wm2,1wm3,1wm9,1wma,1wmb,1wmc,1wmd,1wme,1wmf,1wmg,1wmh,1wmi,1wmj,1wmp,1wmq,1wmr,1wms,1wmt,1wmu,1wmv,1wmw,1wmx,1wmy,1wmz,1wn5,1wn6,1wn7,1wn8,1wn9,1wna,1wnb,1wnc,1wnd,1wne,1wnf,1wnl,1wnm,1wnn,1wno,1wnp,1wnq,1wnr,1wns,1wnt,1wnu,1wnv,1wo1,1wo2,1wo3,1wo4,1wo5,1wo6,1wo7,1wo8,1wo9,1woa,1wob,1woh,1woi,1woj,1wok,1wol,1wom,1won,1woo,1wop,1woq,1wor,1wox,1woy,1woz,1wp0,1wp1,1wp2,1wp3,1wp4,1wp5,1wp6,1wp7,1wpd,1wpe,1wpf,1wpg,1wph,1wpi,1wpj,1wpk,1wpl,1wpm,1wpn,6k81,6k82,6k83,6k84,6k85,6k86,6k87,6k88,6k89,6k8a,6k8b,1ws2,1ws3,1ws4,1ws5,1ws6,1ws7,1ws8,1ws9,1wsa,9q2o,9q2p,1wsi,1wsj,1wsk,1wsl,1wsm,1wsn,1wso,1wsp,1wsq,9q2z,9q30,1wsw,1wsx,1wsy,1wsz,1wt0,1wt1,1wt2,1wt3,1wt4,1wt5,1wt6,1wt7,1wt8,1wtc,1wtd,1wte,1wtf,1wtg,1wth,1wti,1wtj,1wtk,1wtl,1wtm,1wtn,1wto,1wts,1wtt,1wtu,1wtv,1wtw,1wtx,1wty,1wtz,1wu0,1wu1,1wu2,1wu3,1wu4,1wu8,1wu9,1wua,1wub,1wuc,1wud,1wue,1wuf,1wug,1wuh,1wui,1wuj,1wuk,1wuo,1wup,1wuq,1wur,1wus,1wut,1wuu,1wuv,1wuw,1wux,1wuy,1wuz,1wv0,1wv4,1wv5,1wv6,1wv7,1wv8,1wv9,1wva,1wvb,1wvc,1wvd,1wve,1wvf,1wvg,1wvk,1wvl,1wvw,1ww0,1ww1,1wwc,1wwg,1wwh,onm,onn,ono,onp,onq,onr,ons,ont,onu,onv,1wws,6kf4,6kf5,g1r6,g1r7,g1r8,g1r9,g1ra,g1rb,g1rc,g1rd,g1re,6kff,6kfg,1wyr,1wys,1wyt,1wyu,1wyv,1wyw,1wyx,1wz5,1wz6,1wz7,1wz8,1wz9,1wza,1wzb,1wzc,1wzd,1wze,1wzf,b800,1wzl,1wzv,edsc,1x00,1x01,1x0b,1x0c,1x0g,1x0h,1x0r,1x0s,1x0w,1x0x,1x17,1x18,1x1c,1x1d,1x1n,1x1o,1x1s,1x1t,1x23,1x24,1x28,1x29,1x2j,1x2k,1x2o,1x30,1x34,1x3g,1x3k,oup,ouq,our,ous,out,ouu,ouv,ouw,oux,ouy,ouz,1x3w,6km8,8i5d,czcb,6kmk,1x5g,1x5h,1x5i,1x5j,1x5k,1x5u,1x5v,1x5w,1x5x,1x5y,1x5z,1x60,1x61,1x62,1x69,1x6a,1x6i,1x6j,b874,1x6p,1x6z,edzg,1x74,1x75,1x7f,1x7g,1x7k,1x7l,1x7v,1x7w,1x80,1x81,1x8b,1x8c,1x8g,1x8h,1x8r,1x8s,1x8w,1x8x,1x97,1x98,1x9c,1x9d,1x9n,1x9o,1x9s,1xa4,1xa8,1xak,1xao,p1t,p1u,p1v,p1w,p1x,p1y,p1z,p20,p21,p22,p23,1xb0,6ktc,8ich,czjf,6kto,1xc5,1xc6,1xc7,1xck,1xcl,1xcm,1xcn,1xco,1xcp,1xcy,1xcz,1xd5,1xd6,1xdd,1xde,1xdm,1xdn,b8e8,1xdt,1xe3,ee6k,1xe8,1xe9,1xej,1xek,1xeo,1xep,1xez,1xf0,1xf4,1xf5,1xff,1xfg,1xfk,1xfl,1xfv,1xfw,1xg0,1xg1,1xgb,1xgc,1xgg,1xgh,1xgr,1xgs,1xgw,1xh8,1xhc,1xho,1xhs,p8x,p8y,p8z,p90,p91,p92,p93,p94,p95,p96,p97,1xi4,6l0g,8ijl,czqj,6l0s;6,2,-8,4myr,475w,4myt,475y,475z,4myw,4myx,4mz7,4mz8,476d,4mza,4mzb,476g,4mzd,4mzn,4mzo,4mzp,476u,4mzr,4mzs,476x,4n5g,4n5h,4n5i,4n5j,4n5k,4n5u,4n5v,4n5w,4n61,4n62,4n6a,4n6i,4n6q,4n6y,4n77,4n78,47ed,4n7a,47ef,4n7c,4n7d,4nc5,4nc6,4nc7,4ncj,4nck,4nco,4ncp,4ncy,4nd6,4nde,4ndm,47ky,47l6,4neb,4nec,4neg,4neh,47lx,4neu,4nev;6,0,-7,9c0,4ndc,4nds,4ne8;6,0,-5,6kn,6ko,6kp,1obb,1obc,1obd,1obr,1obs,1obt,1oc7,1oc8,1oc9,1ocn,1oco,1ocp,1od3,1od4,1od5,1odj,1odk,1odl,1odz,1oe0,1oe1,1oef,1oeg,1oeh,1oev,1oew,1oex,1ofb,1ofc,1ofd,1ofr,1ofs,1oft,6rq,6ru,1oie,1oii,1oiu,1oiy,1oja,1oje,1ojq,1ojt,1oju,1ok6,1ok7,1ok8,1ok9,1oka,1okm,1okn,1okq,1ol2,1ol6,1oli,1olm,1oly,1om2,1ome,1omi,1omu,1omv,1omy,6yt,6yz,1oph,1opn,1opx,1oq3,1oqd,1oqj,1oqt,1oqz,1or9,1ora,1orb,1orc,1ord,1ore,1orf,1orp,1oru,1orv,1os5,1osb,1osl,1osm,1osq,1osr,1ot1,1ot7,1oth,1otn,1otx,1ou3,75x,763,1owl,1owr,1ox1,1ox7,1oxh,1oxn,1oxx,1oy3,1oyd,1oye,1oyf,1oyg,1oyh,1oyi,1oyj,1oyt,1oyz,1oz9,1ozf,1ozp,1ozv,1p05,1p0b,1p0l,1p0r,1p11,1p17,7d1,7d7,1p3p,1p3v,1p45,1p4b,1p4l,1p4r,1p51,1p57,1p5h,1p5i,1p5j,1p5k,1p5l,1p5m,1p5n,1p5x,1p63,1p6d,1p6j,1p6t,1p6z,1p79,1p7f,1p7p,1p7v,1p85,1p8b,7k6,7ka,1pau,1pay,1pba,1pbe,1pbq,1pbu,1pc6,1pca,1pcm,1pcn,1pco,1pcp,1pcq,1pd2,1pd6,1pdi,1pdm,1pdy,1pdz,1pe2,1pee,1pei,1peu,1pey,1pfa,1pfe,7rb,7rc,7rd,1phz,1pi0,1pi1,1pif,1pig,1pih,1piv,1piw,1pix,1pjb,1pjc,1pjd,1pjr,1pjs,1pjt,1pk7,1pk8,1pk9,1pkn,1pko,1pkp,1pl3,1pl4,1pl5,1plj,1plk,1pll,1plz,1pm0,1pm1,1pmf,1pmg,1pmh;6,1,-5,1o93,1o94,1o95,1o9j,1o9k,1o9l,1o9z,1oa0,1oa1,1og6,1oga,1ogm,1ogq,1oh2,1oh3,1oh4,1oh5,1oh6,1on9,1onf,1onp,1onv,1oo5,1oo6,1oo7,1oo8,1oo9,1ooa,1oob,fn7c,1oud,1ouj,1out,1ouz,1ov9,1ova,1ovb,1ovc,1ovd,1ove,1ovf,83lj,dh4,cbax,3g48,1p1h,1p1n,1p1x,1p23,1p2d,1p2e,1p2f,1p2g,1p2h,1p2i,1p2j,in20,1p8m,1p8q,1p92,1p96,1p9i,1p9j,1p9k,1p9l,1p9m,1pfr,1pfs,1pft,1pg7,1pg8,1pg9,1pgn,1pgo,1pgp;6,a,-1,m7m,meq,mlu,msy,n02,n76,nea,nle,nsi,nzm,o6q,odu,oky,os2,oz6,p6a;7,0,1,6dg,5g0k,5g10,5g1g,5g1w,5g2c,5g2s,5g38,5g3o,5g44,5g4k,5g50,6kk,5g7o,5g84,5g8k,5g90,5g9g,5g9w,5gac,5gas,5gb8,5gbo,5gc4,6ro,5ges,5gf8,5gfo,5gg4,5ggk,5gh0,5ghg,5ghw,5gic,5gis,5gj8,6ys,5glw,5gmc,5gms,5gn8,5gno,5go4,5gok,5gp0,5gpg,5gpw,5gqc,75w,5gt0,5gtg,5gtw,5guc,5gus,5gv8,5gvo,5gw4,5gwk,5gx0,5gxg,7d0,5h04,5h0k,5h10,5h1g,5h1w,5h2c,5h2s,5h38,5h3o,5h44,5h4k,7k4,5h78,5h7o,5h84,5h8k,5h90,5h9g,5h9w,5hac,5has,5hb8,5hbo,7r8,5hec,5hes,5hf8,5hfo,5hg4,5hgk,5hh0,5hhg,5hhw,5hic,5his,7yc,5hlg,5hlw,5hmc,5hms,5hn8,5hno,5ho4,5hok,5hp0,5hpg,5hpw,85g,5hsk,5ht0,5htg,5htw,5huc,5hus,5hv8,5hvo,5hw4,5hwk,5hx0,8ck,5hzo,5i04,5i0k,5i10,5i1g,5i1w,5i2c,5i2s,5i38,5i3o,5i44,8jo,5i6s,5i78,5i7o,5i84,5i8k,5i90,5i9g,5i9w,5iac,5ias,5ib8,8qs,5idw,5iec,5ies,5if8,5ifo,5ig4,5igk,5ih0,5ihg,5ihw,5iic,8xw,5il0,5ilg,5ilw,5imc,5ims,5in8,5ino,5io4,5iok,5ip0,5ipg,950,5is4,5isk,5it0,5itg,5itw,5iuc,5ius,5iv8,5ivo,5iw4,5iwk,9c4,5iz8,5izo,5j04,5j0k,5j10,5j1g,5j1w,5j2c,5j2s,5j38,5j3o;7,1,1,5fyc,5fys,5fz8,5fzo,5g04,5g0k,5g10,5g1g,5g1w,5g2c,5g2s,5g38,5g3o,5g44,5g4k,5g50,5g5g,5g5w,5g6c,5g6s,5g78,5g7o,5g84,5g8k,5g90,5g9g,5g9w,5gac,5gas,5gb8,5gbo,5gc4,5gck,5gd0,5gdg,5gdw,5gec,5ges,5gf8,5gfo,5gg4,5ggk,5gh0,5ghg,5ghw,5gic,5gis,5gj8,5gjo,5gk4,5gkk,5gl0,5glg,5glw,5gmc,5gms,5gn8,5gno,5go4,5gok,5gp0,5gpg,5gpw,5gqc,5gqs,5gr8,5gro,5gs4,5gsk,5gt0,5gtg,5gtw,5guc,5gus,5gv8,5gvo,5gw4,5gwk,5gx0,5gxg,5gxw,5gyc,5gys,5gz8,5gzo,5h04,5h0k,5h10,5h1g,5h1w,5h2c,5h2s,5h38,5h3o,5h44,5h4k,5h50,5h5g,5h5w,5h6c,5h6s,5h78,5h7o,5h84,5h8k,5h90,5h9g,5h9w,5hac,5has,5hb8,5hbo,5hc4,5hck,5hd0,5hdg,5hdw,5hec,5hes,5hf8,5hfo,5hg4,5hgk,5hh0,5hhg,5hhw,5hic,5his,5hj8,5hjo,5hk4,5hkk,5hl0,5hlg,5hlw,5hmc,5hms,5hn8,5hno,5ho4,5hok,5hp0,5hpg,5hpw,5hqc,5hqs,5hr8,5hro,5hs4,5hsk,5ht0,5htg,5htw,5huc,5hus,5hv8,5hvo,5hw4,5hwk,5hx0,5hxg,5hxw,5hyc,5hys,5hz8,5hzo,5i04,5i0k,5i10,5i1g,5i1w,5i2c,5i2s,5i38,5i3o,5i44,5i4k,5i50,5i5g,5i5w,5i6c,5i6s,5i78,5i7o,5i84,5i8k,5i90,5i9g,5i9w,5iac,5ias,5ib8,5ibo,5ic4,5ick,5id0,5idg,5idw,5iec,5ies,5if8,5ifo,5ig4,5igk,5ih0,5ihg,5ihw,5iic,5iis,5ij8,5ijo,5ik4,5ikk,5il0,5ilg,5ilw,5imc,5ims,5in8,5ino,5io4,5iok,5ip0,5ipg,5ipw,5iqc,5iqs,5ir8,5iro,5is4,5isk,5it0,5itg,5itw,5iuc,5ius,5iv8,5ivo,5iw4,5iwk,5ix0,5ixg,5ixw,5iyc,5iys,5iz8,5izo,5j04,5j0k,5j10,5j1g,5j1w,5j2c,5j2s,5j38,5j3o;7,2,1,5fyc,5fys,5fz8,5fzo,5g04,5g0k,5g10,5g1g,5g5g,5g5w,5g6c,5g6s,5g78,5g7o,5g84,5g8k,5gck,5gd0,5gdg,5gdw,5gec,5ges,5gf8,5gfo,5gjo,5gk4,5gkk,5gl0,5glg,5glw,5gmc,5gms,5gqs,5gr8,5gro,5gs4,5gsk,5gt0,5gtg,5gtw,5gxw,5gyc,5gys,5gz8,5gzo,5h04,5h0k,5h10,5h50,5h5g,5h5w,5h6c,5h6s,5h78,5h7o,5h84,5hc4,5hck,5hd0,5hdg,5hdw,5hec,5hes,5hf8,5hj8,5hjo,5hk4,5hkk,5hl0,5hlg,5hlw,5hmc,5hqc,5hqs,5hr8,5hro,5hs4,5hsk,5ht0,5htg,5hxg,5hxw,5hyc,5hys,5hz8,5hzo,5i04,5i0k,5i4k,5i50,5i5g,5i5w,5i6c,5i6s,5i78,5i7o,5ibo,5ic4,5ick,5id0,5idg,5idw,5iec,5ies,5iis,5ij8,5ijo,5ik4,5ikk,5il0,5ilg,5ilw,5ipw,5iqc,5iqs,5ir8,5iro,5is4,5isk,5it0,5ix0,5ixg,5ixw,5iyc,5iys,5iz8,5izo,5j04;7,0,-9,6do,5cul,1o3y,5cun,4kf0,4kfg,4kfw,1uh9,1uha,1uhb,1uhq,1uhr,1ui7,1ob1,5d1q,1ob3,4kn0,1uod,1uoe,1uof,1uou,1uov,1upb,6rw,5d8t,1oi6,5d8v,4kt8,4kto,4ku4,1uvh,1uvi,1uvj,1uvy,1uvz,1uwf,5dfw,1op9,5dfy,1opb,4l0c,4l0s,4l18,1v2l,1v2m,1v2n,1v32,1v33,1v3j,765,1owe,5dn3,4l7h,4l7x,4l8d,1v9q,1v9r,1va7,7da,1p3j,4lem,4lf2,4lfi,1vgv,7ke,5e1b,4llq,4lm6,4lmm,1vnz,7rj,4lsv,4ltb,4ltr;7,1,-9,1umk,1uml,1umm,1umn,1umz,1un0,1un1,1un2,1un3,1unf,1ung,1unj,1unv,1unw,1uob,1uoc,1uor,1uos,1uov,1up7,1up8,1up9,1upa,1upb,1upo,1upp,1upq,1upr;7,0,-8,1o3k,5cu9,1o3m,5cub,1o3o,5cud,1o3q,5cuf,1o3s,5cuh,1o3u,5cuj,1o3w,5cul,1o3y,5cun,9npz,1ugw,1ugx,1ugy,1ugz,1uh0,1uh1,1uh2,1uh4,1uh5,1uh6,1uh7,1uh8,1uh9,1uha,1uhb,1uhc,1uhd,1uhe,1uhf,1uhg,6hzq,9nrr,1uhk,1uhl,1uhm,1uhn,1uho,1uhp,1uhq,1uhs,1uht,1uhu,1uhv,1uhw,1ui0,1ui1,1ui2,1ui3,1ui4,1ui5,1ui8,1ui9,1uia,1uib,1uic,1uig,1uih,1uii,1uij,1uik,1uir,1uis,9nt1,1uiw,1uix,1uj8,6i1i,9ntj,1ujc,1ujo,1ujs,1uk4,1uk8,5d1c,1oap,5d1e,1oar,5d1g,1oat,5d1i,1oav,5d1k,1oax,5d1m,1oaz,5d1o,1ob1,5d1q,1ob3,1umu,1una,6i5j,1unq,1uo0,1uo1,1uo2,1uo3,1uo4,6i6d,1uo6,1uo8,1uo9,1uoa,1uob,1uoc,1uod,1uoe,1uof,1uog,1uoh,1uoi,1uoj,1uok,1uom,1uoo,1uop,1uoq,1uor,1uos,1uot,1uou,1uow,1uox,1uoy,1uoz,1up0,1up2,6i7b,1up4,1up5,1up6,1up7,1up8,1up9,1upc,1upd,1upe,1upf,1upg,1upi,1upk,1upl,1upm,1upn,1upo,1upv,1upw,6i85,1upy,1uq0,1uq1,1uqc,1uqe,1uqg,1uqs,1uqu,6i93,1uqw,1ur8,1ura,1urc,1ohs,5d8h,1ohu,5d8j,1ohw,5d8l,1ohy,5d8n,1oi0,5d8p,1oi2,5d8r,1oi4,5d8t,1oi6,5d8v,9o4n,6id2,1uv4,1uv5,1uv6,1uv7,1uv8,1uvc,1uvd,1uve,1uvf,1uvg,1uvh,1uvi,1uvj,1uvk,1uvl,1uvm,1uvn,1uvo,1uvs,1uvt,1uvu,1uvv,1uvw,1uvx,1uvy,1uw0,1uw1,1uw2,1uw3,1uw4,9o6f,1uw8,1uw9,1uwa,1uwb,1uwc,1uwd,1uwg,1uwh,1uwi,1uwj,1uwk,9o6t,6ieu,1uwo,1uwp,1uwq,1uwr,1uws,1uwz,1ux0,1ux4,1ux5,1uxg,1uxk,1uxw,9o87,1uy0,1uyc,9o8l,6igm,1uyg,5dfk,1oox,5dfm,1ooz,5dfo,1op1,5dfq,1op3,5dfs,1op5,5dfu,1op7,5dfw,1op9,5dfy,1opb,1v28,1v29,1v2a,1v2b,1v2c,1v2d,1v2e,1v2f,1v2g,1v2h,1v2i,1v2j,1v2k,1v2l,1v2m,1v2n,1v2o,1v2p,1v2q,1v2r,1v2s,1v2t,1v2u,1v2v,1v2w,1v2x,1v2y,1v2z,1v30,1v31,1v32,1v34,1v35,1v36,1v37,1v38,1v39,1v3a,1v3b,1v3c,1v3d,1v3e,1v3f,1v3g,1v3h,1v3k,1v3l,1v3m,1v3n,1v3o,1v3p,1v3q,1v3r,1v3s,1v3t,1v3u,1v3v,1v3w,1v44,1v45,1v46,1v47,1v48,1v4l,1v4m,1v4n,1v51,1v52,1v53,1v5h,1v5i,1v5j,1ow0,5dmp,1ow2,5dmr,1ow4,5dmt,1ow6,5dmv,1ow8,5dmx,1owa,5dmz,1owc,5dn1,1owe,767,4l7j,4l7z,4l8f,1v9c,1v9d,1v9e,1v9f,1v9g,1v9h,1v9i,1v9j,1v9k,1v9l,1v9m,1v9n,1v9o,1v9p,1v9q,1v9s,1v9t,1v9u,1v9v,1v9w,1v9x,1v9y,1v9z,1va0,1va1,1va2,1va3,1va4,1va5,1va8,1va9,1vaa,1vab,1vac,1vad,1vae,1vaf,1vag,1vah,1vai,1vaj,1vak,1vap,1vaq,1var,1vas,1vat,1vau,1vav,1vaw,1vax,1vay,1vaz,1vb9,1vba,1vbb,5dts,1p35,5dtu,1p37,5dtw,1p39,5dty,1p3b,5du0,1p3d,5du2,1p3f,5du4,1p3h,7da,4lem,4lf2,4lfi,1vgg,1vgh,1vgi,1vgj,1vgk,1vgl,1vgm,1vgn,1vgo,1vgp,1vgq,1vgr,1vgs,1vgt,1vgw,1vgx,1vgy,1vgz,1vh0,1vh1,1vh2,1vh3,1vh4,1vh5,1vh6,1vh7,1vh8,1vh9,1vhd,1vhe,1vhf,1vhg,1vhh,1vhi,1vhj,1vhk,1vhl,1vhm,1vhn,1vhu,1vhv,1vhw,1vhx,1vhy,1vhz,1vi0,1vi1,1vi2,1pa8,5e0x,1paa,5e0z,1pac,5e11,1pae,5e13,1pag,5e15,1pai,5e17,1pak,5e19,7ke,4llq,4lm6,4lmm,1vnk,1vnl,1vnm,1vnn,1vno,1vnp,1vnq,1vnr,1vns,1vnt,1vnu,1vnv,1vnw,1vnx,1vo0,1vo1,1vo2,1vo3,1vo4,1vo5,1vo6,1vo7,1vo8,1vo9,1voa,1vob,1voc,1voh,1voi,1voj,1vok,1vol,1vom,1von,1voo,1vop,1voq,1vor,1voz,1vp0,1vp1,1vp2,1vp3,1vp4,1vp5,1vp6,5e80,1phd,5e82,1phf,5e84,1phh,5e86,1phj,5e88,1phl,5e8a,1phn,5e8c,7rh,4lst,4lt9,4ltp,1vuo,1vup,1vuq,1vur,1vus,1vut,1vuu,1vuv,1vuw,1vux,1vuy,1vuz,1vv0,1vv5,1vv6,1vv7,1vv8,1vv9,1vva,1vvb,1vvc,1vvd,1vve,1vvf,1vvn,1vvo,1vvp,1vvq,1vvr,1vvs,1vvt,1vvu,7y8,5ef5,1poi,5ef7,1pok,5ef9,1pom,5efb,1poo,5efd,1poq,5eff,7yk,4lzk,4lzw,4m00,4m0c,4m0g,4m0s,1w1t,1w1u,1w1v,1w1w,1w1x,1w1y,1w1z,1w20,1w21,1w22,1w23,1w2b,1w2c,1w2d,1w2e,1w2f,1w2g,1w2h,1w2i,85d,85e,1pvn,5emc,1pvp,5eme,1pvr,5emg,1pvt,85m,85n,4m6p,4m6q,4m6y,4m6z,4m75,4m76,4m7e,4m7f,4m7l,4m7m,4m7u,4m7v,1w8z,1w90,1w91,1w92,1w93,1w94,1w95,8cj,8ck,8cl,1q2u,8cn,8co,8cp,4mdv,4mdw,4mdx,4mdz,4me0,4me1,4meb,4mec,4med,4mef,4meg,4meh,4mer,4mes,4met,4meu,4mev,4mew,4mex;7,1,-8,1udg,9nnp,1udk,1udv,1udw,6hw6,9no7,1ue0,1ue1,1uea,1ueb,1ueh,1uei,1uep,1ueq,1uey,1uez,b5fk,1uf5,1uff,eb7w,1ufk,1ufl,1ufv,1ufw,1ug0,1ug1,1ugb,1ugc,1ugg,1ugh,1ugr,1ugs,1ugw,1ugx,1uh7,1uh8,1uhc,1uhd,1uhn,1uho,1uhs,1uht,1ui3,1ui4,1ui8,1uik,1uio,1uj0,1uj4,ma9,maa,mab,mac,mad,mae,maf,mag,mah,mai,maj,1ujg,6i1s,8fkx,cwrv,6i24,1ukk,6i2t,1ukm,1uko,1ukz,1ul0,1ul2,9nvb,1ul4,1ul5,1ule,1ulf,1uli,1ull,1ulm,1ult,1ulu,1uly,1um2,1um3,b5mo,1um9,1ume,1umj,ebf0,1uml,1umm,1umn,1umo,1ump,1umz,1un0,1un1,1un2,1un3,1un4,1un5,1unf,1ung,1unh,1unk,1unl,1unv,1unw,1uo0,1uo1,1uob,1uoc,1uog,1uoh,1uor,1uos,1uot,1uow,1uox,1up7,1up8,1up9,1upa,1upb,1upc,1upo,1upp,1upq,1upr,1ups,1uq4,1uq8,mhd,mhe,mhf,mhg,mhh,mhi,mhj,mhk,mhl,mhm,mhn,1uqk,6i8w,8fs1,cwyz,6i98,1uro,1urs,1us3,1us4,9o2f,1us8,1us9,1usi,1usj,1usp,1usq,1usx,1usy,1ut6,1ut7,b5ts,1utd,1utn,ebm4,1uts,1utt,1uu3,1uu4,1uu8,1uu9,1uuj,1uuk,1uuo,1uup,1uuz,1uv0,1uv4,1uv5,1uvf,1uvg,1uvk,1uvl,1uvv,1uvw,1uw0,1uw1,1uwb,1uwc,1uwg,1uws,1uww,1ux8,1uxc,moh,moi,moj,mok,mol,mom,mon,moo,mop,moq,mor,1uxo,6ig0,8fz5,cx63,6igc,1uyt,1uyu,1uyv,1uz7,1uz8,1uz9,1uza,1uzb,1uzc,1uzd,1uzm,1uzn,1uzt,1uzu,1v01,1v02,1v0a,1v0b,b60w,1v0h,1v0r,ebt8,1v0w,1v0x,1v17,1v18,1v1c,1v1d,1v1n,1v1o,1v1s,1v1t,1v23,1v24,1v28,1v29,1v2j,1v2k,1v2o,1v2p,1v2z,1v30,1v34,1v35,1v3f,1v3g,1v3k,1v3w,1v40,1v4c,1v4g,mvl,mvm,mvn,mvo,mvp,mvq,mvr,mvs,mvt,mvu,mvv,1v4s,6in4,8g69,cxd7,6ing,1v6c,1v6d,1v6e,1v6f,1v6g,1v6q,1v6r,1v6s,1v6t,1v6u,1v6v,1v6w,1v6x,1v6y,1v75,1v76,1v7e,1v7f,b680,1v7l,1v7v,ec0c,1v80,1v81,1v8b,1v8c,1v8g,1v8h,1v8r,1v8s,1v8w,1v8x,1v97,1v98,1v9c,1v9d,1v9n,1v9o,1v9s,1v9t,1va3,1va4,1va8,1va9,1vaj,1vak,1vao,1vb0,1vb4,1vbg,1vbk,n2p,n2q,n2r,n2s,n2t,n2u,n2v,n2w,n2x,n2y,n2z,1vbw,6iu8,8gdd,cxkb,6iuk,1vdv,1vdw,1vdx,1vdy,1vdz,1ve0,1ve1,1ve9,1vea,1veb,1vec,1ved,1vee,1vef,1veg,1veh,1vei,1vej,b6f4,1vep,1vez,ec7g,1vf4,1vf5,1vff,1vfg,1vfk,1vfl,1vfv,1vfw,1vg0,1vg1,1vgb,1vgc,1vgg,1vgh,1vgr,1vgs,1vgw,1vgx,1vh7,1vh8,1vhc,1vhd,1vhn,1vho,1vhs,1vi4,1vi8,1vik,1vio,n9t,n9u,n9v,n9w,n9x,n9y,n9z,na0,na1,na2,na3,1vj0,6j1c,8gkh,cxrf,6j1o,1vle,1vlf,1vlg,1vlh,1vli,1vlj,1vlk,1vll,1vlm,9ow0,9ow1,1vlu,1vlv,1vlw,1vlx,1vly,1vlz,1vm0,1vm1,1vm2,9owb,9owc,1vm8,1vm9,1vma,1vmb,1vmc,1vmd,1vme,1vmf,1vmg,1vmh,1vmi,1vmj,1vmk,1vmo,1vmp,1vmq,1vmr,1vms,1vmt,1vmu,1vmv,1vmw,1vmx,1vmy,1vmz,1vn0,1vn4,1vn5,1vn6,1vn7,1vn8,1vn9,1vna,1vnb,1vnc,1vnd,1vne,1vnf,1vng,1vnk,1vnl,1vnm,1vnn,1vno,1vnp,1vnq,1vnr,1vns,1vnt,1vnu,1vnv,1vnw,1vo0,1vo1,1vo2,1vo3,1vo4,1vo5,1vo6,1vo7,1vo8,1vo9,1voa,1vob,1voc,1vog,1voh,1voi,1voj,1vok,1vol,1vom,1von,1voo,1vop,1voq,1vor,1vos,1vow,1vp7,1vp8,1vpc,1vpn,1vpo,1vps,ngx,ngy,ngz,nh0,nh1,nh2,nh3,nh4,nh5,nh6,1vq3,1vq4,6j8g,6j8h,j9ia,j9ib,j9ic,j9id,j9ie,j9if,j9ig,j9ih,j9ii,6j8r,6j8s,9p35,keo2,keo3,keo4,keo5,keo6,keo7,keo8,keo9,keoa,9p3f,1vtd,1vte,1vtf,1vtg,1vth,1vti,1vtj,1vtk,1vtl,1vtm,1vtn,1vtt,1vtu,1vtv,1vtw,1vtx,1vty,1vtz,1vu0,1vu1,1vu2,1vu3,1vu9,1vua,1vub,1vuc,1vud,1vue,1vuf,1vug,1vuh,1vui,1vuj,1vup,1vuq,1vur,1vus,1vut,1vuu,1vuv,1vuw,1vux,1vuy,1vuz,1vv5,1vv6,1vv7,1vv8,1vv9,1vva,1vvb,1vvc,1vvd,1vve,1vvf,1vvl,1vvm,1vvn,1vvo,1vvp,1vvq,1vvr,1vvs,1vvt,1vvu,1vvv,1vw1,1vw2,1vw3,1vw4,1vw5,1vw6,1vw7,1vw8,1vw9,1vwa,1vwb,1vwh,1vwi,1vwj,1vwk,1vwl,1vwm,1vwn,1vwo,1vwp,1vwq,1vwr,1vwx,1vwy,1vwz,1vx0,1vx1,1vx2,1vx3,1vx4,1vx5,1vx6,1vx7,6jfl,6jfm,6jfn,6jfo,6jfp,6jfq,6jfr,6jfs,6jft,6jfu,6jfv;7,2,-8,4kd2,4kdg,4kdh,4kdj,4kdk,4kdv,4ke1,4kea,4kei,44lu,4key,4kf6,4kfe,4kfn,4kft,4kg4,4kg5,4kg6,4kg7,4kg8,4kgl,44nq,4kgn,4kk5,4kk6,4kk7,4kkk,4kko,4kkz,4kl5,4kle,4klm,4klu,44t6,4kma,4kmi,4kmr,4kmx,4kn8,4kn9,4kna,4knb,4knc,4knp,4knq,4knr,4kr9,4kra,4kro,4krr,4krs,4ks3,4ks9,4ksi,44zt,44zu,4ksy,4kt6,450i,4ktm,4ktv,4ku1,451g,451h,4kue,4kuf,4kug,4kut,4kuu,4kuv,4kyt,4kyu,4kyv,4kz7,4kz8,4kzc,4kzd,456q,4kzu,4576,4l0a,4l0i,457u,4l0z,4l10,4l14,4l15,4l1h,4l1i,4l1j,4l6c,4l6d,4l6e,4l6f,4l6g,4l6q,4l6r,4l6t,4l6x,4l6y,4l76,4l7e,45eq,4l7u,4l83,4l84,4l85,4l86,4l87,4l88,4l89,45kz,4ldw,45l1,4ldy,45l3,4le0,4le1,4leb,4lec,4led,4lee,4lef,4leg,4leh,4ler,45lw,4let,45ly,45lz,4lew,45m1;7,0,-7,6dc,4keo,4kf4,4kfk,5d1c,4kmo,6rk,4ksw,4ktc,4kts,6yo,4l00,4l0g,4l0w;7,1,-7,1um8,1umo,1ump,1un4,1un5,1unk,1unl,1uo0,1uo1,1uog,1uoh,1uow,1uox,1upc;7,1,-3,83e,8a2,8ai,8ga,8gq,8h6,ihve,8my,8ne,8nu,ii22,8tm,8u2,8ui,ii8q,90a,90q,916,iife,97e,97u,iim2,9ei,iisq;7,2,-3,756,75m,75v,404,405,406,407,408,409,40a,fdxv,7ca,7cq,7cz,igqy,7df,fe5f,7iy,7je,igxm,7k3,7kj,7kz,fecz,7pm,7q2,ih4a,7s3,7sj,fekj,7wq,ihay,7zn,803,fes3,ihhm,877,87n,fezn,8er,8f7,ff77,8mb,8mr,ffer,8tv,8ub,ffmb,91f,91v,fftv,98z,99f,fg1f,9gj,9gz;7,3,-3,fg1v;7,a,-1,m7m,meq,mlu,msy,n02,n76,nea,nle,nsi,nzm,o6q,odu,oky,os2,oz6,p6a;8,0,0,202m,202n,209q,209r,20gu,20gv,20ny,20nz;8,0,1,6dg,5g0k,5g10,5g1g,5g1w,5g2c,5g2s,5g38,5g3o,5g44,5g4k,5g50,6kk,5g7o,5g84,5g8k,5g90,5g9g,5g9w,5gac,5gas,5gb8,5gbo,5gc4,6ro,5ges,5gf8,5gfo,5gg4,5ggk,5gh0,5ghg,5ghw,5gic,5gis,5gj8,6ys,5glw,5gmc,5gms,5gn8,5gno,5go4,5gok,5gp0,5gpg,5gpw,5gqc,75w,5gt0,5gtg,5gtw,5guc,5gus,5gv8,5gvo,5gw4,5gwk,5gx0,5gxg,7d0,5h04,5h0k,5h10,5h1g,5h1w,5h2c,5h2s,5h38,5h3o,5h44,5h4k,7k4,5h78,5h7o,5h84,5h8k,5h90,5h9g,5h9w,5hac,5has,5hb8,5hbo,7r8,5hec,5hes,5hf8,5hfo,5hg4,5hgk,5hh0,5hhg,5hhw,5hic,5his,2028,2029,202a,202b,202c,209c,209d,209e,209f,209g,20gg,20gh,20gi,20gj,20gk,20nk,20nl,20nm,20nn,20no;8,1,1,5fyc,5fys,5fz8,5fzo,5g04,5g0k,5g10,5g1g,5g1w,5g2c,5g2s,5g38,5g3o,5g44,5g4k,5g50,5g5g,5g5w,5g6c,5g6s,5g78,5g7o,5g84,5g8k,5g90,5g9g,5g9w,5gac,5gas,5gb8,5gbo,5gc4,5gck,5gd0,5gdg,5gdw,5gec,5ges,5gf8,5gfo,5gg4,5ggk,5gh0,5ghg,5ghw,5gic,5gis,5gj8,5gjo,5gk4,5gkk,5gl0,5glg,5glw,5gmc,5gms,5gn8,5gno,5go4,5gok,5gp0,5gpg,5gpw,5gqc,5gqs,5gr8,5gro,5gs4,5gsk,5gt0,5gtg,5gtw,5guc,5gus,5gv8,5gvo,5gw4,5gwk,5gx0,5gxg,5gxw,5gyc,5gys,5gz8,5gzo,5h04,5h0k,5h10,5h1g,5h1w,5h2c,5h2s,5h38,5h3o,5h44,5h4k,5h50,5h5g,5h5w,5h6c,5h6s,5h78,5h7o,5h84,5h8k,5h90,5h9g,5h9w,5hac,5has,5hb8,5hbo,5hc4,5hck,5hd0,5hdg,5hdw,5hec,5hes,5hf8,5hfo,5hg4,5hgk,5hh0,5hhg,5hhw,5hic,5his;8,2,1,5fyc,5fys,5fz8,5fzo,5g04,5g0k,5g10,5g1g,5g5g,5g5w,5g6c,5g6s,5g78,5g7o,5g84,5g8k,5gck,5gd0,5gdg,5gdw,5gec,5ges,5gf8,5gfo,5gjo,5gk4,5gkk,5gl0,5glg,5glw,5gmc,5gms,5gqs,5gr8,5gro,5gs4,5gsk,5gt0,5gtg,5gtw,5gxw,5gyc,5gys,5gz8,5gzo,5h04,5h0k,5h10,5h50,5h5g,5h5w,5h6c,5h6s,5h78,5h7o,5h84,5hc4,5hck,5hd0,5hdg,5hdw,5hec,5hes,5hf8;8,1,-3,3a2,3h6,3oa,3ve,42i,49m,4gq,4nu,4uy,522,596,5ga,5ne,5ui,61m,68q;8,2,-3,6hv,6ib;8,3,-3,6bn,fd3n,6ir,6j7,fdb7,6pv,6qb,6qr,fdir,6xv,6yb,fdqb,75f,75v,fdxv,7cz,7df,fe5f,7kj,7kz,fecz,7rn,7s3,7sj,fekj,7z7,7zn,803,fes3,877,87n,fezn,8er,ficj,ff77,8lv,8mb,fik3,ffer,8tv,firn,ffmb,fiz7,fftv,98z,fj6r,fg1f,9gj,fjeb;8,4,-3,fg1v;8,a,-1,m7m,meq,mlu,msy,n02,n76,nea,nle,nsi,nzm,o6q,odu,oky,os2,oz6,p6a;9,0,0,1xpa,1xpb,1xwe,1xwf,1y3i,1y3j,1yam,1yan,1yhq,1yhr,1you,1yov,1yvy,1yvz;9,0,1,1xow,1xox,1xoy,1xoz,1xp0,1xw0,1xw1,1xw2,1xw3,1xw4,1y34,1y35,1y36,1y37,1y38,1ya8,1ya9,1yaa,1yab,1yac,1yhc,1yhd,1yhe,1yhf,1yhg,1yog,1yoh,1yoi,1yoj,1yok,1yvk,1yvl,1yvm,1yvn,1yvo;9,0,-3,8vu,92i,92y,99m,9a2,9fu,9ga,9gq,im0q;9,1,-3,3a2,3h6,3oa,70q,3ve,77u,42i,7ei,7ey,ijyy,7l6,7lm,ik5m,7ru,7sa,ikca,7yi,7yy,ikiy,856,85m,ikpm,8bu,8ca,ikwa,8ii,8iy,il2y,8p6,8pm,il9m,8wa,ilga,ilmy;9,3,-3,6ib;9,4,-3,fg8z,fd3n,6ir,fggj,fdb7,6qb,fgo3,fdir,6xf,6xv,fgvn,fdqb,75f,fh37,fdxv,7cj,7cz,fhar,fe5f,7kj,fhib,fecz,7s3,fhpv,fekj,7zn,fhxf,fes3,877,fi4z,fezn,ff6r,ff77,h6lf,ffeb,ffer,h6sz,fflv,ffmb,h70j,fftf,fftv,e1g3,fg0z,fg1f,fg8j;9,5,-3,fg1v;9,a,-1,m7m,meq,mlu,msy,n02,n76,nea,nle,nsi,nzm,o6q,odu,oky,os2,oz6,p6a;a,5,-6,7gf,7gu,7gv,7h9,7ha,c8gv,7ho,7hp,c8ha,7i3,7i4,c8hp;a,6,-6,41v,41w,7bd,7be,7bf,c8b0,7bt,7bu,c8bf,7c8,7c9,c8bu,7cn,7co,c8c9,7d2,7d3,c8co,7dh,7di,c8d3,7dw,7dx,c8di,7eb,7ec,c8dx,7er,c8ec,fe6r,7lv,7mb,feeb,7tf,7tv,felv,80z,81f,fetf,88j,88z,ff0z,8g3,8gj,ff8j,8nn,8o3,ffg3,8v7,8vn,92r,99v,9gz;a,7,-6,ffgj,8w3,ffo3,937,93n,ffvn,9ar,9b7,fg37;a,5,-5,7dv,7dw,7dx,7dy,7dz,7e0,7e1,7e2,7e3,7e4,7e5,7e6,7e7,7eb,7ec,c8dx,7ep,7eq,7er,c8ec,7f5,7f6,c8er,7fk,7fl,c8f6,7g0,c8fl,c8g0;a,5,-4,7ds,7dt,7du,7dv,7dw,7dx,7dy,7dz,488,489,48a,48b,48c,48d,48e,48f;a,0,-3,6h6,6hm,ij1m,6nu,6oa,ij8a,6u2,6ui,6uy,ijey,716,71m,ijlm,77e,77u,78a,ijsa,7e2,7ei,7ey,ijyy,7ka,7kq,7l6,7lm,ik5m,7re,7ru,7sa,ikca,7yi,7yy,ikiy,85m,ikpm;a,4,-3,h7n7;a,5,-3,fd37,fd3n,fdar,fdb7,k45v,fdib,fdir,ijhf,fdpv,fdqb,k4kz,fdxf,fdxv,ijwj,fe4z,480,481,482,fe5f,7kj,4f4,4f5,4f6,4f7,4m9,4ma,4mb;a,0,-1,1e9,1ep,1f5,1m9,nrm,ns2,nsi,nsy,nte,ntu,nua,nuq,nv6,nvm,nw2;a,1,-1,npe,npu,nqa,nqq,nr6,nrm,ns2,nsi,nsy,nte,ntu,nua,nuq,nv6,nvm,nw2;a,2,-1,npe,npu,nqa,nqq,nr6,nrm,ns2,nsi,nsy,nte,ntu,nua,nuq,nv6,nvm,nw2;a,3,-1,npe,npu,nqa,nqq,nr6,nrm,ns2,nsi,nsy,nte,ntu,nua,nuq,nv6,nvm,nw2;a,4,-1,npe,npu,nqa,nqq,nr6,nrm,ns2,nsi,nsy,nte,ntu,nua,nuq,nv6,nvm,nw2;a,5,-1,npe,npu,nqa,nqq,nr6,nrm,ns2,nsi,nsy,nte,ntu,nua,nuq,nv6,nvm,nw2;a,6,-1,npe,npu,nqa,nqq,nr6,nrm,ns2,nsi,nsy,nte,ntu,nua,nuq,nv6,nvm,nw2;a,7,-1,npe,npu,nqa,nqq,nr6,nrm,ns2,nsi,nsy,nte,ntu,nua,nuq,nv6,nvm,nw2;a,8,-1,npe,npu,nqa,nqq,nr6,nrm,ns2,nsi,nsy,nte,ntu,nua,nuq,nv6,nvm,nw2;a,9,-1,npe,npu,nqa,nqq,nr6,nrm,ns2,nsi,nsy,nte,ntu,nua,nuq,nv6,nvm,nw2;a,a,-1,m7m,meq,mlu,msy,n02,n76,nea,nle,npe,npu,nqa,nqq,nr6,nrm,ns2,nsi;b,d,0,98w,99c,99d,7ze8,99t,99u;b,e,0,7z7l,936,937,7z82,93n,93o,7z8j,944,945,7z90,94l,94m,7z9h,952,953,7z9y,95j,95k,7zaf,960,961,7zaw,96h,96i,7zbd,96y,96z,7zbu,97f,97g,7zcb,97w,97x,7zcs,98d,98e,7zd9,98u,98v,7zdq,99b,7ze7;b,e,1,98w,99c,99d,99e,7ze8,99t,99u,99v;b,f,1,7z7l,936,937,7z82,93n,93o,7z8j,944,945,946,7z90,94l,94m,7z9h,952,953,7z9y,95j,95k,7zaf,608,961,96h,96i,7zbd,96y,96z,7zbu,97f,97g,97h,7zcb,97w,97x,97y,7zcs,98d,98e,7zd9,98u,98v,7zdq,99b,7ze7;b,f,2,5wg,5wh,5wi,98w,63k,63l,63m,6ao,6ap,6aq;b,7,-6,6cj,6cz,fd4z,6k3,6kj,fdcj,6rn,6s3,fdk3,6z7,6zn,fdrn,76b,76r,777,fdz7,7er,fe6r,7mb,feeb,7tv,felv,80z,81f,fetf,88z,ff0z,8gj,ff8j,8o3,ffg3,8vn;b,8,-6,ffgj,8w3,ffo3,93n,93o,ffvn,7z8k,7z90,94l,7z9h,952,7z9y,95j,7zaf,960,7zaw,96h,7zbd,96y,7zbu,97f,7zcb,97w,7zcs,98d,98e,7zd9,98u,98v,7zdq,99b,7ze7;b,8,-5,dyao,7ze8,dyb5;b,9,-5,7z7l,dy4i,7z82,dy4z,7z8j,dy5g,7z90,dy5x,7z9h,dy6e,7z9y,dy6v,7zaf,dy7c,7zaw,ca61,7zbd,dy8a,7zbu,dy8r,7zcb,dy98,7zcs,ca7x,7zd9,dya6,7zdq,dyan,7ze7;b,9,-4,dyao,7ze8,dyb5;b,a,-4,7z7l,dy4i,7z82,dy4z,7z8j,dy5g,7z90,ca45,7z9h,ffwm,7z9y,h74n,7zaf,dy7c,7zaw,dy7t,7zbd,dy8a,7zbu,dy8r,7zcb,dy98,7zcs,dy9p,7zd9,dya6,7zdq,dyan,7ze7;b,a,-3,ca8w,7ze8,dyb5;b,b,-3,7z7l,dy4i,7z82,h72r,7z8j,dy5g,7z90,dy5x,7z9h,dy6e,7z9y,dy6v,7zaf,dy7c,7zaw,h75l,dy7u,7zbd,ffyi,7zbu,dy8r,dy8s,7zcb,ca7g,7zcs,ca7x,7zd9,dya6,7zdq,dyan,7ze7;b,b,-2,dyao,7ze8,dyb5,dyb6,h78z;b,c,-2,7z7l,7z7m,ffur,7z82,7z83,7z8j,dy5g,7z90,dy5x,7z9h,dy6e,7z9y,dy6v,7zaf,ca5k,7zaw,dy7t,7zbd,dy8a,7zbu,ca6z,7zcb,ca7g,7zcs,98d,98e,7zd9,98u,98v,7zdq,99b,7ze7;b,c,-1,98w,99c,99d,7ze8,99t,99u;b,d,-1,7z7l,936,937,7z82,93n,93o,7z8j,944,945,7z90,94l,94m,7z9h,952,953,7z9y,95j,95k,7zaf,960,961,7zaw,96h,96i,7zbd,96y,96z,7zbu,97f,97g,7zcb,97w,97x,7zcs,98d,98e,7zd9,98u,98v,7zdq,99b,7ze7;e,0,-c,46df,46dv,46eb,46er,46f7,46fn,46g3,46gj,46gz,46hf,46hv,46ib;e,1,-c,46bn,46c3,46cj,46cz,46df,46dv,46eb,46er,46f7,46fn,46g3,46gj,46gz,46hf,46hv,46ib;e,2,-c,46bn,46c3,46cj,46cz,46df,46dv,46eb,46er,46f7,46fn,46g3,46gj,46gz,46hf,46hv,46ib;e,3,-c,46bn,46c3,46cj,46cz,46df,46dv,46eb,46er,46f7,46fn,46g3,46gj,46gz,46hf,46hv,46ib;e,4,-c,46bn,46c3,46cj,46cz,46df,46dv,46eb,46er,46f7,46fn,46g3,46gj,46gz,46hf,46hv,46ib;e,5,-c,46bn,46c3,46cj,46cz,46df,46dv,46eb,46er,46f7,46fn,46g3,46gj,46gz,46hf,46hv,46ib;e,6,-c,46bn,46c3,46cj,46cz,46df,46dv,46eb,46er,46f7,46fn,46g3,46gj,46gz,46hf,46hv,46ib;e,7,-c,46bn,46c3,46cj,46cz,46df,46dv,46eb,46er,46f7,46fn,46g3,46gj,46gz,46hf,46hv,46ib;e,8,-c,eer,46bn,46c3,46cj,46cz,46df,46dv,46eb,46er,46f7,46fn,46g3,46gj,46gz,46hf,elf,elu,elv,elw,esz;e,9,-c,e8j,37k3,efm,efn,efo,eg3,46cz,46df,46dv,46eb,46er,46f7,46fn,46g3,46gj,46gz,46hf,46hv,46ib,emr;e,a,-c,46bn,46c3,46cj,46cz,46df,46dv,46eb,46er,46f7,46fn,46g3,46gj,46gz,46hf,46hv,46ib;e,b,-c,46bn,46c3,46cj,46cz,46df,46dv,46eb,46er,46f7,46fn,46g3,46gj,46gz,46hf,46hv,46ib;e,c,-c,46bn,46c3,46cj,46cz,46df,46dv,46eb,46er,46f7,46fn,46g3,46gj,46gz,46hf,46hv,46ib;e,d,-c,46bn,46c3,46cj,46cz,46df,46dv,46eb,46er,46f7,46fn,46g3,46gj,46gz,46hf,46hv,46ib;e,e,-c,46bn,46c3,46cj,46cz,46df,46dv,46eb,46er,46f7,46fn,46g3,46gj,46gz,46hf,46hv,46ib;e,f,-c,46bn,46c3,46cj,46cz,46df,46dv,46eb,46er,46f7,46fn,46g3,46gj,46gz,46hf,46hv;-8,0,-1,oy8,oy9,oya,oyb,oyc,oyo,oyp,oyq,oyr,oys,oz4,oz5,oz6,oz7,oz8,ozk,ozl,ozm,ozn,ozo,p00,p01,p02,p03,p04,fnl,fnm,fnn,p5c,p5g,p5s,p5w,p68,p6c,p6o,p6s,p74,p75,p76,p77,p78;-8,a,-1,p68,p69,p6a,p6b,p6c;-7,0,-2,ms9,msp,mt5,mtl,mu1,muh,mux,mvd,mvt,mw9,mwp;-7,1,-2,mq1,mqh,mqx,mrd,mrt,ms9,msp,mt5,mtl,mu1,muh,mux,mvd,mvt,mw9,mwp;-7,2,-2,mq1,mqh,mqx,mrd,mrt,ms9,msp,mt5,mtl,mu1,muh,mux,mvd,mvt,mw9,mwp;-7,3,-2,mq1,mqh,mqx,mrd,mrt,ms9,msp,mt5,mtl,mu1,muh,mux,mvd,mvt,mw9,mwp,3o5l;-7,4,-2,mq1,mqh,mqx,mrd,mrt,ms9,msp,mt5,mtl,mu1,muh,mux,mvd,mvt,mw9,mwp;-7,5,-2,mq1;-7,0,-1,cnm,co2,coi,cox,coy,coz,m6o,m6s,m74,m78,m7k,m7o,m80,m84,m8g,m8h,m8i,m8j,m8k,cup,mc2,cur,cv5,mci,cv7,cvl,mcy,cvn,cw1,mde,cw3,mds,mdu,mdw,me8,mea,mec,meo,meq,mes,mf4,mf6,mf8,mfk,mfl,mfm,mfn,mfo,mg2,mgi,mgy,mhe,mhu,mia,d1t,eq,d1v,d29,f6,d2b,d2p,fm,d2r,d35,g2,d37,mkw,ml0,mlc,mlg,mls,mlw,mm8,mmc,mmo,mmp,mmq,mmr,mms,d8x,d8y,d9d,ma,d9f,d9t,mq,d9v,da9,n6,dab,ms0,ms4,msg,msk,msw,mt0,mtc,mtd,mte,mtf,mtg,mts,mtt,mtu,mtv,mtw,dgh,dgi,dgx,tu,dgz,dhd,ua,dhf,mz4,mz8,mzk,mzo,n00,n04,n0g,n0h,n0i,n0j,n0k,iq34,iq35,iq36,iq37,iq38,do2,doh,11e,doj,n68,n6c,n6o,n6s,n74,n78,iq9s,iq9t,iq9u,iq9v,iq9w,dvm,ndc,ndd,ndf,ndg,nds,ndt,ndv,ndw,iqgg,iqgh,iqgi,iqgj,iqgk;-7,1,-1,mbm,mc2,mci,mcy,mde,mdu,mea,meq,mf6,mfm,mg2,mgi,mgy,mhe,mhu,mia;-7,2,-1,mbm,mc2,mci,mcy,mde,mdu,mea,meq,mf6,mfm,mg2,mgi,mgy,mhe,mhu,mia;-7,3,-1,mbm,mc2,mci,mcy,mde,mdu,mea,meq,mf6,mfm,mg2,mgi,mgy,mhe,mhu,mia;-7,4,-1,mbm,mc2,mci,mcy,mde,mdu,mea,meq,mf6,mfm,mg2,mgi,mgy,mhe,mhu,mia;-7,5,-1,mbm,mc2,mci,mcy,mde,mdu,mea,meq,mf6,mfm,mg2,mgi,mgy,mhe,mhu,mia;-7,6,-1,mbm,mc2,mci,mcy,mde,mdu,mea,meq,mf6,mfm,mg2,mgi,mgy,mhe,mhu,mia;-7,7,-1,mbm,mc2,mci,mcy,mde,mdu,mea,meq,mf6,mfm,mg2,mgi,mgy,mhe,mhu,mia;-7,8,-1,mbm,mc2,mci,mcy,mde,mdu,mea,meq,mf6,mfm,mg2,mgi,mgy,mhe,mhu,mia;-7,9,-1,mbm,mc2,mci,mcy,mde,mdu,mea,meq,mf6,mfm,mg2,mgi,mgy,mhe,mhu,mia;-7,a,-1,m7k,m7l,m7m,m7n,m7o,mbm,mc2,mci,mcy,mde,mdu,mea,meo,mep,meq,mer,mes,mls,mlt,mlu,mlv,mlw,msw,msx,msy,msz,mt0,n02,n76,nea,nle,nsi,nzm,o6q,odu,oky,os2,oz6,p6a;-6,a,-1,m7m,meq,mlu,msy,n02,n76,nea,nle,nsi,nzm,o6q,odu,oky,os2,oz6,p6a;-5,a,-1,m7m,meq,mlu,msy,n02,n76,nea,nle,nsi,nzm,o6q,odu,oky,os2,oz6,p6a;-4,0,-5,7r7,7r8,7r9,4lsj,4lsk,4lsl,7yb,7yc,7yd,7ye,4lzn,49ck,466t,4lzq,85f,85g,85h,85i,85j,4m6r,46dw,49jp,46dy,4m6v,8ck,8cl,8cm,8cn,8co,4mdw,46l1,49qu,46l3,4me0,8jp,8jq,8jr,8js,8jt,4ml1,46s6,49xz,46s8,4ml5,8qu,8qv,8qw,8qx,8qy,4ms6,46zb,4a54,46zd,4msa,8xz,8y0,8y1,8y2,8y3,8y7,4mzb,476g,4ac9,476i,4mzf,4mzj,954,955,956,957,958,95a,95b,4n6g,47dl,4aje,47dn,4n6k,4n6m,4ajj,9c9,9ca,9cb,9cc,9cd,9ce,9cf,4ndl,47kq,4aqj,47ks,4ndp,4aqm,4ndr;-4,0,-4,8xs,4mz4,94w,4n68;-4,a,-1,m7m,meq,mlu,msy,n02,n76,nea,nle,nsi,nzm,o6q,odu,oky,os2,oz6,p6a;-3,0,-m,5kj,2f7;-3,0,-7,27x,8jz,4mlb,8r2,8r3,4mse,46zj,8y5,8y6,8y7,4mzh,476m,4acf,959,95a,95b,4n6l,47dq,4ajj,9cd,9ce,9cf,4ndp,47ku,47kv;-3,0,-6,85l,85m,85n,4m6x,4m6y,4m6z,8co,8cp,8cq,8cr,8cs,8ct,4me0,46l5,46l6,49qz,4me4,4me5,8jk,8jl,8jm,8jn,8jo,8js,46rt,8ju,8jv,8jw,8jx,8jy,8jz,4mkw,4mkx,4mky,4mkz,4ml0,4ml4,46s9,46sa,46sb,46sc,49y5,4mla,4mlb,8qo,8qp,8qq,8qr,8qs,8qt,8qv,8qw,8qx,8qy,8qz,8r0,8r1,8r2,8r3,46z4,46z5,46z6,46z7,46z8,4ms5,4ms7,46zc,46zd,46ze,4a57,4a58,46zh,46zi,46zj,8xs,8xt,8xu,8xv,8xw,8xx,8xz,8y0,8y1,8y2,8y3,8y4,8y5,8y6,8y7,4ac0,4769,476a,4mz7,4mz8,4mz9,4mzb,4ac8,4ac9,476i,4acb,476k,476l,476m,476n,94w,94x,94y,94z,954,955,956,957,958,959,95a,95b,47dc,47dd,4n6a,4n6b,4n6g,4n6h,47dm,47dn,47do,47dp,47dq,47dr,9c0,9c1,9c2,9c3,9ca,9cb,9cc,9cd,9ce,9cf,47kg,47kh,4nde,4ndf,4ndm,47kr,47ks,47kt,47ku,47kv;-3,0,-5,6dm,6dn,6do,6dp,6dq,6dr,4key,44m3,47rw,4kf1,47ry,4kf3,6kr,6ks,6kt,6ku,4km3,4km4,47z1,4km6,6ru,6rv,6rw,6rx,6ry,6rz,4kt6,4863,4864,4kt9,450e,4ktb,6yx,6yy,6yz,6z0,6z2,6z3,4l09,48d6,4l0b,4l0c,4l0e,457j,761,762,767,4l7d,4l7e,4l7j,8jk,8jl,8jq,8jr,8js,8jt,8ju,8jv,8jw,8jx,8jy,8jz,4mkw,4mkx,4ml2,4ml3,4ml4,4ml5,4ml6,4ml7,4ml8,4ml9,4mla,4mlb,8qo,8qp,8qq,8qt,8qu,8qv,8qw,8qx,8qy,8qz,8r0,8r1,8r2,8r3,4a4w,4a4x,4ms2,4ms5,46za,46zb,46zc,46zd,46ze,46zf,46zg,46zh,46zi,46zj,2lu,8xs,8xt,8xu,8xv,8xx,8xy,8xz,8y0,8y1,8y2,8y3,8y4,8y5,8y6,8y7,4768,4ac1,4ac2,4mz7,4mz9,476e,4ac7,4ac8,4ac9,4aca,4acb,4acc,4acd,4ace,4acf,2sy,2sz,94w,94x,94y,94z,951,952,953,954,955,956,957,958,959,95a,95b,47dc,47dd,4aj6,4n6b,4n6d,47di,4ajb,4ajc,4ajd,4n6i,4n6j,4n6k,4n6l,4n6m,4n6n,9c0,9c1,9c2,9c3,9c5,9c6,9c7,9c8,9c9,47kg,47kh,4aqa,4ndf,4ndh,47km,47kn,4aqg,4ndl;-3,0,-4,6yo,4l00,75s,75t,75u,45e8,4l75,4l76,7cw,7cx,7cy,4le8,48r5,4lea,7k0,7k1,7k2,4llc,4lld,4lle,85o,85p,85q,4m70,4m71,4m72,8cr,8cs,8ct,8cu,4me3,46l8,49r1,4me6,8jk,8jl,8jm,8jn,8jq,8jr,8js,8jt,8ju,8jv,8jw,8jx,8jy,4mkw,4mkx,4mky,4mkz,4ml2,4ml3,4ml4,4ml5,4ml6,49y3,46sc,49y5,4mla,8qo,8qp,8qq,8qr,8qt,8qu,8qv,8qw,8qx,8qy,8qz,8r0,8r1,8r2,46z4,46z5,4a4y,4ms3,4ms5,46za,4a53,46zc,46zd,46ze,46zf,4a58,4a59,4mse,8xs,8xt,8xu,8xv,8xx,8xy,8xz,8y0,8y1,2slm,8y3,8y4,8y5,4ac0,4ac1,4ac2,4mz7,4mz9,4ac6,4ac7,4ac8,4ac9,4aca,4acb,4acc,4mzh,94w,94x,94y,94z,951,952,953,954,955,956,957,958,4n68,4n69,4n6a,4n6b,4n6d,4n6e,4n6f,4n6g,4n6h,4n6i,4n6j,4n6k;-3,a,-1,m7m,meq,mlu,msy,n02,n76,nea,nle,nsi,nzm,o6q,odu,oky,os2,oz6,p6a;-2,0,0,94w,94x,94y,94z,950,951,952,954,955,956,957,958,959,95a,95b,2d00,2d01,2d02,2d03,2d04,2d05,2d06,26oo,26op,26oq,26or,26os,26ot,26ou,26ov,2d0g,2d0h,3bs2,3bs3,2d0k,2d0l,2d0m,26p4,26p5,26p6,3bsb,3bsc,26p9,26pa,26pb,2d0w,2d0x,2d0y,2d0z,2d10,2d11,2d12,26pk,26pl,26pm,26pn,26po,26pp,26pq,26pr,3bsw,4n7l,2d1e,2d1f,4n7o,3bt1,2d1i,26q0,3bt5,4dqi,26q3,26q4,4dql,3bta,26q7,3btc,4n81,2d1u,2d1v,4n84,3bth,2d1y,4n88,3btl,4dqy,26qj,26qk,4dr1,3btq,4n8f,2d28,2d29,2d2a,2d2b,2d2c,2d2d,4n8m,4n8o,26qx,26qy,26qz,26r0,26r1,26r2,4n8v,4n8w,2d2p,2d2q,2d2r,2d2s,4n91,4n92,4n94,4n95,4n96,4n97,4n98,4n99,4n9a,4n9b,4n9c,4n9d,4n9e,4n9f,4n9g,4n9h,4n9i,4n9k,4n9l,4n9m,4n9n,4n9o,4n9p,4n9q,4n9r,3byl,5vr0,5vr1,5vr2,5vr3;-2,1,0,5uzw,5uzx,5uzy,5uzz,5v0c,5v0d,5v0e,5v0f,5v0s,5v0t,5v0u,5v0v,5v18,5v19,5v1a,5v1b,5v1o,5v1p,5v1q,5v1r,5v6j,5v6k,5v6l,5v6m,5v6n,5v6z,5v70,5v71,5v72,5v73,5v7f,5v7g,5v7h,5v7i,5v7j,5v7v,5v7w,5v7x,5v7y,5v7z,5v8b,5v8c,5v8d,5v8e,5v8f,5v8r,5v8s,5v8t,5v8u,5v8v,5v97,5v98,5v99,5v9a,5v9b,5vd7,5vd8,5vd9,5vda,5vdb,5vdm,5ve2,5vei,5vey,5vfe,5vfu,5vga,5vgr,5vgs,5vgt,5vgu,5vgv,1x97,1x9n,5vkb,5vkc,5vkd,5vke,5vkf,5vkq,5vl5,5vl6,5vll,5vlm,5vm1,5vm2,5vmh,5vmi,5vmx,5vmy,5vne,5vnv,5vnw,5vnx,5vny,5vnz,5voc,5vod,5voe,5vof,1xgs,1xh8,41cd,41ce,41cf;-2,0,1,3l8n,3l8o,3l8q,3l8r,3lfn,3lfo,3lfq,3lfs,3lfw,5vqo;-2,1,1,5uzk,5v00,5v0g,5v0w,5v1c,5v68,5v69,5v6o,5v6p,5v74,5v75,5v7k,5v7l,5v80,5v81,5v8g,5v8h,5v8w,5v8x,5vcw,5vcx,5vde,5vdu,5vea,5veq,5vf6,5vfm,5vg2,5vgg,5vgh,1x8x,1x9d,5vk0,5vk1,5vki,5vky,5vkz,5vle,5vlf,5vlu,5vlv,5vma,5vmb,5vmq,5vmr,5vn6,5vnk,5vnl,5vo0,1xgg,1xgw;-2,0,-9,9c2,guoi;-2,0,-7,6dp,6dq,6dr,4kf1,44m6,44m7,6kt,6ku,6kv,4km5,44ta,44tb,1uol,1uom,1uon,1uoo,1uop,6rx,6ry,6rz,4kt9,4866,4867,1uvp,1y1i,1y1j,1y1k,1uvt,3su,ni,6z3,4l0e,48db,1v2t,1y8m,1y8n,1y8o,1v2x,767,4l7j,1v9x,1yfq,1yfr,1yfs,1va1,1vh1,1ymu,1ymv,1ymw,1vh5,1vo5,1yty,1ytz,1yu0,1vo9,1vv9,1vva,1vvb,1vvc,1vvd,3x46,3x4m,3x52,3x5i,3x5y,3x6e,3x6u,3x7a,3x7q,3x86,3xba,3xbq,3xc6,3xcm,3xd2,3xdi,3xdy,3xee,3xeu,3xfa,3xie,3xiu,3xja,3xjq,3xk6,3xkm,3xl2,3xli,3xly,3xme,3xpi,3xpy,3xqe,3xqu,3xra,3xrq,3xs6,3xsm,3xt2,3xti,3xwm,3xx2,3xxi,3xxy,3xye,3xyu,3xza,3xzq,3y06,3y0m,3y3q,3y46,3y4m,3y52,3y5i,3y5y,3y6e,3y6u,3y7a,3y7q;-2,1,-7,3x1i,3x1y,3x8m,3x92,3xfq,3xg6,3xmu,3xna,3xty,3xue,3y12,3y1i;-2,0,-6,6dc,6dd,6de,6df,6dm,6dn,6do,6dp,6dq,6dr,44ls,44lt,4keq,4ker,4key,44m3,44m4,44m5,44m6,44m7,6kg,6kh,6ki,6kj,6ko,6kp,6kq,6kr,6ks,6kt,6ku,6kv,44sw,47yp,4klu,4klv,4km0,4km1,44t6,44t7,44t8,44t9,44ta,44tb,6rk,6rl,6rm,6rn,6ro,6rp,6rr,6rs,6rt,6ru,6rv,6rw,6rx,6ry,6rz,485s,485t,485u,4ksz,4kt0,4kt1,4kt3,4508,4509,450a,450b,450c,450d,450e,450f,6yo,6yp,6yq,6yr,6ys,6yt,6yv,6yw,6yx,6yy,6yz,6z0,6z1,6z2,6z3,48cw,48cx,48cy,48cz,48d0,4l05,4l07,457c,457d,457e,457f,48d8,48d9,48da,48db,75s,75t,75u,75v,75w,760,761,762,763,764,765,766,767,4l74,4l75,4l76,4l77,4l78,4l7c,45eh,45ei,48kb,48kc,48kd,4l7i,4l7j,7d4,7d5,7d6,7d7,7d8,7d9,4leg,48rd,48re,48rf,4lek,4lel,7k9,7ka,7kb,4lll,4llm,4lln;-2,0,-5,6dc,6dd,6de,6df,6dh,6di,6dj,6dk,6dl,44ls,44lt,47rm,4ker,4ket,44ly,44lz,47rs,4kex,6kg,6kh,6ki,6kj,6kl,6km,6kn,6ko,6kp,6kq,6kr,6ks,6kt,6ku,6kv,44sw,47yp,47yq,4klv,4klx,44t2,44t3,47yw,47yx,4km2,4km3,4km4,4km5,4km6,4km7,6rk,6rl,6rm,6rn,6rp,6rq,6rr,6rs,6rt,6ru,6rv,6rw,6rx,6ry,6rz,485s,485t,485u,4ksz,4kt1,4506,4507,4508,4509,450a,450b,450c,450d,450e,450f,6yo,6yp,6yq,6yt,6yu,6yv,6yw,6yx,6yy,6yz,6z0,6z1,6z2,6z3,48cw,48cx,4l02,4l05,48d2,48d3,48d4,48d5,48d6,48d7,48d8,48d9,48da,48db,75s,75t,75y,75z,760,761,762,763,764,765,766,767,4l74,4l75,4l7a,4l7b,4l7c,4l7d,4l7e,4l7f,4l7g,4l7h,4l7i,4l7j;-2,0,-4,6kg,6kh,6ki,6kj,6kl,6km,6kn,6ko,6kp,6kq,6kr,6ks,4kls,4klt,4klu,4klv,4klx,4kly,4klz,4km0,4km1,4km2,4km3,4km4,6rk,6rl,6rm,6rn,6rp,6rq,6rr,6rs,6rt,6ru,6rv,6rw,6rx,4500,4501,4502,4ksz,4kt1,4506,4507,4508,4509,450a,4863,4864,4kt9,6yo,6yp,6yq,6yr,6yt,6yu,6yv,6yw,6yx,6yy,6yz,6z0,6z1,6z2,48cw,48cx,48cy,4l03,4l05,48d2,48d3,48d4,48d5,48d6,457f,457g,48d9,4l0e,75s,75t,75u,75v,75y,75z,760,761,762,763,764,765,766,4l74,4l75,4l76,4l77,4l7a,4l7b,4l7c,4l7d,4l7e,45ej,45ek,48kd,4l7i,7d7,7d8,42fh,7da,4lej,48rg,48rh,4lem,7kc,7kd,7ke,4llo,4llp,4llq,8ve,8vf,8vg,8vh,8vu,8vv,8vw,8vx,92i,92j,92k,92l,92y,92z,931,954,955,956,957,958,959,95a,95b,2d08,2d09,2d0a,2d0b,2d0c,2d0d,2d0e,2d0f,2d0o,2d0p,2d0q,3bsb,3bsc,2d0t,2d0u,2d0v,2d14,2d15,2d16,2d17,2d18,2d19,2d1a,2d1b,2d1k,4dqh,3bt6,2d1n,2d1o,3bt9,4dqm,2d1r,2d20,4dqx,3btm,2d23,2d24,3btp,4dr2,2d27,1qy0,2d2h,2d2i,2d2j,2d2k,2d2l,2d2m,1qy7,1qyg,1qyh,2d2y,2d2z,2d30,2d31,1qym,1qyn,1qyw,1qyx,1qyy,1qyz,1qz0,1qz1,1qz2,1qz3,99m,99n,99o,99p,9a2,9a5,9gq,9gr,9gs,9gt,9h6,9h7,9h8,9h9;-2,1,-4,8p6,8p7,8p8,8p9,5ju,5jv,5jw,5jx,8wa,8wc,8wd,5qy,5qz,5r0,5r1,93e,93h,5y2,5y3,5y4,5y5,9ai,9aj,9ak,9al,656,657,658,659;-2,0,-3,94x,94y,94z,950,951,952,953,954,956,957,958,959,95a,95b,26oh,26oi,26oj,26ok,26ol,26om,26on,26oo,26oq,26or,26os,26ot,26ou,26ov,4n6p,26oy,26oz,3bs4,3bs5,26p2,26p3,26p4,26p6,26p7,26p8,26p9,3bse,3bsf,4n75,26pe,26pf,26pg,26ph,26pi,26pj,26pk,26pm,26pn,26po,26pp,26pq,26pr,4n7l,26pu,4dqb,26pw,26px,4dqe,26pz,4n7s,26q2,26q3,4dqk,26q5,26q6,4dqn,4n81,4n82,4dqr,26qc,26qd,4dqu,4n87,4n88,26qi,26qj,4dr0,26ql,26qm,4dr3,4n8h,4n8i,4n8j,4n8k,26qt,4n8m,4n8n,4n8o,4n8q,26qz,26r0,26r1,26r2,26r3,4n8x,4n8y,4n8z,4n90,4n91,4n92,4n93,4n94,4n96,4n97,26rg,26rh,26ri,26rj,4n9d,4n9e,4n9f,4n9g,4n9h,4n9i,4n9j,4n9k,4n9m,4n9n,4n9o,4n9p,4n9q,4n9r;-2,0,-2,26n5,26nl,94w,26o1,94z,950,29tx,952,953,954,955,956,959,95a,95b,26og,26oh,29ub,29uc,29ud,3brq,3brr,29ug,29uh,29ui,29ul,29um,29un,26ow,26ox,3uqr,29us,29ut,3bs6,3bs7,29uw,29ux,3uqy,29v1,29v2,3bsf,26pc,26pd,29v7,29v8,29v9,29va,29vb,29vc,29vd,29ve,29vh,29vi,29vj,26ps,26pt,29vn,29vo,4n7p,29vq,29vr,4n7s,29vt,2jd6,29vx,4n7y,3btb,26q8,26q9,2jdf,29w4,4n85,29w6,29w7,4n88,29w9,2jdm,29wd,29we,29wf,26qo,4n8h,2jdv,2jdw,2jdx,29wm,29wn,29wo,2je1,2je2,26r1,29wu,29wv,4n8w,4n8x,2jeb,2jec,2jed,29x2,2jef,2jeg,2jeh,2jei,26rh,26ri,26rj,4n9c,4n9d,2jer,2jes,2jet,2jeu,2jev,2jew,2jex,2jey,26rx,26ry,26rz;-2,1,-2,1wjn,1wjo,1wjp,1wjq,1wjr,1wjs,1wjt,1wju,1wqr,1wqy,1wxv,1wy2,1x4z,1x56,1xc3,1xca;-2,0,-1,94w,94x,94y,94z,950,953,954,3brd,956,957,958,95b,29u8,29u9,29ua,29ub,29uc,2d07,2d08,3brt,3bru,2d0b,2d0c,2d0f,3bs0,3bs1,3bs2,29ur,29us,2d0m,2d0n,2d0o,3bs9,3bsa,2d0r,2d0s,2d0t,2d0v,29v4,29v5,29v6,29v7,29v8,2d12,2d13,2d14,3bsp,3bsq,2d17,2d18,2d19,2d1b,29vk,29vl,4n7m,3bsz,29vo,2d1i,2d1j,2d1k,2d1l,2d1m,2d1n,2d1o,2d1p,2d1r,29w0,29w1,4n82,3btf,29w4,2d1y,2d1z,4n88,2d21,2d22,4n8b,2d24,2d25,2d27,29wg,29wh,29wi,29wj,26qs,2d2e,2d2f,4n8o,2d2h,2d2i,4n8r,2d2k,2d2l,4n8v,26r4,26r5,26r6,26r7,26r8,4n92,2d2v,2d2w,2d2x,2d2y,2d2z,2d30,4n99,4n9b,26rk,26rl,26rm,26rn,26ro,4n9j,4n9k,4n9l,4n9m,4n9n,4n9o,4n9r;-2,a,-1,m7m,meq,mlu,msy,n02,n76,nea,nle,nsi,nzm,o6q,odu,oky,os2,oz6,p6a;-1,0,0,4h8i,4h8j,4h8k,4h8l,38zs,38zt,38zu,38zv,38zw,38zx,38zy,5ssc,5ssd,5sse,5ssf,4hfm,4hfp,396w,396x,396y,396z,3970,3971,3972,5szg,5szh,5szi,5szj,4hmd,fz,4hmq,4hmt,39e0,39e1,39e2,39e3,39e4,39e5,39e6,39e7,5t6k,5t6l,5t6m,5t6n,39kp,39kt,4htv,4htw,4htx,39l4,39l5,39l6,39l7,39l8,39l9,39la,39lb,5tdo,5tdp,5tdq,5tdr,4i0y,4i11,39s9,39sa,39sb,39sc,39sd,39se,4i82,4i85,4if6,4if9;-1,1,0,5sln,5slo,5slp,5slq,5slr,5sm2,5smh,5smi,5smx,5smy,5snd,5sne,5snt,5snu,5so9,5soa,5soq,5sp7,5sp8,5sp9,5spa,5spb,5spo,5spp,5spq,5spr,1uil,1uim,1uin,3ydo,3ydp,3ydq,3ydr,3ye5,3ye6,3ye7,3yel,3yem,3yen,3yf1,3yf2,3yf3,5ssr,5sss,5sst,5ssu,5ssv,5st6,5stl,5stm,5su1,5su2,5suh,5sui,5sux,5suy,5svd,5sve,5svu,5swb,5swc,5swd,5swe,5swf,5sws,5swt,5swu,5swv,1upp,1upr,3yks,3ykt,3yku,3ykv,3yl9,3yla,3ylb,3ylp,3ylq,3ylr,3ym5,3ym6,3ym7,5szv,5szw,5szx,5szy,5szz,5t0a,5t0p,5t0q,5t15,5t16,5t1l,5t1m,5t21,5t22,5t2h,5t2i,5t2y,5t3f,5t3g,5t3h,5t3i,5t3j,5t3w,5t3x,5t3y,5t3z,1uwt,1uwu,1uwv,3yrw,3yrx,3yry,3yrz,3ysd,3yse,3ysf,3yst,3ysu,3ysv,3yt9,3yta,3ytb,5t6z,5t70,5t71,5t72,5t73,5t7e,5t7t,5t7u,5t89,5t8a,5t8p,5t8q,5t95,5t96,5t9l,5t9m,5ta2,5taj,5tak,5tal,5tam,5tan,5tb0,5tb1,5tb2,5tb3,1v3g,1v3w,3yz1,3yz2,3yz3,5te3,5te4,5te5,5te6,5te7,5tei,5tey,5tfe,5tfu,5tga,5tgq,5th6,5thn,5tho,5thp,5thq,5thr,1va3,1vaj,5tln,5tlo,5tlp,5tlq,5tlr,5tm3,5tm4,5tm5,5tm6,5tm7,5tmj,5tmk,5tml,5tmm,5tmn,5tmz,5tn0,5tn1,5tn2,5tn3,5tnf,5tng,5tnh,5tni,5tnj,5tnv,5tnw,5tnx,5tny,5tnz,5tob,5toc,5tod,5toe,5tof,5tt8,5tt9,5tta,5ttb,5tto,5ttp,5ttq,5ttr,5tu4,5tu5,5tu6,5tu7,5tuk,5tul,5tum,5tun,5tv0,5tv1,5tv2,5tv3;-1,2,0,3y8e,3y8f,3yfi,3yfj;-1,3,0,8ou,8ve,8vr,8vs,8vt,8vu,8vv,8vy,8vz,922,924,92g,92i,92j,92u,92v,92w,92x,92y,92z,930,931,932,933,98r,995,996,998,999,99j,99k,99l,99m,99n,99o,99p,99q,99r,99y,99z,cfv,9ft,9fu,9fv,9fx,9fz,9g8,9g9,9ga,9gb,9gc,9gd,9ge,9gf,9gn,9go,cmk,cml,cmm,cmn,9h1,9h2,cmz,cn0,cn1,cn2,cn3;-1,4,0,6f0,39n,39o,39p,39q,39r,6fm,6lo,6m1,6m4,6m6,6m7,6mg,3gp,3gq,3gr,3gs,3gt,3gu,3gv,6mq,6mv,3h4,6n5,6n6,6n9,6na,3hj,6np,3hy,3i8,3i9,3ic,3id,6sp,6t6,6t8,6tk,3nt,3nu,3nv,3nw,3nx,3ny,3nz,6ts,6tw,6ty,6tz,3o8,6u8,6u9,6ua,6ub,6uc,3ol,6ue,3on,6uo,6up,6uq,6ur,6us,3p2,3pc,3pd,3pe,3pf,3pg,3ph,6zt,701,702,709,70a,70d,70o,3ux,3uy,3uz,3v0,3v1,3v2,3v3,70w,70x,70y,70z,710,711,712,713,3vc,71c,71d,71e,71f,71g,71h,71i,3vr,71s,71t,71u,71v,71w,71x,3w6,3wg,3wh,3wi,3wj,3wk,3wl,774,776,779,77f,77g,77h,77i,77k,77l,77m,77n,77o,77p,77q,77r,77s,421,422,423,424,425,426,427,780,781,782,783,784,785,786,787,788,78g,78h,78i,78j,78k,78l,78m,42v,2e94,78w,78x,78y,78z,790,791,43a,2e9k,wjk,wjl,wjm,wjn,wjo,43p,2ea0,2eag,2eaw,2ebc,7ds,7dx,7e0,7e1,7e5,48g,7e9,7ea,48j,7ec,7ed,7ee,7ef,7eg,7eh,7ei,7ej,7ek,7el,7em,7en,wox,woy,akk,akl,akm,akn,ako,495,496,497,498,499,49a,49b,wpd,wpe,al0,al1,al2,al3,49k,wpt,wpu,alg,alh,ali,49z,wq8,wq9,wqa,wqb,alw,alx,4ae,wqs,4at,2bcg,2bch,7k7,7ke,7kj,7kk,7kn,7kp,7kr,7kw,7kx,7ky,7kz,7l0,7l1,7l2,7l3,7l4,7l5,7l6,7l7,7l8,7l9,7la,7lb,wvk,3jox,3joy,wvn,ar8,1m5x,1m5y,arb,arc,ard,are,arf,arg,arh,ari,arj,ww0,3jpd,3jpe,ww3,aro,1m6d,1m6e,1m6f,ars,4g9,4ga,4gb,4gc,4gd,4ge,4gf,wwg,wwj,as4,as5,as6,as7,4go,www,wwz,ask,asl,asm,4h3,wxc,wxf,at0,at1,4hi,wxw,4hx,a1nk,a1nl,a1nm,2bjk,2bjl,7qt,7r5,7ra,7rd,7rf,7ri,7rj,7rk,7rl,7rm,7rn,7ro,7rp,7rq,7rr,7rs,7rt,7ru,7rv,7rw,7rx,7ry,7rz,7s0,3jvl,3jvm,x2b,axw,axx,axy,axz,ay0,ay1,ay2,ay3,ay4,ay5,ay6,ay7,x2o,3jw1,3jw2,x2r,ayc,ayh,ayi,ayj,ayk,ayl,aym,ayn,x34,3jwh,3jwi,x37,ays,ayw,4nd,4ne,4nf,4ng,4nh,4ni,4nj,x3k,x3n,az8,az9,aza,azb,4ns,x40,x43,azo,azp,azq,4o7,x4g,x4j,b04,7ud,4om,x50,4p1,2uob,2uoc,2uod,8k44,a1uo,a1up,a1uq,a1ur,bjl0,2bqo,2bqp,7xl,7xv,7xx,7y1,7y2,7y3,7y4,7y5,7y9,7ya,7yb,7yc,7yd,7ye,7yf,7yg,7yh,7yi,7yj,7yk,7yl,7ym,7yn,7yo,7yp,x8y,b4j,b4k,b4l,b4m,b4n,b4o,b4p,b4q,b4r,b4s,b4t,b4u,7z3,4tc,x9d,x9e,b4z,b50,b5a,b5b,x9t,x9u,b5g,b5l,b5m,b5n,b5o,b5p,b5q,b5r,xa9,xaa,b5w,b60,4uh,4ui,4uj,80c,4ul,4um,4un,xap,xaq,b6d,b6e,b6f,4uw,2f18,xb5,xb6,b6t,b6u,4vb,2f1o,xbk,xbl,xbm,xbn,81g,81h,4vq,2f24,xc0,xc3,xc4,4w5,2uvf,2f2k,2uvh,2uvw,847,84k,84l,84m,84s,84v,84x,84y,84z,850,851,852,853,854,855,856,857,858,859,85a,85b,85d,4zm,85f,bb8,bb9,bba,bbb,bbc,bbd,bbe,bbf,bbg,bbh,85q,85r,85s,501,bbn,bby,867,50g,bc3,bcd,bce,bcf,bcj,bcp,bcq,bcr,bcs,bct,bcu,51b,bcz,bd4,51l,51m,51n,51o,51p,51q,bdg,bdh,bdi,bdj,520,bdx,bdy,52f,52o,ucx,r76,52r,52s,52t,52u,2v2j,2v2k,2v2l,8ay,8b2,8b9,8ba,8bb,8bc,8bd,8bf,8bn,8bo,8bp,8bq,8br,8bs,8bt,8bu,8bv,8bw,8bx,8by,8bz,8c2,bhw,8ch,56q,8cj,bic,13yd,13ye,13yf,13yg,13yh,13yi,bij,bik,bil,8cu,573,8cw,575,bir,bj2,57k,bj7,bjh,bji,bjn,bjt,bju,bjv,bjw,bjx,bjy,58f,bk3,bk8,58p,58q,58r,58s,58t,58u,bki,bkj,bkk,bkl,bkm,bkn,594,bl0,bl1,59i,59j,59s,5rjl,uk2,59v,59w,59x,8hy,8i1,8i2,8i6,8ic,8id,8ie,8if,8ig,8ih,8ii,8ij,8ik,8il,8im,8in,8iq,8ir,bom,1grr,8j5,8j6,8jl,5du,8jn,bpg,bph,145i,145j,145k,145l,bpm,bpn,bpo,8jx,5e6,5e7,8k0,5e9,bpv,bq5,5eo,bqb,bqk,bql,bqr,bqx,bqy,bqz,br0,br1,br2,5fj,br7,brb,brc,5ft,5fu,5fv,5fw,5fx,5fy,brm,brn,bro,brp,brq,8lz,8m0,5gk,5gl,5gm,5gn,2fmw,5gw,ur5,rle,64dv,2fnc,2fns,2fo8,2foo,2fp4,8p1,8p2,8p3,8p4,8p5,8p6,8p7,8p8,8p9,8pa,8pb,8pg,8pt,8pu,8pv,bvq,8qa,bw6,8qp,8qq,bwj,bwk,bwl,bwm,14cn,14co,14cp,bwq,bwr,8r0,5l9,5la,5lb,8r4,8r5,bwy,17ir,bx8,5ls,bxd,bxe,17j7,bxn,bxo,bxu,by0,by1,by2,by3,5mk,5ml,5mm,5mn,bya,byc,byd,bye,byf,5mw,5mx,5my,5mz,byq,byr,rro,5rx1,rrq,5nb,rs3,cjac,8ts,8tt,rsi,cmgj,2m68,2m69,2m6o,2m6p,2m74,2m75,2m7k,2m7l,8w5,c1z,c20,c21,c22,c23,8wk,c2d,c2f,c2g,c2h,c2i,8wz,c2t,c2u,c2v,c2w,c2x,c2y,8xe,c39,1h6e,1h6f,c3c,c3d,c3e,8xt,8xu,c3n,c3o,c3p,c3s,c3t,c3u,8y3,5sc,5sd,5se,5sf,8y8,8y9,c42,17pv,c4b,8yo,c4h,17qa,c4q,c4r,igd,ige,igf,c4w,c4x,c51,c52,c53,c54,c55,c56,5tn,5to,17r4,c5d,c5g,ryd,rye,5tz,5u0,5u1,5u2,17rk,c5t,c5u,c5v,rys,ryt,iy6u,c68,c69,90i,rz7,64ro,90w,90x,rzm,cjhv,2mdc,2mdd,2mds,2mdt,2me8,2me9,j1f4,2mep,939,c92,c93,c94,c95,c96,c97,93n,93o,c9h,c9i,c9j,c9k,c9l,c9m,c9n,943,c9x,c9y,1hd3,ca0,ca1,ca2,ca3,94i,cad,cae,caj,94w,94x,94y,car,cas,cax,cay,957,5zg,5zh,95a,95b,95c,95d,cb6,cbf,3l9a,3l9b,95s,cbl,cbu,cbv,ing,inh,cc0,cc5,cc6,cc7,cc8,cc9,60q,60r,ccj,cck,s5i,613,614,615,ccy,61f,61g,iv85,17z4,cdd,61u,980,981,2mkg,2mkh,2mkw,2mkx,j1ls,2mld,9ac,9ad,cg6,cg7,cg8,cg9,cga,cgb,cgc,cgd,cge,cgf,9aq,9ar,9as,cgl,cgs,cgt,cgu,cgv,9b6,9b7,ch0,1b8l,ch8,ch9,cha,chb,9bl,9bm,chg,1b91,chn,cho,chp,chq,chr,9c1,9c2,chv,chw,ci2,9cb,66k,9cd,9ce,9cf,9cg,9ch,cia,cij,3lgd,3lge,3lgf,9cw,cip,ciy,iuj,iuk,cj4,cj8,cj9,cja,cjb,cjc,cjd,67u,cjn,684,scl,vie,687,688,689,ck2,68j,ckg,ckh,68y,9f4,9f5,2mrk,2mrl,j1sg,2ms1;-1,5,0,a0xc,a0xd,a0xe,a0xf,a0xg,a0xh,a0xi,a0xj,a0xk,a0xl,2ayo,2ayp,2ayq,2ayr,2ays,2ayt,2ayu,2ayv,2ayw,2kgg,2kgh,2kgi,2kgj,2kgk,2kgl,2kgm,2kgn,2kgo,mxs,mxt,mxu,mxv,mxw,mxx,mxy,mxz,my0,2hbk,2hbl,2hbm,2hbn,2hbo,2hbp,2hbq,2hbr,2hbs,a14p,g6dc,g6dd,g6de,g6df,g6dg,g6dh,g6di,g6dj,6s7c,2nsw,2nsx,2b5u,2b5v,2b5w,2b5x,2b5y,2b5z,2b60,7500,7501,2b6a,4oie,4oif,2kns,4oiv,n54,2hio,2hip,2hiq,2hir,2his,2hit,2hiu,2hiv,2hiw,a1bt,d0so,g6kw,g6kx,g6ky,g6kz,g6l0,g6l1,g6l2,6sev,2o00,2o01,2bcy,2bcz,2bd0,2bd1,2bd2,2bd3,2bd4,2bde,c5cm,c5cn,2kuw,4opz,nc8,2hps,2hpt,2hpu,2hpv,2hpw,2hpx,2hpy,zzr,2hq0,a1ix,1007,d0zs,a1jk,a1jl,a1jm,a1jn,a1jo,a1jp,a1jq,100n,1013,2o74,2o75,2bk2,2bk3,2bk4,2bk5,2bk6,2bk7,2bk8,c5jq,5kif,2l20,njc,2hww,2hwx,2hwy,2hwz,2hx0,2hx1,106u,2hx4,a1q1,107a,107c,a1qo,a1qp,a1qq,a1qr,a1qs,a1qt,107q,107s,1086,1088,2br4,2br5,2br6,2br7,2br8,2br9,2bra,2brb,2brc,2brk,2brl,2brm,c5qu,5kpj,2l94,nqg,2i40,2i41,2i42,2i43,2i44,2i45,10dy,2i48,a1x5,10ee,10eg,a1xs,a1xt,a1xu,a1xv,a1xw,a1xx,10eu,10ew,10fa,10fc,2by8,2by9,2bya,2byb,2byc,2byd,2bye,2byf,2byg,c5xy,c5xz,2lg8,4pbb,nxk,2ib4,2ib5,2ib6,2ib7,2ib8,2ib9,2iba,10l3,2ibc,a249,10lj,d1l4,a24w,a24x,a24y,a24z,a250,a251,a252,10lz,10mf,2c5c,2c5d,2c5e,2c5f,2c5g,2c5h,2c5i,2c5j,2c5k,4phy,4phz,2lnc,4pif,o4o,2ii8,2ii9,2iia,2iib,2iic,2iid,2iie,2iif,2iig,a2bd,d1s8,jgi8,jgi9,jgia,jgib,jgic,jgid,jgie,6tef,2ccg,2cch,2cci,2ccj,2cck,2ccl,2ccm,2ccn,2cco,2lu9,2lua,2lub,2luc,2lud,2lue,2luf,2lug,2lup,obm,obn,obo,obp,obq,obr,obs,2ipc,2ipd,2ipe,2ipf,2ipg,2iph,2ipi,2ipj,2ipk,a2ih,jgow,jgox,jgoy,jgoz,jgp0,jgp1,jgp2,jgp3,6tl4,j11c,2m0x,lch,lcx,a2pc,a2pd,a2pe,a2pf,a2pg,a2ph,a2pi,a2pj,a2pk,a2pl;-1,0,1,3ih1,3ih2,3ih3,3ih6,3ih7,3ih8,5ss0,3io3,3io6,3io8,3io9,3iob,5sz4,3iv7,3iv8,3iva,3ivb,3ivg,3ivi,5t68,3j2b,3j2f,3j2g,6yx,3j2i,3j2j,3j2k,3j2l,3j2x,3j3d,3j3t,3j49,3j4p,3j55,3j5l,3j61,3j6h,3j6x,5tdc,3j7d,u5,3j9f,3j9g,3j9h,3j9i,3j9l,3j9n,3j9p,3jgk,3jgl,3jgm,3jgn,3jgo,3jgp,3jgq,3jgr,3jgs,3jno,3jnq,1pah,3jnv,7kf,1pb3,1phk,3juz,7ri,7rj,1pi6,1pi7,3k1y,1poo,1pop,1poq,7yl,7ym,1pp9,1ppa,1ppr,85m,85n,85o,85p,3dy2,3dy3,1pwc,1pwd,1pwu,1pwv,8cq,8cr,8cs,3e56,1q3f,1q3g,3e5n,1q3x,1q3y,1q4f,8ju,8jv,1qai,1qaj,3ecr,1qb0,1qb1,3ecv,3ed8,3ed9,1qbi,1qbj,1zww,1zwx,1zwy,1zwz,1zx0,1zx1,1zx2,1zx3,1zx4,1zx5,1zx6,1zx7,1zx8,1zx9,1zxa,1zxb,1zxc,1zxd,1zxe,1zxf,1zxg,1zxh,1zxi,1zxj,1zxk,1zxl,1zxm,1zxn,1zxo,1zxp,1zxq,1zxr,8qx,8qy,1qhl,1qhm,1qi3,1qi4,3ejx,3ejy,3ejz,3ekc,1qil,1qim,3ekt,3eku,1qj3,2040,2kx,2ky,2kz,2l0,2l1,2l2,2l3,2l4,2l5,2l6,2l7,2l8,2l9,2la,2lb,204g,2ld,2le,2lf,2lg,2lh,2li,2lj,2lk,2ll,2lm,2ln,2lo,2lp,2lq,2lr,204w,204x,204y,204z,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,205a,205b,8y0,8y1,1qoo,1qop,1qp6,1qp7,3er0,3er1,3er2,3er3,1qpo,1qpp,3erx,1qq6,1qq7,3esf,20b4,2s1,2s2,2s3,2s4,2s5,2s6,2s7,2s8,2s9,2sa,2sb,2sc,2sd,2se,2sf,20bk,2sh,2si,2sj,2sk,2sl,2sm,2sn,2so,2sp,2sq,2sr,2ss,2st,2su,2sv,20c1,20c2,20c3,20c4,20c5,20c6,20c7,20c8,20c9,20ca,20cb,20cc,20cd,20ce,20cf,954,1qvs,1qw9,1qwa,3ey5,3ey6,3ey7,1qwr,1qws,1qwt,1qx9,1qxa,3ezj,20i8,2z5,2z6,2z7,2z8,2z9,2za,2zb,2zc,2zd,2ze,2zf,2zg,2zh,2zi,2zj,20io,2zl,2zm,2zn,2zo,2zp,2zq,2zr,2zs,2zt,2zu,2zv,2zw,2zx,2zy,2zz,20j5,20j6,20j7,20j8,20j9,20ja,20jb,20jc,20jd,20je,20jf,20jg,20jh,20ji,20jj,9c8,9c9,1r2w,1r2x,1r3e,1r3f,3f58,3f59,3f5a,3f5b,1r3w,1r3x,1r4e,1r4f;-1,1,1,5slc,5sld,5slu,5sma,5smb,5smq,5smr,5sn6,5sn7,5snm,5snn,5so2,5so3,5soi,5sow,5sox,5spc,3ydc,3yeo,5ssg,5ssh,5ssy,5ste,5stf,5stu,5stv,5sua,5sub,5suq,5sur,5sv6,5sv7,5svm,5sw0,5sw1,5swg,3ykg,3yls,5szk,5szl,5t02,5t0i,5t0j,5t0y,5t0z,5t1e,5t1f,5t1u,5t1v,5t2a,5t2b,5t2q,5t34,5t35,5t3k,3yrk,3ysw,5t6o,5t6p,3j0p,5t76,3j15,5t7m,5t7n,3j1l,5t82,5t83,3j21,5t8i,5t8j,3j2h,5t8y,5t8z,3j2x,5t9e,5t9f,3j3d,5t9u,3j3t,5ta8,5ta9,3j49,5tao,3j4p,1v34,3j55,1v3k,3j5l,3j61,3j6h,3j6x,3j7d,5tds,5tdt,5tea,5teq,5tf6,5tfm,5tg2,5tgi,5tgy,5thc,5thd,1v9t,1va9,5tlc,5tld,5tls,5tlt,5tm8,5tm9,5tmo,5tmp,5tn4,5tn5,5tnk,5tnl,5to0,5to1,5tsw,5ttc,5tts,5tu8,5tuo;-1,2,1,3j0p,f11m,3j15,3j16,3j1l,3j1m,3j21,3j22,3j2h,3j2i,3j2x,3j2y,3j3d,3j3e,3j3t,3j3u,3j49,3j4a,3j4n,3j4p,3j4q,3j53,3j55,3j56,3j5j,3j5l,3j5m,3j5z,3j61,3j62,3j6f,3j6h,3j6i,3j6v,3j6x,3j6y,3j7b,3j7d,3j7e;-1,3,1,2n6h,2n6v,2nd3,39hk,2nd6,39hz,2ndk,39i1,39if,2ne0,39ih,39ii,2ne3,2ned,2nee,39iw,2neh,2nei,bv9i,3j0n,3j0p,3j0q,3j12,3j13,f120,3j15,3j16,3j1i,3j1j,3j1k,3j1l,3j1m,3j1y,3j1z,3j20,3j21,3j22,3j2e,3j2f,3j2g,3j2h,3j2i,3j2u,3j2v,3j2w,3j2x,3j2y,3j3a,3j3b,3j3c,3j3d,3j3e,3j3q,3j3r,3j3s,3j3t,3j3u,3j46,3j47,3j48,3j49,3j4a,3j4m,3j4n,3j4o,3j4p,3j4q,3j52,3j53,3j54,3j55,3j56,3j5i,3j5j,3j5k,3j5l,3j5m,3j5y,3j5z,3j60,3j61,3j62,f16z,3j6e,3j6f,3j6g,3j6h,3j6i,3j6j,bvfp,3j6u,3j6v,3j6w,3j6x,3j6y,3j6z,3j79,3j7a,3j7b,3j7c,3j7d,3j7e,3j7f,8ad,8ag,8hh,8hi,8hj,8hk,8hl,8o6,8o7,8ol,8oo,8v4,8va,8vb,8vk,8vp,8vs,928,92a,92e,92f,92h,92o,92p,92q,92r,92s,92t,92w,92x,98g,98w,98y,990,99c,99d,99e,99f,99g,99h,99i,99j,cfm,9a0,9fk,9fl,9fn,9fo,9g0,9g1,9g2,9g3,9g4,9g5,9g6,cm8,cm9,9gn,cmo,cmp,9h4,9h5;-1,4,1,38yw,38yx,2mui,3955,2n12,2n14,3960,3961,2n1m,2n1y,2n20,396i,396x,6lc,6ls,3gg,39c5,2n7q,39c7,2n7s,39c9,39ca,39cm,2n87,2n88,2n89,39cq,39d1,39d2,2n8n,2n8p,2n8q,2n8r,2n92,39dj,2n94,2n96,39dn,2n9h,39dy,2n9j,39e0,2n9l,39e3,6sj,3ms,3n0,6st,6sw,3n5,3n6,3n7,3nh,6ta,6tb,3nk,3ny,3nz,3j0l,3j0m,3j0n,3j0o,3j0p,3j0q,3j0r,3j11,3j12,3j13,3j14,3j15,3j16,3j17,3j1h,3j1i,3j1j,3j1k,3j1l,3j1m,3j1n,3j1x,3j1y,3j1z,3j20,3j21,3j22,3j23,6yk,2ngk,3j2d,3j2e,3j2f,3j2g,3j2h,3j2i,3j2j,6z0,glzp,glzq,glzr,glzs,glzt,glzu,glzv,6zj,6zm,6zn,gh0,gh8,6zx,6zy,6zz,700,3u9,3ua,3ub,3ul,70e,70f,3uo,3v2,3v3,2tvh,758,75o,75p,75q,75v,75w,75x,75y,75z,760,761,762,763,764,765,766,76a,76b,76c,3j9x,3j9y,3j9z,3ja0,3ja1,3ja2,3ja3,76k,76l,76m,76n,76q,76r,go4,goc,771,772,773,774,41d,41e,41f,41p,77i,77j,41s,426,427,2u2k,2u2l,2u2m,2u31,7bw,7c4,7cc,7cj,7ck,7cl,7cm,7cn,7co,7cp,7cq,7cr,7cs,7cy,477,478,7d1,7d2,7d3,7d4,7d5,7d6,7d7,47g,47h,7db,7de,3jh1,3jh2,3jh3,3jh4,3jh5,3jh6,3jh7,7dq,7dr,7dt,gv6,gv7,gv8,gvg,7e6,7e7,48g,48h,7el,7em,7en,2efh,49a,49b,2efx,2egd,2u9n,2u9o,2u9p,2u9q,2u9r,2ua4,2ua5,2ua6,2ual,7j6,7j7,7j8,7j9,7ja,7jb,7jc,7jd,7je,7jf,7jm,7jn,7jw,7k1,7k2,7k3,7k4,7k5,7k6,7k7,7k8,7k9,7ka,7kb,7kc,4el,7kh,7ki,3jo3,3jo4,3jo5,3jo6,3jo7,3jo8,3jo9,3joa,3job,3joc,7ku,7kw,h29,h2a,h2k,7l9,7la,7lb,4fk,4fx,7lq,7lr,4ge,4gf,2ugs,2ugt,2ugu,2uh9,7pt,7pw,7py,7pz,7q0,7q1,7q2,7q3,7q9,7qa,7qb,7qc,7qd,7qj,7qk,7ql,7qq,7r0,7r1,4ld,7r6,7r7,7r8,7r9,7ra,7rb,7rc,7rd,7re,7rf,7rg,7rh,7ri,4ls,3jv6,3jv7,3jv8,3jv9,3jva,3jvb,3jvc,3jvd,3jve,3jvf,3jvg,3jvh,7ry,h9d,h9o,h9p,7se,7sf,4mo,7su,7sv,4ni,4nj,2unx,7wn,7wo,7wp,7wz,7x0,7x1,7x2,7x6,7x7,7xd,7xe,7xf,7xn,7xo,7xt,7y4,7y5,4sg,4sh,7ya,7yb,7yc,7yd,7ye,7yf,7yg,7yh,7yi,7yj,7yk,4st,7ym,3k2a,3k2b,3k2c,3k2d,3k2e,3k2f,3k2g,3k2h,3k2i,3k2j,3k2k,7z2,hgh,hgs,7zh,7zi,7zj,4ts,4u5,7zy,7zz,4um,4un,83p,83q,83r,83t,843,844,84a,84h,84i,84r,84s,84w,858,4zk,4zl,85e,85f,85g,85h,85i,85j,85k,85l,85m,85n,4zw,4zx,3k9e,3k9f,3k9g,3k9h,3k9i,3k9j,3k9k,3k9l,3k9m,hnf,866,hnk,hnl,hnv,hnw,50t,86m,86n,50w,872,873,51q,51r,8as,8ax,8ay,8b4,8b7,8be,8bf,8bg,8bk,8bl,8bm,8bv,8bw,8cc,56o,8ch,8ci,8cj,8ck,8cl,8cm,8cn,8co,8cp,8cq,8cr,570,571,3kgh,3kgi,3kgj,3kgk,3kgl,3kgm,3kgn,3kgo,3kgp,3kgq,3kgr,8da,huo,hup,huz,hv0,8dq,8dr,58d,8e6,8e7,58u,58v,8ht,8hv,8hw,8i1,8i2,8i8,8i9,8ia,8ib,8ii,8iz,8jg,8jh,5ds,8jl,8jm,8jn,8jo,8jp,8jq,8jr,8js,8jt,5e2,5e3,5e4,5e5,8jy,3knl,3knm,3knn,3kno,3knp,3knq,3knr,3kns,3knt,8ke,i1s,i21,i22,i23,8ku,8kv,5fg,8la,8lb,5fx,5fy,5fz,8ow,8ox,8oy,8oz,8p0,8p5,8pm,8pn,8q3,8qk,5kw,8qp,8qq,8qr,8qs,8qt,8qu,8qv,5l4,5l5,5l6,5l7,5l8,5l9,8r2,3kup,3kuq,3kur,3kus,3kut,3kuu,3kuv,8ri,8rj,i8w,i94,i95,8ry,8rz,5mi,5mj,5mk,8se,8sf,5n1,5n2,5n3,8w9,8wa,8wq,8wr,8x7,8xo,8xs,8xt,8xu,8xv,8xw,8xx,8xy,8xz,5s8,5s9,5sa,5sb,5sc,5sd,8y6,3l1s,3l1t,3l1u,3l1v,3l1w,3l1x,3l1y,3l1z,8ym,8yn,ig8,8z2,8z3,5tl,5tm,8zi,8zj,5u3,5u4,5u5,5u6,5u7,93d,93u,94b,94c,94s,94w,94x,94y,94z,950,951,952,5zb,5zc,5zd,5ze,5zf,5zg,5zh,3l8w,3l8x,3l8y,3l8z,3l90,3l91,3l92,95q,95r,inb,inc,966,967,60p,96m,96n,616,617,618,619,61a,61b,cg0,cg1,9ah,cgg,cgh,9ay,9az,9b0,cgw,cgx,9bf,9bg,chc,chd,9bw,9c0,9c1,9c2,9c3,9c4,9c5,9c6,66f,66g,66h,66i,66j,66k,66l,9ce,9cf,3lg0,3lg1,3lg2,3lg3,3lg4,3lg5,3lg6,9cu,iue,iuf,9da,9db,67s,67t,9dq,9dr,68a,68b,68c,68d,68e,68f;-1,0,2,75t,75u,75v,1owh,1owi,1owj,7cw,7cx,7cz,7d0,3d56,1p3k,1p3l,1p3n,1p3o,1p42,7k0,7k4,7k5,3dcb,1pao,1pas,1pat,1pb5,1pb6,1pb7,7r9,7ra,3djc,3djd,3dje,3djf,1phx,1phy,1pi8,1pi9,3dk2,1pib,1pic,1piq,7ye,7yf,3dqg,3dqh,3dqi,1pp2,3dqv,1ppc,3dr5,3dr6,3dr7,1ppg,1pph,3zvr,1ppt,1ppu,1ppv,3wqe,3152,3zx2,3zx3,85g,85h,85i,85j,85k,1pw4,1pw5,3dxy,3dxz,1pw8,3dy8,3dy9,3dya,1pwk,3dyd,3wx3,1pww,1pwx,1pwz,1px0,4m7p,4m7q,31br,1pxe,3wxy,403r,3wye,4047,4048,4049,31d2,404o,4m95,4m9l,405t,3x0h,406a,8cg,8ck,8cl,8cm,8co,8cp,1q34,1q38,3e51,3e52,1q3c,1q3d,1q3k,3e5d,3e5e,3e5f,1q3o,1q3r,1q40,1q44,1q45,4meu,3x4n,40ag,1q4h,1q4i,1q4j,4mfa,3x53,31jq,31jr,2yfl,2yfm,3x77,40dd,3x7n,3x81,3x83,3x84,2ygl,8jp,8jq,8jt,8ju,1qad,1qae,1qah,1qai,3ecg,3ech,3eci,3ecj,3eck,1qat,1qau,1qav,1qaw,1qb9,1qba,1qbk,1qbl,1qbm,1qbn,1qbo,1qc2,2ymp,2ymq,40k3,40k4,2yn5,40kj,40kk,3xet,2ynl,3xf7,40l0,2ynp,1zww,1zwx,1zxc,1zxd,8qy,8qz,1qhm,1qhn,3ejk,3ejl,3ejm,3ejn,3ejo,3ejp,1qi0,1qi1,1qie,1qif,1qio,1qip,1qis,1qit,1qj5,3eky,1qj7,3xk2,3xk3,40r5,40r6,40r7,40r8,40r9,40rl,3204,3205,3xm9,3xmc,3xme,2kw,2kx,2042,2lc,2ld,204i,204w,204x,8xt,8xu,8xv,8y3,8y4,3eq9,3eqa,3eqb,1qor,1qos,3eqo,3eqp,3eqq,3eqr,3eqs,3eqt,3equ,3eqv,1qp5,1qp6,1qpj,1qpk,1qpx,1qpy,1qq8,3es1,3es3,1qqc,4n1c,4n1f,3xrn,4n29,2z0j,2z0k,40y9,3xsj,40yc,40yd,3xsx,40ys,3279,40z5,40z8,327p,327q,2s0,2s1,3l76,2sg,2sh,3l7m,20c0,20c1,3l82,5yv,94x,3l8i,94z,2tj,958,3exd,3l8y,3exf,1qvw,3exs,3ext,3l9e,3exv,3exw,3exx,3exy,3exz,3ey0,3ey1,1qwa,1qwb,1qwo,1qwp,1qx2,1qx3,3ez4,3ez5,3ez7,3ez8,1qxh,4n8h,4n8i,3xyb,3xyc,3xyq,32cz,3xys,4n9d,3xz6,4n9f,4n9g,415c,415d,ces,415h,415t,lwk,415x,3y0h,lx0,3y0l,32eu,2z4,2z5,20ia,2zk,2zl,20iq,20j4,20j5,9c1,9c2,9c3,9cb,9cc,3f4h,3f4i,3f4j,1r2z,1r30,3f4w,3f4x,20ki,3f4z,3f50,3f51,3f52,3f53,3f54,1r3d,1r3e,kjg0,kjg1,9tv6,kjg3,kjg4,1r3r,1r3s,1r45,1r46,1r4g,3f69,3f6b,1r4k,4nfm,3y5f,3y5g,4ng1,3y5u,32k3,4ng4,3y69,32ki,3y6b,3y6c,32kw,20nl,9txu,9txv,20no,41cl,41cm,32lc,41d1,32ls,41dh,3y7q,3y7r;-1,1,2,2y9x,2ya9,40ea,3x8j,3x8k,3x8l,3x8x,40er,40es,40et,3x9f,3x9g,3xfl,3xfm,3xg1,40lu,40m9,3xgi,3xgk,40md,3xgy,40si,3xms,40sy,40sz,3xn8,3xn9,3xna,3xnn,40tg,40th,40ti,3xo5,3xol,3282,40zo,4103,4104,410k,4110,3y0w,32f5,3y0y,3y0z,3y10,3y1f,3y1g;-1,4,2,6s0,6sg,6sw,3nk,6zk,6zl,700,3uo,774,41s,7dc,7e8,48w,7g0,7lc,4g0,4g1,7sg,4n4,4n5,7zk,7zl,4u8,4u9,868,86o,51c,51d,8ds,58g,58h,8kw,5fk,8s0,5mo,5mp,8z4,5ts,5tt,95s,968,60w,60x,9dc,680,681;-1,0,-a,6ku,6kv,4km6,3lun,4kmm,3lv3,6ry,3m1q,3m26,6z2,4l0e,4l0u,766,3mfy,3mge,7da,4lem,4lf2,7ke,3mu6,3mum,7ri,4lsu,4lta,7ym,3n8e,3n8u,85q,4m72,4m7i,8cu,3nmm,3nn2,8jy,4mla,4mlq,8r2,3o0u,3o1a,8y6,4mzi,4mzy,95a,3of2,3ofi,9ce,4ndq,4ne6;-1,0,-9,6de,4keq,grqa,6kg,6kh,6ki,6kj,6kk,6kl,6km,6kn,6ko,6kp,6kq,6kr,6ks,6kt,6ku,6kv,4kls,3lu9,4klu,3lub,4klw,3lud,4kly,3luf,4km0,3luh,4km2,3luj,4km4,3lul,4km6,3lun,4km8,3lup,4kma,3lur,4kmc,3lut,4kme,3luv,4kmg,3lux,4kmi,3luz,4kmk,3lv1,4kmm,3lv3,7r6,gt3m,7ya,1poy,gtb6,85e,1pw2,1pwi,gtiq,8ci,1q36,1q3m,1q42,gtqa,8jm,1qaa,1qaq,1qb6,1qbm,gtxu,8qq,1qhe,1qhu,1qia,1qiq,1qj6,gu5e,8xu,1qoi,1qoy,1qpe,1qpu,1qqa,1qqq,gucy,94y,1qvm,1qw2,1qwi,1qwy,1qxe,1qxu,1qya,guki,9c2,1r2q,1r36,1r3m,1r42,1r4i,1r4y,1r5e,47nm;-1,0,-8,6kg,6kh,6ki,6kj,6kk,4kls,3lu9,4klu,3lub,4klw,4km8,3lup,4kma,3lur,4kmc,6ro,3m1g,3m1w,6ys,4l04,4l0k,75w,3mfo,3mg4,7d0,4lec,4les,7k4,3mtw,3muc,7r8,4lsk,4lt0,7yc,3n84,3n8k,85g,4m6s,4m78,8ck,3nmc,3nms,8jo,4ml0,4mlg,8qs,3o0k,3o10,8xw,4mz8,4mzo,950,3oes,3of8,9c4,4ndg,4ndw,3y58,3y59,3y5a;-1,0,-7,3v52,3v5i,3v5y,3v6e,3v6u,3v7a,3v7q,3v86,3v8m,3v92,3vc6,3vcm,3vd2,3vdi,3vdy,3vee,3veu,3vfa,3vfq,3vg6,3vyv,3vyw,3vyx,21sn,3w60,3w61,3mp5,3wd3,3wdj,7ra,7rb,7rc,7rd,7re,7rf,7rg,7rh,7ri,7rj,3ady,3adz,3ae0,3ae1,3ae2,3ae3,3ae4,3ae5,3ae6,3ae7,3aee,3aef,3aeg,3aeh,3aei,3aej,3aek,3ael,3aem,3aen,3aeu,3aev,3aew,3aex,3aey,3aez,3af0,3af1,3af2,3af3,3afa,3afb,3afc,3afd,3afe,3aff,3afg,3afh,3afi,3afj,7ye,3akn,3ako,3akp,3akq,3akr,3aks,3akt,3aku,7yn,3al2,3alb,3ali,3alr,3aly,3am7,3ame,3amf,3amg,3amh,3ami,3amj,3amk,3aml,3amm,3amn,3wr8,85i,3arr,3ars,3art,3aru,3arv,3arw,3arx,3ary,85r,3as6,3asf,3asm,3asv,3at2,3atb,3ati,3atj,3atk,3atl,3atm,3atn,3ato,3atp,3atq,3atr,3wya,3wyb,3wyc,8cm,3ayv,3ayw,3ayx,3ayy,3ayz,3az0,3az1,3az2,8cv,3aza,3azj,3azq,3azz,3b06,3b0f,3b0m,3b0n,3b0o,3b0p,3b0q,3b0r,3b0s,3b0t,3b0u,3b0v,3x5e,3x5f,3x5g,3x5v,3x6b,3x6r,8jq,3b5z,3b60,3b61,3b62,3b63,3b64,3b65,3b66,3b67,3b6e,3b6u,3b7a,3b7q,3b7r,3b7s,3b7t,3b7u,3b7v,3b7w,3b7x,3b7y,3b7z,3xci,3xcj,3xck,8qu,8qv,8qw,8qx,8qy,8qz,8r0,8r1,8r2,8r3,3bdi,3bdj,3bdk,3bdl,3bdm,3bdn,3bdo,3bdp,3bdq,3bdr,3bdy,3bdz,3be0,3be1,3be2,3be3,3be4,3be5,3be6,3be7,3bee,3bef,3beg,3beh,3bei,3bej,3bek,3bel,3bem,3ben,3beu,3bev,3bew,3bex,3bey,3bez,3bf0,3bf1,3bf2,3bf3,8xy,3bk7,3bk8,3bk9,3bka,3bkb,3bkc,3bkd,3bke,3bkf,3bkm,3bl2,3bli,3bly,3blz,3bm0,3bm1,3bm2,3bm3,3bm4,3bm5,3bm6,3bm7,1qql,1qqm,1qqn,952,3brb,954,955,956,957,958,959,95a,95b,3brq,3brs,3brt,3bru,3brv,3brw,3brx,3bry,3brz,3bs6,3bs8,3bs9,3bsa,3bsb,3bsc,3bsd,3bse,3bsf,3bsm,3bso,3bsp,3bsq,3bsr,3bss,3bst,3bsu,3bsv,3bt2,3bt3,3bt4,3bt5,3bt6,3bt7,3bt8,3bt9,3bta,3btb,1qxp,1qxq,1qxr,30a,9c6,3byf,3byg,3byh,3byi,3byj,3byk,3byl,3bym,3byn,3byu,3bza,3bzq,3c06,3c07,3c08,3c09,3c0a,3c0b,3c0c,3c0d,3c0e,3c0f,1r4t,1r4u;-1,1,-7,3v2e,3v2u,3v9i,3v9y;-1,0,-6,7r4,7r5,7r6,7r7,7r8,7r9,7ra,7rb,7rc,7rd,7re,7rf,7rg,7rh,7ri,7rj,3ads,3adt,3adu,3adv,3adw,3adx,3ady,3adz,3ae0,3ae1,3ae2,3ae3,3ae4,3ae5,3ae6,3ae7,3ae8,3ae9,3aea,3aeb,3aec,3aed,3aee,3aef,3aeg,3aeh,3aei,3aej,3aek,3ael,3aem,3aen,3aeo,3aep,3aeq,3aer,3aes,3aet,3aeu,3aev,3aew,3aex,3aey,3aez,3af0,3af1,3af2,3af3,3af4,3af5,3af6,3af7,3af8,3af9,3afa,3afb,3afc,3afd,3afe,3aff,3afg,3afh,3afi,3afj,3akf,3akg,7y9,7ya,7yb,7yc,7yd,7ye,7yf,7yg,7yh,7yi,7yj,7yk,3akt,3aku,3akv,3akx,3aky,3akz,3al0,3al1,3al2,3al3,3al4,3al5,3al6,3al7,3al8,3ald,3ale,3alf,3alg,3alh,3ali,3alj,3alk,3all,3alm,3aln,3alo,3alt,3alu,3alv,3alw,3alx,3aly,3alz,3am0,3am1,3am2,3am3,3am4,3am8,3am9,3ama,3amb,3amc,3amd,3ame,3amf,3amg,3amh,3ami,3amj,3amk,3aml,3amm,3amn,3ark,3arl,3arm,3arn,3aro,3arp,3arq,3arr,3ars,3art,3aru,3arv,3arw,3arx,85q,3arz,3ase,3asu,3ata,3atc,3atd,3ate,3atf,3atg,3ath,3ati,3atj,3atk,3atl,3atm,3atn,3ato,3atp,3atq,3atr,8cg,8ch,8ci,8cj,8ck,8cl,8cm,8cn,8co,8cp,8cq,8cr,8cs,3az1,8cu,3az3,3az4,3az5,3az6,3az7,3az8,3az9,3aza,3azb,3azc,3azd,3aze,3azf,3azg,3azi,3azk,3azl,3azm,3azn,3azo,3azp,3azq,3azr,3azs,3azt,3azu,3azv,3azw,3azy,3b00,3b01,3b02,3b03,3b04,3b05,3b06,3b07,3b08,3b09,3b0a,3b0b,3b0c,3b0e,3b0g,3b0h,3b0i,3b0j,3b0k,3b0l,3b0m,3b0n,3b0o,3b0p,3b0q,3b0r,3b0s,3b0t,3b0u,3b0v,3b5s,3b5t,3b5u,3b5v,3b5w,3b5x,3b5y,3b5z,3b60,3b61,3b62,3b63,8jw,3b65,8jy,3b67,3b6k,3b6m,3b70,3b72,3b7g,3b7i,3b7k,3b7l,3b7m,3b7n,3b7o,3b7p,3b7q,3b7r,3b7s,3b7t,3b7u,3b7v,3b7w,3b7x,3b7y,3b7z,8qo,8qp,8qq,8qr,8qs,8qt,8qu,3bd3,3bd4,3bd5,3bd6,3bd7,8r0,3bd9,8r2,3bdb,3bdc,3bdd,3bde,3bdf,3bdg,3bdh,3bdi,3bdo,3bdq,3bds,3bdt,3bdu,3bdv,3bdw,3bdx,3bdy,3be4,3be6,3be8,3be9,3bea,3beb,3bec,3bed,3bee,3bek,3bem,3beo,3bep,3beq,3ber,3bes,3bet,3beu,3bev,3bew,3bex,3bey,3bez,3bf0,3bf1,3bf2,3bf3,2m5,3bk0,3bk1,3bk2,3bk3,3bk4,3bk5,8xy,3bk7,3bk8,3bk9,8y2,8y3,8y4,3bkd,8y6,3bkf,3bkm,3bkq,3bkr,3bks,3bku,3bl2,3bl6,3bl7,3bl8,3bla,3bli,3blm,3bln,3blo,3blq,3bls,3blt,3blu,3blv,3blw,3blx,3bly,3blz,3bm0,3bm1,3bm2,3bm3,3bm4,3bm5,3bm6,3bm7,1qq8,1qq9,1qqa,2t0,3bqt,2t9,94w,94x,94y,3br7,3br8,3br9,952,3brb,3brc,3brd,956,3brf,3brg,3brh,3bri,3brj,3brk,3brl,3brm,3brq,3bru,3bs0,3bs1,3bs2,3bs6,3bsa,3bsg,3bsh,3bsi,3bsm,3bsq,3bsw,3bsx,3bsy,3bsz,3bt0,3bt1,3bt2,3bt3,3bt4,3bt5,3bt6,3bt7,3bt8,3bt9,3bta,3btb,1qxc,1qxd,1qxe,4n88,4n8f,3by8,3by9,9c2,3byb,3byc,3byd,9c6,3byf,3byg,3byh,9ca,3byj,9cc,9cd,9ce,9cf,3byq,3byu,3byy,3bz0,3bz1,3bz2,3bz3,3bz6,3bza,3bze,3bzg,3bzh,3bzi,3bzj,3bzm,3bzq,3bzu,3bzw,3bzx,3bzy,3bzz,3c00,3c01,3c02,3c03,3c04,3c05,3c06,3c07,3c08,3c09,3c0a,3c0b,3c0c,3c0d,3c0e,3c0f,4nfc,4nfj;-1,0,-5,7r4,3add,7r6,7r7,3ads,3adu,3adv,3ae8,3aea,3aeb,3aeo,3aeq,3aer,3af4,3af5,3af6,3af7,7y8,3akh,7ya,7yb,3akw,3aky,3akz,3alc,3ale,3alf,3als,3alu,3alv,3am8,3am9,3ama,3amb,85c,3arl,85e,85f,3k92,3k93,3k94,3k95,3k96,3k97,3k98,3k99,3k9a,3k9b,3as0,3as2,3as3,3asg,3asi,3asj,3asw,3asy,3asz,3atc,3atd,3ate,3atf,8cg,3ayp,8ci,8cj,3kg6,3txj,3txk,3txl,3txm,3txn,3txo,3txp,3txq,3txr,3az4,3az6,3az7,3azk,3azm,3azn,3b00,3b02,3b03,3b0g,3b0h,3b0i,3b0j,8jk,3b5t,8jm,8jn,3kna,3u4n,8js,8jt,8ju,8jv,8jw,8jx,8jy,8jz,3b68,3b6a,3b6b,3kns,3knt,3knu,3knv,3knw,3knx,3kny,3knz,3b6o,3b6q,3b6r,3ko8,3ko9,3koa,3kob,3koc,3kod,3koe,3kof,3b74,3b76,3b77,3koo,3kop,3koq,3kor,3kos,3kot,3b7k,3b7l,3b7m,3b7n,3kp4,3kp5,3kp6,3kp7,3kp8,3kpk,3kpl,3kpm,3kpn,3kq0,3kq1,3kq2,3kqg,3kqh,3kqw,3kqx,3krc,3krd,3krs,3krt,3kru,5f57,3ks8,3ks9,3ksa,3ksb,8qo,3bcx,8qq,8qr,3kue,3ubr,8qw,1zyh,1zyi,1zyj,1zyk,8r1,8r2,8r3,3bdc,3bde,3bdf,3kuw,3ucd,3kv2,3kv3,3bds,3bdu,3bdv,3kvc,3ucs,3kvh,3be8,3bea,3beb,3kvs,3ud7,3kvw,3beo,3bep,3beq,3ber,3kw8,3udl,3udm,3kwb,3kwo,3ue1,3kwq,3kx4,3kx5,3kxk,3ky0,3kyg,3kyw,3kyx,3kyy,3kzc,3kzd,3kze,8xs,3bk1,8xu,8xv,3l1i,3uiv,8y0,205l,205m,205n,8y4,8y5,205q,205r,3bkg,3bki,3bkj,3l20,3ujg,3ujh,3bkw,3bky,3bkz,3l2g,3ujv,3ujw,3blc,3ble,3blf,3l2w,3uka,3ukb,3bls,3blt,3blu,3blv,3l3c,3ukp,3ukq,3l3s,3l3t,3l48,5fii,5fiy,3l60,3l61,3l62,3l6g,3l6h,3br4,3br5,3br6,94z,3l8m,3upz,954,20cp,20cq,957,958,20ct,20cu,20cv,3brn,3l94,3uqj,3uqk,3bs3,3l9k,3uqy,3uqz,3bsj,3la0,3ure,3bsw,3bsx,3bsy,3bsz,3lag,3lah,3law,5fq0,5fqg,3ldk,9c0,9c1,9c2,9c3,3lfq,3ux3,9c8,20jt,9ca,9cb,20jw,20jx,20jy,20jz,3byo,3byp,3byq,3byr,3lg8,3uxm,3uxn,3bz4,3bz5,3bz6,3bz7,3lgo,3uy1,3uy2,3bzk,3bzl,3bzm,3bzn,3lh4,3lh5,3c00,3c01,3c02,3c03,3lhk;-1,1,-5,3klk,3kll,3klm,3km0,3km1,3km2,3kmg,3kmh,3kmi,3kso,5f61,5f62,3kt4,5f6h,5f6i,3ktk,3ktl,3ktm,3kzs,5fd5,3l08,5fdl,3l0o,3l0p,3l0q;-1,0,-4,3k8w,3k8x,3k8y,3k8z,3k90,3k91,3k92,3k93,3k94,3k95,3k96,3k97,3k98,3k99,3k9a,3txc,3txd,3txe,3txf,3txg,3txh,3txi,3txj,3txk,3txl,3txm,3txn,3txo,3txp,3txq,8jk,8jl,1zr6,8jn,8jo,8jp,8jq,8jr,8js,8jt,8ju,8jv,8jw,3knh,3u4u,3knk,3knl,3knn,3kno,3knp,3knq,3knr,3kns,3knt,3knu,3knv,3knw,3ko0,3ko1,3ko3,3ko4,3ko5,3ko6,3ko7,3ko8,3ko9,3koa,3kob,3koc,90mo,3koh,3koi,3koj,deno,3kon,3koo,3kop,3koq,3kor,3kos,90n5,3koy,deo3,3kp4,3kp5,3kp6,3kp7,3kp8,7clu,3kpl,3kpm,3kpn,3kpo,3kq2,3kq3,3kq4,3kqj,3kqk,3kqz,3kr0,5f4p,3krf,3krg,5f55,3kru,3krv,3krw,3ks9,3ksa,3ksb,3ksc,8qo,8qp,1zya,8qr,8qs,8qt,8qu,8qv,1zyg,1zyh,1zyi,1zyj,8r0,3kul,3uby,3kuo,3kup,3kur,3kus,3kut,3kuu,3uc7,3kv0,3kvb,3uco,3kvg,3kvs,3ud5,3kvw,3kw9,3udm,3kwc,3kwq,3ue3,3kws,3kx7,3kx8,3kxo,3ky4,3kyk,3kyy,3kyz,3kz0,3kze,3kzf,3kzg,205c,205d,205e,205f,205g,205h,205i,8xz,8y0,205l,205m,205n,8y4,3l1p,3uj2,3ujb,3ujc,3l24,3ujs,3ujt,3l2k,3uk9,3uka,3l30,3ukq,3ukr,3l3g,3l3v,3l3w,3l4c,5fii,5fiy,3l62,3l63,3l64,3l6j,3l6k,3upq,20cg,20ch,20ci,20cj,20ck,20cl,20cm,20cn,954,955,20cq,20cr,958,3l8t,3uq6,3uqg,3uqh,3l98,3uqx,3uqy,3l9o,3ure,3urf,3la4,3laj,3lak,3lb0,5fqk,3ldo,20jk,20jl,20jm,20jn,20jo,20jp,20jq,20jr,20js,9c9,9ca,20jv,9cc,3lfx,3uxa,3uxl,3uxm,3lgc,3uy2,3uy3,3lgs,3lh7,3lh8,3lho;-1,1,-4,3klm,3kln,3klo,3km2,3km3,3km4,3kmi,3kmj,3kmk,3u4y,3u5e,3u5u,3u6a,3u6q,5f62,5f63,3kss,5f6i,5f6j,3kt8,3ktm,3ktn,3kto,3uc2,3ucy,3udu,5fd7,3kzw,5fdn,3l0c,3l0q,3l0r,3l0s,3uj6,3ujm,3uki,3uky,3lg2,3lgi,3lgy,3lhe,3lhu;-1,0,-3,8y6,8y7,fm1q,fm1r,hd9q,c5a,fm32,hdan,957,958,959,95a,95b,cbf,cbg,cbh,cbi,cbj,cbv,cbw,cbx,cby,ccb,ccc,ccd,vb2,ccr,ccs,cct,vbi,ccv,vbv,vbw,vbx,cda,cdb,cdn,cdo,cdp,cdq,cdr,9cb,9cc,9cd,9ce,9cf,cij,cik,cil,cim,1krj,ciz,14z0,14z1,14z2,cjf,14zg,14zh,cjv,14zw,ckb,ckr,cks,ckt,vji,vjj;-1,4,-3,2uwl,2uwm,2uwn,2uwo,2uwp,88b,52t,52u,52v,52w,52x,52y,52z,530,531,532,533,2v3p,2v3q,2v3r,2v3s,2v3t,8eh,58t,8ex,8ey,8ez,8f0,8f3,8fa,8fb,8fc,8fd,8fe,8ff,8fg,8fh,8fi,8fj,59x,59y,8fr,5a0,5a1,5a2,5a3,5a4,5a5,5a6,5a7,2ls7,2lsn,2lt3,2vat,2vau,2ltj,2vaw,2vax,8l8,8ll,8lm,8ln,8lo,8lp,5g7,5g8,5g9,5ga,5gb,5gc,5gd,5ge,5gf,8me,5h1,5h2,5h3,5h4,5h5,5h6,5h7,8n1,8n2,8n3,i4s,i4t,i4u,i4v,2vhx,2vhy,2vhz,2vi0,2vi1,8r3,5m5,5m6,5mf,8sa,8sc,5mw,5mx,5my,5mz,5n0,5n1,5n2,5n3,8t2,5nb,8ti,5o5,5o6,5o7,5o8,5o9,5oa,8u3,8u4,3kxp,3kxq,3kxr,ibv,ibw,2vp1,2vp2,2vp3,2vp4,2vp5,8y2,8y7,8yi,8yy,8yz,8z1,8z2,5tj,8zc,5tl,5tm,5tn,5to,5tp,5tq,5tr,5u0,5uf,90m,5v9,5va,5vb,5vc,5vd,5ve,917,3l4s,3l4t,ap4u,3l4v,iiz,7mj2,5zf,95b,95k,95o,95p,95q,95r,960,60a,60b,60c,60d,60e,60f,96g,60p,96v,614,97a,61j,97q,62d,62e,62f,62g,989,98a,3lbv,3lbw,3lbx,3lby,3lbz,iq1,iq2,9bj,9cb,9cd,9cf,66z,670,671,672,673,67e,9dj,9dk,67t,9dz,688,9ee,68n,9eu,69h,69i,69j,9fc,9fd,3liy,4h4r,3lj0,3lj1,3lj2,3lj3,ix4,ix5,7mx7;-1,5,-3,2upy,2upz,2uq0,2ux1,2ux2,2ux4,2ux5,2uxj,2v45,2v47,2v49,2v4m,2v4n,2v4o,2v53,2vb9,2vba,2vbc,2vbd,2vbr,2vie,2vif,2vig;-1,0,-2,8xs,8xt,fm1c,fm1d,hd9d,c4x,hda8,fm2p,94w,94x,94y,94z,cb4,cb5,cb6,cb7,cbl,cbm,cbn,cc1,cc2,cc3,ccg,vb5,cci,ccj,vbk,ccx,ccy,ccz,cdc,cdd,cde,cdf,9c0,9c1,9c2,9c3,9c4,1kr4,ci9,cia,cib,cic,184h,184i,cir,cis,184y,184z,cj8,185f,cjo,vis,ckg,vj5,cki,ckj,ckk;-1,1,-2,1udf,1udm,1ukj,1ukk,1ukl,1ukm,1ukn,1uko,1ukp,1ukq;-1,4,-2,52o,52p,52q,52r,52s,52t,52u,52v,52w,52x,2v3q,2v3r,2v3s,2v3t,2v3u,58g,8ep,8er,8ev,8f4,8f5,8f6,8f7,8f8,8f9,8fa,8fb,8fc,59s,59t,59u,59v,59w,59x,59y,59z,5a0,5a1,2vau,2vav,2vaw,2vax,2vay,8kw,8ky,8kz,8l1,8lc,8le,8lf,8lh,5g0,5g1,5g2,5g3,5g4,5g5,5g6,5g7,8mg,8mo,5gx,5gy,5gz,5h0,5h1,5h2,5h3,8mw,5h5,i4g,2lzc,2lzs,2m08,2vhy,2vhz,2m0o,2vi1,2vi2,8qt,8r8,8r9,8rk,5lt,8s0,8s3,8s4,8s5,5mo,5mp,5mq,5mr,5ms,5mt,5mu,5nb,8t4,8tk,3kxc,8tt,8tu,5o3,5o4,5o5,5o6,5o7,5o8,5o9,ibl,ibm,2vp2,2vp3,2vp4,2vp5,2vp6,8yc,8yd,8yp,8yq,8ys,8yt,8yv,5tc,5td,5te,5tf,5tg,5th,8zb,5ty,8zr,5uf,90o,3l4g,3l4h,90y,90z,5v8,5v9,5va,5vb,5vc,5vd,iiq,iir,2vw6,2vw7,2vw8,2vw9,2vwa,94x,94z,95d,95f,600,601,602,603,604,95x,60l,96f,612,96v,61j,97s,3lbk,3lbl,3lbm,983,984,62d,62e,62f,62g,62h,ipv,ipw,9c0,9c1,66o,66p,66q,66r,678,67p,9dl,686,9dz,9e1,68n,9eg,9eh,9ew,9ex,3lio,3lip,3liq,3lir,9f8,9f9,69i,69j,69k,69l,ix0,ix1;-1,5,-2,2ux3,2ux4,2ux5,2v46,2v47,2v48,2v49,2v4a,2v4o,2vba,2vbb,2vbc,2vbd,2vbe,2vbr,2vbs,2vbt,2vie,2vif,2vig,2vih,2vii,2viw,2vpj,2vpk,2vpl;-1,4,-1,6nh,3hr,3i4,3i5,3i6,3in,6uk,6ul,6um,6un,6v0,6v1,6v2,6v3,3po,3pp,3pq,3pr,717,718,719,71a,71b,3vs,3vt,3vu,71n,71o,71p,71q,71r,723,724,725,726,727,3wr,3ws,3wt,3wu,3wv,77i,77j,77w,77x,77y,77z,78a,78b,42k,42l,78e,78f,42w,42x,42y,78r,78u,78v,797,79a,79b,43v,43w,43x,79q,wjz,2eam,2eb2,2ebi,7el,7em,48v,7ez,7f0,499,7f2,7ff,49o,7fi,7fv,7fy,4ag,4ah,4ai,7gb,7ge,wqn,4az,4b0,4b1,4b2,wr3,2bcv,7lb,7lq,4fz,7m4,4gd,7m6,7mj,4gs,7mm,7my,7mz,7n2,4hm,7nf,7ni,4i3,4i4,4i5,4i6,wy7,d13z,em0f,2bjz,7rz,7sf,7st,7su,4n3,7t8,4nh,7ta,4nw,7tq,7u2,7u3,7u6,4oq,7uj,7um,x4v,4p7,4p8,4p9,4pa,x5b,d1b3,em7j,2br3,7zj,7zy,4u7,4ul,80e,4v0,80u,817,81a,81n,81o,81q,4wa,4wb,4wc,4wd,4we,xcf,867,86m,86n,872,51b,51p,87i,87v,524,87y,88b,88e,52z,530,531,532,533,8dq,8dr,8e5,8e6,58f,58t,8em,598,8f2,8ff,8fi,5a3,5a4,5a5,5a6,5a7,8kf,8ku,8kv,8l9,8la,5fj,8lm,8ln,8lo,5fx,8lq,8m3,5gc,8m6,5gr,8mm,5h8,5h9,8n2,5hb,2fny,2foe,2fou,2fpa,8ry,8rz,8se,5mn,5n1,8su,5ng,8ta,8tn,8tq,5oa,5ob,5oc,5od,8u6,8u7,2m6m,2m6n,2m72,2m73,2m7i,2m7j,2m7y,2m7z,8z3,5tn,5to,8zh,8zi,8zj,5u5,8zy,c5r,90b,5uk,90e,c67,90r,90u,5ve,5vf,5vg,5vh,91a,91b,2mdq,2mdr,2me6,2me7,2mem,2men,2mf2,j1fj,967,96l,96m,96n,619,972,17yn,97f,61o,97i,17z3,97v,97y,62i,62j,62k,62l,98e,98f,2mku,2mkv,2mla,2mlb,2mlq,j1m7,9db,9dq,9dr,9e3,68d,9e6,cjz,9ej,68s,9em,ckf,9ey,9ez,9f2,69m,69n,69o,69p,9fi,9fj,2mry,2mrz,2mse,j1sv;-1,5,-1,a0xp,a0xq,a0xr,2az2,2az3,2kgu,2kgv,my6,my7,a14t,2hby,2hbz,6s7i,g6dr,2b66,2ntb,2kny,750f,n5a,a1bx,2hj2,2hj3,8jm6,6sf3,2bda,2o0f,2kv2,nce,a1j1,2hq6,2hq7,8jta,8jtr,2bke,2o7j,2l26,nji,a1q5,2hxa,2hxb,8k0e,8k0v,2bri,2brj,2l9a,2brz,nqm,a1x9,2i4e,2i4f,8k7i,8k7z,2bym,2byn,2lge,nxq,a24d,2ibi,2ibj,8kem,8kf3,2c5q,2c5r,2lni,o4u,a2bh,2iim,2iin,8klq,6ten,2ccu,2ccv,2lum,2lv2,a2il,2ipq,2ipr,6tla,jgpb,2m1a,j11r,lcu,lda,a2pp,a2pq,a2pr;-1,a,-1,m7m,meq,mlu,msy,n02,n76,nea,nle,nsi,nzm,o6q,odu,oky,os2,oz6,p6a"
	</script>
	<script type="x-shader/vertex" id="blockVertexShader">
		attribute vec3  aVertex;
		attribute vec2  aTexture;
		attribute float aShadow;
		varying vec2  vTexture;
		varying float vShadow;
		varying float vFog;
		uniform mat4 uView;
		uniform float uDist;
		uniform vec3 uPos;

		void main(void) {
			vTexture = aTexture;
			vShadow = aShadow > 0.0 ? aShadow : 1.0;
			gl_Position = uView * vec4( aVertex, 1.0);

			float range = max(uDist / 5.0, 8.0);
			vFog = clamp((length(uPos.xz - aVertex.xz) - uDist + range) / range, 0.0, 1.0);
		}
	</script>
	<script type="x-shader/fragment" id="blockFragmentShader">
		#ifdef GL_FRAGMENT_PRECISION_HIGH
			precision highp float;
		#else
			precision mediump float;
		#endif

		uniform sampler2D uSampler;
		varying float vShadow;
		varying vec2 vTexture;
		varying float vFog;

		vec4 fog(vec4 color) {
			color.r += (0.33 - color.r) * vFog;
			color.g += (0.54 - color.g) * vFog;
			color.b += (0.72 - color.b) * vFog;
			return color;
		}

		void main(void){
			vec4 color = texture2D(uSampler, vTexture);
			gl_FragColor = fog(vec4(color.rgb * vShadow, color.a));
			if (gl_FragColor.a == 0.0) discard;
		}
	</script>
	<script type="x-shader/vertex" id="2dVertexShader">
		attribute vec2 aVertex;
		attribute vec2 aTexture;
		attribute float aShadow;
		varying vec2 vTexture;
		varying float vShadow;

		void main(void) {
			vTexture = aTexture;
			vShadow = aShadow;
			gl_Position = vec4(aVertex, 0.5, 1.0);
		}
	</script>
	<script type="x-shader/fragment" id="2dFragmentShader">
		#ifdef GL_FRAGMENT_PRECISION_HIGH
			precision highp float;
		#else
			precision mediump float;
		#endif

		uniform sampler2D uSampler;
		varying vec2 vTexture;
		varying float vShadow;

		void main(void) {
			vec4 color = texture2D(uSampler, vTexture);
			gl_FragColor = vec4(color.rgb * vShadow, color.a);
			if (gl_FragColor.a == 0.0) discard;
		}
	</script>
	<script type="application/javascript">
window.canvas = document.getElementById("overlay")
window.ctx = canvas.getContext("2d")
window.savebox = document.getElementById("savebox")
window.boxCenterTop = document.getElementById("boxcentertop")
window.saveDirections = document.getElementById("savedirections")
window.message = document.getElementById("message")
window.worlds = document.getElementById("worlds")
window.quota = document.getElementById("quota")
var hoverbox = document.getElementById("onhover")
ctx.canvas.width  = window.innerWidth
ctx.canvas.height = window.innerHeight

/* Set this text editor to max width by copying this into the JS console:
document.getElementsByClassName("_1chbfei")[0].setAttribute('style', 'max-width: 100vw !important')
*/
var MathGlob = Math
function MineKhan() {
	let Math = MathGlob
	let setPixel, getPixels
	let textures = {
		grassTop: function(n) {
			let r = 0, g = 0, b = 0, d = 0
			for (let x = 0; x < 16; x++) {
				for (let y = 0; y < 16; y++) {
					d = Math.random() * 0.25 + 0.65
					r = 0x54 * d
					g = 0xa0 * d
					b = 0x48 * d
					setPixel(n, x, y, r, g, b)
				}
			}
		},
		grassSide: function(n) {
			let r = 0, g = 0, b = 0, d = 0
			let pix = getPixels("0g0g70ordrzz0u30g730wa4vzz0xnyl8f11lrk7315qj7jz1fh47pb6553365533033636350335403653650063306333633300635163503655353653535605335031350330553500033033366333433663663535336655335055335553353530355333033503300333336635353663650660554353355635155305303053556333333366353323553060365553063030663533555365534355335530")
			for (let i = 0; i < pix.length; i += 4) {
				setPixel(n, i >> 2 & 15, i >> 6, pix[i], pix[i+1], pix[i+2], pix[i+3])
			}
			for (let x = 0; x < 16; x++) {
				let m = Math.random() * 4 + 1
				for (let y = 0; y < m; y++) {
					d = Math.random() * 0.25 + 0.65
					r = 0x54 * d
					g = 0xa0 * d
					b = 0x48 * d
					setPixel(n, x, y, r, g, b)
				}
			}
		},
		leaves: function(n) {
			let r = 0, g = 0, b = 0, a = 0
			for (let x = 0; x < 16; x++) {
				for (let y = 0; y < 16; y++) {
					r = 0
					g = Math.floor(Math.random() * 30 + 100)
					b = Math.floor(Math.random() * 30)
					if (Math.random() < 0.35) {
						a = 0
					} else {
						a = 255
					}
					setPixel(n, x, y, r, g, b, a)
				}
			}
		},
		oakPlanks: function(n) {
			let r = 0
			for (let y = 0; y < 16; y++) {
				let a = (y & 3) === 3 ? 0.7 : 1
				for (let x = 0; x < 16; x++) {
					let mid = x === 8 && (y & 7) > 3 && a === 1 ? 0.85 : 1
					let rit = x === 15 && (y & 7) < 3 && a === 1 ? 0.85 : 1
					r = (Math.random() * 0.1 + 0.9) * a * mid * rit
					setPixel(n, x, y, 190 * r, 154 * r, 96 * r)
				}
			}
		},
		hitbox: function(n) {
			for (let x = 0; x < 16; x++) {
				for (let y = 0; y < 16; y++) {
					setPixel(n, x, y, 0, 0, 0, 255)
				}
			}
		},
		dirt: "0g0g70ordrzz0u30g730wa4vzz0xnyl8f11lrk7315qj7jz1fh47pb6553365533033636350335403653650063306333633300635163503655353653535605335031350330553500033033366333433663663535336655335055335553353530355333033503300333336635353663650660554353355635155305303053556333333366353323553060365553063030663533555365534355335530",
		stone: "0g0g40sywflr0wb8hdr0zdjj0f13tzldr3333211210112222221212222220012121001110111222222233232233222111122111212333312223222222211010131223331331112222110010112211122233323223332222212232223332233332021211001212211122222332222233232111232112200101332112211122111321122222222233332222221123322122",
		logSide: "0g0g60fl1ssf0l5j1fj0qftm2n0wa7mdb14cs7wf16az8xr3143304330341432315230523034133230223052313113324032313232301342413230325232314343134131524131432313422343433143230343243342324331053324324242433315332332414303333432303231430331343230533053135133424052303323531343314231333343143340313114334314134131331432",
		logTop: "0g0g90l5j1fj0qftm2n0wa7mdb0z2esxr15quebj189da7z1cpma671f7ppfj1hzyayn1012101120110111077776768667777017334454555544811738877776777471164766666666756107576445544674601646636666466471165764655656756116576465464674610657646666566460164764434556756116576666666674610757767777787460175454444444447117776676686677711011101120110211",
		bedrock: "0g0g509gy58f0e7f7r30o8fd330rkrev31627mkf3111124324211212133434341443012110110111412224232433202422111112014111121134433112221221102211014432344323443410222122211011213234421122344344442110121213211143334134410144431102221123442334402111321134111112343420211101234433211211234421121011044312301123",
		glass: "0g0g50ybfh8f0znkiyo12rzshr1au95hb1lytipr4444444444444443411111111111111341114111111111104114111111111110413111111111111041111111111111124111111111111110411111111111111241111111111111124111111111111112411111111111111241111111111111123111111111111412411111111111411231111111111111133323222222222233",
		cobblestone: "0g0g60muaccf0r0pekf0un11q711vr5rz1a8mosf1ef1r0f2144011454313543145330554330132314342143342101321132113232134310021354131154443152453321033543234313433211243215332233213541231321542213533311021543232233121341323231101221044532211235411035532354215434213323154331432332113244323212332143111311232121135432",
		mossyCobble: "0g0gb0muaccf0mupnnj0p38xdr0r0pekf0rbmj9b0un11q70w1wkxr0y07svz11vr5rz1a8mosf1ef1r0f4199211276438a9619a8812764813858398951644251118533852182851464110531183233866642a176895308948428981498852118851988111851664158385117641484642305126244558824124185442111155214698112124761318998127651764653885847488164588511858685851588531841183352111338a984",
		stoneBricks: "0g0g70p2gyyn0rkrev30tj2nlr0xf9ou70zdjj0f12psrnj17g8flr5666666666665550645455555444445065454444445534406434554345434330632334544334324053244333345324302222222222222220110011000111111166666650566666663555544065455554544544306435354445544320634344454444343053345433332322305443344322222220222222221111110000111111",
		mossyStoneBricks: "0g0gc0mupnnj0p2gyyn0p38xdr0rbmj9b0rkrev30tj2nlr0w1wkxr0xf9ou70y07svz0zdjj0f12psrnj17g8flrab3668863b88a680b9a28683a9999332ba926363996a2931b9792a679a979721b737793993697591a72397773632297075225752332277924410441110000444886bbba1abbbb6883aaaa991ba9aaaa6a99a9971b97a7a399aa99351b797992a99997371a689a97777573371a897799755223791722757754000041110004400",
		bricks: "0g0g90vz62nz0yhavi712oqn7j13rinsv173m8lb193f4zj1b1w1rz1d7u7sv1j1u51b7742888777458777443513444435144410060033100503112256522225565222887747458777474214444315133333151341110600133105522225565522225677458887474588774435344444153444110511331106133325565222225652224777474287774745144444353444441501111106011111065222225655222566",
		coalOre: "0g0g70ehg7wf0hjr9j30j7xaf30sywflr0wb8hdr0zdjj0f13tzldr6556544543445666554536666553335454331453344511556665655105655644455443346545645556553215542143464552111065105555433556663334466661156543215455645565354100056665354514334663354455555666634106655443366412111054665105556005455554456665566544455555554655555566",
		ironOre: "0g0g80sywflr0wb8hdr0zdjj0f13tzldr1cpl2bj1gbvabj1o4exa71qwyvb33223211210112333221203333220002121005120011265223332322642322311122110013212312223220762217510131227655432542222100223330001133336523210762122312232021644423332021251001330021122222333301643322110033167666421332542223442122221123332233211122222221322222233",
		goldOre: "0g0g80sywflr0wb8hdr0zdjj0f13tzldr1x01czj1y6gem71z13ncv1z141z33223211210112333221203333220002121005120011265223332322642322311122110013212312223220762217610131227655432542222100223330001133336523210762122312232021644423332021251001330021122222333301643322110033167655421332642223442122221123332233211122222221322222233",
		diamondOre: "0g0g80h634zj0sagdtr0sywflr0wb8hdr0zdjj0f13tzldr1845xbz1ndl24f5445433432334555443425555442224343221342233461445554544604544533344332235434534445442764437632353447611054104444322445552223355556145432764344534454243600045554243413223552243344444555523605544332255367611043554604445004344443345554455433344444443544444455",
		redstoneOre: "0g0g90sywflr0wb8hdr0zdjj0f13oi67z13tzldr15wexa71b68mbj1f24cfz1yr4gsf4224211210112444221204444220002121005120011285224442422832422411122110014212412224220862218610141227655342532222100224440001144448524210862122412242021633324442021251001440021122222444401834422110044168655321442832224332122221124442244211122222221422222244",
		lapisOre: "0g0ga04hvenz04hvl6n04ihywv066fd3306r2ozj08z4sfz0sywflr0wb8hdr0zdjj0f13tzldr9889877876778999886669999886668787454386777813889889926329989977788776679867978889866428862576797861242398238888723679978767799993189872643386678998687222236258686627661237725788300799668893588779906612366339998700381039799887783339899877788888899888888899",
		emeraldOre: "0g0g7004swsf06mdmv30sywflr0wb8hdr0zdjj0f13tzldr1ohjdhb5445432232334555443445615442334343223310333422445555225555546133344361324555104445441061243255353445551054434444332232552323355555545461442244534444441053615224243433223310361344444556155551044223455103322553261334455444344441045554455433344554443544444455",
		coalBlock: "0g0g501e50xr03md24f05ul3b308mtq0v0bf3ri73322122002210012222121000210123321000122000022221001243222202210001233222100210020222221000001220132211001122222022210122343221002110123322210000012123221103200212122210002211232102112210012230002113432123322000123420023221000123210012221001222212212221000",
		ironBlock: "0g0gb1dawbnj1fj5rlr1hrdssf1m7r1mn1nlyvwf1pa4wsf1qe8xdr1s2ey9r1t6iyv31tqkz5r1ver01r32233333333222232aaaaa9998777772277777777777777105555555666444402aaaaaa999777771277777777777777105555566664444402aa9999977777771277777777777777105555555566644402aaaaaa999977771277777777777777105555556666444402aaaa9999777777127777777777777712222222112111111",
		goldBlock: "0g0g91kr8um71mphb0f1w77ain1xakkqn1ypvwu71yr43jz1yzk7pb1z0cef31z10mwv2222332223333221285577888776688125664877623324812564877462224471374777462264467137777462267762302877444667762330287444664462232037444664466222613744664466662461364667766666742032667762262776203267762332446261334462332666224132322332662264701101100011001100",
		diamondBlock: "0g0g90434min061d2in0h634zj0l2fpxb0sagdtr0vckf0f1845xbz1ndl24f1z141z33333223332222331378866777664477138445766432235713845766543335561265666543345546126666543346643203766555446643220376555445543323026555445544333412655445544443541245446644444653023446643343664302346643223554341225543223444335123233223443345601101100011001100",
		redstoneBlock: "0g0g50vx660v153407319j36671gh49a71runlz34444444444444444433433222334333443342202222232344332311001120234443211012011244443210000000042344302100000011134421100000000122442231000000111344324110210111234432110004001224443321101001110344322211111122224443124211022323443334433223333344444444444444444",
		lapisBlock: "0g0gd05lqqkf06zt0xr07js8hr07tw35r084kzr308e6ein08e99fj08yjpq708ys8ov0an2j270c0w4cf0dp94hr0fdf5kv98999989cb848484878b78736733677197b8867767623765967877377863366597687666378a63759a77776636a7736197a767676236763596763666a6233625c636636376632775c633687363332371963237873676327186672236338763619763722332677630877633332336667143766633633367708111111610220000",
		emeraldBlock: "0g0g606lfrb306mdmv307ei5fj07xmdbz0iaro5b10c5ptr0000000000000002055555454551144305000000200002430404555411114243050500000002425305050555445212130405054411421203040405451142120305040411020202130404041122120213042105410112420301212222222242030405510000441213012222222222224301011001110014532333333333333332",
		tntTop: "0g0g704qh5a70nyecxr13jyl8f14a4flr1d4tukf1otd8u71szz8jj5665566556655665622462246224622462136210012300234431403344004433566006655660566562246204121402246211120000231023443341000111403356651000000506656211020001140224621360200120112344331031140344335661560500611665621462146124612462236223622362234433443344334433",
		tntSides: "0g0ga07ipw5b0fbhzwf14a4flr1d4tukf1gwtvcv1ldqupr1otd8u71pk09vj1szz8jj1z141z38863886388638863663266326632663266326632663266326632663266326632663266326632663295775577755777799711071550711059745055115157177795717717115505479750571550550759444444444444444433223322332233226632663266326632663266326632663266326632663266323332333233323332",
		tntBottom: "0g0g413jyl8f14a4flr1d4tukf1otd8u72332233223322332300130013001300130013001300130011111111111111111233223322332233230013001300130013001300130013001111111111111111123322332233223323001300130013001300130013001300111111111111111112332233223322332300130013001300130013001300130011111111111111111",
		acaciaLogSide: "0g0g60ma181r0oi99fj0pcavi70t8nim70y9464f139ktmn3143304330341432315230523034133230223052313113324032313232301342413230325232314343134131524131432313422343433143230343243342324331053324324242433315332332414303333432303231430331343230533053135133424052303323531343314231333343143340313114334314134131331432",
		acaciaLogTop: "0g0gb0j7rlz30kvxmgv0ma2nen0o889hb0t8nim713rcxdr16jehof18hk3r31c3oo3j1fprugv1hy2osf432332211231433449999898a889999329556676777766a2395aa999989996910869888888889782197986677668968318688588886886932879868778789784487986876868968448798688887886833869866567789782287988888888968219799899999a96811976766666666691099988988a8899933412233444322114",
		acaciaPlanks: "0g0g711t8qgv13rcxdr16jehof18hk3r31c3oo3j1fprugv1hy2osf5456666656666652554423455544553345554543333445522112210011010010563666636665443545543432344555543345444255544333001121000011121056654466656666535455554333434332654433334444335300122100012110006556655366646566445533433555544443345432554333330110012221010000",
		birchLogSide: "0g0g80f1fcov0qqliwv1gxap6n1o60u7z1ptrf271uar6db1uum5mn1z141z36643366634663366346666777634443677744367666636777732100136777737366321101377631211336344363331001266344677766532343777777334556376336775577775777764455577766336336777766634477636777767777577634436633667553210026677763443100000133377761132116331677764336336",
		birchLogTop: "0g0ga0mk6h3316m5am719xxgqn1cg9ce71f8hx4v1jowirj1nv4jcv1nvimm71tgjy7z1z141z39818811001809889966665657556666816223343444433718627766665666360153655555555645106465334433563580535525555355368154653544545645995465354353563599546535555455358853653323445645115465555555563510646656666676350064343333333336016665565575566688901188999811009",
		birchPlanks: "0g0g717znmrj19xxgqn1cg9ce71f8hx4v1jowirj1nv4jcv1nvimm75456666656666652554423455544553345554543333445522112210011010010563666636665443545543432344555543345444255544333001121000011121056654466666666535455554333434332654433334444335300122100012110006356655366636566445533433554544443345432554333330110012221010000",
		darkOakLogSide: "0g0g60besef30dcwlbz0e6y70f0hj7ev30klcs8v0oho0e73143304330341432315230523034133230223052313113324032313232301342413230325232314343134131524131432313422343433143230343243342324331053324324242433315332332414303333432303231430331343230533053135133424052303323531343314231333343143340313114334314134131331432",
		darkOakLogTop: "0g0gb08ml79b0auqebj0dcmqdb0e6y70f0f117gf0g4r4730h8wirj0hj7ev30kb0idb0lz2akf0n393wf741441100140744779999898a889999419225565666655a1492aa999989995903859888888889681096985566558958408588288885885941869858668689687786985865858958778698588886885844859855256689681186988888888958109699899999a95800965655555555590399988988a8899944701144777411007",
		darkOakPlanks: "0g0g70bejy0v0dcmqdb0g4r4730h8wirj0kb0idb0lz2akf0n393wf5456666656666652554423455544553345554543333445522112210011010010563666636665443545543432344555543345444255544333001121000011121056654466666666535455554333434332654433334444335300122100012110006356655366636566445533433554544443345432554333330110012221010000",
		jungleLogSide: "0g0g90h96cxr0htdywv0m9k4xr0ne277j0orqc5b0rkbldr0sxvim70wunksf0ys83cv4688422222666444444114414441001111137510011441866644668842422224146644411143573444422235311010006646442222444886101000466412222444688411068844441122575311222100755444666664355741100112241201661144866643341111623533422111444644111004661664444664122244442222",
		jungleLogTop: "0g0g90h96cxr0htdywv0rkbldr0ys83cv160fym7188mku71batekf1f77h1b1h5ei2n3212210011213223377776768667777217444454555544812748877776777470164766666666756107576445544674620646646666466472165764655656756336576465464674633657646666566462264764444556756106576666666674600757767777787460175454444444447117776676686677722310122333211013",
		junglePlanks: "0g0g70sxkd1b0xdxkov160fym7188mku71batekf1f77h1b1h5ei2n5456666656666652554423455544553345554543333445522112210011010010563666636665443545543432344555543345444255544333001121000011121056654466666666535455554333434332654433334444335300122100012110006356655366636566445533433554544443345432554333330110012221010000",
		spruceLogSide: "0g0g60csc9vj0cskpof0dmmb5r0geuxof0lf4i670nnb4sf3243304330342431325130513034233130113051323223314031323131302341423130315131324343234232514232431323411343433243130343143341314332053314314141433325331331424303333431303132430332343130533053235233414051303313532343324132333343243340323224334324234232332431",
		spruceLogTop: "0g0g80ix87pb0nnb4sf0p1n6db0qzu7zz0v5xypr0xy569r106bshr11ueyv31012101120110111066665657556666016223343444433711627766665666361153655555555645106465334433563501535525555355361154653533545645115465353353563510546535555455350153653323445645115465555555563510646656666676350164343333333336116665565575566611011101120110211",
		sprucePlanks: "0g0g80nnb4sf0p1n6db0qzu7zz0v5xypr0xe36rj0xy569r106bshr11ueyv36567777767777762665523566655663356665643333556622112210011010010673777737776553656653532355666653356555266655333001121000011121067765577777777636566665333535332765533335555336300122100012110007367766377737677556633533665655553356532665333330110012221010000",
		sand: "0g0g61m6x62n1nb9nnj1opn5dr1r80f7j1scbi0v1u0izgf4223213232132313122121130142502432011422222121122331213133132122125213232322122321223332123122121421151211022121212212212111242112322310131232124212221120212231202321232232012311223212331112121213132145321123323230232323221223235332323203223232332321223232",
		gravel: "0g0g80rufq4f0vqwlbz0zxiprz125i9rz15rvcan1627mkf1d0twqn1dackxr0341152512122521522122312102333522103133522351352232321522512322132741122210253202140133526552213104226515530122553253522311225353521223310256122311652152322132123553102521325022533562113225212132222537415525331025232422215235323311243310351274122232321212",
		blackConcrete: "0g0g40149on3028826702882yn028dp8f1330112022012232303130022112212111032203010022012122012222321221011223213030101033110011212233120230013131003200032022012002002112233122202312230200102211312102222122132011021201223320211021220121122122321331201102120210001220112022023302312210123220102110",
		blackWool: "0g0gf0149on3028826702882yn028dp8f03cc2rj03cc3jz03chptr04gg3cv04glqf305kk3y705kpr0f06oo4jj07ss54v08ww5q70a106bj46348b45ab13993299eebb7742570367bc77dc97bcbbdeb996bc768c47cc96ec9749bb115953bb31314c414641672547eebb8879bea7eeb966eebacc45bca9ccbb35ca4657528733577b117949ee7beeccbbecbacb799839349966bb445911796611cd318b9bee92badecb9717bc77cedc97c99beb559b6424c946cd76ac44bc",
		blueConcrete: "0g0g30c98pof0c98qgv0c9ecqn1000001101000201011001000101120101211111010200000001000110100100220110011001121111001100100100010200102101101000000011110001101010101011020111110000000101121111101100100100010110111010210111001101000100000111110100101111000120000010100000110001200110010002",
		blueWool: "0g0gj0c98pof0c98qgv0c9ecqn0c9edj30ddcr270ddidbz0ddie4f0ehgrnj0ehgsfz0ehmepr0ehmfi70flkt1b0flqfb30flqg3j0flw2db0flw35r0gpugov0gq02yn0gqbd3335237c44ac12992289iidc6632460256de67ge96cebbhic985ce657e46ee85ie9648cc114942cc21214e413541562436iidc7769dia6iic955iicaee34cea9eecb24ea4546427622466d116949ii7biieecciecaed699728249955cb344911695511eg217c9bii92bahiec9617be67eigf86e99cid449b5324e935eh65ae34de",
		brownConcrete: "0g0g30pl5gqn0qp3u9r0qp9hbz0211211202222221222122211211122121011102222222212211200222112101121111211111222121222122122221201212121222112122222221220222222122221201121212022122122110221211122221211011221212121010121011111212122221121221222212122112112112211010222111121211220222221122",
		brownWool: "0g0gi0qp3u9r0qp9hbz0rt7uv30rtdh4v0sxbunz0sxbvgf0u1a8zj0u1fv9b0v5e8sf0v5e9kv0v5jvun0w9i9dr0xdgmwv0xdm9z30yhkni70yhq9rz0zloo3j0zluadb35228d45bd12aa219bhhed7721570257ef77gfa7dfccghdb95df758f47ff95hfb749dd115a52dd21214f413541571526hhed887aehb7hhda55hhdbff25dfbbffdc25fb4557518722576e117b4bhh7chhffddhfdbfe7ab82924bb55dc245b116b5511fg218dachhb1cbghfda717cf77fhgg97fabdhe55ac5214fa25fg75bf24ef",
		cyanConcrete: "0g0g305objsv05obklb05oh6v31112010122111202100121222111122012212211101111202102221210222122211111211221111011021102021212212220211021022022201210110010212210211110202101010201110112020221222112102111202212110222110211221001010211001221212202222122111221102211100222112011211120220211",
		cyanWool: "0g0ge05obklb05oh6v305omt4v05omtxb05osg7305oy2gv05p3pj305p9bsv05p9clb05peyv305pkl4v05pklxb05pq87305pq8zj242269347912662167dda95521450145ab55cb659b88cd97649b546b35bb64db7536991146419921113b312431451424dda96656ad75dd9644dd97bb249b77bb9814b73445416521454a115737dd58ddbb99db97ba56762623774498234711474411bc116968dd7187cdb965158b55bdcc65b679da44684213b624bc547b23ab",
		grayConcrete: "0g0g20ehlvr30flk9a70000000000000000000000000000000000000000000000000000000000000000000000000000100100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000010000000000000100000000000000000001000000010000",
		grayWool: "0g0gd0ehlvr30flk9a70flpvjz0flpwcf0flvim70gptwxr0gpzjzz0htxxj30hu3jsv0hu3klb0iy1y4f0iy7ke70iy7l6n333359337803663157cca85531350135ab55cb658b88cc87539b545b35bb53ca7535990036329930103b303330350335cc995556ac75cc8633cc87ba339b77ba8813a73435305532355a005737cc58ccab88cb87ba56753533773498333700574300ac205968cc7087cca865058b55bccc55b679ca33684313a634bc537a33ab",
		greenConcrete: "0g0g20k2mku70k2s73z0001000100111100101010100101101101101100111010010111001001011000100001100011000100101010110101111010000001011001001000100001010110101110010011010000101011110000010110101000000001010000110101011101000111110011101010011000111100001100011000000111101001101100",
		greenWool: "0g0gh0k2mku70k2s6bj0k2s73z0l6qjun0l6w64f0l71rlr0mb054v0mb5qm70mb5ren0nf9qf30nffcov0ojdq7z0ojjbpb0ojoxz30pnnbi70pnsxrz0rw0y6746447c45ab1499419aggcb8841580168ce88ee98bebbfgba96ce867e48ee96gda849cc125953cc41114e424642681546ggcc7789cga8ggb966ggbaed45ceaaedbb15da4658517843586c21894agg8bggdebbgebaec89a749449966cb445a116a6621de327c9bgga1bafgdb9828be88egee98e9acgc559b6414d946ef86ad44ce",
		lightBlueConcrete: "0g0g3090ti4f090z4e70a4xipr2120111111121222222121122112211121121211112221221111102221122212112021111111122111112111112121211222221111122121212121112021122112211121211211111121220111212121111121222001122211222221022122111011221111111021211221211211121112212111111122121111211112222111",
		lightBlueWool: "0g0gq090z4e70a4xipr0a534zj0a58r9b0b974sf0b9crun0b9ie4f0cdgrnj0cdmepr0cds0zj0dhqein0dhw0sf0dhw1kv0em01dr0em5nnj0fq9o8v0fqfain0gudou70gujb3z0hyhon30hynawv0hynbpb0j2lp8f0j2rbi70k6pptr0latpmn7b57fm89ik26ff63fippnkdd739d04benodepogdkojjppkifblodcfo8doofbpoie8fml21af95mm62428o817b81bd397cppmlffefnpidppkgbbppkioo79loiiookj4aoi8cad93fd55adcn22dh8ippejppookkpokiondfif6f68hhbcmj78ai22cicb22op51fmfjppi3jippokfd2ejoeeoppofdofilpn9agjc738og7copebio78no",
		lightGrayConcrete: "0g0g20yjgg730yjggzj1000110001001010100010000000011101100010001001011010001100101010001000000000000010100000000100010100000000001010100010001000000000100000110000100001100000011101110001001011001001001001011000000000011001001001001010000000010000000010100110000000001000001001",
		lightGrayWool: "0g0gi0yjgg730yjggzj0znkgsf0znkhkv10rohdr10roi6711vshz311vsirj11vy5tr12zwjcv12zwk5b1440jy7144670f1584kjj1584lbz16c8l4v16c8lxb17gclq745339e55bd1399329bhhfd7732570257ff78hfa7dfcchhdb95df769f57ff95hfb759ed115953ee31215f514551572537hhed9979fhb7hhda55hhdbff35dfbbgfdc25fb5657529733577f117b5bhh8chhfgddhfdbgf79b93935bb56ec355b117b6511fh319e9chhb2cbhhfd9718cf78fhhg97f9bdhf55ac6325fa36fh75bf35ff",
		limeConcrete: "0g0g30ppd5a70ppirjz0qth5331121111111100111111111110111110111010211100110111211111211101111112111111111111101110111011110211011011110111110102111110100111000110112112110211112112112111212111111111111111011111011100101111111111212111111111112010011011221111111110111120011110111101111",
		limeWool: "0g0gg0ppirjz0qth5330qtmrcv0rxl4vz0rxqr5r0t1p4ov0t1uqyn0u5t4hr0u5yqrj0v9x4an0va2qkf0we143j0xi53wf0ym3hfj0ym94hr10uh5of35237c44bb1299228affcb6632460257cd67ed96bdbbefba85bd657d46dd85fca748cb104942cc21214d403540562435ffcb7779cfb6ffb955ffbbdc34bdbaecbb24cb4546427622465c01694aff7bffcebbfdbbec69a728249955cb344a105a5501ce207c9bffa2bbefcb9607bd77dfee86d9abfc449b5324c935de75bc34cd",
		magentaConcrete: "0g0g419jw2rj1anugan1ao02kf1ao03cv2233313332221332333333233213322333223332331233333313323103121223222131233211303233130230322231223302323103002220333103232232223333313231221331233333231232212303302330122232333333332123320111033031332321233232303322232223332223231233212323332233222231230323",
		magentaWool: "0g0gs1ao02kf1ao03cv1brygvz1bs435r1bs43y71cw2hhb1cw83r31cw84jj1e06i2n1e0c4cf1e0c54v1f4ainz1f4g4xr1f4g5q71g8ej9b1g8k5j31g8k6bj1hcijun1hco64f1hco6wv1igmkfz1igs6pr1igs7i71jkw7b31jkw83j1kp08ov1lt49a71mxdwxr6945dl77ij14ff43ehrrmjba537a039cmoacqogajojjqrjhe9koa9do7booe9rnhc7elk118f74ll41317o7169719a275arrmkddcfmribrrjg99rrjion57koihonjj38ni798a72db448bam11bh7hrrcjrrnojjrojiomafhd4e47hh99lj578h11ah9911nq41dlfjrrh2jiqrnjfa1cjoccorqpebofhkrm78gj9537ng59oqc9in57mo",
		orangeConcrete: "0g0g21p59iwv1q97wfz1011110111101111111011111110000111101110100111111110011111011001001101110110111111111110111111011111101110111111110111111111111111011110111101111011101101101111010010111111110110101110010011101111111010101001101111111011111110111111111001111111101111111111",
		orangeWool: "0g0gm1q97wfz1rdbw8v1rdbx1b1rdhjb31shfwu71shfxmn1tljxfj1tljy7z1tlpkhr1upnytb1uptl331uptlvj1vtrzen1vtxlof1vtxmgv1wy1m9r1wy1n271wy79bz1wycwe71wyijgf1wyo5q71wytssf46239f55de02aa219dllhe8731570268hi79kib7eieelled96fi779i58ii96lhd859ff005a52ff20205i504650671537llgf998ahld8lleb66lledih35fiddihee25hd5757519822587h008c5dll9ellhieeliedih7ad92925cc67fe355d007d7600hk209faelld1edllhea709ei89ilkj98iadflh55be7315hb37il86dh35hi",
		pinkConcrete: "0g0g31ltks8v1mxj5rz1mxj6kf1122212121112211111211211211122112111221111111121211212111122211111112112121112111111111111112111212221121111111212211112101110212211211122111211112212111211110211211211211111111121212221211121111112212211121211111211212211111111111121112111211212122122111",
		pinkWool: "0g0gv1mxj6kf1o1hk3j1o1n6db1p5r6yn1q9v6rj1q9v7jz1rdz7cv1re4uf31si37y71si8u7z1tm78jj1tmcutb1tmcvlr1uqgven1uqmigv1uqs4qn1vuqj271vuw5bz1vuw64f1vv1se71vv7fgf1vvd1q71vvd2in1vviosf1vvipkv1vvobun1vvocn31vvtywv1vvzlz31vw588v1vw591b6a46em78jk25gg53fjuuokdc638c03adoqcesqhckqkktukjfalqcbeq7dqqfaupjd7fml219g83mm52327q716a71ac386buunleedgoujduukhaauukjqp68lqjjrpkk39pj7b9c83ed439dbo12di7juuekuuprkkuqkjrocgje5f57iiabmk679j22bjba12ps31emgkuuj3kjtupkgc1ekqdequssfdqgjluo89hkb637ph6bqtdajp67oq",
		purpleConcrete: "0g0g40qo16v30rrzke70rrzl6n0rs57gf3222322033323333333312320220233231302222232332333202332233033330333322320012333323333330233022223332223332223232323303323233332332021220323110033223333322032332312323332322322202232223033232221223233023333332022233332332233232023333233223032323332323323332",
		purpleWool: "0g0gm0rrzl6n0rs57gf0sw3kzj0sw3lrz0u01zb30u07lkv0u07mdb0v45zwf0w84dfj0w84e7z0xc8e0v0xc8etb0yg6scf0ygcem70zkasxr10o96gv10o979b10oetj311sd72711sd7un12wh8fz154uxhb47349e45ce13aa32acllfe8742570279fh79jhb7ehddkleca7eh779h48hha7lgc94aee116a52ee31214h414741771547llfe999aflc8lleb77llechg45ehcchged26gc4767519832687f118c4cll9dllgheelhechf7ac93a34cc77ed446c117c7711gj219eadllc1dcklgea719dh99hljia8hacelf56bd7424gb47hk97cg44fh",
		redConcrete: "0g0g112voa9r0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",
		redWool: "0g0gd12voa9r13zmnsv153l1bz167jev3167p14v17bnenz18fls7319jprzz1ano5j31ano6bj1brmjun1brs64f1f3yku7241258227712662157cc9754212401459b45bb647b77bc77548b445b25bb54ca7525881036218821112b202420441224cc8855569c75cc7644cc77ba228b77ba7713a724342155113549015627cc57ccab77cb77b946752522664487223711474401ab105867cc7177bca764057b55bcbb55b678c923674212a624bb547a229b",
		whiteConcrete: "0g0g31ktui9r1ku04jj1lxyi2n1121212211221121111221111121122111211111121112111212112211111211212222111111221112211112101110211111122211211211111111212221111112212121212222111121122211111111222111111112121222121111111111211121221112221111121222121112212122111221211212111121221211221212",
		whiteWool: "0g0gn1lxyi2n1lxyiv31ly454v1n22inz1n22jgf1n285q71o66j9b1o66k1r1o6c6bj1paajun1qeekfz1ricyrj1riil1b1smgykf1smmlmn1tqkz5r1tqqm7z1uuozr31uuumtb1vyt0cf1vyynen1x2x0xr1y711j37a56dj89hi26ee63egmmliba639a04acllacmlfailiimmigeajlaadl8blleamlgc8ejj219e94jj62429l817a81aa396ammkjddcelmhbmmifaammihll69jlhgllii49lh8a9a93db549bal12bg8gmmcimmlliimlihllaegd6e68ggaaji689g22agaa12lm41djeimmg3ihmmliea1cilcclmmmeblegjml99fia638lf6almcahl68ll",
		yellowConcrete: "0g0g41to1w5b1us09of1us5vy71us5wqn2111111122222221232021021213122222211020112110121211022201012212122222312211221122213110202011133121132211112221221211211111112120231210211111201132001211212111211102220222021102211223011100222121202222222132111211111112111112021121120222221222011012122121",
		yellowWool: "0g0gj1us5vy71usbj0f1vw9wjj1vwfitb1vwfjlr1vwl5vj1vwl6nz1vwqsxr1x0p6gv1x0utj31x10fsv1x10glb1x163nj1y54h6n1y5a48v1y5a51b1y5frb31y5fs3j1y5lf5r45239e44bc0299219biiec7731470158eg78hga7cgcchicb95dg759g47gg95ifb849ed005942ee20104g404540571436iied9989eib7iica55iicbgf34dgbbgfcc15fb4557419722576e007b4bii8ciifgccigcbge79b92924bb55ec345b006b5500fh209e9ciib1cbhifc9708cg88gihh97g9bdie45ac5314fa35gh85bf34eg",
		bookshelf: "0g0gt03fxnnj04laqdb0a0ot1b0b6j6db0c8r6db0deww730df88ov0egz6rj0gpo9330ht5kov0k20av30nf40zj0pnc1dr0qoh8fz0sy416n0w8kcn30wc5n9b0yicu0v11vb08v11vskcf13z03jz16atkvz17fehvj1as1ce71czhmv31e50qv31g6nvgf1gbtpfj1ks44qnommllhlllmmmmlmoo44477444772534oo799kk999ni9637olkffqk99gpjk631lsqffqk64gnik631soqfdqf6gcngf651ookd9kf3c7igf350mlorrsssroorrroolollmmhmllmmmllhoo77227cb7427724ooqk763gck99cb97olpj063gckq4gc10hsqk063a8fqkgcpjsoqf065a87kqgc10omkfe35ccefkcb03oorrsssroorrrrooo",
		netherBricks: "0g0g706o77cv08w9lhb0b4bzlr0dcedq70fkb4sf0gof6670iwn6kf0000000000000000556515666555165532340433333405333432133223321333000111000001110015666544155545540543333306433333143333221433243211000001110000014416641644164414330433063304330423143314321333140111011101110111464414666644166433330433344303333322033333330333",
		redNetherBricks: "0g0g70c7i51b0efew3j0fjiwov0ive1a70nbiubj0svgd1b0v3ir5r0000000000000000556515666555165532340433333405333432133223321333000111000001110015666544155545540543333306433333143333221433243211000001110000014416641644164414330433063304330423143314321333140111011101110111464414666644166433330433344303333322033333330333",
		netherQuartzOre: "0g0gc0hs27zz0m7vq4f0m81d6n0ncb0u70rsft330u2845b0v4m7sv10p0npb1bug2671e4e1vj1n1fv9b1smb9xb1312426644044643344320246610442164643068a921424676466baa866314246766ba8674662643166895678a8544641466565ba95146866310289856642b9742469b814466ab862467ba624646b952364a950268665602426852108b61623214642649a9164941364667689238976124667423804646442246624630246644",
		netherrack: "0g0g70hs27zz0m7vq4f0m81d6n0ncb0u70rsft330v4m7sv10p0npb1312425544044543344320245210442154543012432142456545423545531424565424566455254315431566554244541452054554214565531024541154246642454221445541452456540245455112354554025655200242254210254102321454254122154541354556512234565124556423204545442245524530245544",
		netherWartBlock: "0g0g60of09vj0suze9r0xana4f1539r7j1brbain1g7rcvz0122001222532010222235202110022112111222202202320122201003202242042220021211122103224300222201201022220122252002210210211223102220000221222200222022221132210202012201104100222102201012211021042230122022012022212012022002220222202202220234022205220322022302",
		quartzBlockBottom: "0g0g31sm5mv31tq9ngf1tqfbb32222221111000222121111000002222111100000012222110000001122221110001111000110000011100000110000011111222200001111222222211111111222211000112222220110012222222211222222222210000022222211000000222222110110112222111100112222221100101122222111101222222222210000",
		quartzBlockSide: "0g0g61p9z6kf1qe37y71sm5mv31tq9ngf1tqfbb31uujcov5555555555555555543333222224444153322222234444304222223344433330423333222332222153322222332222215333444422223330544444433333333054433222334444405332234444444430544444444432222154444433222222405444332332334440533322334444443042323344444333311100011111110000",
		quartzBlockTop: "0g0g61p9z6kf1qe37y71sm5mv31tq9ngf1tqfbb31uujcov5555555555555555543333222224444153322222234444304222223344433330423333222332222153322222332222215333444422223330544444433333333054433222334444405332234444444430544444444432222154444433222222405444332332334440533322334444443042323344444333311100011111110000",
		quartzPillar: "0g0g41qe37y71sm5mv31tqfbb31uujcov0202031312130212020302130313031202131313120313020313130213031313131303120302121313020312031203131302131313020303120313031303130312130303131303120213131302131212131312130202120313021213120302031302120313031303130202130303131303120313031213120212131302121202",
		quartzPillarTop: "0g0g51p9z6kf1qe37y71sm5mv31tqfbb31uujcov1021223242413020222122211221122002223434434322223123443344443211113412222221431242442344443244222243242222424423423324244142441222442424324234143244242211423322224423334432442421341222222143111123444444443213222234444443222002211222122112221203142423220200",
		chiseledQuartzBlock: "0g0g61p9z6kf1qe37y71sm5mv31tq9ngf1tqfbb31uujcov0444404333022440043331222204444003322111000444300222223004443331023011101110022103315544432202200110441100220000554444144033344544433204314444440111230011441101054044444432154104400110111004401444454005544440133321100004443002323155440333300444414444132220",
		chiseledQuartzBlockTop: "0g0g51p9z6kf1qe37y71tq9ngf1tqfbb31uujcov0334314232133420021100022000112002044203204421200204120420412021020113032020003102233304212233200000000421110000323433442223344422222222222222220000001321000001044343142143222104011204214110201302130420313020120234032023403002111003201100400222314222133420",
		chiseledStoneBricks: "0g0g70oigd8f0qqoef30sz21vj0xf6vpb0yjgikf11vskcf17g711b6666655666566562644424444224444054110000111123205206665566561530640654434442154064064322334315405205430005421630540632000643062052054300053206306215435655420630641644545432053064163232322215406421110000011530556655666655543053343234433232202000000000000000",
		smoothStone: "0g0g70wb8hdr0yjgikf12zwkxr17gcnb318kgnwf1asop331d0wq9r1011002200220121054556666553445204334454444555501666455566655442255444545666645006555555554343412556664665545550243343443434466116656545555455620555554566656661054544334454454215555666665566622444566454433452165445556555455104456665566544401022112221000121",
		soulSand: "0g0g60egz94v0ht5n270k181z30oho3jz0sxyiv30xeekfz3130033202100434433135531100234004241451321012411423432542212230032442154212211332234104322433212002314322315332220023322345513032322211233445304302332013540423202342330242132302341043213032020354044321232020431445421112202350345131123302354202432103212415",
		glowstone: "0g0g80u1fugv0v5phbz10pn01r11uj6db1kqv1tr1x1ncov1y6jzlr1y711j35420045440276423654011240346654024032201131054033034542017510033014766405664136502566552454236751004554020132450531024010352320465230213276501576442654346640335420454220452013000320356304012311354016754036520357660354215764034654201003242013154216521100013",
		andesite: "0g0g60sywflr0wb8hdr0yjgikf11vsl4v17gcnb31asolxb2114332104423221245323445330122411334410122443224410133445433231235442223333211433323243210013432324542104543333423310154332333433114143343224533143342221154333332321101544332201331254422332333443443233212331543333334533112233301244323223541321322323234432",
		diorite: "0g0g60xfchz311vskcf19of1fj1gd8su71ktouf31smgykf1222352233524355201322135345543151355101325543235255312553213225351243153532255245355541332335235332455214554102243123234555521232203255443244250155213551234541244310134335513055510144221512352542543554223223212343125454353242115521455321245235554124421255",
		granite: "0g0ga0l56fi70plgu0v0yhw0sf1424tmn17eb8cf1aqna4f1e3al8f1e3x7un1jnje2n1qczoxr7434244344046445431548244224422341444335249241464143446145532344234232113754334244255342143347242445524442555322424474302155243346344255522344245535242552464245557314243844212555415442024425030323244424324439435524312355344448553215435547245544733324244425",
		polishedAndesite: "0g0g90oilzi70sz23gf0v7a3270yjgjcv10ru60v11vyakf11w3ugv19okmwv1e4v30f7878888888788785843334442443134084444443376644307416763343446440844442456433334083344333424433318444634666554320833433332123444184562444466776608434433443344540844667633366444081444444664466208466654333134760844433334465334083333664444334406100000000110000",
		polishedDiorite: "0g0g80qqu0ov0xfi5tr11vy6m71asubcv1f94t1b1jpkttr1o60w731ri7bpb7776677777666774764556657643564166764466577434506565333565454441675334576435457176544567733456607566767655346450744765756564534063556655467534516566544565544761664334655465666075673555775644517557654375466340745654576435744072445566545654512101110001100110",
		polishedGranite: "0g0g90l56fi70plgu0v0yhw0sf1424tmn17eb8cf1aqna4f1e3al8f1e3x7un1jnje2n8888786866866565843344345444334374744554442446418444243334553342844444453344443262343344443734428345543644444431844444423445544263422344554433636444433443344442734444444464334284473344244442318455444445543341633443264434455264443444334447412111001110111100",
	}

	let blockData = [
		{
			name: "air",
			id: 0,
			textures: [],
			transparent: true,
			shadow: false,
		},
		{
			name: "grass",
			textures: [ "dirt", "grassTop", "grassSide" ],
		},
		{ name: "dirt" },
		{ name: "stone" },
		{ name: "bedrock" },
		{ name: "sand" },
		{ name: "gravel" },
		{
			name: "leaves",
			transparent: true,
		},
		{
			name: "glass",
			transparent: true,
			shadow: false,
		},
		{ name: "cobblestone" },
		{ name: "mossyCobble" },
		{ name: "stoneBricks" },
		{ name: "mossyStoneBricks" },
		{ name: "bricks" },
		{ name: "coalOre" },
		{ name: "ironOre" },
		{ name: "goldOre" },
		{ name: "diamondOre" },
		{ name: "redstoneOre" },
		{ name: "lapisOre" },
		{ name: "emeraldOre" },
		{ name: "coalBlock" },
		{ name: "ironBlock" },
		{ name: "goldBlock" },
		{ name: "diamondBlock" },
		{ name: "redstoneBlock" },
		{ name: "lapisBlock" },
		{ name: "emeraldBlock" },
		{ name: "oakPlanks" },
		{
			name: "oakLog",
			textures: [ "logTop", "logSide" ],
		},
		{ name: "acaciaPlanks" },
		{
			name: "acaciaLog",
			textures: [ "acaciaLogTop", "acaciaLogSide" ],
		},
		{ name: "birchPlanks" },
		{
			name: "birchLog",
			textures: [ "birchLogTop", "birchLogSide" ],
		},
		{ name: "darkOakPlanks" },
		{
			name: "darkOakLog",
			textures: [ "darkOakLogTop", "darkOakLogSide" ],
		},
		{ name: "junglePlanks" },
		{
			name: "jungleLog",
			textures: [ "jungleLogTop", "jungleLogSide" ],
		},
		{ name: "sprucePlanks" },
		{
			name: "spruceLog",
			textures: [ "spruceLogTop", "spruceLogSide" ],
		},
		{ name: "whiteWool" },
		{ name: "orangeWool" },
		{ name: "magentaWool" },
		{ name: "lightBlueWool" },
		{ name: "yellowWool" },
		{ name: "limeWool" },
		{ name: "pinkWool" },
		{ name: "grayWool" },
		{ name: "lightGrayWool" },
		{ name: "cyanWool" },
		{ name: "purpleWool" },
		{ name: "blueWool" },
		{ name: "brownWool" },
		{ name: "greenWool" },
		{ name: "redWool" },
		{ name: "blackWool" },
		{ name: "whiteConcrete" },
		{ name: "orangeConcrete" },
		{ name: "magentaConcrete" },
		{ name: "lightBlueConcrete" },
		{ name: "yellowConcrete" },
		{ name: "limeConcrete" },
		{ name: "pinkConcrete" },
		{ name: "grayConcrete" },
		{ name: "lightGrayConcrete" },
		{ name: "cyanConcrete" },
		{ name: "purpleConcrete" },
		{ name: "blueConcrete" },
		{ name: "brownConcrete" },
		{ name: "greenConcrete" },
		{ name: "redConcrete" },
		{ name: "blackConcrete" },
		{
			name: "bookshelf",
			textures: [ "oakPlanks", "bookshelf" ]
		},
		{ name: "netherrack" },
		{ name: "soulSand" },
		{ name: "glowstone" },
		{ name: "netherWartBlock" },
		{ name: "netherBricks" },
		{ name: "redNetherBricks" },
		{ name: "netherQuartzOre" },
		{
			name: "quartzBlock",
			textures: ["quartzBlockBottom", "quartzBlockTop", "quartzBlockSide"]
		},
		{
			name: "quartzPillar",
			textures: ["quartzPillarTop", "quartzPillar"]
		},
		{
			name: "chiseledQuartzBlock",
			textures: ["chiseledQuartzBlock", "chiseledQuartzBlockTop"]
		},
		{ name: "chiseledStoneBricks" },
		{ name: "smoothStone" },
		{ name: "andesite" },
		{ name: "polishedAndesite" },
		{ name: "diorite" },
		{ name: "polishedDiorite" },
		{ name: "granite" },
		{ name: "polishedGranite" },
		// { // I swear, if y'all don't stop asking about TNT every 5 minutes!
		// 	 name: "tnt",
		// 	 textures: ["tntBottom", "tntTop", "tntSides"]
		// },
	]
	const BLOCK_COUNT = blockData.length;

	//Set defaults on blockData
	(function() {
		for (let i = 1; i < BLOCK_COUNT; i++) {
			let data = blockData[i]
			data.id = i

			if (!data.textures) {
				data.textures = [ data.name, data.name, data.name, data.name, data.name, data.name ]
			} else if (typeof data.textures === "string") {
				let texture = data.textures
				data.textures = [ texture, texture, texture, texture, texture, texture ]
			} else if (data.textures.length === 3) {
				data.textures[3] = data.textures[2]
				data.textures[4] = data.textures[2]
				data.textures[5] = data.textures[2]
			} else if (data.textures.length === 2) {
			// Top and bottom are the first texture, sides are the second.
				data.textures[2] = data.textures[1]
				data.textures[3] = data.textures[2]
				data.textures[4] = data.textures[2]
				data.textures[5] = data.textures[2]
				data.textures[1] = data.textures[0]
			}

			data.transparent = data.transparent || false
			data.shadow = data.shadow !== undefined ? data.shadow : true
		}
	})()

	let win = window.parent
	let doc = document
	let console = win.console
	let world

	let seedHash
	let hash = (function() {
		let seed = Math.random() * 2100000000 | 0
		let PRIME32_2 = 1883677709
		let PRIME32_3 = 2034071983
		let PRIME32_4 = 668265263
		let PRIME32_5 = 374761393

		seedHash = function(s) {
			seed = s | 0
		}

		return function(x, y) {
			let h32 = 0

			h32 = seed + PRIME32_5 | 0
			h32 += 8

			h32 += Math.imul(x, PRIME32_3)
			h32 = Math.imul(h32 << 17 | h32 >> 32 - 17, PRIME32_4)
			h32 += Math.imul(y, PRIME32_3)
			h32 = Math.imul(h32 << 17 | h32 >> 32 - 17, PRIME32_4)

			h32 ^= h32 >> 15
			h32 *= PRIME32_2
			h32 ^= h32 >> 13
			h32 *= PRIME32_3
			h32 ^= h32 >> 16

			return h32 / 2147483647
		}
	})()
	let worldSeed

	//The noise and random functions are copied from the processing.js source code; these others are polyfills made by me to avoid needing to remove all the pjs draw calls
	let currentRandom = null
	function Marsaglia(i1, i2) {
	// from http://www.math.uni-bielefeld.de/~sillke/ALGORITHMS/random/marsaglia-c
		let z = (i1 | 0) || 362436069, w = i2 || hash(521288629, z) * 2147483647 | 0

		let nextInt = function() {
			z=36969*(z&65535)+(z>>>16) & 0xFFFFFFFF
			w=18000*(w&65535)+(w>>>16) & 0xFFFFFFFF
			return ((z&0xFFFF)<<16 | w&0xFFFF) & 0xFFFFFFFF
		}

		this.nextDouble = function() {
			let i = nextInt() / 4294967296
			return i < 0 ? 1 + i : i
		}
		this.nextInt = nextInt
	}
	let randomSeed = function(seed) {
		currentRandom = (new Marsaglia(seed)).nextDouble
	}
	let random = function(min, max) {
		if (!max) {
			if (min) {
				max = min
				min = 0
			} else {
				min = 0
				max = 1
			}
		}
		return currentRandom() * (max - min) + min
	}
	let noiseProfile = { generator: undefined, octaves: 4, fallout: 0.5, seed: undefined }
	function PerlinNoise(seed) {
		let rnd = seed !== undefined ? new Marsaglia(seed) : Marsaglia.createRandomized()
		let i, j
		// http://www.noisemachine.com/talk1/17b.html
		// http://mrl.nyu.edu/~perlin/noise/
		// generate permutation
		let perm = new Uint8Array(512)
		for(i=0;i<256;++i) {
			perm[i] = i
		}
		for(i=0;i<256;++i) {
			let t = perm[j = rnd.nextInt() & 0xFF]; perm[j] = perm[i]; perm[i] = t
		}
		// copy to avoid taking mod in perm[0]
		for(i=0;i<256;++i) {
			perm[i + 256] = perm[i]
		}

		function grad3d(i,x,y,z) {
			let h = i & 15; // convert into 12 gradient directions
			let u = h<8 ? x : y,
				v = h<4 ? y : h===12||h===14 ? x : z
			return ((h&1) === 0 ? u : -u) + ((h&2) === 0 ? v : -v)
		}

		function grad2d(i,x,y) {
			let v = (i & 1) === 0 ? x : y
			return (i&2) === 0 ? -v : v
		}

		function grad1d(i,x) {
			return (i&1) === 0 ? -x : x
		}

		function lerp(t,a,b) {
			return a + t * (b - a)
		}

		this.noise3d = function(x, y, z) {
			let X = Math.floor(x) & 255, Y = Math.floor(y) & 255, Z = Math.floor(z) & 255
			x -= Math.floor(x); y -= Math.floor(y); z -= Math.floor(z)
			let fx = (3-2*x)*x*x, fy = (3-2*y)*y*y, fz = (3-2*z)*z*z
			let p0 = perm[X]+Y, p00 = perm[p0] + Z, p01 = perm[p0 + 1] + Z,
				p1 = perm[X + 1] + Y, p10 = perm[p1] + Z, p11 = perm[p1 + 1] + Z
			return lerp(fz,
				lerp(fy, lerp(fx, grad3d(perm[p00], x, y, z), grad3d(perm[p10], x-1, y, z)),
					lerp(fx, grad3d(perm[p01], x, y-1, z), grad3d(perm[p11], x-1, y-1,z))),
				lerp(fy, lerp(fx, grad3d(perm[p00 + 1], x, y, z-1), grad3d(perm[p10 + 1], x-1, y, z-1)),
					lerp(fx, grad3d(perm[p01 + 1], x, y-1, z-1), grad3d(perm[p11 + 1], x-1, y-1,z-1))))
		}

		this.noise2d = function(x, y) {
			let X = Math.floor(x)&255, Y = Math.floor(y)&255
			x -= Math.floor(x); y -= Math.floor(y)
			let fx = (3-2*x)*x*x, fy = (3-2*y)*y*y
			let p0 = perm[X]+Y, p1 = perm[X + 1] + Y
			return lerp(fy,
				lerp(fx, grad2d(perm[p0], x, y), grad2d(perm[p1], x-1, y)),
				lerp(fx, grad2d(perm[p0 + 1], x, y-1), grad2d(perm[p1 + 1], x-1, y-1)))
		}

		this.noise1d = function(x) {
			let X = Math.floor(x)&255
			x -= Math.floor(x)
			let fx = (3-2*x)*x*x
			return lerp(fx, grad1d(perm[X], x), grad1d(perm[X+1], x-1))
		}
	}
	let noiseSeed = function(seed) {
		noiseProfile.seed = seed
		noiseProfile.generator = new PerlinNoise(noiseProfile.seed)
	}
	let noise = function(x, y, z) {
		let generator = noiseProfile.generator
		let effect = 1, k = 1, sum = 0
		for(let i = 0; i < noiseProfile.octaves; ++i) {
			effect *= noiseProfile.fallout
			switch (arguments.length) {
				case 1:
					sum += effect * (1 + generator.noise1d(k*x))/2; break
				case 2:
					sum += effect * (1 + generator.noise2d(k*x, k*y))/2; break
				case 3:
					sum += effect * (1 + generator.noise3d(k*x, k*y, k*z))/2; break
			}
			k *= 2
		}
		return sum
	}

	let caveNoise
	// Copied and modified from https://github.com/blindman67/SimplexNoiseJS
	function openSimplexNoise(clientSeed) {
		const SQ4 = 2
		const toNums = function(s) { return s.split(",").map(function(s) { return new Uint8Array(s.split("").map(function(v) { return Number(v) })) }) }
		const decode = function(m, r, s) { return new Int8Array(s.split("").map(function(v) { return parseInt(v, r) + m })) }
		const toNumsB32 = function(s) { return s.split(",").map(function(s) { return parseInt(s, 32) }) }
		const NORM_3D = 1.0 / 206.0
		const SQUISH_3D = 1 / 3
		const STRETCH_3D = -1 / 6
		var base3D = toNums("0000110010101001,2110210120113111,110010101001211021012011")
		const gradients3D = decode(-11, 23, "0ff7mf7fmmfffmfffm07f70f77mm7ff0ff7m0f77m77f0mf7fm7ff0077707770m77f07f70")
		var lookupPairs3D = function() { return new Uint16Array(toNumsB32("0,2,1,1,2,2,5,1,6,0,7,0,10,2,12,2,41,1,45,1,50,5,51,5,g6,0,g7,0,h2,4,h6,4,k5,3,k7,3,l0,5,l1,5,l2,4,l5,3,l6,4,l7,3,l8,d,l9,d,la,c,ld,e,le,c,lf,e,m8,k,ma,i,p9,l,pd,n,q8,k,q9,l,15e,j,15f,m,16a,i,16e,j,19d,n,19f,m,1a8,f,1a9,h,1aa,f,1ad,h,1ae,g,1af,g,1ag,b,1ah,a,1ai,b,1al,a,1am,9,1an,9,1bg,b,1bi,b,1eh,a,1el,a,1fg,8,1fh,8,1qm,9,1qn,9,1ri,7,1rm,7,1ul,6,1un,6,1vg,8,1vh,8,1vi,7,1vl,6,1vm,7,1vn,6")) }
		var p3D = decode(-1, 5, "112011210110211120110121102132212220132122202131222022243214231243124213241324123222113311221213131221123113311112202311112022311112220342223113342223311342223131322023113322023311320223113320223131322203311322203131")
		const setOf = function(count) { var a = [],i = 0; while (i < count) { a.push(i++) } return a }
		const doFor = function(count, cb) { var i = 0; while (i < count && cb(i++) !== true) {} }

		function shuffleSeed(seed,count){
			seed = seed * 1664525 + 1013904223 | 0
			count -= 1
			return count > 0 ? shuffleSeed(seed, count) : seed
		}
		const types = {
			_3D : {
				base : base3D,
				squish : SQUISH_3D,
				dimensions : 3,
				pD : p3D,
				lookup : lookupPairs3D,
			}
		}

		function createContribution(type, baseSet, index) {
			var i = 0
			const multiplier = baseSet[index ++]
			const c = { next : undefined }
			while(i < type.dimensions) {
				const axis = ("xyzw")[i]
				c[axis + "sb"] = baseSet[index + i]
				c["d" + axis] = - baseSet[index + i++] - multiplier * type.squish
			}
			return c
		}

		function createLookupPairs(lookupArray, contributions){
			var i
			const a = lookupArray()
			const res = new Map()
			for (i = 0; i < a.length; i += 2) { res.set(a[i], contributions[a[i + 1]]); }
			return res
		}

		function createContributionArray(type) {
			const conts = []
			const d = type.dimensions
			const baseStep = d * d
			var k, i = 0
			while (i < type.pD.length) {
				const baseSet = type.base[type.pD[i]]
				let previous, current
				k = 0
				do {
					current = createContribution(type, baseSet, k)
					if (!previous) { conts[i / baseStep] = current; }
					else { previous.next = current; }
					previous = current
					k += d + 1
				} while(k < baseSet.length)

				current.next = createContribution(type, type.pD, i + 1)
				if (d >= 3) { current.next.next = createContribution(type, type.pD, i + d + 2) }
				if (d === 4) { current.next.next.next = createContribution(type, type.pD, i + 11) }
				i += baseStep
			}
			const result = [conts, createLookupPairs(type.lookup, conts)]
			type.base = undefined
			type.lookup = undefined
			return result
		}

		let temp = createContributionArray(types._3D)
		const contributions3D = temp[0], lookup3D = temp[1]
		const perm = new Uint8Array(256)
		const perm3D = new Uint8Array(256)
		const source = new Uint8Array(setOf(256))
		var seed = shuffleSeed(clientSeed, 3)
		doFor(256, function(i) {
			i = 255 - i
			seed = shuffleSeed(seed, 1)
			var r = (seed + 31) % (i + 1)
			r += r < 0 ? i + 1 : 0
			perm[i] = source[r]
			perm3D[i] = (perm[i] % 24) * 3
			source[r] = source[i]
		})
		base3D = undefined
		lookupPairs3D = undefined
		p3D = undefined

		return function(x, y, z) {
			const pD = perm3D
			const p = perm
			const g = gradients3D
			const stretchOffset = (x + y + z) * STRETCH_3D
			const xs = x + stretchOffset, ys = y + stretchOffset, zs = z + stretchOffset
			const xsb = Math.floor(xs), ysb = Math.floor(ys), zsb = Math.floor(zs)
			const squishOffset	= (xsb + ysb + zsb) * SQUISH_3D
			const dx0 = x - (xsb + squishOffset), dy0 = y - (ysb + squishOffset), dz0 = z - (zsb + squishOffset)
			const xins = xs - xsb, yins = ys - ysb, zins = zs - zsb
			const inSum = xins + yins + zins
			var c = lookup3D.get(
				(yins - zins + 1) |
				((xins - yins + 1) << 1) |
				((xins - zins + 1) << 2) |
				(inSum << 3) |
				((inSum + zins) << 5) |
				((inSum + yins) << 7) |
				((inSum + xins) << 9)
			)
			var i, value = 0
			while (c !== undefined) {
				const dx = dx0 + c.dx, dy = dy0 + c.dy, dz = dz0 + c.dz
				let attn = 2 - dx * dx - dy * dy - dz * dz
				if (attn > 0) {
					i = pD[(((p[(xsb + c.xsb) & 0xFF] + (ysb + c.ysb)) & 0xFF) + (zsb + c.zsb)) & 0xFF]
					attn *= attn
					value += attn * attn * (g[i++] * dx + g[i++] * dy + g[i] * dz)
				}
				c = c.next
			}
			return value * NORM_3D + 0.5
		}
	}

	let PVector = function(x, y, z) {
		this.x = x
		this.y = y
		this.z = z
		this.set = function(x, y, z) {
			if (y === undefined) {
				this.x = x.x
				this.y = x.y
				this.z = x.z
			} else {
				this.x = x
				this.y = y
				this.z = z
			}
		}
		this.normalize = function() {
			let mag = Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z)
			this.x /= mag
			this.y /= mag
			this.z /= mag
		}
		this.add = function(v) {
			this.x += v.x
			this.y += v.y
			this.z += v.z
		}
		this.mult = function(m) {
			this.x *= m
			this.y *= m
			this.z *= m
		}
	}
	let fill = function(r, g, b) {
		if (g === undefined) {
			g = r
			b = r
		}
		ctx.fillStyle = "rgb(" + r + ", " + g + ", " + b + ")"
	}
	let stroke = function(r, g, b) {
		if (g === undefined) {
			g = r
			b = r
		}
		ctx.strokeStyle = "rgb(" + r + ", " + g + ", " + b + ")"
	}
	let line = function(x1, y1, x2, y2) {
		ctx.moveTo(x1, y1)
		ctx.lineTo(x2, y2)
	}
	function text(txt, x, y, h) {
		h = h || 0

		let lines = txt.split("\n")
		for (let i = 0; i < lines.length; i++) {
			ctx.fillText(lines[i], x, y + h * i)
		}
	}
	function textSize(size) {
		ctx.font = size + 'px Monospace' // VT323
	}
	let strokeWeight = function(num) {
		ctx.lineWidth = num
	}
	const ARROW = "arrow"
	const HAND = "pointer"
	const CROSS = "crosshair"
	let cursor = function(type) {
		canvas.style.cursor = type
	}
	randomSeed(Math.random() * 10000000 | 0)

	async function createDatabase() {
		return await new Promise(async (resolve, reject) => {
			let request = window.indexedDB.open("MineKhan", 1)

			request.onupgradeneeded = function(event) {
				let DB = event.target.result
				// Worlds will contain and ID containing the timestamp at which the world was created, a "saved" timestamp,
				// and a "data" string that's identical to the copy/paste save string
				let store = DB.createObjectStore("worlds", { keyPath: "id" })
				store.createIndex("id", "id", { unique: true })
				store.createIndex("data", "data", { unique: false })
			}

			request.onsuccess = function(e) {
				resolve(request.result)
			}

			request.onerror = function(e) {
				console.error(e)
				reject(e)
			}
		})
	}
	async function loadFromDB(id) {
		return await new Promise(async (resolve, reject) => {
			let db = await createDatabase()
			let trans = db.transaction("worlds", "readwrite")
			let store = trans.objectStore("worlds")
			let req = id ? store.get(id) : store.getAll()
			req.onsuccess = function(e) {
				resolve(req.result)
				db.close()
			}
			req.onerror = function(e) { 
				resolve(null)
				db.close()
			}
		})
	}
	async function saveToDB(id, data) {
		return new Promise(async (resolve, reject) => {
			let db = await createDatabase()
			let trans = db.transaction("worlds", "readwrite")
			let store = trans.objectStore("worlds")
			let req = store.put({ id: id, data: data })
			req.onsuccess = function() {
				resolve(req.result)
			}
			req.onerror = function(e) {
				reject(e)
			}
		})
	}
	async function deleteFromDB(id) {
		return new Promise(async (resolve, reject) => {
			let db = await createDatabase()
			let trans = db.transaction("worlds", "readwrite")
			let store = trans.objectStore("worlds")
			let req = store.delete(id)
			req.onsuccess = function() {
				resolve(req.result)
			}
			req.onerror = function(e) {
				reject(e)
			}
		})
	}

	function save() {
		saveToDB(world.id, {
			id: world.id,
			edited: Date.now(),
			name: world.name,
			version: version,
			code: world.getSaveString()
		}).then(() => world.edited = Date.now()).catch(e => console.error(e))
	}

	// Expose these functions to the global scope for debugging
	win.saveToDB = saveToDB
	win.loadFromDB = loadFromDB
	win.createDatabase = createDatabase
	win.deleteFromDB = deleteFromDB

	//globals
	//{
	let version = "Alpha 0.7.1"
	let reach = 10 // Max distance player can place or break blocks
	let sky = [0.33, 0.54, 0.72] // 0 to 1 RGB color scale
	let superflat = false
	let trees = true
	let caves = true

	let blockIds = {}
	blockData.forEach(block => blockIds[block.name] = block.id)
	win.blockData = blockData
	win.blockIds = blockIds

	let currentFov

	// Configurable and savable settings
	let settings = {
		renderDistance: 4,
		fov: 70, // Field of view in degrees
		mouseSense: 100 // Mouse sensitivity as a percentage of the default
	}
	let locked = true
	let generatedChunks
	let mouseX, mouseY, mouseDown
	let width = window.innerWidth
	let height = window.innerHeight

	if (height === 400) alert("Canvas is too small. Click the \"Settings\" button to the left of the \"Vote Up\" button under the editor and change the height to 600.")

	let generator = {
		height: 80, // Height of the hills
		smooth: 0.01, // Smoothness of the terrain
		extra: 30, // Extra height added to the world.
		caveSize: 0.00 // Redefined right above where it's used
	}
	let maxHeight = 255
	let blockOutlines = false
	let blockFill = true
	let updateHUD = true
	const CUBE     = 0
	const SLAB     = 0x100 // 9th bit
	const STAIR    = 0x200 // 10th bit
	const FLIP     = 0x400 // 11th bit
	const NORTH    = 0 // 12th and 13th bits for the 4 directions
	const SOUTH    = 0x800
	const EAST     = 0x1000
	const WEST     = 0x1800
	const ROTATION = 0x1800 // Mask for the direction bits
	let blockMode  = CUBE
	let tex
	let textureMap
	let dirtBuffer
	let dirtTexture
	let textureCoords
	let texCoordsBuffers
	let mainbg, dirtbg // Background images
	let bigArray = win.bigArray || new Float32Array(600000)
	win.bigArray = bigArray

	// Callback functions for all the screens; will define them further down the page
	let drawScreens = {
		"main menu": () => {},
		"options": () => {},
		"play": () => {},
		"pause": () => {},
		"creation menu": () => {},
		"inventory": () => {},
		"multiplayer menu": () => {},
		"comingsoon menu": () => {},
		"loadsave menu": () => {},
	}
	let html = {
		pause: {
			enter: [window.message],
			exit: [window.savebox, window.saveDirections, window.message]
		},
		"loadsave menu": {
			enter: [window.worlds, window.boxCenterTop, window.quota],
			exit: [window.worlds, window.boxCenterTop, window.quota],
			onenter: () => {
				window.boxCenterTop.placeholder = "Enter Save String (Optional)"
				if (navigator && navigator.storage && navigator.storage.estimate) {
					navigator.storage.estimate().then(data => {
						window.quota.innerText = `${data.usage.toLocaleString()} / ${data.quota.toLocaleString()} bytes (${(100 * data.usage / data.quota).toLocaleString(undefined, { maximumSignificantDigits: 2 })}%) of your quota used`
					}).catch(console.error)
				}
				window.boxCenterTop.onmousedown = e => {
					let elem = document.getElementsByClassName("selected")
					if (elem && elem[0]) {
						elem[0].classList.remove("selected")
					}
					selectedWorld = 0
					Button.draw()
				}
			},
			onexit: () => {
				window.boxCenterTop.onmousedown = null
			}
		},
		"creation menu": {
			enter: [window.boxCenterTop],
			exit: [window.boxCenterTop],
			onenter: () => {
				window.boxCenterTop.placeholder = "Enter World Name"
				window.boxCenterTop.value = ""
			}
		},
		loading: {
			onenter: startLoad
		},
		editworld: {
			enter: [window.boxCenterTop],
			exit: [window.boxCenterTop],
			onenter: () => {
				window.boxCenterTop.placeholder = "Enter World Name"
				window.boxCenterTop.value = ""
			}
		}
	}

	let screen = "main menu"
	let previousScreen = screen
	function changeScene(newScene) {
		if (screen === "options") {
			saveToDB("settings", settings).catch(e => console.error(e))
		}

		if (html[screen] && html[screen].exit) {
			for (let element of html[screen].exit) {
				element.classList.add("hidden")
			}
		}

		if (html[newScene] && html[newScene].enter) {
			for (let element of html[newScene].enter) {
				element.classList.remove("hidden")
			}
		}

		if (html[newScene] && html[newScene].onenter) {
			html[newScene].onenter()
		}
		if (html[screen] && html[screen].onexit) {
			html[screen].onexit()
		}

		previousScreen = screen
		screen = newScene
		mouseDown = false
		drawScreens[screen]()
		Button.draw()
		Slider.draw()
	}
	let hitBox = {}
	let holding = 0
	let Key = {}
	let modelView = win.modelView || new Float32Array(16)
	win.modelView = modelView
	let glCache
	let worlds, selectedWorld = 0
	let freezeFrame = 0
	let p
	let vec1 = new PVector(), vec2 = new PVector(), vec3 = new PVector()
	let move = {
		x: 0,
		y: 0,
		z: 0,
		ang: Math.sqrt(0.5),
	}
	let p2 = {
		x: 0,
		y: 0,
		z: 0,
	}
	let place
	let inventory = {
		hotbar: [ 1, 2, 3, 4, 5, 6, 7, 8, 9 ],
		main: [],
		hotbarSlot: 0,
		size: 40 * Math.min(width, height) / 600,
		holding: 0,
	}
	//}

	function play() {
		canvas.onblur()
		p.lastBreak = Date.now()
		updateHUD = true
		use3d()
		gl.clearColor(sky[0], sky[1], sky[2], 1.0)
		getPointer()
		fill(255, 255, 255)
		textSize(10)
		changeScene("play")
	}

	let gl
	function getPointer() {
		if (canvas.requestPointerLock) {
			canvas.requestPointerLock()
		}
	}
	function releasePointer() {
		if (doc.exitPointerLock) {
			doc.exitPointerLock()
		}
	}

	let Block = {
		top: 0x4,
		bottom: 0x8,
		north: 0x20,
		south: 0x10,
		east: 0x2,
		west: 0x1,
	}
	let Sides = {
		top: 0,
		bottom: 1,
		north: 2,
		south: 3,
		east: 4,
		west: 5,
	}

	// GLSL Shader code (written in script tags at the top of the file)
	let vertexShaderSrc3D = document.getElementById("blockVertexShader").text
	let fragmentShaderSrc3D = document.getElementById("blockFragmentShader").text
	let vertexShaderSrc2D = document.getElementById("2dVertexShader").text
	let fragmentShaderSrc2D = document.getElementById("2dFragmentShader").text

	function createProgramObject(curContext, vetexShaderSource, fragmentShaderSource) {
		let vertexShaderObject = curContext.createShader(curContext.VERTEX_SHADER)
		curContext.shaderSource(vertexShaderObject, vetexShaderSource)
		curContext.compileShader(vertexShaderObject)
		if (!curContext.getShaderParameter(vertexShaderObject, curContext.COMPILE_STATUS)) {
			throw curContext.getShaderInfoLog(vertexShaderObject)
		}

		let fragmentShaderObject = curContext.createShader(curContext.FRAGMENT_SHADER)
		curContext.shaderSource(fragmentShaderObject, fragmentShaderSource)
		curContext.compileShader(fragmentShaderObject)
		if (!curContext.getShaderParameter(fragmentShaderObject, curContext.COMPILE_STATUS)) {
			throw curContext.getShaderInfoLog(fragmentShaderObject)
		}

		let programObject = curContext.createProgram()
		curContext.attachShader(programObject, vertexShaderObject)
		curContext.attachShader(programObject, fragmentShaderObject)
		curContext.linkProgram(programObject)
		if (!curContext.getProgramParameter(programObject, curContext.LINK_STATUS)) {
			throw "Error linking shaders."
		}

		return programObject
	}

	let program3D, program2D

	function objectify(x, y, z, width, height, textureX, textureY) {
		return {
			x: x,
			y: y,
			z: z,
			w: width,
			h: height,
			tx: textureX,
			ty: textureY
		}
	}
	let shapes = {
		/*
			[
				[(-x, -z), (+x, -z), (+x, +z), (-x, +z)], // minX = 0,  minZ = 2,  maxX = 6, maxZ = 8
				[(-x, +z), (+x, +z), (+x, -z), (-x, -z)], // minX = 9,  minZ = 10, maxX = 3, maxZ = 4
				[(+x, +y), (-x, +y), (-x, -y), (+x, -y)], // minX = 6,  minY = 7,  maxX = 0, maxY = 1
				[(-x, +y), (+x, +y), (+x, -y), (-x, -y)], // minX = 9,  minY = 10, maxX = 3, maxY = 4
				[(+y, -z), (+y, +z), (-y, +z), (-y, -z)], // minY = 10, minZ = 11, maxY = 4, maxZ = 5
				[(+y, +z), (+y, -z), (-y, -z), (-y, +z)]  // minY = 7,  minZ = 8,  maxY = 1, maxZ = 2
			]
			*/
		cube: {
			verts: [
				// x, y, z, width, height, textureX, textureY
				// 0, 0, 0 is the corner on the top left of the texture
				[objectify( 0,  0,  0, 16, 16, 0, 0)], //bottom
				[objectify( 0, 16, 16, 16, 16, 0, 0)], //top
				[objectify(16, 16, 16, 16, 16, 0, 0)], //north
				[objectify( 0, 16,  0, 16, 16, 0, 0)], //south
				[objectify(16, 16,  0, 16, 16, 0, 0)], //east
				[objectify( 0, 16, 16, 16, 16, 0, 0)]  //west
			],
			cull: {
				top: 3,
				bottom: 3,
				north: 3,
				south: 3,
				east: 3,
				west: 3
			},
			texVerts: [],
			varients: [],
			buffer: null,
			size: 6
		},
		slab: {
			verts: [
				[objectify( 0, 0,  0, 16, 16, 0, 0)], //bottom
				[objectify( 0, 8, 16, 16, 16, 0, 0)], //top
				[objectify(16, 8, 16, 16, 8, 0, 0)], //north
				[objectify( 0, 8,  0, 16, 8, 0, 0)], //south
				[objectify(16, 8,  0, 16, 8, 0, 0)], //east
				[objectify( 0, 8, 16, 16, 8, 0, 0)]  //west
			],
			cull: {
				top: 0,
				bottom: 3,
				north: 1,
				south: 1,
				east: 1,
				west: 1
			},
			texVerts: [],
			buffer: null,
			size: 6,
			varients: [],
			flip: true,
			rotate: false
		},
		stair: {
			verts: [
				[objectify( 0, 0,  0, 16, 16, 0, 0)], //bottom
				[objectify( 0, 8,  8, 16, 8, 0, 8), objectify( 0, 16,  16, 16, 8, 0, 0)], //top
				[objectify(16, 16, 16, 16, 16, 0, 0)], //north
				[objectify( 0, 8,  0, 16, 8, 0, 0), objectify( 0, 16,  8, 16, 8, 0, 0)], //south
				[objectify(16, 8, 0, 8, 8, 8, 0), objectify(16, 16, 8, 8, 16, 0, 0)], //east
				[objectify( 0, 8, 8, 8, 8, 0, 0), objectify( 0, 16, 16, 8, 16, 8, 0)]  //west
			],
			cull: {
				top: 0,
				bottom: 3,
				north: 3,
				south: 0,
				east: 0,
				west: 0
			},
			texVerts: [],
			buffer: null,
			size: 10,
			varients: [],
			flip: true,
			rotate: true
		},
	}
	win.shapes = shapes

	function compareArr(arr, out) {
		let minX = 1000
		let maxX = -1000
		let minY = 1000
		let maxY = -1000
		let minZ = 1000
		let maxZ = -1000
		let min = Math.min
		let max = Math.max
		let num = 0
		for (let i = 0; i < arr.length; i += 3) {
			num = arr[i]
			minX = minX > num ? num : minX
			maxX = maxX < num ? num : maxX
			num = arr[i + 1]
			minY = minY > num ? num : minY
			maxY = maxY < num ? num : maxY
			num = arr[i + 2]
			minZ = minZ > num ? num : minZ
			maxZ = maxZ < num ? num : maxZ
		}
		out[0] = minX
		out[1] = minY
		out[2] = minZ
		out[3] = maxX
		out[4] = maxY
		out[5] = maxZ
		return out
	}

	function initShapes() {
		function mapCoords(rect, face) {
			let x = rect.x
			let y = rect.y
			let z = rect.z
			let w = rect.w
			let h = rect.h
			let tx = rect.tx
			let ty = rect.ty
			let tex = [tx+w,ty, tx,ty, tx,ty+h, tx+w,ty+h]
			let pos = null
			switch(face) {
				case 0: // Bottom
					pos = [x,y,z, x+w,y,z, x+w,y,z+h, x,y,z+h]
					break
				case 1: // Top
					pos = [x,y,z, x+w,y,z, x+w,y,z-h, x,y,z-h]
					break
				case 2: // North
					pos = [x,y,z, x-w,y,z, x-w,y-h,z, x,y-h,z]
					break
				case 3: // South
					pos = [x,y,z, x+w,y,z, x+w,y-h,z, x,y-h,z]
					break
				case 4: // East
					pos = [x,y,z, x,y,z+w, x,y-h,z+w, x,y-h,z]
					break
				case 5: // West
					pos = [x,y,z, x,y,z-w, x,y-h,z-w, x,y-h,z]
					break
			}
			pos = pos.map(c => c / 16 - 0.5)
			let minmax = compareArr(pos, [])
			pos.max = minmax.splice(3, 3)
			pos.min = minmax
			tex = tex.map(c => c / 16 / 16)
			
			return {
				pos: pos,
				tex: tex
			}
		}
		
		// 90 degree clockwise rotation; returns a new shape object
		function rotate(shape) {
			let verts = shape.verts
			let texVerts = shape.texVerts
			let cull = shape.cull
			let pos = []
			tex = []
			for (let i = 0; i < verts.length; i++) {
				let side = verts[i]
				pos[i] = []
				tex[i] = []
				for (let j = 0; j < side.length; j++) {
					let face = side[j]
					let c = []
					pos[i][j] = c
					for (let k = 0; k < face.length; k += 3) {
						c[k] = face[k + 2]
						c[k + 1] = face[k + 1]
						c[k + 2] = -face[k]
					}
					
					tex[i][j] = texVerts[i][j].slice() // Copy texture verts exactly
					if (i === 0) {
						// Bottom
						c.push(...c.splice(0, 3))
						tex[i][j].push(...tex[i][j].splice(0, 2))
					}
					if (i === 1) {
						// Top
						c.unshift(...c.splice(-3, 3))
						tex[i][j].unshift(...tex[i][j].splice(-2, 2))
					}

					let minmax = compareArr(c, [])
					c.max = minmax.splice(3, 3)
					c.min = minmax
				}
			}
			let temp = tex[2] // North
			tex[2] = tex[5] // North = West
			tex[5] = tex[3] // West = South
			tex[3] = tex[4] // South = East
			tex[4] = temp // East = North

			temp = pos[2] // North
			pos[2] = pos[5] // North = West
			pos[5] = pos[3] // West = South
			pos[3] = pos[4] // South = East
			pos[4] = temp // East = North

			let cull2 = {
				top: cull.top,
				bottom: cull.bottom,
				north: cull.west,
				west: cull.south,
				south: cull.east,
				east: cull.north
			}

			let buffer = gl.createBuffer()
			gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
			gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pos.flat(2)), gl.STATIC_DRAW)

			return {
				verts: pos,
				texVerts: tex,
				cull: cull2,
				rotate: true,
				flip: shape.flip,
				buffer: buffer,
				size: shape.size,
				varients: shape.varients
			}
		}

		// Reflect over the y plane; returns a new shape object
		function flip(shape) {
			let verts = shape.verts
			let texVerts = shape.texVerts
			let cull = shape.cull
			let pos = []
			tex = []
			for (let i = 0; i < verts.length; i++) {
				let side = verts[i]
				pos[i] = []
				tex[i] = []
				for (let j = 0; j < side.length; j++) {
					let face = side[j].slice().reverse()
					let c = []
					pos[i][j] = c
					for (let k = 0; k < face.length; k += 3) {
						c[k] = face[k + 2]
						c[k + 1] = -face[k + 1]
						c[k + 2] = face[k]
					}
					let minmax = compareArr(c, [])
					c.max = minmax.splice(3, 3)
					c.min = minmax

					tex[i][j] = texVerts[i][j].slice() // Copy texture verts exactly
				}
			}
			let temp = pos[0] // Bottom
			pos[0] = pos[1] // Bottom = Top
			pos[1] = temp // Top = Bottom

			temp = tex[0] // Bottom
			tex[0] = tex[1] // Bottom = Top
			tex[1] = temp // Top = Bottom

			let cull2 = {
				top: cull.bottom,
				bottom: cull.top,
				north: (cull.north & 1) << 1 | (cull.north & 2) >> 1,
				west: (cull.west & 1) << 1 | (cull.west & 2) >> 1,
				south: (cull.south & 1) << 1 | (cull.south & 2) >> 1,
				east: (cull.east & 1) << 1 | (cull.east & 2) >> 1
			}

			let buffer = gl.createBuffer()
			gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
			gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pos.flat(2)), gl.STATIC_DRAW)

			return {
				verts: pos,
				texVerts: tex,
				cull: cull2,
				rotate: shape.rotate,
				flip: shape.flip,
				buffer: buffer,
				size: shape.size,
				varients: shape.varients
			}
		}

		for (let shape in shapes) {
			let obj = shapes[shape]
			let verts = obj.verts
			
			// Populate the vertex coordinates
			for (let i = 0; i < verts.length; i++) {
				let side = verts[i]
				let texArr = []
				obj.texVerts.push(texArr)
				for (let j = 0; j < side.length; j++) {
					let face = side[j]
					let mapped = mapCoords(face, i)
					side[j] = mapped.pos
					texArr.push(mapped.tex)
				}
			}

			if (obj.rotate) {
				let v = obj.varients
				let east = rotate(obj)
				let south = rotate(east)
				let west = rotate(south)
				v[0] = obj
				v[2] = south
				v[4] = east
				v[6] = west
			}
			if (obj.flip) {
				let v = obj.varients
				v[1] = flip(obj)
				if (obj.rotate) {
					v[3] = flip(v[2])
					v[5] = flip(v[4])
					v[7] = flip(v[6])
				}
			}

			obj.buffer = gl.createBuffer()
			gl.bindBuffer(gl.ARRAY_BUFFER, obj.buffer)
			gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts.flat(2)), gl.STATIC_DRAW)
		}

		for (let i = 0; i < BLOCK_COUNT; i++) {
			let baseBlock = blockData[i]
			let slabBlock = Object.create(baseBlock)
			let stairBlock = Object.create(baseBlock)
			slabBlock.shape = shapes.slab
			baseBlock.shape = shapes.cube
			stairBlock.shape = shapes.stair
			blockData[i | SLAB] = slabBlock
			blockData[i | STAIR] = stairBlock
			let v = slabBlock.shape.varients
			for (let j = 0; j < v.length; j++) {
				if (v[j]) {
					let block = Object.create(baseBlock)
					block.shape = v[j]
					blockData[i | SLAB | j << 10] = block
				}
			}
			v = stairBlock.shape.varients
			for (let j = 0; j < v.length; j++) {
				if (v[j]) {
					let block = Object.create(baseBlock)
					block.shape = v[j]
					blockData[i | STAIR | j << 10] = block
				}
			}
		}
	}
	let indexOrder;
	(function() {
		let arr = []
		for (let i = 0; i < 100000; i++) {
			arr.push(0 + i * 4, 1 + i * 4, 2 + i * 4, 0 + i * 4, 2 + i * 4, 3 + i * 4)
		}
		indexOrder = new Uint32Array(arr)
	})()

	let hexagonVerts
	let slabIconVerts
	let stairIconVerts
	let blockIcons
	{
		let side = Math.sqrt(3) / 2
		let s = side
		let q = s / 2
		hexagonVerts = new Float32Array([
			0, 1, 1, side, 0.5, 1, 0, 0, 1, -side, 0.5, 1,
			0, 0, 1, side, 0.5, 1, side, -0.5, 1, 0, -1, 1,
			-side, 0.5, 1, 0, 0, 1, 0, -1, 1, -side, -0.5, 1,
		])

		slabIconVerts = new Float32Array([
			0, 0.5, 1, side, 0, 1, 0, -0.5, 1, -side, 0, 1,
			0, -0.5, 1, side, 0, 1, side, -0.5, 1, 0, -1, 1,
			-side, 0, 1, 0, -0.5, 1, 0, -1, 1, -side, -0.5, 1,
		])

		stairIconVerts = [
			-s,0.5,0,0,1,         0,1,1,0,1,         q,0.75,1,0.5,1,    -q,0.25,0,0.5,1,    // top of the top step
			-q,-0.25,0,0,1,       q,0.25,1,0,1,      s,0,1,0.5,1,        0,-0.5,0,0.5,1,    // top of the bottom step
			-q,0.25,0,0,0.6,      q,0.75,1,0,0.6,    q,0.25,1,0.5,0.6,  -q,-0.25,0,0.5,0.6, // front of the top step
			0,-0.5,0,0,0.6,       s,0,1,0,0.6,       s,-0.5,1,0.5,0.6,   0,-1,0,0.5,0.6,    // front of the bottom step
			-s,0.5,0,0,0.8,      -q,0.25,0.5,0,0.8, -q,-0.75,0.5,1,0.8, -s,-0.5,0,1,0.8,    // side of the top step
			-q,-0.25,0.5,0.5,0.8, 0,-0.5,1,0.5,0.8,  0,-1,1,1,0.8,      -q,-0.75,0.5,1,0.8, // side of the bottom step
		]
	}
	function genIcons() {
		blockIcons = [null]
		blockIcons.lengths = []
		let texOrder = [ 1, 2, 3 ]
		let shadows = [ 1, 0.4, 0.7 ]
		let scale = 0.16 / height * inventory.size
		for (let i = 1; i < BLOCK_COUNT; i++) {
			let data = []
			let block = blockData[i]
			for (let j = 11; j >= 0; j--) {
				data.push(-hexagonVerts[j * 3 + 0] * scale)
				data.push(hexagonVerts[j * 3 + 1] * scale)
				data.push(0.1666666)
				data.push(textureCoords[textureMap[block.textures[texOrder[Math.floor(j / 4)]]]][(j * 2 + 0) % 8])
				data.push(textureCoords[textureMap[block.textures[texOrder[Math.floor(j / 4)]]]][(j * 2 + 1) % 8])
				data.push(shadows[Math.floor(j / 4)])
			}
			let buffer = gl.createBuffer()
			gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
			gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW)
			blockIcons[i] = buffer
			blockIcons.lengths[i] = 6 * 3

			data = []
			for (let j = 11; j >= 0; j--) {
				let tex = textureCoords[textureMap[block.textures[texOrder[Math.floor(j / 4)]]]]

				data.push(-slabIconVerts[j * 3 + 0] * scale)
				data.push(slabIconVerts[j * 3 + 1] * scale)
				data.push(0.1666666)
				data.push(tex[(j * 2 + 0) % 8])
				data.push(tex[(j * 2 + 1) % 8])
				data.push(shadows[Math.floor(j / 4)])
			}
			buffer = gl.createBuffer()
			gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
			gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW)
			blockIcons[i | SLAB] = buffer
			blockIcons.lengths[i | SLAB] = 6 * 3

			data = []
			let v = stairIconVerts
			for (let j = 23; j >= 0; j--) {
				let num = Math.floor(j / 8)
				let tex = textureCoords[textureMap[block.textures[texOrder[num]]]]
				let tx = tex[0]
				let ty = tex[1]
				data.push(-v[j * 5 + 0] * scale)
				data.push(v[j * 5 + 1] * scale)
				data.push(0.1666666)
				data.push(tx + v[j * 5 + 2] / 16)
				data.push(ty + v[j * 5 + 3] / 16)
				data.push(shadows[num])
			}
			buffer = gl.createBuffer()
			gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
			gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW)
			blockIcons[i | STAIR] = buffer
			blockIcons.lengths[i | STAIR] = 6 * 6
		}
	}

	function uniformMatrix(cacheId, programObj, vrName, transpose, matrix) {
		let vrLocation = glCache[cacheId]
		if(vrLocation === undefined) {
			vrLocation = gl.getUniformLocation(programObj, vrName)
			glCache[cacheId] = vrLocation
		}
		gl.uniformMatrix4fv(vrLocation, transpose, matrix)
	}
	function vertexAttribPointer(cacheId, programObj, vrName, size, VBO) {
		let vrLocation = glCache[cacheId]
		if(vrLocation === undefined) {
			vrLocation = gl.getAttribLocation(programObj, vrName)
			glCache[cacheId] = vrLocation
		}
		if (vrLocation !== -1) {
			gl.enableVertexAttribArray(vrLocation)
			gl.bindBuffer(gl.ARRAY_BUFFER, VBO)
			gl.vertexAttribPointer(vrLocation, size, gl.FLOAT, false, 0, 0)

		}
	}

	//Generate buffers for every block face and store them
	let sideEdgeBuffers
	let indexBuffer

	function cross(v1, v2, result) {
		let x = v1.x,
			y = v1.y,
			z = v1.z,
			x2 = v2.x,
			y2 = v2.y,
			z2 = v2.z
		result.x = y * z2 - y2 * z
		result.y = z * x2 - z2 * x
		result.z = x * y2 - x2 * y
	}

	let matrix = new Float32Array(16); // A temperary matrix that may store random data.
	let projection = new Float32Array(16)
	let defaultModelView = new Float32Array([ -10,0,0,0,0,10,0,0,0,0,-10,0,0,0,0,1 ])
	class Matrix {
		constructor(arr) {
			this.elements = new Float32Array(arr || 16)
		}
		translate(x, y, z) {
			let a = this.elements
			a[3] += a[0] * x + a[1] * y + a[2] * z
			a[7] += a[4] * x + a[5] * y + a[6] * z
			a[11] += a[8] * x + a[9] * y + a[10] * z
			a[15] += a[12] * x + a[13] * y + a[14] * z
		}
		rotX(angle) {
			let elems = this.elements
			let c = Math.cos(angle)
			let s = Math.sin(angle)
			let t = elems[1]
			elems[1] = t * c + elems[2] * s
			elems[2] = t * -s + elems[2] * c
			t = elems[5]
			elems[5] = t * c + elems[6] * s
			elems[6] = t * -s + elems[6] * c
			t = elems[9]
			elems[9] = t * c + elems[10] * s
			elems[10] = t * -s + elems[10] * c
			t = elems[13]
			elems[13] = t * c + elems[14] * s
			elems[14] = t * -s + elems[14] * c
		}
		rotY(angle) {
			let c = Math.cos(angle)
			let s = Math.sin(angle)
			let elems = this.elements
			let t = elems[0]
			elems[0] = t * c + elems[2] * -s
			elems[2] = t * s + elems[2] * c
			t = elems[4]
			elems[4] = t * c + elems[6] * -s
			elems[6] = t * s + elems[6] * c
			t = elems[8]
			elems[8] = t * c + elems[10] * -s
			elems[10] = t * s + elems[10] * c
			t = elems[12]
			elems[12] = t * c + elems[14] * -s
			elems[14] = t * s + elems[14] * c
		}
		transpose() {
			let matrix = this.elements
			let temp = matrix[4]
			matrix[4] = matrix[1]
			matrix[1] = temp

			temp = matrix[8]
			matrix[8] = matrix[2]
			matrix[2] = temp

			temp = matrix[6]
			matrix[6] = matrix[9]
			matrix[9] = temp

			temp = matrix[3]
			matrix[3] = matrix[12]
			matrix[12] = temp

			temp = matrix[7]
			matrix[7] = matrix[13]
			matrix[13] = temp

			temp = matrix[11]
			matrix[11] = matrix[14]
			matrix[14] = temp
		}
		copyArray(from) {
			let to = this.elements
			for (let i = 0; i < from.length; i++) {
				to[i] = from[i]
			}
		}
		copyMatrix(from) {
			let to = this.elements
			from = from.elements
			for (let i = 0; i < from.length; i++) {
				to[i] = from[i]
			}
		}
	}

	class Plane {
		constructor(nx, ny, nz) {
			this.set(nx, ny, nz)
		}
		set(nx, ny, nz) {
			// Pre-computed chunk offsets to reduce branching during culling
			this.dx = nx > 0 ? 16 : 0
			this.dy = ny > 0
			this.dz = nz > 0 ? 16 : 0

			// Normal vector for the plane
			this.nx = nx
			this.ny = ny
			this.nz = nz
		}
	}

	let defaultTransformation = new Matrix([ -10,0,0,0,0,10,0,0,0,0,-10,0,0,0,0,1 ])
	class Camera {
		constructor() {
			this.x = 0
			this.y = 0
			this.z = 0
			this.rx = 0; // Pitch
			this.ry = 0; // Yaw
			this.currentFov = 0
			this.defaultFov = settings.fov
			this.targetFov = settings.fov
			this.step = 0
			this.lastStep = 0
			this.projection = new Float32Array(5)
			this.transformation = new Matrix()
			this.direction = { x: 1, y: 0, z: 0 }; // Normalized direction vector
			this.frustum = [] // The 5 planes of the viewing frustum (there's no far plane)
			for (let i = 0; i < 5; i++) {
				this.frustum.push(new Plane(1, 0, 0))
			}
		}
		FOV(fov, time) {
			if (fov === this.currentFov) return

			if (!fov) {
				let now = Date.now()
				fov = this.currentFov + this.step * (now - this.lastStep)
				this.lastStep = now
				if (Math.sign(this.targetFov - this.currentFov) !== Math.sign(this.targetFov - fov)) {
					fov = this.targetFov
				}
			}
			else if (time) {
				this.targetFov = fov
				this.step = (fov - this.currentFov) / time
				this.lastStep = Date.now()
				return
			} else {
				this.targetFov = fov
			}

			const tang = Math.tan(fov * Math.PI / 360)
			const scale = 1 / tang
			const near = 1
			const far = 1000000
			this.currentFov = fov; // Store the state of the projection matrix
			this.nearH = near * tang; // This is needed for frustum culling

			this.projection[0] = scale / width * height
			this.projection[1] = scale
			this.projection[2] = -far / (far - near)
			this.projection[3] = -1
			this.projection[4] = -far * near / (far - near)
		}
		transform() {
			this.transformation.copyMatrix(defaultTransformation)
			this.transformation.rotX(this.rx)
			this.transformation.rotY(this.ry)
			this.transformation.translate(-this.x, -this.y, -this.z)
		}
		getMatrix() {
			let proj = this.projection
			let view = this.transformation.elements
			matrix[0]  = proj[0] * view[0]
			matrix[1]  = proj[1] * view[4]
			matrix[2]  = proj[2] * view[8] + proj[3] * view[12]
			matrix[3]  = proj[4] * view[8]
			matrix[4]  = proj[0] * view[1]
			matrix[5]  = proj[1] * view[5]
			matrix[6]  = proj[2] * view[9] + proj[3] * view[13]
			matrix[7]  = proj[4] * view[9]
			matrix[8]  = proj[0] * view[2]
			matrix[9]  = proj[1] * view[6]
			matrix[10] = proj[2] * view[10] + proj[3] * view[14]
			matrix[11] = proj[4] * view[10]
			matrix[12] = proj[0] * view[3]
			matrix[13] = proj[1] * view[7]
			matrix[14] = proj[2] * view[11] + proj[3] * view[15]
			matrix[15] = proj[4] * view[11]
			return matrix
		}
		setDirection() {
			if (this.targetFov !== this.currentFov) {
				this.FOV()
			}
			this.direction.x = -Math.sin(this.ry) * Math.cos(this.rx)
			this.direction.y = Math.sin(this.rx)
			this.direction.z = Math.cos(this.ry) * Math.cos(this.rx)
			this.computeFrustum()
		}
		computeFrustum() {
			let X = vec1
			let dir = this.direction
			X.x = dir.z
			X.y = 0
			X.z = -dir.x
			X.normalize()

			let Y = vec2
			Y.set(dir)
			Y.mult(-1)
			cross(Y, X, Y)

			//Near plane
			this.frustum[0].set(dir.x, dir.y, dir.z)

			let aux = vec3
			aux.set(Y)
			aux.mult(this.nearH)
			aux.add(dir)
			aux.normalize()
			cross(aux, X, aux)
			this.frustum[1].set(aux.x, aux.y, aux.z)

			aux.set(Y)
			aux.mult(-this.nearH)
			aux.add(dir)
			aux.normalize()
			cross(X, aux, aux)
			this.frustum[2].set(aux.x, aux.y, aux.z)

			aux.set(X)
			aux.mult(-this.nearH * width / height)
			aux.add(dir)
			aux.normalize()
			cross(aux, Y, aux)
			this.frustum[3].set(aux.x, aux.y, aux.z)

			aux.set(X)
			aux.mult(this.nearH * width / height)
			aux.add(dir)
			aux.normalize()
			cross(Y, aux, aux)
			this.frustum[4].set(aux.x, aux.y, aux.z)
		}
		canSee(x, y, z, maxY) {
			x -= 0.5
			y -= 0.5
			z -= 0.5
			maxY += 0.5
			let px = 0, py = 0, pz = 0, plane = null
			let cx = p.x, cy = p.y, cz = p.z
			for (let i = 0; i < 5; i++) {
				plane = this.frustum[i]
				px = x + plane.dx
				py = plane.dy ? maxY : y
				pz = z + plane.dz
				if ((px - cx) * plane.nx + (py - cy) * plane.ny + (pz - cz) * plane.nz < 0) {
					return false
				}
			}
			return true
		}
	}

	function trans(matrix, x, y, z) {
		let a = matrix
		a[3] += a[0] * x + a[1] * y + a[2] * z
		a[7] += a[4] * x + a[5] * y + a[6] * z
		a[11] += a[8] * x + a[9] * y + a[10] * z
		a[15] += a[12] * x + a[13] * y + a[14] * z
	}
	function rotX(matrix, angle) {
		// This function is basically multiplying 2 4x4 matrices together,
		// but 1 of them has a bunch of 0's and 1's in it,
		// so I removed all terms that multiplied by 0, and just left off the 1's.
		// mat2 = [1, 0, 0, 0, 0, c, -s, 0, 0, s, c, 0, 0, 0, 0, 1]
		let elems = matrix
		let c = Math.cos(angle)
		let s = Math.sin(angle)
		let t = elems[1]
		elems[1] = t * c + elems[2] * s
		elems[2] = t * -s + elems[2] * c
		t = elems[5]
		elems[5] = t * c + elems[6] * s
		elems[6] = t * -s + elems[6] * c
		t = elems[9]
		elems[9] = t * c + elems[10] * s
		elems[10] = t * -s + elems[10] * c
		t = elems[13]
		elems[13] = t * c + elems[14] * s
		elems[14] = t * -s + elems[14] * c
	}
	function rotY(matrix, angle) {
	//source = c, 0, s, 0, 0, 1, 0, 0, -s, 0, c, 0, 0, 0, 0, 1
		let c = Math.cos(angle)
		let s = Math.sin(angle)
		let elems = matrix
		let t = elems[0]
		elems[0] = t * c + elems[2] * -s
		elems[2] = t * s + elems[2] * c
		t = elems[4]
		elems[4] = t * c + elems[6] * -s
		elems[6] = t * s + elems[6] * c
		t = elems[8]
		elems[8] = t * c + elems[10] * -s
		elems[10] = t * s + elems[10] * c
		t = elems[12]
		elems[12] = t * c + elems[14] * -s
		elems[14] = t * s + elems[14] * c
	}
	function transpose(matrix) {
		let temp = matrix[4]
		matrix[4] = matrix[1]
		matrix[1] = temp

		temp = matrix[8]
		matrix[8] = matrix[2]
		matrix[2] = temp

		temp = matrix[6]
		matrix[6] = matrix[9]
		matrix[9] = temp

		temp = matrix[3]
		matrix[3] = matrix[12]
		matrix[12] = temp

		temp = matrix[7]
		matrix[7] = matrix[13]
		matrix[13] = temp

		temp = matrix[11]
		matrix[11] = matrix[14]
		matrix[14] = temp
	}
	function matMult() {
	//Multiply the projection matrix by the view matrix; this is optimized specifically for these matrices by removing terms that are always 0.
		let proj = projection
		let view = modelView
		matrix[0] = proj[0] * view[0]
		matrix[1] = proj[0] * view[1]
		matrix[2] = proj[0] * view[2]
		matrix[3] = proj[0] * view[3]
		matrix[4] = proj[5] * view[4]
		matrix[5] = proj[5] * view[5]
		matrix[6] = proj[5] * view[6]
		matrix[7] = proj[5] * view[7]
		matrix[8] = proj[10] * view[8] + proj[11] * view[12]
		matrix[9] = proj[10] * view[9] + proj[11] * view[13]
		matrix[10] = proj[10] * view[10] + proj[11] * view[14]
		matrix[11] = proj[10] * view[11] + proj[11] * view[15]
		matrix[12] = proj[14] * view[8]
		matrix[13] = proj[14] * view[9]
		matrix[14] = proj[14] * view[10]
		matrix[15] = proj[14] * view[11]
	}
	function copyArr(a, b) {
		for (let i = 0; i < a.length; i++) {
			b[i] = a[i]
		}
	}
	function FOV(fov) {
		let tang = Math.tan(fov * 0.5 * Math.PI / 180)
		let scale = 1 / tang
		let near = 1
		let far = 1000000
		currentFov = fov

		projection[0] = scale / width * height
		projection[5] = scale
		projection[10] = -far / (far - near)
		projection[11] = -1
		projection[14] = -far * near / (far - near)
	}
	function initModelView(camera, x, y, z, rx, ry) {
		if (camera) {
			camera.transform()
			uniformMatrix("view3d", program3D, "uView", false, camera.getMatrix())
		} else {
			copyArr(defaultModelView, modelView)
			rotX(modelView, rx)
			rotY(modelView, ry)
			trans(modelView, -x, -y, -z)
			matMult()
			transpose(matrix)
			uniformMatrix("view3d", program3D, "uView", false, matrix)
		}
	}

	function timeString(millis) {
		if (millis > 300000000000 || !millis) {
			return "never"
		}
		const SECOND = 1000
		const MINUTE = SECOND * 60
		const HOUR = MINUTE * 60
		const DAY = HOUR * 24
		const YEAR = DAY * 365

		if (millis < MINUTE) {
			return "just now"
		}

		let years = Math.floor(millis / YEAR)
		millis -= years * YEAR

		let days = Math.floor(millis / DAY)
		millis -= days * DAY

		let hours = Math.floor(millis / HOUR)
		millis -= hours * HOUR

		let minutes = Math.floor(millis / MINUTE)

		if (years) {
			return `${years} year${years > 1 ? "s" : ""} and ${days} day${day !== 1 ? "s" : ""} ago`
		}
		if (days) {
			return `${days} day${days > 1 ? "s" : ""} and ${hours} hour${hours !== 1 ? "s" : ""} ago`
		}
		if (hours) {
			return `${hours} hour${hours > 1 ? "s" : ""} and ${minutes} minute${minutes !== 1 ? "s" : ""} ago`
		}
		return `${minutes} minute${minutes > 1 ? "s" : ""} ago`
	}
	function roundBits(number) {
		return Math.round(number * 1000000) / 1000000
	}
	function rayTrace(x, y, z, shape) {
		let cf, cd = 1e9; //Closest face and distance
		let m; //Absolute distance to intersection point
		let ix, iy, iz; //Intersection coords
		let minX, miny, minz, maxX, maxY, maxZ, min, max; //Bounds of face coordinates
		let east = p.direction.x < 0
		let top = p.direction.y < 0
		let north = p.direction.z < 0
		let verts = shape.verts
		let faces = verts[0]

		//Top and bottom faces

		if (top) {
			faces = verts[1]
		}
		if (p.direction.y) {
			for (let face of faces) {
				min = face.min
				minX = min[0]
				minZ = min[2]
				max = face.max
				maxX = max[0]
				maxZ = max[2]
				m = (y + face[1] - p.y) / p.direction.y
				ix = m * p.direction.x + p.x
				iz = m * p.direction.z + p.z
				if (m > 0 && m < cd && ix >= x + minX && ix <= x + maxX && iz >= z + minZ && iz <= z + maxZ) {
					cd = m; //Ray crosses bottom face
					cf = top ? "top" : "bottom"
				}
			}
		}

		//West and East faces
		if (east) {
			faces = verts[4]
		} else {
			faces = verts[5]
		}
		if (p.direction.x) {
			for (let face of faces) {
				min = face.min
				minY = min[1]
				minZ = min[2]
				max = face.max
				maxY = max[1]
				maxZ = max[2]
				m = (x + face[0] - p.x) / p.direction.x
				iy = m * p.direction.y + p.y
				iz = m * p.direction.z + p.z
				if (m > 0 && m < cd && iy >= y + minY && iy <= y + maxY && iz >= z + minZ && iz <= z + maxZ) {
					cd = m
					cf = east ? "east" : "west"
				}
			}
		}

		//South and North faces
		if (north) {
			faces = verts[2]
		} else {
			faces = verts[3]
		}
		if (p.direction.z) {
			for (let face of faces) {
				min = face.min
				minX = min[0]
				minY = min[1]
				max = face.max
				maxX = max[0]
				maxY = max[1]
				m = (z + face[2] - p.z) / p.direction.z
				ix = m * p.direction.x + p.x
				iy = m * p.direction.y + p.y
				if (m > 0 && m < cd && ix >= x + minX && ix <= x + maxX && iy >= y + minY && iy <= y + maxY) {
					cd = m
					cf = north ? "north" : "south"
				}
			}
		}
		return [ cd, cf ]
	}
	function runRayTrace(x, y, z) {
		let block = world.getBlock(x, y, z)
		if (block) {
			let shape = blockData[block].shape
			let rt = rayTrace(x, y, z, blockData[block].shape)

			if (rt[1] && rt[0] < hitBox.closest) {
				hitBox.closest = rt[0]
				hitBox.face = rt[1]
				hitBox.pos = [ x, y, z ]
				hitBox.shape = blockData[block].shape
			}
		}
	}
	function lookingAt() {
		// Checks blocks in front of the player to see which one they're looking at
		hitBox.pos = null
		hitBox.closest = 1e9

		if (p.spectator) {
			return
		}
		let blockState = world.getBlock(p2.x, p2.y, p2.z)
		if (blockState) {
			hitBox.pos = [ p2.x, p2.y, p2.z ]
			hitBox.closest = 0
			hitBox.shape = blockData[blockState].shape
			return
		}

		let pd = p.direction

		// Target block
		let tx = Math.round(pd.x * reach + p.x)
		let ty = Math.round(pd.y * reach + p.y)
		let tz = Math.round(pd.z * reach + p.z)

		let minX = p2.x
		let maxX = 0
		let minY = p2.y
		let maxY = 0
		let minZ = p2.z
		let maxZ = 0

		for (let i = 0; i < reach + 1; i++) {
			if (i > reach) {
				i = reach
			}
			maxX = Math.round(p.x + pd.x * i)
			maxY = Math.round(p.y + pd.y * i)
			maxZ = Math.round(p.z + pd.z * i)
			if (maxX === minX && maxY === minY && maxZ === minZ) {
				continue
			}
			if (minX !== maxX) {
				if (minY !== maxY) {
					if (minZ !== maxZ) {
						runRayTrace(maxX, maxY, maxZ)
					}
					runRayTrace(maxX, maxY, minZ)
				}
				if (minZ !== maxZ) {
					runRayTrace(maxX, minY, maxZ)
				}
				runRayTrace(maxX, minY, minZ)
			}
			if (minY !== maxY) {
				if (minZ !== maxZ) {
					runRayTrace(minX, maxY, maxZ)
				}
				runRayTrace(minX, maxY, minZ)
			}
			if (minZ !== maxZ) {
				runRayTrace(minX, minY, maxZ)
			}
			if (hitBox.pos) {
				return; //The ray has collided; it can't possibly find a closer collision now
			}
			minZ = maxZ
			minY = maxY
			minX = maxX
		}
	}
	let inBox = function(x, y, z, w, h, d) {
		let iy = y - h/2 - p.topH
		let ih = h + p.bottomH + p.topH
		let ix = x - w/2 - p.w
		let iw = w + p.w*2
		let iz = z - d/2 - p.w
		let id = d + p.w*2
		return p.x > ix && p.y > iy && p.z > iz && p.x < ix + iw && p.y < iy + ih && p.z < iz + id
	}
	let onBox = function(x, y, z, w, h, d) {
		let iy = roundBits(y - h/2 - p.topH)
		let ih = roundBits(h + p.bottomH + p.topH)
		let ix = roundBits(x - w/2 - p.w)
		let iw = roundBits(w + p.w*2)
		let iz = roundBits(z - d/2 - p.w)
		let id = roundBits(d + p.w*2)
		return p.x > ix && p.y > iy && p.z > iz && p.x < ix + iw && p.y <= iy + ih && p.z < iz + id
	}
	function collided(x, y, z, vx, vy, vz, block) {
		if(p.spectator) {
			return false
		}
		let verts = blockData[block].shape.verts
		let px = roundBits(p.x - p.w - x)
		let py = roundBits(p.y - p.bottomH - y)
		let pz = roundBits(p.z - p.w - z)
		let pxx = roundBits(p.x + p.w - x)
		let pyy = roundBits(p.y + p.topH - y)
		let pzz = roundBits(p.z + p.w - z)
		let minX, minY, minZ, maxX, maxY, maxZ, min, max

		//Top and bottom faces
		let faces = verts[0]
		if (vy <= 0) {
			faces = verts[1]
		}
		if (!vx && !vz) {
			for (let face of faces) {
				min = face.min
				minX = min[0]
				minZ = min[2]
				max = face.max
				maxX = max[0]
				maxZ = max[2]
				if (face[1] > py && face[1] < pyy && minX < pxx && maxX > px && minZ < pzz && maxZ > pz) {
					if (vy <= 0) {
						p.onGround = true
						p.y = Math.round((face[1] + y + p.bottomH) * 10000) / 10000
						return false
					} else {
						return true
					}
				}
			}
			return false
		}

		//West and East faces
		if (vx < 0) {
			faces = verts[4]
		} else if (vx > 0) {
			faces = verts[5]
		}
		if (vx) {
			let col = false
			for (let face of faces) {
				min = face.min
				minZ = min[2]
				minY = min[1]
				max = face.max
				maxZ = max[2]
				maxY = max[1]
				if (face[0] > px && face[0] < pxx && minY < pyy && maxY > py && minZ < pzz && maxZ > pz) {
					if (maxY - py > 0.5) {
						p.canStepX = false
					}
					col = true
				}
			}
			return col
		}

		//South and North faces
		if (vz < 0) {
			faces = verts[2]
		} else if (vz > 0) {
			faces = verts[3]
		}
		if (vz) {
			let col = false
			for (let face of faces) {
				min = face.min
				minX = min[0]
				minY = min[1]
				max = face.max
				maxX = max[0]
				maxY = max[1]
				if (face[2] > pz && face[2] < pzz && minY < pyy && maxY > py && minX < pxx && maxX > px) {
					if (maxY - py > 0.5) {
						p.canStepZ = false
					}
					col = true
				}
			}
			return col
		}
	}
	let contacts = {
		array: [],
		size: 0,
		add: function(x, y, z, block) {
			if (this.size === this.array.length) {
				this.array.push([ x, y, z, block ])
			} else {
				this.array[this.size][0] = x
				this.array[this.size][1] = y
				this.array[this.size][2] = z
				this.array[this.size][3] = block
			}
			this.size++
		},
		clear: function() {
			this.size = 0
		},
	}
	let resolveContactsAndUpdatePosition = function() {
		let pminX = p2.x - 1
		let pmaxX = p2.x + 1
		let pminY = p2.y - 2
		let pmaxY = p2.y + 1
		let pminZ = p2.z - 1
		let pmaxZ = p2.z + 1
		let block = null
		let vel = p.velocity

		for (let x = pminX; x <= pmaxX; x++) {
			for (let y = pminY; y <= pmaxY; y++) {
				for (let z = pminZ; z <= pmaxZ; z++) {
					let block = world.getBlock(x, y, z)
					if (block) {
						contacts.add(x, y, z, block)
					}
				}
			}
		}

		let dt = (win.performance.now() - p.lastUpdate) / 33
		dt = dt > 2 ? 2 : dt

		p.previousX = p.x
		p.previousY = p.y
		p.previousZ = p.z

		//Check collisions in the Y direction
		p.onGround = false
		p.canStepX = false
		p.canStepZ = false
		p.y += vel.y * dt
		for (let i = 0; i < contacts.size; i++) {
			block = contacts.array[i]
			if (collided(block[0], block[1], block[2], 0, vel.y, 0, block[3])) {
				p.y = p.previousY
				vel.y = 0
				break
			}
		}
		if (p.y === p.previousY && !p.flying) {
			p.canStepX = true
			p.canStepZ = true
		}

		var sneakLock = false, sneakSafe = false
		if (p.sneaking) {
			for (let i = 0; i < contacts.size; i++) {
				block = contacts.array[i]
				if (onBox(block[0], block[1], block[2], 1, 1, 1)) {
					sneakLock = true
					break
				}
			}
		}

		//Check collisions in the X direction
		p.x += vel.x * dt
		for (let i = 0; i < contacts.size; i++) {
			block = contacts.array[i]
			if (collided(block[0], block[1], block[2], vel.x, 0, 0, block[3])) {
				if (p.canStepX && !world.getBlock(block[0], block[1] + 1, block[2]) && !world.getBlock(block[0], block[1] + 2, block[2])) {
					continue
				}
				p.x = p.previousX
				vel.x = 0
				break
			}
			if (sneakLock && onBox(block[0], block[1], block[2], 1, 1, 1)) {
				sneakSafe = true
			}
		}

		if (sneakLock && !sneakSafe) {
			p.x = p.previousX
			vel.x = 0
		}
		sneakSafe = false

		//Check collisions in the Z direction
		p.z += vel.z * dt
		for (let i = 0; i < contacts.size; i++) {
			block = contacts.array[i]
			if (collided(block[0], block[1], block[2], 0, 0, vel.z, block[3])) {
				if (p.canStepZ && !world.getBlock(block[0], block[1] + 1, block[2]) && !world.getBlock(block[0], block[1] + 2, block[2])) {
					continue
				}
				p.z = p.previousZ
				vel.z = 0
				break
			}
			if (sneakLock && onBox(block[0], block[1], block[2], 1, 1, 1)) {
				sneakSafe = true
			}
		}

		if (sneakLock && !sneakSafe) {
			p.z = p.previousZ
			vel.z = 0
		}

		if (!p.flying) {
			let drag = p.onGround ? 0.5 : 0.85
			p.velocity.z += (p.velocity.z * drag - p.velocity.z) * dt
			p.velocity.x += (p.velocity.x * drag - p.velocity.x) * dt
		} else {
			let drag = 0.9
			p.velocity.z += (p.velocity.z * drag - p.velocity.z) * dt
			p.velocity.x += (p.velocity.x * drag - p.velocity.x) * dt
			p.velocity.y += (p.velocity.y * 0.8 - p.velocity.y) * dt
			if (p.onGround && !p.spectator) {
				p.flying = false
			}
		}

		p.lastUpdate = win.performance.now()
		contacts.clear()
		lookingAt()
	}
	let runGravity = function() {
		if (p.flying) {
			return
		}
		let dt = (win.performance.now() - p.lastUpdate) / 33
		dt = dt > 2 ? 2 : dt
		if(p.onGround) {
			if(Key[" "]) {
				p.velocity.y = p.jumpSpeed
				p.onGround = false
			} else {
				p.velocity.y = 0
			}
		} else {
			p.velocity.y += p.gravityStength * dt
			if(p.velocity.y < -p.maxYVelocity) {
				p.velocity.y = -p.maxYVelocity
			}
		}
	}

	function box2(sides, tex) {
		if (blockFill) {
			let i = 0
			for (let side in Block) {
				if (sides & Block[side]) {
					vertexAttribPointer("aVertex", program3D, "aVertex", 3, sideEdgeBuffers[Sides[side]])
					vertexAttribPointer("aTexture", program3D, "aTexture", 2, texCoordsBuffers[textureMap[tex[i]]])
					gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_INT, 0)
				}
				i++
			}
		}
		if (blockOutlines) {
			vertexAttribPointer("aVertex", program3D, "aVertex", 3, hitBox.shape.buffer)
			vertexAttribPointer("aTexture", program3D, "aTexture", 2, texCoordsBuffers[textureMap.hitbox])
			for (let i = 0; i < hitBox.shape.size; i++) {
				gl.drawArrays(gl.LINE_LOOP, i * 4, 4)
			}
		}
	}
	function block2(x, y, z, t, camera) {
		if (camera) {
			camera.transformation.translate(x, y, z)
			uniformMatrix("view3d", program3D, "uView", false, camera.getMatrix())
		} else {
			//copyArr(modelView, matrix)
			trans(modelView, x, y, z)
			matMult()
			trans(modelView, -x, -y, -z)
			transpose(matrix)
			uniformMatrix("view3d", program3D, "uView", false, matrix)
		}
		box2(0xff, blockData[t].textures)
	}

	function changeWorldBlock(t) {
		let pos = hitBox.pos
		if(pos && pos[1] > 0 && pos[1] < maxHeight) {
			let shape = t && blockData[t].shape
			if (t && shape.rotate) {
				let pi = Math.PI / 4
				if (p.ry <= pi) {} // North; default
				else if (p.ry < 3 * pi) {
					t |= WEST
				} else if (p.ry < 5 * pi) {
					t |= SOUTH
				} else if (p.ry < 7 * pi) {
					t |= EAST
				}
			}

			if (t && shape.flip && hitBox.face !== "top" && (hitBox.face === "bottom" || (p.direction.y * hitBox.closest + p.y) % 1 < 0.5)) {
				t |= FLIP
			}

			world.setBlock(hitBox.pos[0], hitBox.pos[1], hitBox.pos[2], t)
			if (t) {
				p.lastPlace = Date.now()
			} else {
				p.lastBreak = Date.now()
			}
		}
	}
	function newWorldBlock() {
		if(!hitBox.pos || !holding) {
			return
		}
		let pos = hitBox.pos, x= pos[0], y = pos[1], z = pos[2]
		switch(hitBox.face) {
			case "top":
				y += 1
				break
			case "bottom":
				y -= 1
				break
			case "south":
				z -= 1
				break
			case "north":
				z += 1
				break
			case "west":
				x -= 1
				break
			case "east":
				x += 1
				break
		}
		if (!inBox(x, y, z, 1, 1, 1) && !world.getBlock(x, y, z)) {
			pos[0] = x
			pos[1] = y
			pos[2] = z
			changeWorldBlock(holding < 0xff ? (holding | blockMode) : holding)
		}
	}

	// Save the coords for a small sphere used to carve out caves
	let sphere;
	{
		let blocks = []
		let radius = 3.5
		let radsq = radius * radius
		for (let i = -radius; i <= radius; i++) {
			for (let j = -radius; j <= radius; j++) {
				for (let k = -radius; k <= radius; k++) {
					if (i*i + j*j + k*k < radsq) {
						blocks.push(i|0, j|0, k|0)
					}
				}
			}
		}
		sphere = new Int8Array(blocks)
	}

	function isCave(x, y, z) {
		// Generate a 3D rigid multifractal noise shell.
		// Then generate another one with different coordinates.
		// Overlay them on top of each other, and the overlapping parts should form a cave-like structure.
		// This is extremely slow, and requires generating 2 noise values for every single block in the world.
		// TODO: replace with a crawler system of some sort, that will never rely on a head position in un-generated chunks.
		let smooth = 0.02
		let caveSize = 0.0055
		let cave1 = Math.abs(0.5 - caveNoise(x * smooth, y * smooth, z * smooth)) < caveSize
		let cave2 = Math.abs(0.5 - caveNoise(y * smooth, z * smooth, x * smooth)) < caveSize
		return (cave1 && cave2)
	}
	function carveSphere(x, y, z) {
		if (y > 3) {
			for (let i = 0; i < sphere.length; i += 3) {
				world.setBlock(x + sphere[i], y + sphere[i + 1], z + sphere[i + 2], blockIds.air, true)
			}
		}
	}

	let renderedChunks = 0
	function getBlock(x, y, z, blocks) {
		return blocks[((x >> 4) + 1) * 9 + ((y >> 4) + 1) * 3 + (z >> 4) + 1][((x & 15) << 8) + ((y & 15) << 4) + (z & 15)]
	}
	/**
	 * Returns a 1 if the face is exposed and should be drawn, or a 0 if the face is hidden
	 * 
	 * @param {number} x - The X coordinate of the block that may be covering a face
	 * @param {number} y - The Y coordinate of the block that may be covering a face
	 * @param {number} z - The Z coordinate of the block that may be covering a face
	 * @param {Collection} blocks - Some collection of blocks that can return the block at (x, y, z)
	 * @param {number} type - The blockstate of the block that's being considered for face culling
	 * @param {function} func - The function that can be called to return a block from the blocks collection
	*/
	function hideFace(x, y, z, blocks, type, func, sourceDir, dir) {
		let block = func.call(world, x, y, z, blocks)
		if (!block) {
			return 1
		}

		let data = blockData[block]
		let sourceData = blockData[type]

		let sourceRange = 3
		let hiderRange = 3
		if (func !== getBlock || screen === "loading") {
			// getBlock is only used during the optimize phase of worldGen
			sourceRange = sourceData.shape.cull[sourceDir]
			hiderRange = data.shape.cull[dir]
		}

		if ((sourceRange & hiderRange) !== sourceRange || sourceRange === 0 || block !== type && data.transparent || data.transparent && data.shadow) {
			return 1
		}
		return 0
	}
	let getShadows = {
		shade: [ 1, 0.85, 0.7, 0.6, 0.3 ],
		ret: [],
		blocks: [],
		top: function(x, y, z, block) { // Actually the bottom... How did these get flipped?
			let blocks = this.blocks
			let ret = this.ret
			blocks[0] = blockData[getBlock(x-1, y-1, z-1, block)].shadow
			blocks[1] = blockData[getBlock(x, y-1, z-1, block)].shadow
			blocks[2] = blockData[getBlock(x+1, y-1, z-1, block)].shadow
			blocks[3] = blockData[getBlock(x-1, y-1, z, block)].shadow
			blocks[4] = blockData[getBlock(x, y-1, z, block)].shadow
			blocks[5] = blockData[getBlock(x+1, y-1, z, block)].shadow
			blocks[6] = blockData[getBlock(x-1, y-1, z+1, block)].shadow
			blocks[7] = blockData[getBlock(x, y-1, z+1, block)].shadow
			blocks[8] = blockData[getBlock(x+1, y-1, z+1, block)].shadow

			ret[0] = this.shade[blocks[0] + blocks[1] + blocks[3] + blocks[4]]*0.75
			ret[1] = this.shade[blocks[1] + blocks[2] + blocks[4] + blocks[5]]*0.75
			ret[2] = this.shade[blocks[5] + blocks[4] + blocks[8] + blocks[7]]*0.75
			ret[3] = this.shade[blocks[4] + blocks[3] + blocks[7] + blocks[6]]*0.75
			return ret
		},
		bottom: function(x, y, z, block) { // Actually the top
			let blocks = this.blocks
			let ret = this.ret
			blocks[0] = blockData[getBlock(x-1, y+1, z-1, block)].shadow
			blocks[1] = blockData[getBlock(x, y+1, z-1, block)].shadow
			blocks[2] = blockData[getBlock(x+1, y+1, z-1, block)].shadow
			blocks[3] = blockData[getBlock(x-1, y+1, z, block)].shadow
			blocks[4] = blockData[getBlock(x, y+1, z, block)].shadow
			blocks[5] = blockData[getBlock(x+1, y+1, z, block)].shadow
			blocks[6] = blockData[getBlock(x-1, y+1, z+1, block)].shadow
			blocks[7] = blockData[getBlock(x, y+1, z+1, block)].shadow
			blocks[8] = blockData[getBlock(x+1, y+1, z+1, block)].shadow

			ret[0] = this.shade[blocks[4] + blocks[3] + blocks[7] + blocks[6]]
			ret[1] = this.shade[blocks[5] + blocks[4] + blocks[8] + blocks[7]]
			ret[2] = this.shade[blocks[1] + blocks[2] + blocks[4] + blocks[5]]
			ret[3] = this.shade[blocks[0] + blocks[1] + blocks[3] + blocks[4]]
			return ret
		},
		north: function(x, y, z, block) {
			let blocks = this.blocks
			let ret = this.ret
			blocks[0] = blockData[getBlock(x-1, y-1, z+1, block)].shadow
			blocks[1] = blockData[getBlock(x, y-1, z+1, block)].shadow
			blocks[2] = blockData[getBlock(x+1, y-1, z+1, block)].shadow
			blocks[3] = blockData[getBlock(x-1, y, z+1, block)].shadow
			blocks[4] = blockData[getBlock(x, y, z+1, block)].shadow
			blocks[5] = blockData[getBlock(x+1, y, z+1, block)].shadow
			blocks[6] = blockData[getBlock(x-1, y+1, z+1, block)].shadow
			blocks[7] = blockData[getBlock(x, y+1, z+1, block)].shadow
			blocks[8] = blockData[getBlock(x+1, y+1, z+1, block)].shadow

			ret[0] = this.shade[blocks[5] + blocks[4] + blocks[8] + blocks[7]]*0.95
			ret[1] = this.shade[blocks[4] + blocks[3] + blocks[7] + blocks[6]]*0.95
			ret[2] = this.shade[blocks[0] + blocks[1] + blocks[3] + blocks[4]]*0.95
			ret[3] = this.shade[blocks[1] + blocks[2] + blocks[4] + blocks[5]]*0.95
			return ret
		},
		south: function(x, y, z, block) {
			let blocks = this.blocks
			let ret = this.ret
			blocks[0] = blockData[getBlock(x-1, y-1, z-1, block)].shadow
			blocks[1] = blockData[getBlock(x-1, y, z-1, block)].shadow
			blocks[2] = blockData[getBlock(x-1, y+1, z-1, block)].shadow
			blocks[3] = blockData[getBlock(x, y-1, z-1, block)].shadow
			blocks[4] = blockData[getBlock(x, y, z-1, block)].shadow
			blocks[5] = blockData[getBlock(x, y+1, z-1, block)].shadow
			blocks[6] = blockData[getBlock(x+1, y-1, z-1, block)].shadow
			blocks[7] = blockData[getBlock(x+1, y, z-1, block)].shadow
			blocks[8] = blockData[getBlock(x+1, y+1, z-1, block)].shadow

			ret[0] = this.shade[blocks[1] + blocks[2] + blocks[4] + blocks[5]]*0.95
			ret[1] = this.shade[blocks[5] + blocks[4] + blocks[8] + blocks[7]]*0.95
			ret[2] = this.shade[blocks[4] + blocks[3] + blocks[7] + blocks[6]]*0.95
			ret[3] = this.shade[blocks[0] + blocks[1] + blocks[3] + blocks[4]]*0.95
			return ret
		},
		east: function(x, y, z, block) {
			let blocks = this.blocks
			let ret = this.ret
			blocks[0] = blockData[getBlock(x+1, y-1, z-1, block)].shadow
			blocks[1] = blockData[getBlock(x+1, y, z-1, block)].shadow
			blocks[2] = blockData[getBlock(x+1, y+1, z-1, block)].shadow
			blocks[3] = blockData[getBlock(x+1, y-1, z, block)].shadow
			blocks[4] = blockData[getBlock(x+1, y, z, block)].shadow
			blocks[5] = blockData[getBlock(x+1, y+1, z, block)].shadow
			blocks[6] = blockData[getBlock(x+1, y-1, z+1, block)].shadow
			blocks[7] = blockData[getBlock(x+1, y, z+1, block)].shadow
			blocks[8] = blockData[getBlock(x+1, y+1, z+1, block)].shadow

			ret[0] = this.shade[blocks[1] + blocks[2] + blocks[4] + blocks[5]]*0.8
			ret[1] = this.shade[blocks[5] + blocks[4] + blocks[8] + blocks[7]]*0.8
			ret[2] = this.shade[blocks[4] + blocks[3] + blocks[7] + blocks[6]]*0.8
			ret[3] = this.shade[blocks[0] + blocks[1] + blocks[3] + blocks[4]]*0.8
			return ret
		},
		west: function(x, y, z, block) {
			let blocks = this.blocks
			let ret = this.ret
			blocks[0] = blockData[getBlock(x-1, y-1, z-1, block)].shadow
			blocks[1] = blockData[getBlock(x-1, y, z-1, block)].shadow
			blocks[2] = blockData[getBlock(x-1, y+1, z-1, block)].shadow
			blocks[3] = blockData[getBlock(x-1, y-1, z, block)].shadow
			blocks[4] = blockData[getBlock(x-1, y, z, block)].shadow
			blocks[5] = blockData[getBlock(x-1, y+1, z, block)].shadow
			blocks[6] = blockData[getBlock(x-1, y-1, z+1, block)].shadow
			blocks[7] = blockData[getBlock(x-1, y, z+1, block)].shadow
			blocks[8] = blockData[getBlock(x-1, y+1, z+1, block)].shadow

			ret[0] = this.shade[blocks[7] + blocks[8] + blocks[4] + blocks[5]]*0.8
			ret[1] = this.shade[blocks[5] + blocks[4] + blocks[2] + blocks[1]]*0.8
			ret[2] = this.shade[blocks[4] + blocks[3] + blocks[1] + blocks[0]]*0.8
			ret[3] = this.shade[blocks[6] + blocks[7] + blocks[3] + blocks[4]]*0.8
			return ret
		},
	}

	function interpolateShadows(shadows, x, y) {
		let sx = (shadows[1] - shadows[0]) * x + shadows[0]
		let sx2 = (shadows[3] - shadows[2]) * x + shadows[2]
		return (sx2 - sx) * y + sx
	}

	class Section {
		constructor(x, y, z, size, chunk) {
			this.x = x
			this.y = y
			this.z = z
			this.size = size
			this.arraySize = size * size * size
			this.blocks = new Int32Array(this.arraySize)
			this.compressed = new Uint8Array(this.arraySize)
			this.renderData = []
			this.renderLength = 0
			this.faces = 0
			this.hasVisibleBlocks = false
			this.chunk = chunk
			this.edited = false
			this.caves = !caves
			this.pallete = [0]
			this.palleteMap = {"0": 0}
			this.palleteSize = 0
		}
		getBlock(x, y, z) {
			let s = this.size
			return this.blocks[x * s * s + y * s + z]
		}
		setBlock(x, y, z, blockId) {
			let s = this.size
			this.blocks[x * s * s + y * s + z] = blockId
		}
		deleteBlock(x, y, z) {
			let s = this.size
			this.blocks[x * s * s + y * s + z] = 0
		}
		optimize() {
			let visible = false
			let pos = 0
			let xx = this.x
			let yy = this.y
			let zz = this.z
			let blockState = 0
			let palleteIndex = 0
			let index = 0
			let s = this.size
			let blocks = this.blocks
			this.hasVisibleBlocks = false
			this.renderLength = 0
			let localBlocks = world.getAdjacentSubchunks(xx, yy, zz)

			//Check all the blocks in the subchunk to see if they're visible.
			for (let i = 0; i < s; i++) {
				for (let j = 0; j < s; j++) {
					for (let k = 0; k < s; k++, index++) {
						blockState = blocks[index]

						if (this.palleteMap[blockState] === undefined) {
							this.palleteMap[blockState] = this.pallete.length
							palleteIndex = this.pallete.length
							this.pallete.push(blockState)
						} else {
							palleteIndex = this.palleteMap[blockState]
						}

						visible = blockState && (hideFace(i-1, j, k, localBlocks, blockState, getBlock, "west", "east")
						| hideFace(i+1, j, k, localBlocks, blockState, getBlock, "east", "west") << 1
						| hideFace(i, j-1, k, localBlocks, blockState, getBlock, "bottom", "top") << 2
						| hideFace(i, j+1, k, localBlocks, blockState, getBlock, "top", "bottom") << 3
						| hideFace(i, j, k-1, localBlocks, blockState, getBlock, "south", "north") << 4
						| hideFace(i, j, k+1, localBlocks, blockState, getBlock, "north", "south") << 5)
						if (visible) {
							pos = (i | j << 4 | k << 8) << 19
							this.renderData[this.renderLength++] = 1 << 31 | pos | visible << 13 | palleteIndex
							this.hasVisibleBlocks = true
						}
					}
				}
			}
		}
		updateBlock(x, y, z, world) {
			if (!world.meshQueue.includes(this.chunk)) {
				world.meshQueue.push(this.chunk)
			}
			let i = x
			let j = y
			let k = z
			let s = this.size
			x += this.x
			y += this.y
			z += this.z
			let blockState = this.blocks[i * s * s + j * s + k]
			let visible = blockState && (hideFace(x-1, y, z, 0, blockState, world.getBlock, "west", "east")
			| hideFace(x+1, y, z, 0, blockState, world.getBlock, "east", "west") << 1
			| hideFace(x, y-1, z, 0, blockState, world.getBlock, "bottom", "top") << 2
			| hideFace(x, y+1, z, 0, blockState, world.getBlock, "top", "bottom") << 3
			| hideFace(x, y, z-1, 0, blockState, world.getBlock, "south", "north") << 4
			| hideFace(x, y, z+1, 0, blockState, world.getBlock, "north", "south") << 5)
			let pos = (i | j << 4 | k << 8) << 19
			let index = -1

			// Find index of current block in this.renderData
			for (let i = 0; i < this.renderLength; i++) {
				if ((this.renderData[i] & 0x7ff80000) === pos) {
					index = i
					break
				}
			}

			// Update pallete
			if (this.palleteMap[blockState] === undefined) {
				this.palleteMap[blockState] = this.pallete.length
				this.pallete.push(blockState)
			}

			if (index < 0 && !visible) {
				// Wasn't visible before, isn't visible after.
				return
			}
			if (!visible) {
				// Was visible before, isn't visible after.
				this.renderData.splice(index, 1)
				this.renderLength--
				this.hasVisibleBlocks = !!this.renderLength
				return
			}
			if (visible && index < 0) {
				// Wasn't visible before, is visible after.
				index = this.renderLength++
				this.hasVisibleBlocks = true
			}
			this.renderData[index] = 1 << 31 | pos | visible << 13 | this.palleteMap[blockState]
		}
		genMesh(barray, index) {
			if (!this.renderLength) {
				return index
			}
			let length = this.renderLength
			let rData = this.renderData
			let x = 0, y = 0, z = 0, loc = 0, data = 0, sides = 0, tex = null, x2 = 0, y2 = 0, z2 = 0, verts = null, texVerts = null, texShapeVerts = null, tx = 0, ty = 0
			let wx = this.x, wy = this.y, wz = this.z
			let blocks = world.getAdjacentSubchunks(wx, wy, wz)
			let block = null

			let shadows = null
			let blockSides = Object.keys(Block)
			let side = ""
			let shapeVerts = null
			let shapeTexVerts = null
			let pallete = this.pallete
			let intShad = interpolateShadows
			
			for (let i = 0; i < length; i++) {
				data = rData[i]
				block = blockData[pallete[data & 0x1fff]]
				tex = block.textures
				sides = data >> 13 & 0x3f
				loc = data >> 19 & 0xfff
				x = loc & 15
				y = loc >> 4 & 15
				z = loc >> 8 & 15

				x2 = x + this.x
				y2 = y + this.y
				z2 = z + this.z

				shapeVerts = block.shape.verts
				shapeTexVerts = block.shape.texVerts

				let texNum = 0
				for (let n = 0; n < 6; n++) {
					side = blockSides[n]
					if (sides & Block[side]) {
						shadows = getShadows[side](x, y, z, blocks)
						let directionalFaces = shapeVerts[Sides[side]]
						// if (directionalFaces.length > 1) {
						// 	let average = (shadows[0] + shadows[1] + shadows[2] + shadows[3]) / 4
						// 	shadows[0] = average
						// 	shadows[1] = average
						// 	shadows[2] = average
						// 	shadows[3] = average
						// }
						for (let facei = 0; facei < directionalFaces.length; facei++) {
							verts = directionalFaces[facei]
							texVerts = textureCoords[textureMap[tex[texNum]]]
							tx = texVerts[0]
							ty = texVerts[1]
							texShapeVerts = shapeTexVerts[n][facei]

							barray[index] = verts[0] + x2
							barray[index+1] = verts[1] + y2
							barray[index+2] = verts[2] + z2
							barray[index+3] = tx + texShapeVerts[0]
							barray[index+4] = ty + texShapeVerts[1]
							barray[index+5] = shadows[0]

							barray[index+6] = verts[3] + x2
							barray[index+7] = verts[4] + y2
							barray[index+8] = verts[5] + z2
							barray[index+9] = tx + texShapeVerts[2]
							barray[index+10] = ty + texShapeVerts[3]
							barray[index+11] = shadows[1]

							barray[index+12] = verts[6] + x2
							barray[index+13] = verts[7] + y2
							barray[index+14] = verts[8] + z2
							barray[index+15] = tx + texShapeVerts[4]
							barray[index+16] = ty + texShapeVerts[5]
							barray[index+17] = shadows[2]

							barray[index+18] = verts[9] + x2
							barray[index+19] = verts[10] + y2
							barray[index+20] = verts[11] + z2
							barray[index+21] = tx + texShapeVerts[6]
							barray[index+22] = ty + texShapeVerts[7]
							barray[index+23] = shadows[3]
							index += 24
						}
					}
					texNum++
				}
			}
			return index
		}
		carveCaves() {
			let wx = this.x + 16, wz = this.z + 16, wy = this.y + 16
			for (let x = this.x, xx = 0; x < wx; x++, xx++) {
				for (let z = this.z, zz = 0; z < wz; z++, zz++) {
					wy = this.chunk.tops[zz * 16 + xx]
					for (let y = this.y; y < wy; y++) {
						if (isCave(x, y, z)) {
							carveSphere(x, y, z)
						}
					}
				}
			}
			this.caves = true
		}
		tick() {
			for (let i = 0; i < 3; i++) {
				let rnd = Math.random() * this.blocks.length | 0
				if ((this.blocks[rnd]) === blockIds.grass) {
					// Spread grass

					let x = (rnd >> 8) + this.x
					let y = (rnd >> 4 & 15) + this.y
					let z = (rnd & 15) + this.z
					if (!blockData[world.getBlock(x, y + 1, z)].transparent) {
						world.setBlock(x, y, z, blockIds.dirt, false)
						return
					}

					let rnd2 = Math.random() * 27 | 0
					let x2 = rnd2 % 3 - 1
					rnd2 = (rnd2 - x2 - 1) / 3
					let y2 = rnd2 % 3 - 1
					rnd2 = (rnd2 - y2 - 1) / 3
					z += rnd2 - 1
					x += x2
					y += y2

					if (world.getBlock(x, y, z) === blockIds.dirt && world.getBlock(x, y + 1, z) === blockIds.air) {
						world.setBlock(x, y, z, blockIds.grass, false)
					}
				}
			}
		}
	}
	let emptySection = new Section(0, 0, 0, 16)
	let fullSection = new Section(0, 0, 0, 16)
	fullSection.blocks.fill(blockIds.bedrock)

	class Chunk {
		constructor(x, z) {
			this.x = x
			this.z = z
			this.maxY = 0
			this.minY = 255
			this.sections = []
			this.cleanSections = []
			this.tops = new Uint8Array(16 * 16); // Store the heighest block at every (x,z) coordinate
			this.optimized = false
			this.generated = false; // Terrain
			this.populated = superflat; // Trees and ores
			this.lazy = false
			this.edited = false
			this.loaded = false
			this.caves = !caves
		}
		getBlock(x, y, z) {
			let s = y >> 4
			return this.sections.length > s ? this.sections[s].getBlock(x, y & 15, z) : 0
		}
		setBlock(x, y, z, blockID, hidden, user) {
			if (!this.sections[y >> 4]) {
				do {
					this.sections.push(new Section(this.x, this.sections.length * 16, this.z, 16, this))
				} while (!this.sections[y >> 4])
			}
			if (user && !this.sections[y >> 4].edited) {
				this.cleanSections[y >> 4] = this.sections[y >> 4].blocks.slice()
				this.sections[y >> 4].edited = true
				this.edited = true
			}
			this.sections[y >> 4].setBlock(x, y & 15, z, blockID, hidden)
		}
		optimize() {
			for (let i = 0; i < this.sections.length; i++) {
				this.sections[i].optimize()
			}
			if (!world.meshQueue.includes(this)) {
				world.meshQueue.push(this)
			}
			this.optimized = true
		}
		render() {
			if (!this.buffer) {
				return
			}
			if (p.canSee(this.x, this.minY, this.z, this.maxY)) {
				renderedChunks++
				gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer)
				gl.vertexAttribPointer(glCache.aVertex, 3, gl.FLOAT, false, 24, 0)
				gl.vertexAttribPointer(glCache.aTexture, 2, gl.FLOAT, false, 24, 12)
				gl.vertexAttribPointer(glCache.aShadow, 1, gl.FLOAT, false, 24, 20)
				gl.drawElements(gl.TRIANGLES, 6 * this.faces, gl.UNSIGNED_INT, 0)
			}
		}
		updateBlock(x, y, z, world, lazy) {
			if (this.buffer) {
				this.lazy = lazy
				if (this.sections.length > y >> 4) {
					this.sections[y >> 4].updateBlock(x, y & 15, z, world)
				}
			}
		}
		deleteBlock(x, y, z, user) {
			if (!this.sections[y >> 4]) {
				return
			}
			if (user && !this.sections[y >> 4].edited) {
				this.cleanSections[y >> 4] = this.sections[y >> 4].blocks.slice()
				this.sections[y >> 4].edited = true
				this.edited = true
			}
			this.sections[y >> 4].deleteBlock(x, y & 15, z)
			this.minY = y < this.minY ? y : this.minY
			this.maxY = y > this.maxY ? y : this.maxY
		}
		carveCaves() {
			for (let i = 0; i < this.sections.length; i++) {
				if (!this.sections[i].caves) {
					this.sections[i].carveCaves()
					if (i + 1 >= this.sections.length) {
						this.caves = true
					}
					return
				}
			}
		}
		populate() {
			randomSeed(hash(this.x, this.z) * 210000000)
			let wx = 0, wz = 0, ground = 0, top = 0, rand = 0, place = false

			for (let i = 0; i < 16; i++) {
				for (let k = 0; k < 16; k++) {
					wx = this.x + i
					wz = this.z + k
					ground = this.tops[k * 16 + i]
					if (trees && random() < 0.005 && this.getBlock(i, ground, k)) {

						top = ground + Math.floor(4.5 + random(2.5))
						rand = Math.floor(random(4096))
						let tree = random() < 0.6 ? blockIds.oakLog : ++top && blockIds.birchLog

						//Center
						for (let j = ground + 1; j <= top; j++) {
							this.setBlock(i, j, k, tree)
						}
						this.setBlock(i, top + 1, k, blockIds.leaves)
						this.setBlock(i, ground, k, blockIds.dirt)

						//Bottom leaves
						for (let x = -2; x <= 2; x++) {
							for (let z = -2; z <= 2; z++) {
								if (x || z) {
									if ((x * z & 7) === 4) {
										place = rand & 1
										rand >>>= 1
										if (place) {
											world.spawnBlock(wx + x, top - 2, wz + z, blockIds.leaves)
										}
									} else {
										world.spawnBlock(wx + x, top - 2, wz + z, blockIds.leaves)
									}
								}
							}
						}

						//2nd layer leaves
						for (let x = -2; x <= 2; x++) {
							for (let z = -2; z <= 2; z++) {
								if (x || z) {
									if ((x * z & 7) === 4) {
										place = rand & 1
										rand >>>= 1
										if (place) {
											world.spawnBlock(wx + x, top - 1, wz + z, blockIds.leaves)
										}
									} else {
										world.spawnBlock(wx + x, top - 1, wz + z, blockIds.leaves)
									}
								}
							}
						}

						//3rd layer leaves
						for (let x = -1; x <= 1; x++) {
							for (let z = -1; z <= 1; z++) {
								if (x || z) {
									if (x & z) {
										place = rand & 1
										rand >>>= 1
										if (place) {
											world.spawnBlock(wx + x, top, wz + z, blockIds.leaves)
										}
									} else {
										world.spawnBlock(wx + x, top, wz + z, blockIds.leaves)
									}
								}
							}
						}

						//Top leaves
						world.spawnBlock(wx + 1, top + 1, wz, blockIds.leaves)
						world.spawnBlock(wx, top + 1, wz - 1, blockIds.leaves)
						world.spawnBlock(wx, top + 1, wz + 1, blockIds.leaves)
						world.spawnBlock(wx - 1, top + 1, wz, blockIds.leaves)
					}

					// Blocks of each per chunk in Minecraft
					// Coal: 185.5
					// Iron: 111.5
					// Gold: 10.4
					// Redstone: 29.1
					// Diamond: 3.7
					// Lapis: 4.1
					ground -= 4

					if (random() < 3.7 / 256) {
						let y = random() * 16 | 0 + 1
						y = y < ground ? y : ground
						if (this.getBlock(i, y, k)) {
							this.setBlock(i, y < ground ? y : ground, k, blockIds.diamondOre)
						}
					}

					if (random() < 111.5 / 256) {
						let y = random() * 64 | 0 + 1
						y = y < ground ? y : ground
						if (this.getBlock(i, y, k)) {
							this.setBlock(i, y < ground ? y : ground, k, blockIds.ironOre)
						}
					}

					if (random() < 185.5 / 256) {
						let y = random() * ground | 0 + 1
						y = y < ground ? y : ground
						if (this.getBlock(i, y, k)) {
							this.setBlock(i, y < ground ? y : ground, k, blockIds.coalOre)
						}
					}

					if (random() < 10.4 / 256) {
						let y = random() * 32 | 0 + 1
						y = y < ground ? y : ground
						if (this.getBlock(i, y, k)) {
							this.setBlock(i, y < ground ? y : ground, k, blockIds.goldOre)
						}
					}

					if (random() < 29.1 / 256) {
						let y = random() * 16 | 0 + 1
						y = y < ground ? y : ground
						if (this.getBlock(i, y, k)) {
							this.setBlock(i, y < ground ? y : ground, k, blockIds.redstoneOre)
						}
					}

					if (random() < 4.1 / 256) {
						let y = random() * 32 | 0 + 1
						y = y < ground ? y : ground
						if (this.getBlock(i, y, k)) {
							this.setBlock(i, y < ground ? y : ground, k, blockIds.lapisOre)
						}
					}
				}
			}

			this.populated = true
		}
		genMesh() {
			let start = win.performance.now()
			let barray = bigArray
			let index = 0
			for (let i = 0; i < this.sections.length; i++) {
				index = this.sections[i].genMesh(barray, index)
			}
			let arrayDone = win.performance.now()

			if (!this.buffer) {
				this.buffer = gl.createBuffer()
			}
			let data = barray.slice(0, index)

			let maxY = 0
			let minY = 255
			let y = 0
			for (let i = 1; i < data.length; i += 6) {
				y = data[i]
				maxY = Math.max(maxY, y)
				minY = Math.min(minY, y)
			}
			this.maxY = maxY
			this.minY = minY
			this.faces = data.length / 24
			gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer)
			gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW)
			this.lazy = false
		}
		tick() {
			if (this.edited) {
				for (let i = 0; i < this.sections.length; i++) {
					if (this.sections[i].edited) {
						this.sections[i].tick()
					}
				}
			}
		}
		load() {
			let chunkX = this.x >> 4
			let chunkZ = this.z >> 4
			let load = null
			
			for (let i = 0; i < world.loadFrom.length; i++) {
				load = world.loadFrom[i]
				if (load.x === chunkX && load.z === chunkZ) {
					let y = load.y * 16
					for (let j in load.blocks) {
						world.setBlock((j >> 8 & 15) + this.x, (j >> 4 & 15) + y, (j & 15) + this.z, load.blocks[j])
					}
					world.loadFrom.splice(i--, 1)
				}
			}
			this.loaded = true
		}
	}

	let analytics = {
		totalTickTime: 0,
		worstFrameTime: 0,
		totalRenderTime: 0,
		totalFrameTime: 0,
		lastUpdate: 0,
		frames: 1,
		displayedTickTime: "0",
		displayedRenderTime: "0",
		displayedFrameTime: "0",
		displayedwFrameTime: 0,
		fps: 0,
	}
	function chunkDist(c) {
		let dx = p.x - c.x
		let dz = p.z - c.z
		if (dx > 16) {
			dx -= 16
		} else if (dx > 0) {
			dx = 0
		}
		if (dz > 16) {
			dz -= 16
		} else if (dz > 0) {
			dz = 0
		}
		return Math.sqrt(dx * dx + dz * dz)
	}
	function sortChunks(c1, c2) { //Sort the list of chunks based on distance from the player
		let dx1 = p.x - c1.x - 8
		let dy1 = p.z - c1.z - 8
		let dx2 = p.x - c2.x - 8
		let dy2 = p.z - c2.z - 8
		return dx1 * dx1 + dy1 * dy1 - (dx2 * dx2 + dy2 * dy2)
	}
	function fillReqs(x, z) {
		// Chunks must all be loaded first.
		var done = true
		for (let i = x - 2; i <= x + 2; i++) {
			for (let j = z - 2; j <= z + 2; j++) {
				let chunk = world.loaded[(i + world.offsetX) * world.lwidth + j + world.offsetZ]
				if (!chunk.generated) {
					world.generateQueue.push(chunk)
					done = false
				}
				if (!chunk.populated && i >= x - 1 && i <= x + 1 && j >= z - 1 && j <= z + 1) {
					world.populateQueue.push(chunk)
					done = false
				}
			}
		}
		return done
	}
	function maxDist(x, z, x2, z2) {
		let ax = Math.abs(x2 - x)
		let az = Math.abs(z2 - z)
		return Math.max(ax, az)
	}
	function renderFilter(chunk) {
		return maxDist(chunk.x >> 4, chunk.z >> 4, p.cx, p.cz) <= settings.renderDistance
	}

	function debug(message) {
		let ellapsed = performance.now() - debug.start
		if (ellapsed > 30) {
			console.log(message, ellapsed.toFixed(2), "milliseconds")
		}
	}

	let fogDist = 16
	class World {
		constructor() {
			generatedChunks = 0
			fogDist = 16
			p.y = superflat ? 6 : (Math.round(noise(8 * generator.smooth, 8 * generator.smooth) * generator.height) + 2 + generator.extra)

			//Initialize the world's arrays
			this.chunks = []
			this.loaded = []
			this.sortedChunks = []
			this.offsetX = 0
			this.offsetZ = 0
			this.lwidth = 0
			this.chunkGenQueue = []
			this.populateQueue = []
			this.generateQueue = []
			this.meshQueue = []
			this.loadFrom = []
			this.lastChunk = ","
		}
		genChunk(chunk) {
			let x = chunk.x >> 4
			let z = chunk.z >> 4
			let trueX = chunk.x
			let trueZ = chunk.z

			if (chunk.generated) {
				return false
			}
			let hide = !loadString
			let smoothness = generator.smooth
			let hilliness = generator.height
			let gen = 0
			for (let i = 0; i < 16; i++) {
				for (let k = 0; k < 16; k++) {
					gen = superflat ? 4 : Math.round(noise((trueX + i) * smoothness, (trueZ + k) * smoothness) * hilliness) + generator.extra
					chunk.tops[k * 16 + i] = gen

					chunk.setBlock(i, gen, k, blockIds.grass)
					chunk.setBlock(i, gen - 1, k, blockIds.dirt)
					chunk.setBlock(i, gen - 2, k, blockIds.dirt)
					chunk.setBlock(i, gen - 3, k, blockIds.dirt)
					for (let j = 1; j < gen - 3; j++) {
						chunk.setBlock(i, j, k, blockIds.stone)
					}
					chunk.setBlock(i, 0, k, blockIds.bedrock)
				}
			}
			chunk.generated = true
		}
		getAdjacentSubchunks(x, y, z) {
			let minChunkX = x - 16 >> 4
			let maxChunkX = x + 16 >> 4
			let minChunkY = y - 16 >> 4
			let maxChunkY = y + 16 >> 4
			let minChunkZ = z - 16 >> 4
			let maxChunkZ = z + 16 >> 4
			let section = null
			let ret = []
			for (x = minChunkX; x <= maxChunkX; x++) {
				for (let y = minChunkY; y <= maxChunkY; y++) {
					for (z = minChunkZ; z <= maxChunkZ; z++) {
						if (y < 0) {
							ret.push(fullSection.blocks)
						} else if (this.chunks[x] && this.chunks[x][z]) {
							section = this.chunks[x][z].sections[y] || emptySection
							ret.push(section.blocks)
						} else {
							ret.push(emptySection.blocks)
						}
					}
				}
			}
			return ret
		}
		updateBlock(x, y, z, lazy) {
			let chunk = this.chunks[x >> 4] && this.chunks[x >> 4][z >> 4]
			if (chunk && chunk.buffer) {
				chunk.updateBlock(x & 15, y, z & 15, this, lazy)
			}
		}
		getWorldBlock(x, y, z) {
			if (!this.chunks[x >> 4] || !this.chunks[x >> 4][z >> 4]) {
				return blockIds.air
			}
			return this.chunks[x >> 4][z >> 4].getBlock(x & 15, y, z & 15)
		}
		getBlock(x, y, z) {
			let X = (x >> 4) + this.offsetX
			let Z = (z >> 4) + this.offsetZ
			if (y > maxHeight) {
				return blockIds.air
			} else if (y < 0) {
				return blockIds.bedrock
			} else if (X < 0 || X >= this.lwidth || Z < 0 || Z >= this.lwidth) {
				return this.getWorldBlock(x, y, z)
			}
			return this.loaded[X * this.lwidth + Z].getBlock(x & 15, y, z & 15)
		}
		setBlock(x, y, z, blockID, lazy) {
			if (!this.chunks[x >> 4] || !this.chunks[x >> 4][z >> 4]) {
				return
			}
			let chunk = this.chunks[x >> 4][z >> 4]

			let xm = x & 15
			let zm = z & 15
			if (blockID) {
				chunk.setBlock(xm, y, zm, blockID, false, !lazy)
			} else {
				chunk.deleteBlock(xm, y, zm, !lazy)
			}

			if (lazy) {
				return
			}

			//Update the 6 adjacent blocks and 1 changed block
			if (xm && xm !== 15 && zm && zm !== 15) {
				chunk.updateBlock(xm - 1, y, zm, this, lazy)
				chunk.updateBlock(xm + 1, y, zm, this, lazy)
				chunk.updateBlock(xm, y - 1, zm, this, lazy)
				chunk.updateBlock(xm, y + 1, zm, this, lazy)
				chunk.updateBlock(xm, y, zm - 1, this, lazy)
				chunk.updateBlock(xm, y, zm + 1, this, lazy)
			}
			else {
				this.updateBlock(x - 1, y, z, lazy)
				this.updateBlock(x + 1, y, z, lazy)
				this.updateBlock(x, y - 1, z, lazy)
				this.updateBlock(x, y + 1, z, lazy)
				this.updateBlock(x, y, z - 1, lazy)
				this.updateBlock(x, y, z + 1, lazy)
			}

			chunk.updateBlock(xm, y, zm, this, lazy)

			// Update the corner chunks so shadows in adjacent chunks update correctly
			if (xm | zm === 0) { this.updateBlock(x - 1, y, z - 1, lazy); }
			if (xm === 15 && zm === 0) { this.updateBlock(x + 1, y, z - 1, lazy); }
			if (xm === 0 && zm === 15) { this.updateBlock(x - 1, y, z + 1, lazy); }
			if (xm & zm === 15) { this.updateBlock(x + 1, y, z + 1, lazy); }
		}
		spawnBlock(x, y, z, blockID) {
			//Sets a block anywhere without causing block updates around it. Only to be used in world gen.

			let chunkX = x >> 4
			let chunkZ = z >> 4
			if (!this.chunks[chunkX]) {
				this.chunks[chunkX] = []
			}
			let chunk = this.chunks[chunkX][chunkZ]
			if (!chunk) {
				chunk = new Chunk(chunkX * 16, chunkZ * 16)
				this.chunks[chunkX][chunkZ] = chunk
			}
			if (chunk.buffer) {
				//Only used if spawning a block post-gen
				this.setBlock(x, y, z, blockID, true)
			} else if (!chunk.getBlock(x & 15, y, z & 15)) {
				chunk.setBlock(x & 15, y, z & 15, blockID, false)
			}
		}
		tick() {
			let tickStart = win.performance.now()
			let maxChunkX = (p.x >> 4) + settings.renderDistance
			let maxChunkZ = (p.z >> 4) + settings.renderDistance
			let chunk = maxChunkX + "," + maxChunkZ
			if (chunk !== this.lastChunk) {
				this.lastChunk = chunk
				this.loadChunks()
				this.chunkGenQueue.sort(sortChunks)
			}

			if (Key.leftMouse && !Key.control && p.lastBreak < Date.now() - 250 && screen === "play") {
				changeWorldBlock(0)
			}
			if ((Key.rightMouse || Key.leftMouse && Key.control) && p.lastPlace < Date.now() - 250) {
				newWorldBlock()
			}
			if (Key.leftMouse && p.autoBreak && !Key.control) {
				changeWorldBlock(0)
			}

			for (let i = 0; i < this.sortedChunks.length; i++) {
				this.sortedChunks[i].tick()
			}

			do {
				let doneWork = false
				debug.start = performance.now()
				if (this.meshQueue.length) {
					// Update all chunk meshes.
					let len = this.meshQueue.length - 1
					do {
						this.meshQueue.pop().genMesh()
					} while(this.meshQueue.length)
					doneWork = true
					debug("Meshes")
				}

				if (this.generateQueue.length && !doneWork) {
					let chunk = this.generateQueue.pop()
					this.genChunk(chunk)
					doneWork = true
				}
				if (this.populateQueue.length && !doneWork) {
					let chunk = this.populateQueue[this.populateQueue.length - 1]
					if (!chunk.caves) {
						chunk.carveCaves()
						debug("Carve caves")
					} else if (!chunk.populated) {
						chunk.populate()
						this.populateQueue.pop()
					}
					doneWork = true
				}

				if (this.chunkGenQueue.length && !doneWork) {
					let chunk = this.chunkGenQueue[0]
					if (!fillReqs(chunk.x >> 4, chunk.z >> 4)) {}
					else if (!chunk.loaded) {
						chunk.load()
					} else if (!chunk.optimized) {
						chunk.optimize(this)
						debug("Optimize")
					} else if (!chunk.buffer) {
						chunk.genMesh()
						debug("Initial mesh")
					} else {
						this.chunkGenQueue.shift()
						generatedChunks++
					}
					doneWork = true
				}
				if (!doneWork) {
					break
				}
			} while(win.performance.now() - tickStart < 5)
		}
		render() {
			initModelView(p)
			gl.clear(gl.DEPTH_BUFFER_BIT | gl.COLOR_BUFFER_BIT)

			p2.x = Math.round(p.x)
			p2.y = Math.round(p.y)
			p2.z = Math.round(p.z)

			renderedChunks = 0

			let dist = (settings.renderDistance) * 16
			if (this.chunkGenQueue.length) {
				this.chunkGenQueue.sort(sortChunks)
				let chunk = this.chunkGenQueue[0]
				dist = Math.min(dist, chunkDist(chunk))
			}
			if (dist !== fogDist) {
				if (fogDist < dist - 0.1) fogDist += (dist - fogDist) / 120
				else if (fogDist > dist + 0.1) fogDist += (dist - fogDist) / 30
				else fogDist = dist
			}
			gl.uniform3f(glCache.uPos, p.x, p.y, p.z)
			gl.uniform1f(glCache.uDist, fogDist)

			let c = this.sortedChunks
			for (let chunk of c) {
				chunk.render()
			}

			gl.uniform3f(glCache.uPos, 0, 0, 0)

			if(hitBox.pos) {
				blockOutlines = true
				blockFill = false
				block2(hitBox.pos[0], hitBox.pos[1], hitBox.pos[2], 0, p)
				blockOutlines = false
				blockFill = true
			}
		}
		loadChunks() {
			let renderDistance = settings.renderDistance + 2
			let cx = p.x >> 4
			let cz = p.z >> 4
			p.cx = cx
			p.cz = cz
			let minChunkX = cx - renderDistance
			let maxChunkX = cx + renderDistance
			let minChunkZ = cz - renderDistance
			let maxChunkZ = cz + renderDistance

			this.offsetX = -minChunkX
			this.offsetZ = -minChunkZ
			this.lwidth = renderDistance * 2 + 1
			this.chunkGenQueue.length = 0

			if (this.loaded.length > this.lwidth * this.lwidth) {
				this.loaded.length = this.lwidth * this.lwidth
			}

			let i = 0
			for (let x = minChunkX; x <= maxChunkX; x++) {
				for (let z = minChunkZ; z <= maxChunkZ; z++) {
					let chunk
					if (!this.chunks[x]) {
						this.chunks[x] = []
					}
					if (!this.chunks[x][z]) {
						chunk = new Chunk(x * 16, z * 16)
						if (maxDist(cx, cz, x, z) <= settings.renderDistance) {
							this.chunkGenQueue.push(chunk)
						}
						this.chunks[x][z] = chunk
					}
					chunk = this.chunks[x][z]
					if (!chunk.buffer && !this.chunkGenQueue.includes(chunk) && maxDist(cx, cz, x, z) <= settings.renderDistance) {
						this.chunkGenQueue.push(chunk)
					}
					this.loaded[i++] = chunk
				}
			}
			this.sortedChunks = this.loaded.filter(renderFilter)
			this.sortedChunks.sort(sortChunks)
		}
		getSaveString() {
			let edited = []
			for (let x in this.chunks) {
				for (let z in this.chunks[x]) {
					let chunk = this.chunks[x][z]
					if (chunk.edited) {
						for (let y = 0; y < chunk.sections.length; y++) {
							if (chunk.sections[y].edited) {
								edited.push([ chunk.sections[y], chunk.cleanSections[y] ])
							}
						}
					}
				}
			}

			let pallete = {}
			for (let chunks of edited) {
				let changes = false
				chunks[0].blocks.forEach((id, i) => {
					if (id !== chunks[1][i]) {
						pallete[id] = true
						changes = true
					}
				})
				if (!changes) {
					chunks[0].edited = false
				}
			}

			let blocks = Object.keys(pallete).map(n => Number(n))
			pallete = {}
			blocks.forEach((block, index) => pallete[block] = index)

			let rnd = Math.round
			let options = p.flying | superflat << 1 | p.spectator << 2 | caves << 3 | trees << 4

			let str = world.name + ";" + worldSeed.toString(36) + ";"
				+ rnd(p.x).toString(36) + "," + rnd(p.y).toString(36) + "," + rnd(p.z).toString(36) + ","
				+ (p.rx * 100 | 0).toString(36) + "," + (p.ry * 100 | 0).toString(36) + "," + options.toString(36) + ";"
				+ version + ";"
				+ blocks.map(b => b.toString(36)).join(",") + ";"

			for (let i = 0; i < edited.length; i++) {
				if (!edited[i][0].edited) {
					continue
				}
				let real = edited[i][0]
				let blocks = real.blocks
				let original = edited[i][1]
				str += (real.x / 16).toString(36) + "," + (real.y / 16).toString(36) + "," + (real.z / 16).toString(36) + ","
				for (let j = 0; j < original.length; j++) {
					if (blocks[j] !== original[j]) {
						str += (pallete[blocks[j]] << 12 | j).toString(36) + ","
					}
				}
				str = str.substr(0, str.length - 1); //Remove trailing comma
				str += ";"
			}
			if (str.match(/;$/)) str = str.substr(0, str.length - 1)
			return str
		}
		loadSave(str) {
			let data = str.split(";")
			if (!str.includes("Alpha")) {
				return this.loadOldSave(str)
			}

			this.name = data.shift()
			worldSeed = parseInt(data.shift(), 36)
			seedHash(worldSeed)
			caveNoise = openSimplexNoise(worldSeed)
			noiseSeed(worldSeed)

			let playerData = data.shift().split(",")
			p.x = parseInt(playerData[0], 36)
			p.y = parseInt(playerData[1], 36)
			p.z = parseInt(playerData[2], 36)
			p.rx = parseInt(playerData[3], 36) / 100
			p.ry = parseInt(playerData[4], 36) / 100
			let options = parseInt(playerData[5], 36)
			p.flying = options & 1
			p.spectator = options >> 2 & 1
			superflat = options >> 1 & 1
			caves = options >> 3 & 1
			trees = options >> 4 & 1

			let version = data.shift()
			this.version = version

			// if (version.split(" ")[1].split(".").join("") < 70) {
			// 	alert("This save code is for an older version. 0.7.0 or later is needed")
			// }

			let pallete = data.shift().split(",").map(n => parseInt(n, 36))
			this.loadFrom = []

			for (let i = 0; data.length; i++) {
				let blocks = data.shift().split(",")
				this.loadFrom.push({
					x: parseInt(blocks.shift(), 36),
					y: parseInt(blocks.shift(), 36),
					z: parseInt(blocks.shift(), 36),
					blocks: [],
				})
				for (let j = 0; j < blocks.length; j++) {
					let block = parseInt(blocks[j], 36)
					let index = block & 0xffffff
					let pid = block >> 12
					this.loadFrom[i].blocks[index] = pallete[pid]
				}
			}
		}
		loadOldSave(str) {
			let data = str.split(";");
			worldSeed = parseInt(data.shift(), 36);
			this.id = Date.now()
			this.name = "Old World " + (Math.random() * 1000 | 0)
			seedHash(worldSeed);
			caveNoise = openSimplexNoise(worldSeed);
			noiseSeed(worldSeed);
			let playerData = data.shift().split(",");
			p.x = parseInt(playerData[0], 36);
			p.y = parseInt(playerData[1], 36);
			p.z = parseInt(playerData[2], 36);
			p.rx = parseInt(playerData[3], 36) / 100;
			p.ry = parseInt(playerData[4], 36) / 100;
			let editCount = parseInt(data.shift(), 36);

			this.loadFrom = [];

			let coords = data.shift().split(",").map(function(n) {
				return parseInt(n, 36);
			});
			for (let j = 0; j < coords.length; j += 3) {
				this.loadFrom.push({
					x: coords[j],
					y: coords[j + 1],
					z: coords[j + 2],
					blocks: [],
				})
			}

			for (let i = 0; data.length > 0; i++) {
				let blocks = data.shift().split(",");
				for (let j = 0; j < blocks.length; j++) {
					let block = parseInt(blocks[j], 36);
					let index = block >> 8;
					let id = block & 0x7f | (block & 0x80) << 1;
					this.loadFrom[i].blocks[index] = id;
				}
			}
		}
	}

	let defineWorld = function() {
		let tickStart = win.performance.now()
		world.tick()
		analytics.totalTickTime += win.performance.now() - tickStart
		let renderStart = win.performance.now()
		world.render()
		analytics.totalRenderTime += win.performance.now() - renderStart
	}

	let controls = function() {
		move.x = 0
		move.z = 0
		let dt = (win.performance.now() - p.lastUpdate) / 33
		dt = dt > 2 ? 2 : dt

		if(Key.w) move.z += p.speed
		if(Key.s) move.z -= p.speed
		if(Key.a) move.x += p.speed
		if(Key.d) move.x -= p.speed
		if (p.flying) {
			if(Key[" "]) p.velocity.y += 0.06 * dt
			if(Key.shift) p.velocity.y -= 0.06 * dt
		}
		if(Key.arrowleft) p.ry -= 0.1 * dt
		if(Key.arrowright) p.ry += 0.1 * dt
		if(Key.arrowup) p.rx += 0.1 * dt
		if(Key.arrowdown) p.rx -= 0.1 * dt

		if (!p.sprinting && Key.q && !p.sneaking && Key.w) {
			p.FOV(settings.fov + 10, 250)
			p.sprinting = true
		}

		if(p.sprinting) {
			move.x *= p.sprintSpeed
			move.z *= p.sprintSpeed
		}
		if(p.flying) {
			move.x *= p.flySpeed
			move.z *= p.flySpeed
		}
		if (!move.x && !move.z) {
			if (p.sprinting) {
				p.FOV(settings.fov, 100)
			}
			p.sprinting = false
		} else if(Math.abs(move.x) > 0 && Math.abs(move.z) > 0) {
			move.x *= move.ang
			move.z *= move.ang
		}

		//Update the velocity, rather than the position.
		let co = Math.cos(p.ry)
		let si = Math.sin(p.ry)
		let friction = p.onGround ? 1 : 0.3
		p.velocity.x += (co * move.x - si * move.z) * friction * dt
		p.velocity.z += (si * move.x + co * move.z) * friction * dt

		const TAU = Math.PI * 2
		const PI1_2 = Math.PI / 2
		while(p.ry > TAU) p.ry -= TAU
		while(p.ry < 0)   p.ry += TAU
		if(p.rx > PI1_2)  p.rx = PI1_2
		if(p.rx < -PI1_2) p.rx = -PI1_2

		p.setDirection()
	}

	// Mouse sensitivity variable, used for the settings buttons and in the "mmoved" function
	let mouseS = 300

	class Slider {
		constructor(x, y, w, h, scenes, label, min, max, settingName, callback) {
			this.x = x
			this.y = y
			this.h = h
			this.w = Math.max(w, 350)
			this.name = settingName
			this.scenes = Array.isArray(scenes) ? scenes : [scenes]
			this.label = label
			this.min = min
			this.max = max
			this.sliding = false
			this.callback = callback
		}
		draw() {
			if (!this.scenes.includes(screen)) {
				return
			}
			let current = (settings[this.name] - this.min) / (this.max - this.min)

			// Outline
			ctx.beginPath()
			strokeWeight(2)
			stroke(0)
			fill(85)
			ctx.rect(this.x - this.w / 2, this.y - this.h / 2, this.w, this.h)
			ctx.stroke()
			ctx.fill()

			// Slider bar
			let value = Math.round(settings[this.name])
			ctx.beginPath()
			fill(130)
			let x = this.x - (this.w - 10) / 2 + (this.w - 10) * current - 5
			ctx.fillRect(x, this.y - this.h / 2, 10, this.h)

			//Label
			fill(255, 255, 255)
			textSize(16)
			ctx.textAlign = 'center'
			text(`${this.label}: ${value}`, this.x, this.y + this.h / 8)
		}
		click() {
			if (!mouseDown || !this.scenes.includes(screen)) {
				return false
			}

			if (mouseX > this.x - this.w / 2 && mouseX < this.x + this.w / 2 && mouseY > this.y - this.h / 2 && mouseY < this.y + this.h / 2) {
				let current = (mouseX - this.x + this.w / 2) / this.w
				if (current < 0) current = 0
				if (current > 1) current = 1
				this.sliding = true
				settings[this.name] = current * (this.max - this.min) + this.min
				this.callback(current * (this.max - this.min) + this.min)
				this.draw()
			}
		}
		drag() {
			if (!this.sliding || !this.scenes.includes(screen)) {
				return false
			}

			let current = (mouseX - this.x + this.w / 2) / this.w
			if (current < 0) current = 0
			if (current > 1) current = 1
			settings[this.name] = current * (this.max - this.min) + this.min
			this.callback(current * (this.max - this.min) + this.min)
		}
		release() {
			this.sliding = false
		}

		static draw() {
			for (let slider of Slider.all) {
				slider.draw()
			}
		}
		static click() {
			for (let slider of Slider.all) {
				slider.click()
			}
		}
		static release() {
			for (let slider of Slider.all) {
				slider.release()
			}
		}
		static drag() {
			if (mouseDown) {
				for (let slider of Slider.all) {
					slider.drag()
				}
			}
		}
		static add(x, y, w, h, scenes, label, min, max, defaut, callback) {
			Slider.all.push(new Slider(x, y, w, h, scenes, label, min, max, defaut, callback))
		}
	}
	Slider.all = []
	class Button {
		constructor(x, y, w, h, labels, scenes, callback, disabled, hoverText) {
			this.x = x
			this.y = y
			this.h = h
			this.w = w
			this.index = 0
			this.disabled = disabled || (() => false)
			this.hoverText = !hoverText || typeof hoverText === "string" ? (() => hoverText) : hoverText
			this.scenes = Array.isArray(scenes) ? scenes : [scenes]
			this.labels = Array.isArray(labels) ? labels : [labels]
			this.callback = callback
		}

		mouseIsOver() {
			return mouseX >= this.x - this.w / 2 && mouseX <= this.x + this.w / 2 && mouseY >= this.y - this.h / 2 && mouseY <= this.y + this.h / 2
		}
		draw() {
			if (!this.scenes.includes(screen)) {
				return
			}
			let hovering = this.mouseIsOver()
			let disabled = this.disabled()
			let hoverText = this.hoverText()

			// Outline
			ctx.beginPath()
			if (hovering && !disabled) {
				strokeWeight(7)
				stroke(255)
				cursor(HAND)
			} else {
				strokeWeight(3)
				stroke(0)
			}
			if (disabled) {
				fill(60)
			} else {
				fill(120)
			}
			ctx.rect(this.x - this.w / 2, this.y - this.h / 2, this.w, this.h)
			ctx.stroke()
			ctx.fill()

			//Label
			fill(255)
			textSize(16)
			ctx.textAlign = 'center'
			text(this.labels[this.index], this.x, this.y + this.h / 8)
			
			if (hovering && hoverText) {
				hoverbox.innerText = hoverText
				hoverbox.classList.remove("hidden")
				if (mouseY < height / 2) {
					hoverbox.style.bottom = ""
					hoverbox.style.top = mouseY + 10 + "px"
				} else {
					hoverbox.style.top = ""
					hoverbox.style.bottom = height - mouseY + 10 + "px"
				}
				if (mouseX < width / 2) {
					hoverbox.style.right = ""
					hoverbox.style.left = mouseX + 10 + "px"
				} else {
					hoverbox.style.left = ""
					hoverbox.style.right = width - mouseX + 10 + "px"
				}
			}
		}
		click() {
			if (this.disabled() || !mouseDown || !this.scenes.includes(screen)) {
				return false
			}

			if (this.mouseIsOver()) {
				this.index = (this.index + 1) % this.labels.length
				this.callback(this.labels[this.index])
				return true
			}
		}

		static draw() {
			hoverbox.classList.add("hidden")
			for (let button of Button.all) {
				button.draw()
			}
		}
		static click() {
			for (let button of Button.all) {
				if (button.click()) {
					Button.draw()
					break
				}
			}
		}
		static add(x, y, w, h, labels, scenes, callback, disabled, hoverText) {
			Button.all.push(new Button(x, y, w, h, labels, scenes, callback, disabled, hoverText))
		}
	}
	Button.all = []

	var initEverything
	function initButtons() {
		Button.all = []
		Slider.all = []
		const nothing = () => false
		const always = () => true

		// Main menu buttons
		Button.add(width / 2, height / 2 - 20, 400, 40, "Singleplayer", "main menu", r => changeScene("loadsave menu"))
		Button.add(width / 2, height / 2 + 35, 400, 40, "Multiplayer", "main menu", nothing, always, "Multiplayer isn't possible at this time.")
		Button.add(width / 2, height / 2 + 90, 400, 40, "Options", "main menu", r => changeScene("options"))

		// Creation menu buttons
		Button.add(width / 2, 135, 300, 40, ["World Type: Normal", "World Type: Superflat"], "creation menu", r => superflat = r === "World Type: Superflat")
		Button.add(width / 2, 185, 300, 40, ["Trees: On", "Trees: Off"], "creation menu", r => trees = r === "Trees: On", function() {
			if (superflat) {
				this.index = 1
				trees = false
			}
			return superflat
		})
		Button.add(width / 2, 235, 300, 40, ["Caves: On", "Caves: Off"], "creation menu", r => caves = r === "Caves: On", function() {
			if (superflat) {
				this.index = 1
				caves = false
			}
			return superflat
		})
		Button.add(width / 2, 285, 300, 40, "Game Mode: Creative", "creation menu", nothing, always, "Coming Soon\n\nPlease stop asking for survival features. I don't want to half-implement anything, and I don't currently have the systems in place to create a full-featured survival mode. It'll come in due time.")
		Button.add(width / 2, 335, 300, 40, "Difficulty: Peaceful", "creation menu", nothing, always, "Coming soon\n\nPlease stop asking for mobs. Adding them will take a very long time. I know a lot of people want them, so just be patient.")
		Button.add(width / 2, height - 90, 300, 40, "Create New World", "creation menu", r => {
			world = new World()
			world.id = Date.now()
			let name = boxCenterTop.value || "World"
			let number = ""
			while(true) {
				let match = false
				for (let id in worlds) {
					if (worlds[id].name === name + number) {
						match = true
						break
					}
				}
				if (match) {
					number = number ? number + 1 : 1
				} else {
					name = name + number
					break
				}
			}
			world.name = name.replace(/;/g, "\u037e")
			win.world = world
			world.loadChunks()
			world.chunkGenQueue.sort(sortChunks)
			changeScene("loading")
		})
		Button.add(width / 2, height - 40, 300, 40, "Cancel", "creation menu", r => changeScene(previousScreen))

		// Loadsave menu buttons
		const selected = () => !selectedWorld || !worlds[selectedWorld]
		let w4 = Math.min(width / 4 - 10, 220)
		let x4 = w4 / 2 + 5
		let w2 = Math.min(width / 2 - 10, 450)
		let x2 = w2 / 2 + 5
		let mid = width / 2
		Button.add(mid - 3 * x4, height - 30, w4, 40, "Edit", "loadsave menu", r => changeScene("editworld"), () => (selected() || !worlds[selectedWorld].edited))
		Button.add(mid - x4, height - 30, w4, 40, "Delete", "loadsave menu", r => {
			if (worlds[selectedWorld] && confirm(`Are you sure you want to delete ${worlds[selectedWorld].name}?`)) {
				deleteFromDB(selectedWorld)
				window.worlds.removeChild(document.getElementById(selectedWorld))
				delete worlds[selectedWorld]
				selectedWorld = 0
			}
		}, () => (selected() || !worlds[selectedWorld].edited), "Delete the world forever.")
		Button.add(mid + x4, height - 30, w4, 40, "Export", "loadsave menu", r => {
			boxCenterTop.value = worlds[selectedWorld].code
		}, selected, "Export the save code into the text box above for copy/paste.")
		Button.add(mid + 3 * x4, height - 30, w4, 40, "Cancel", "loadsave menu", r => changeScene("main menu"))
		Button.add(mid - x2, height - 75, w2, 40, "Play Selected World", "loadsave menu", r => {
			world = new World()
			win.world = world

			let code
			if (!selectedWorld) {
				code = boxCenterTop.value
			} else {
				let data = worlds[selectedWorld]
				if (data) {
					code = data.code
					world.id = data.id
					world.edited = data.edited
				}
			}
			
			if (code) {
				try {
					world.loadSave(code)
					world.id = world.id || Date.now()
				}
				catch(e) {
					alert("Unable to load save")
					return
				}
				changeScene("loading")
			}
		}, () => !(!selectedWorld && boxCenterTop.value) && !worlds[selectedWorld])
		Button.add(mid + x2, height - 75, w2, 40, "Create New World", "loadsave menu", r => changeScene("creation menu"))

		Button.add(mid, height / 2, w2, 40, "Save", "editworld", r => {
			let w = worlds[selectedWorld]
			w.name = boxCenterTop.value.replace(/;/g, "\u037e")
			let split = w.code.split(";")
			split[0] = w.name
			w.code = split.join(";")
			saveToDB(w.id, w).then(success => {
				initWorldsMenu()
				changeScene("loadsave menu")
			}).catch(e => console.error(e))
		})
		Button.add(mid, height / 2 + 50, w2, 40, "Back", "editworld", r => changeScene(previousScreen))

		// Pause buttons
		Button.add(width / 2, 225, 300, 40, "Resume", "pause", play)
		Button.add(width / 2, 275, 300, 40, "Options", "pause", r => changeScene("options"))
		Button.add(width / 2, 325, 300, 40, "Save", "pause", save, nothing, () => `Save the world to your computer/browser. Doesn't work in incognito.\n\nLast saved ${timeString(Date.now() - world.edited)}.`)
		Button.add(width / 2, 375, 300, 40, "Get Save Code", "pause", r => {
			savebox.classList.remove("hidden")
			saveDirections.classList.remove("hidden")
			savebox.value = world.getSaveString()
		})
		Button.add(width / 2, 425, 300, 40, "Exit Without Saving", "pause", r => {
			savebox.value = world.getSaveString()
			initWorldsMenu()
			changeScene("main menu")
		})
		
		// Options buttons
		Button.add(width / 2, 455, width / 3, 40, "Back", "options", r => changeScene(previousScreen))
		
		// Comingsoon menu buttons
		Button.add(width / 2, 395, width / 3, 40, "Back", "comingsoon menu", r => changeScene(previousScreen))

		// Multiplayer buttons
		Button.add(width / 2, 395, width / 3, 40, "¯\\_(ツ)_/¯", "multiplayer menu", r => changeScene("main menu"))

		// Settings Sliders
		Slider.add(width/2, 245, width / 3, 40, "options", "Render Distance", 1, 32, "renderDistance", val => settings.renderDistance = Math.round(val))
		Slider.add(width/2, 305, width / 3, 40, "options", "FOV", 30, 110, "fov", val => {
			p.FOV(val)
			if (world) {
				p.setDirection()
				world.render()
			}
		})
		Slider.add(width/2, 365, width / 3, 40, "options", "Mouse Sensitivity", 30, 400, "mouseSense", val => settings.mouseSense = val)
	}
	function initTextures() {
		let textureSize = 256
		let scale = 1 / 16
		let texturePixels = new Uint8Array(textureSize * textureSize * 4)
		textureMap = {}
		textureCoords = []

		setPixel = function(textureNum, x, y, r, g, b, a) {
			let texX = textureNum & 15
			let texY = textureNum >> 4
			let offset = (texY * 16 + y) * 1024 + texX * 64 + x * 4
			texturePixels[offset] = r
			texturePixels[offset + 1] = g
			texturePixels[offset + 2] = b
			texturePixels[offset + 3] = a !== undefined ? a : 255
		}
		getPixels = function(str) {
			// var w = parseInt(str.substr(0, 2), 36)
			// var h = parseInt(str.substr(2, 2), 36)
			var colors = []
			var pixels = []
			var dCount = 0
			for (;str[4 + dCount] === "0"; dCount++) {}
			var ccount = parseInt(str.substr(4+dCount, dCount+1), 36)
			for (var i = 0; i < ccount; i++) {
				var num = parseInt(str.substr(5 + 2*dCount + i * 7, 7), 36)
				colors.push([ num >>> 24 & 255, num >>> 16 & 255, num >>> 8 & 255, num & 255 ])
			}
			for (let i = 5 + 2*dCount + ccount * 7; i < str.length; i++) {
				let num = parseInt(str[i], 36)
				pixels.push(colors[num][0], colors[num][1], colors[num][2], colors[num][3])
			}
			return pixels
		};

		{
			// Specify the texture coords for each index
			const s = scale
			for (let i = 0; i < 256; i++) {
				let texX = i & 15
				let texY = i >> 4
				let offsetX = texX * s
				let offsetY = texY * s
				textureCoords.push(new Float32Array([ offsetX, offsetY, offsetX + s, offsetY, offsetX + s, offsetY + s, offsetX, offsetY + s ]))
			}

			// Set all of the textures into 1 big tiled texture
			let n = 0
			for (let i in textures) {
				if (typeof textures[i] === "function") {
					textures[i](n)
				} else if (typeof textures[i] === "string") {
					let pix = getPixels(textures[i])
					for (let j = 0; j < pix.length; j += 4) {
						setPixel(n, j >> 2 & 15, j >> 6, pix[j], pix[j+1], pix[j+2], pix[j+3])
					}
				}
				textureMap[i] = n
				n++
			}

			//Set the hitbox texture to 1 pixel
			let arr = new Float32Array(192)
			for (let i = 0; i < 192; i += 2) {
				arr[i] = textureCoords[textureMap.hitbox][0] + 0.01
				arr[i + 1] = textureCoords[textureMap.hitbox][1] + 0.01
			}
			textureCoords[textureMap.hitbox] = arr
		}

		// Big texture with everything in it
		tex = gl.createTexture()
		gl.activeTexture(gl.TEXTURE0)
		gl.bindTexture(gl.TEXTURE_2D, tex)
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, textureSize, textureSize, 0, gl.RGBA, gl.UNSIGNED_BYTE, texturePixels)
		gl.generateMipmap(gl.TEXTURE_2D)
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
		gl.uniform1i(glCache.uSampler, 0)

		// Dirt texture for the background
		let dirtPixels = new Uint8Array(getPixels(textures.dirt))
		dirtTexture = gl.createTexture()
		gl.activeTexture(gl.TEXTURE1)
		gl.bindTexture(gl.TEXTURE_2D, dirtTexture)
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 16, 16, 0, gl.RGBA, gl.UNSIGNED_BYTE, dirtPixels)
		gl.generateMipmap(gl.TEXTURE_2D)
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT)
		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT)

		genIcons()
	}
	function drawIcon(x, y, id) {
		id = id < 0xff ? (id | blockMode) : id
		x =  x / (3 * height) - 0.1666 * width / height
		y = y / (3 * height) - 0.1666
		initModelView(null, x, y, 0, 0, 0)

		let buffer = blockIcons[id]
		gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
		gl.vertexAttribPointer(glCache.aVertex, 3, gl.FLOAT, false, 24, 0)
		gl.vertexAttribPointer(glCache.aTexture, 2, gl.FLOAT, false, 24, 12)
		gl.vertexAttribPointer(glCache.aShadow, 1, gl.FLOAT, false, 24, 20)
		gl.drawElements(gl.TRIANGLES, blockIcons.lengths[id], gl.UNSIGNED_INT, 0)
	}

	function hotbar() {
		FOV(90)

		for(let i = 0; i < inventory.hotbar.length; i ++) {
			if(inventory.hotbar[i]) {
				let x = width / 2 - inventory.hotbar.length / 2 * inventory.size + (i + 0.5) * inventory.size + 25
				let y = height - inventory.size
				drawIcon(x, y, inventory.hotbar[i])
			}
		}
	}
	function hud() {
		if (p.spectator) {
			return
		}

		hotbar()

		let s = inventory.size
		let x = width / 2 + 0.5
		let y = height / 2 + 0.5

		// Crosshair
		if (!p.spectator) {
			ctx.lineWidth = 1
			ctx.strokeStyle = "white"
			ctx.beginPath()
			ctx.moveTo(x - 10, y)
			ctx.lineTo(x + 10, y)
			ctx.moveTo(x, y - 10)
			ctx.lineTo(x, y + 10)
			ctx.stroke()
		}

		//Hotbar
		x = width / 2 - 9 / 2 * s + 0.5 + 25
		y = height - s * 1.5 + 0.5

		ctx.strokeStyle = "black"
		ctx.lineWidth = 2
		ctx.beginPath()
		ctx.moveTo(x, y)
		ctx.lineTo(x + s * 9, y)
		ctx.moveTo(x, y + s)
		ctx.lineTo(x + s * 9, y + s)
		for(let i = 0; i <= 9; i++) {
			ctx.moveTo(x + i * s, y)
			ctx.lineTo(x + i * s, y + s)
		}
		ctx.stroke()

		ctx.strokeStyle = "white"
		ctx.lineWidth = 2
		ctx.beginPath()

		ctx.strokeRect(width / 2 - 9 / 2 * s + inventory.hotbarSlot * s + 25, height - s * 1.5, s, s)

		let str = "Average Frame Time: " + analytics.displayedFrameTime + "ms\n"
		+ "Worst Frame Time: " + analytics.displayedwFrameTime + "ms\n"
		+ "Render Time: " + analytics.displayedRenderTime + "ms\n"
		+ "Tick Time: " + analytics.displayedTickTime + "ms\n"
		+ "Rendered Chunks: " + renderedChunks.toLocaleString() + " / " + world.loaded.length + "\n"
		+ "Generated Chunks: " + generatedChunks.toLocaleString() + "\n"
		+ "FPS: " + analytics.fps

		if (p.autoBreak) {
			text("Super breaker enabled", 5, height - 89, 12)
		}

		ctx.textAlign = 'right'
		text(p2.x + ", " + p2.y + ", " + p2.z, width - 10, 15, 0)
		ctx.textAlign = 'left'
		text(str, 5, height - 77, 12)
	}
	function drawInv() {
		let x = 0
		let y = 0
		let s = inventory.size
		let s2 = s / 2
		let perRow = 13

		gl.clearColor(0, 0, 0, 0)
		gl.clear(gl.DEPTH_BUFFER_BIT | gl.COLOR_BUFFER_BIT)
		ctx.fillStyle = "rgb(127, 127, 127)"
		ctx.fillRect(0, 0, canvas.width, canvas.height)
		FOV(90)

		// Draw the grid
		ctx.lineWidth = 1
		ctx.strokeStyle = "black"
		ctx.beginPath()
		for (y = 0; y < 10; y++) {
			ctx.moveTo(50.5 - s2, 50.5 - s2 + y * s)
			ctx.lineTo(50.5 - s2 + s * perRow, 50.5 - s2 + y * s)
		}
		y--
		for (x = 0; x < perRow + 1; x++) {
			ctx.moveTo(50.5 - s2 + s * x, 50.5 - s2)
			ctx.lineTo(50.5 - s2 + s * x, 50.5 - s2 + y * s)
		}

		// Hotbar
		x = width / 2 - inventory.hotbar.length / 2 * s + 0.5 + 25
		y = height - s * 1.5 + 0.5
		ctx.moveTo(x, y)
		ctx.lineTo(x + s * 9, y)
		ctx.moveTo(x, y + s)
		ctx.lineTo(x + s * 9, y + s)
		for(let i = 0; i <= inventory.hotbar.length; i ++) {
			ctx.moveTo(x + i * s, y)
			ctx.lineTo(x + i * s, y + s)
		}
		ctx.stroke()

		let overHot = (mouseX - x) / s | 0
		if (mouseX < x + 9 * s && mouseX > x && mouseY > y && mouseY < y + s) {
			x += s * overHot
			ctx.lineWidth = 2
			ctx.strokeStyle = "white"
			ctx.beginPath()
			ctx.strokeRect(x, y, s, s)
		}

		//Box highlight in inv
		let overInv = Math.round((mouseY - 50) / s) * perRow + Math.round((mouseX - 50) / s)
		if (overInv >= 0 && overInv < BLOCK_COUNT - 1 && mouseX < 50 - s2 + perRow * s && mouseX > 50 - s2) {
			x = overInv % perRow * s + 50 - s2
			y = (overInv / perRow | 0) * s + 50 - s2
			ctx.lineWidth = 2
			ctx.strokeStyle = "white"
			ctx.beginPath()
			ctx.strokeRect(x, y, s, s)
		}

		if (inventory.holding) {
			drawIcon(mouseX, mouseY, inventory.holding)
		}
		for (let i = 1; i < BLOCK_COUNT; i++) {
			x = (i - 1) % perRow * s + 50
			y = ((i - 1) / perRow | 0) * s + 50
			drawIcon(x, y, i)
		}

		hotbar()
		//hud()
		ctx.drawImage(gl.canvas, 0, 0)
	}
	function clickInv() {
		let s = inventory.size
		let s2 = s / 2
		let perRow = 13
		let over = Math.round((mouseY - 50) / s) * perRow + Math.round((mouseX - 50) / s)
		let x = width / 2 - 9 / 2 * s + 25
		let y = height - s * 1.5
		let overHot = (mouseX - x) / s | 0
		if (mouseX < x + 9 * s && mouseX > x && mouseY > y && mouseY < y + s) {
			let temp = inventory.hotbar[overHot]
			inventory.hotbar[overHot] = inventory.holding
			inventory.holding = temp
		} else if (over >= 0 && over < BLOCK_COUNT - 1 && mouseX < 50 - s2 + perRow * s && mouseX > 50 - s2) {
			inventory.holding = over + 1
		} else {
			inventory.holding = 0
		}

		drawScreens.inventory()
	}

	let unpauseDelay = 0
	function mmoved(e) {
		let mouseS = settings.mouseSense / 30000
		p.rx -= e.movementY * mouseS
		p.ry += e.movementX * mouseS

		while(p.ry > Math.PI*2) {
			p.ry -= Math.PI*2
		}
		while(p.ry < 0) {
			p.ry += Math.PI*2
		}
		if(p.rx > Math.PI / 2) {
			p.rx = Math.PI / 2
		}
		if(p.rx < -Math.PI / 2) {
			p.rx = -Math.PI / 2
		}
	}
	function trackMouse(e) {
		cursor("")
		mouseX = e.x
		mouseY = e.y
		drawScreens[screen]()
		Button.draw()
		Slider.draw()
		Slider.drag()
	}
	document.onmousemove = trackMouse
	document.onpointerlockchange = function() {
		if (doc.pointerLockElement === canvas) {
			doc.onmousemove = mmoved
		} else {
			doc.onmousemove = trackMouse
			if (screen === "play" && !freezeFrame) {
				changeScene("pause")
				unpauseDelay = Date.now() + 1000
			}
		}
		for (let key in Key) {
			Key[key] = false
		}
	}
	canvas.onmousedown = function(e) {
		mouseX = e.x
		mouseY = e.y
		mouseDown = true
		let block, index
		switch(e.button) {
			case 0:
				Key.leftMouse = true
				break
			case 1:
				Key.middleMouse = true
				if (!hitBox.pos) break
				updateHUD = true
				block = world.getBlock(hitBox.pos[0], hitBox.pos[1], hitBox.pos[2]) & 0x3ff
				index = inventory.hotbar.indexOf(block)
				if (index >= 0) {
					inventory.hotbarSlot = index
				} else {
					inventory.hotbar[inventory.hotbarSlot] = block
				}
				break
			case 2:
				Key.rightMouse = true
				break
		}
		if(screen === "play") {
			if (doc.pointerLockElement !== canvas) {
				getPointer()
				p.lastBreak = Date.now()
			} else {
				place = false
				if(e.button === 0) {
					if(Key.control) {
						place = true
					} else {
						changeWorldBlock(0)
					}
				}
				holding = inventory.hotbar[inventory.hotbarSlot]
				if(e.button === 2 && holding) {
					place = true
				}
				if(place) {
					newWorldBlock()
				}
			}
		} else if (screen === "inventory") {
			clickInv()
		}

		Button.click()
		Slider.click()
	}
	canvas.onmouseup = function(e) {
		switch(e.button) {
			case 0:
				Key.leftMouse = false
				break
			case 1:
				Key.middleMouse = false
				break
			case 2:
				Key.rightMouse = false
				break
		}
		mouseDown = false
		Slider.release()
	}
	canvas.onkeydown = function(e) {
		let k = e.key.toLowerCase()
		if (k === " ") {
			e.preventDefault()
		}
		if (e.repeat || Key[k]) {
			return
		}
		Key[k] = true

		if (k === "t") {
			initTextures()
		}

		if (k === "enter") {
			blockMode = blockMode === CUBE ? SLAB : (blockMode === SLAB ? STAIR : CUBE)
			updateHUD = true
		}

		if (screen === "play") {
			if(k === "p") {
				releasePointer()
				changeScene("pause")
			}

			if(k === "b") {
				p.autoBreak = !p.autoBreak
				updateHUD = true
			}

			if (k === " " && !p.spectator) {
				if (Date.now() < p.lastJump + 400) {
					p.flying ^= true
				} else {
					p.lastJump = Date.now()
				}
			}

			if (k === "z") {
				p.FOV(10, 300)
			}

			if (k === "shift" && !p.flying) {
				p.sneaking = true
				if (p.sprinting) {
					p.FOV(settings.fov, 100)
				}
				p.sprinting = false
				p.speed = 0.03
				p.bottomH = 1.32
			}

			if (k === "l") {
				p.spectator = !p.spectator
				p.flying = true
				p.onGround = false
				updateHUD = true
			}

			if (k === "e") {
				changeScene("inventory")
				releasePointer()
			}

			if (k === ";") {
				releasePointer()
				freezeFrame = true
			}

			if(Number(k)) {
				inventory.hotbarSlot = Number(k) - 1
				holding = inventory.hotbar[inventory.hotbarSlot]
				updateHUD = true
			}
		} else if (screen === "pause") {
			if(k === "p") {
				play()
			}
		} else if (screen === "inventory") {
			if (k === "e") {
				play()
			}
			if (k === "enter") {
				drawScreens.inventory()
			}
		}
	}
	canvas.onkeyup = function(e) {
		let k = e.key.toLowerCase()
		Key[k] = false
		if(k === "escape" && (screen === "pause" || screen === "inventory" || screen === "options" && previousScreen === "pause") && Date.now() > unpauseDelay) {
			play()
		}
		if (screen === "play") {
			if (k === "z") {
				p.FOV(settings.fov, 300)
			}

			if (k === "shift" && p.sneaking) {
				p.sneaking = false
				p.speed = 0.075
				p.bottomH = 1.62
				// p.y += 0.3
			}
		}
	}
	canvas.onblur = function() {
		for (let key in Key) {
			Key[key] = false
		}
		mouseDown = false
		Slider.release()
	}
	canvas.oncontextmenu = function(e) {
		e.preventDefault()
	}
	window.onbeforeunload = e => { 
		if (screen === "play" && Key.control) {
			releasePointer()
			e.preventDefault()
			e.returnValue = "Q is the sprint button; Ctrl + W closes the page."
			return true
		}
	}
	canvas.onwheel = e => {
		e.preventDefault()
		e.stopPropagation()
		if (e.deltaY > 0) {
			inventory.hotbarSlot++
		} else if (e.deltaY < 0) {
			inventory.hotbarSlot--
		}
		if (inventory.hotbarSlot > 8) {
			inventory.hotbarSlot = 0
		} else if (inventory.hotbarSlot < 0) {
			inventory.hotbarSlot = 8
		}

		updateHUD = true
		holding = inventory.hotbar[inventory.hotbarSlot]
	}
	document.onwheel = e => {} // Shouldn't do anything, but it helps with a Khan Academy bug somewhat
	window.onresize = e => {
		width = window.innerWidth
		height = window.innerHeight
		canvas.height = height
		canvas.width = width
		gl.canvas.height = height
		gl.canvas.width = width
		gl.viewport(0, 0, width, height)
		initButtons()
		initBackgrounds()
		inventory.size = 40 * Math.min(width, height) / 600
		genIcons()
		use3d()
		p.FOV(p.currentFov + 0.0001)

		if (screen === "play") {
			play()
		} else {
			drawScreens[screen]()
			Button.draw()
			Slider.draw()
		}
	}

	function use2d() {
		gl.disableVertexAttribArray(glCache.aTexture)
		gl.disableVertexAttribArray(glCache.aShadow)
		gl.disableVertexAttribArray(glCache.aVertex)
		gl.useProgram(program2D)
		
		gl.enableVertexAttribArray(glCache.aVertex2)
		gl.enableVertexAttribArray(glCache.aTexture2)
		gl.enableVertexAttribArray(glCache.aShadow2)
	}
	function use3d() {
		gl.disableVertexAttribArray(glCache.aTexture2)
		gl.disableVertexAttribArray(glCache.aShadow2)
		gl.disableVertexAttribArray(glCache.aVertex2)
		gl.useProgram(program3D)
		
		gl.enableVertexAttribArray(glCache.aVertex)
		gl.enableVertexAttribArray(glCache.aTexture)
		gl.enableVertexAttribArray(glCache.aShadow)
	}

	let maxLoad = 1
	function startLoad() {
		// Runs when the loading screen is opened; cache the player's position
		p2.x = p.x
		p2.y = p.y
		p2.z = p.z
		maxLoad = world.loadFrom.length + 9
	}
	function initWebgl() {
		if (!win.gl) {
			let canv = document.createElement('canvas')
			canv.width = ctx.canvas.width
			canv.height = ctx.canvas.height
			canv.style.position = "absolute"
			canv.style.zIndex = -1
			canv.style.top = "0px"
			canv.style.left = "0px"
			gl = canv.getContext("webgl", { preserveDrawingBuffer: true, antialias: false, premultipliedAlpha: false })
			let ext = gl.getExtension('OES_element_index_uint')
			if (!ext) {
				alert("Please use a supported browser, or update your current browser.")
			}
			gl.viewport(0, 0, canv.width, canv.height)
			gl.enable(gl.DEPTH_TEST)
			gl.enable(gl.BLEND)
			gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)
			win.gl = gl
		} else {
			gl = win.gl
		}

		if (!document.body.contains(gl.canvas)) {
			document.body.append(gl.canvas)
		}

		modelView = new Float32Array(16)
		glCache = {}
		program3D = createProgramObject(gl, vertexShaderSrc3D, fragmentShaderSrc3D)
		program2D = createProgramObject(gl, vertexShaderSrc2D, fragmentShaderSrc2D)
		
		gl.useProgram(program2D)
		glCache.uSampler2 = gl.getUniformLocation(program2D, "uSampler")
		glCache.aTexture2 = gl.getAttribLocation(program2D, "aTexture")
		glCache.aVertex2 = gl.getAttribLocation(program2D, "aVertex")
		glCache.aShadow2 = gl.getAttribLocation(program2D, "aShadow")

		gl.useProgram(program3D)
		glCache.uSampler = gl.getUniformLocation(program3D, "uSampler")
		glCache.uPos = gl.getUniformLocation(program3D, "uPos")
		glCache.uDist = gl.getUniformLocation(program3D, "uDist")
		glCache.aShadow = gl.getAttribLocation(program3D, "aShadow")
		glCache.aTexture = gl.getAttribLocation(program3D, "aTexture")
		glCache.aVertex = gl.getAttribLocation(program3D, "aVertex")

		gl.uniform1f(glCache.uDist, 1000)

		//Send the block textures to the GPU
		initTextures()
		initShapes()

		// These buffers are only used for drawing the main menu blocks
		sideEdgeBuffers = {}
		for (let side in shapes.cube.verts) {
			let edgeBuffer = gl.createBuffer()
			gl.bindBuffer(gl.ARRAY_BUFFER, edgeBuffer)
			gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(shapes.cube.verts[side][0]), gl.STATIC_DRAW)
			sideEdgeBuffers[side] = edgeBuffer
		}
		texCoordsBuffers = []
		for (let t in textureCoords) {
			let buff = gl.createBuffer()
			gl.bindBuffer(gl.ARRAY_BUFFER, buff)
			gl.bufferData(gl.ARRAY_BUFFER, textureCoords[t], gl.STATIC_DRAW)
			texCoordsBuffers.push(buff)
		}

		//Bind the Vertex Array Object (VAO) that will be used to draw everything
		indexBuffer = gl.createBuffer()
		gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer)
		gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indexOrder, gl.STATIC_DRAW)

		//Tell it not to render the insides of blocks
		gl.enable(gl.CULL_FACE)
		gl.cullFace(gl.BACK)

		gl.lineWidth(2)
		blockOutlines = false
		gl.enable(gl.POLYGON_OFFSET_FILL)
		gl.polygonOffset(1, 1)
		gl.clearColor(sky[0], sky[1], sky[2], 1.0)
		gl.clear(gl.DEPTH_BUFFER_BIT | gl.COLOR_BUFFER_BIT)
	}
	function initBackgrounds() {
		// Home screen background
		use3d()
		gl.clearColor(sky[0], sky[1], sky[2], 1.0)
		gl.clear(gl.DEPTH_BUFFER_BIT | gl.COLOR_BUFFER_BIT)
		FOV(100)
		const HALF_PI = Math.PI / 2
		initModelView(null, 0, 0.5, 0, -HALF_PI / 25, -HALF_PI / 3)
		gl.disableVertexAttribArray(glCache.aShadow)
		gl.vertexAttrib1f(glCache.aShadow, 1.0)
		
		let blocks = [
[7,4,1,7], [7,4,2,7], [7,4,3,7], [7,4,4,7], [7,5,1,7], [7,5,2,7], 
[7,5,3,7], [6,4,0,7], [6,4,1,7], [6,4,2,7], [6,4,3,7], [6,4,4,7], 
[6,5,0,7], [6,5,1,7], [6,5,2,7], [6,5,3,7], [6,5,4,7], [6,6,3,7], 
[6,6,4,7], [6,7,3,7], [5,0,-1,1], [5,0,0,1], [5,0,1,1], [5,0,2,1], 
[5,1,2,29], [5,2,2,29], [5,3,2,29], [5,4,2,29], [5,5,2,29], [5,6,2,29], 
[5,4,0,7], [5,4,1,7], [5,4,3,7], [5,4,4,7], [5,5,0,7], [5,5,1,7], 
[5,5,3,7], [5,5,4,7], [5,6,1,7], [5,6,3,7], [5,7,1,7], [5,7,2,7], 
[5,7,3,7], [4,-1,-1,1], [4,-1,0,1], [4,-1,1,1], [4,-1,2,1], [4,0,3,1], 
[4,0,4,1], [4,0,5,1], [4,0,6,1], [4,0,7,1], [4,0,8,1], [4,0,9,1], 
[4,0,10,1], [4,4,0,7], [4,4,1,7], [4,4,2,7], [4,4,3,7], [4,4,4,7], 
[4,5,0,7], [4,5,1,7], [4,5,2,7], [4,5,3,7], [4,5,4,7], [4,6,1,7], 
[4,6,2,7], [4,6,3,7], [4,7,4,7], [3,-1,-1,1], [3,-1,0,1], [3,-1,1,1], 
[3,-1,2,1], [3,-1,3,1], [3,-1,4,1], [3,0,5,1], [3,0,6,1], [3,0,7,1], 
[3,0,8,1], [3,0,9,1], [3,0,10,1], [3,4,1,7], [3,4,2,7], [3,4,3,7], 
[3,4,4,7], [3,5,1,7], [3,5,2,7], [3,5,3,7], [2,-1,-1,1], [2,-1,0,1], 
[2,-1,1,1], [2,-1,2,1], [2,-1,3,1], [2,-1,4,1], [2,-1,5,1], [2,-1,6,1], 
[2,-1,7,1], [2,0,8,1], [2,0,9,1], [2,0,10,1], [1,-2,-1,1], [1,-2,0,1], 
[1,-2,1,1], [1,-2,2,1], [1,-2,3,1], [1,-1,4,1], [1,-1,5,1], [1,-1,6,1], 
[1,-1,7,1], [1,-1,8,1], [1,-1,9,1], [1,-1,10,1], [0,-2,-1,1], [0,-2,0,1], 
[0,-2,1,1], [0,-2,2,1], [0,-2,3,1], [0,-2,4,1], [0,-2,5,1], [0,-1,6,1], 
[0,-1,7,1], [0,-1,8,1], [0,-1,9,1], [0,-1,10,1], [-1,-2,-1,1], 
[-1,-2,0,1], [-1,-2,1,1], [-1,-2,2,1], [-1,-2,3,1], [-1,-2,4,1], 
[-1,-2,5,1], [-1,-2,6,1], [-1,-2,7,1], [-1,-1,8,1], [-1,-1,9,1], 
[-1,-1,10,1], [-2,-2,-1,1], [-2,-2,0,1], [-2,-2,1,1], [-2,-2,2,1], 
[-2,-2,3,1], [-2,-2,4,1], [-2,-2,5,1], [-2,-2,6,1], [-2,-2,7,1], 
[-2,-2,8,1], [-2,-2,9,1], [-2,-1,10,1], [-3,-2,-1,1], [-3,-2,0,1], 
[-3,-2,1,1], [-3,-2,2,1], [-3,-2,3,1], [-3,-2,4,1], [-3,-2,5,1], 
[-3,-2,6,1], [-3,-2,7,1], [-3,-2,8,1], [-3,-2,9,1], [-3,-2,10,1], 
[-3,-2,11,1], [-3,-2,12,1], [-4,-2,-1,1], [-4,-2,0,1], [-4,-2,1,1], 
[-4,-2,2,1], [-4,-2,3,1], [-4,-2,4,1], [-4,-2,5,1], [-4,-2,6,1], 
[-4,-2,7,1], [-4,-2,8,1], [-4,-2,9,1], [-4,-2,10,1], [-4,-2,11,1], 
[-4,-2,12,1], [-5,-2,-1,1], [-5,-2,0,1], [-5,-2,1,1], [-5,-2,2,1], 
[-5,-2,3,1], [-5,-2,4,1], [-5,-2,5,1], [-5,-2,6,1], [-5,-2,7,1], [-5,-2,8,1], 
[-5,-2,9,1], [-5,-2,10,1], [-5,-2,11,1], [-5,-2,12,1], [-6,-2,-1,1], 
[-6,-2,0,1], [-6,-2,1,1], [-6,-2,2,1], [-6,-2,3,1], [-6,-2,4,1], 
[-6,-2,5,1], [-6,-2,6,1], [-6,-2,7,1], [-6,-2,8,1], [-6,-2,9,1], 
[-6,-2,10,1], [-6,-2,11,1], [-7,-2,3,1], [-7,-2,4,1], [-7,-2,5,1], 
[-7,-2,6,1], [-7,-2,7,1], [-7,-2,8,1], [-7,-2,9,1], [-8,-2,2,1], [-8,-2,3,1], 
[-8,-2,4,1], [-8,-2,5,1], [-8,-2,6,1], [-8,-2,7,1], [-8,-2,8,1]
		]
		
		for (let i = 0; i < blocks.length; i += 1) {
			block2(blocks[i][0], blocks[i][1], blocks[i][2], blocks[i][3])
		}
		
		gl.enableVertexAttribArray(glCache.aShadow)
		let pixels = new Uint8Array(width * height * 4)
		gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, pixels)
		mainbg = ctx.createImageData(width, height)
		let w = width * 4
		for (let i = 0; i < pixels.length; i += 4) {
			let x = i % w
			let y = height - Math.floor(i / w) - 1
			let j = y * w + x
			mainbg.data[j] = pixels[i]
			mainbg.data[j + 1] = pixels[i + 1]
			mainbg.data[j + 2] = pixels[i + 2]
			mainbg.data[j + 3] = pixels[i + 3]
		}

		// Dirt background
		use2d()
		let aspect = width / height
		let stack = height / 96
		let bright = 0.4
		if (dirtBuffer) {
			gl.deleteBuffer(dirtBuffer)
		}
		dirtBuffer = gl.createBuffer()
		gl.bindBuffer(gl.ARRAY_BUFFER, dirtBuffer)
		let bgCoords = new Float32Array([
			-1, -1, 0, stack, bright,
			1, -1, stack * aspect, stack, bright,
			1, 1, stack * aspect, 0, bright,
			-1, 1, 0, 0, bright
		])
		gl.bufferData(gl.ARRAY_BUFFER, bgCoords, gl.STATIC_DRAW)
		gl.uniform1i(glCache.uSampler2, 1)
		gl.clearColor(0, 0, 0, 1)
		gl.clear(gl.DEPTH_BUFFER_BIT | gl.COLOR_BUFFER_BIT)
		gl.vertexAttribPointer(glCache.aVertex2, 2, gl.FLOAT, false, 20, 0)
		gl.vertexAttribPointer(glCache.aTexture2, 2, gl.FLOAT, false, 20, 8)
		gl.vertexAttribPointer(glCache.aShadow2, 1, gl.FLOAT, false, 20, 16)
		gl.drawArrays(gl.TRIANGLE_FAN, 0, 4)
		pixels = new Uint8Array(width * height * 4)
		gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, pixels)
		dirtbg = ctx.createImageData(width, height)
		dirtbg.data.set(pixels)
	}
	function initPlayer() {
		p = new Camera()
		p.speed = 0.075
		p.velocity = new PVector(0, 0, 0)
		p.pos = new Float32Array(3)
		p.sprintSpeed = 1.5
		p.flySpeed = 2.5
		p.x = 8
		p.y = superflat ? 6 : (Math.round(noise(8 * generator.smooth, 8 * generator.smooth) * generator.height) + 2 + generator.extra)
		p.z = 8
		p.previousX = 8
		p.previousY = 70
		p.previousZ = 8
		p.w = 3 / 8
		p.bottomH = 1.62
		p.topH = 0.18
		p.onGround = false
		p.jumpSpeed = 0.3
		p.sprinting = false
		p.maxYVelocity = 1.5
		p.gravityStength = -0.032
		p.lastUpdate = win.performance.now()
		p.lastBreak = Date.now()
		p.lastPlace = Date.now()
		p.lastJump = Date.now()
		p.autoBreak = false
		p.flying = false
		p.sneaking = false
		p.spectator = false
		
		win.player = p
		win.p2 = p2
	}
	function initWorldsMenu() {
		while (window.worlds.firstChild) {
			window.worlds.removeChild(window.worlds.firstChild)
		}
		selectedWorld = 0
		window.boxCenterTop.value = ""

		const deselect = () => {
			let elem = document.getElementsByClassName("selected")
			if (elem && elem[0]) {
				elem[0].classList.remove("selected")
			}
		}

		function addWorld(name, version, size, id, edited) {
			let div = doc.createElement("div")
			div.className = "world"
			div.onclick = e => {
				deselect()
				div.classList.add("selected")
				selectedWorld = id
			}
			let br = "<br>"
			div.id = id
			div.innerHTML = "<strong>" + name + "</strong>" + br
			
			if (edited){
				let str = (new Date(edited).toLocaleDateString(undefined, {
					year: "numeric",
					month: "short",
					day: "numeric",
					hour: "numeric",
					minute: "2-digit"
				}))
				div.innerHTML += str + br
			}
			div.innerHTML += version + br
			div.innerHTML += `${size.toLocaleString()} bytes used`
			
			window.worlds.appendChild(div)
		}

		worlds = {}
		if (loadString) {
			try {
				let tempWorld = new World()
				tempWorld.loadSave(loadString)
				let now = Date.now()
				addWorld(`${tempWorld.name} (Pre-loaded)`, tempWorld.version, loadString.length, now)
				worlds[now] = {
					code: loadString,
					id: now
				}
			}
			catch(e) {
				console.log("Unable to load hardcoded save.")
				console.error(e)
			}
		}
		loadFromDB().then(res => {
			if(res && res.length) {
				let index = res.findIndex(obj => obj.id === "settings")
				if (index >= 0) {
					Object.assign(settings, res[index].data) // Stored data overrides any hardcoded settings
					p.FOV(settings.fov)
					res.splice(index, 1)
				}
			}
			
			if (res && res.length) {
				res = res.map(d => d.data).filter(d => d && d.code).sort((a, b) => b.edited - a.edited)
				for (let data of res) {
					addWorld(data.name, data.version, (data.code.length + 60), data.id, data.edited)
					worlds[data.id] = data
				}
			}
			window.worlds.onclick = Button.draw
			window.boxCenterTop.onkeyup = Button.draw
		}).catch(e => console.error(e))

		superflat = false
		trees = true
		caves = true
	}
	
	function initEverything() {
		console.log("Initializing world.")

		worldSeed = Math.random() * 2000000000 | 0
		seedHash(worldSeed)
		caveNoise = openSimplexNoise(worldSeed)
		noiseSeed(worldSeed)

		generatedChunks = 0

		initPlayer()
		initWebgl()

		if (win.location.origin === "https://www.kasandbox.org" && (loadString || MineKhan.toString().length !== 183240)) {
			// Prevent Ctrl F
			message.innerHTML = '.oot lanigiro eht tuo kcehc ot>rb<erus eb ,siht ekil uoy fI>rb<.dralliW yb >a/<nahKeniM>"wen_"=tegrat "8676731005517465/cm/sc/gro.ymedacanahk.www//:sptth"=ferh a< fo>rb<ffo-nips a si margorp sihT'.split("").reverse().join("")
		}

		initBackgrounds()
		
		drawScreens[screen]()
		Button.draw()
		Slider.draw()

		p.FOV(settings.fov)
		initWorldsMenu()
		initButtons()
	}

	// Define all the scene draw functions
	(function() {
		function title() {
			let title = "MINEKHAN"
			let subtext = "JAVASCRIPT EDITION"
			let font = "VT323,monospace"
			strokeWeight(1)
			ctx.textAlign = 'center'

			ctx.font = "bold 120px " + font
			fill(30)
			text(title, width / 2, 158)
			fill(40)
			text(title, width / 2, 155)
			ctx.font = "bold 121px " + font
			fill(50)
			text(title, width / 2, 152)
			fill(70)
			text(title, width / 2, 150)
			fill(90)
			ctx.font = "bold 122px " + font
			text(title, width / 2, 148)
			fill(110)
			text(title, width / 2, 145)

			ctx.font = "bold 32px " + font
			fill(50)
			text(subtext, width / 2-1, 180)
			text(subtext, width / 2+1, 180)
			text(subtext, width / 2, 179)
			text(subtext, width / 2, 181)
			ctx.font = "bold 32px " + font
			fill(150)
			text(subtext, width / 2, 180)
		}
		const clear = () => ctx.clearRect(0, 0, canvas.width, canvas.height)
		const dirt = () => ctx.putImageData(dirtbg, 0, 0)

		drawScreens["main menu"] = () => {
			ctx.putImageData(mainbg, 0, 0)
			title()
			fill(220)
			ctx.font = "20px VT323"
			ctx.textAlign = 'left'
			text("Minecraft " + version, width - (width - 2), height - 2)
		}

		drawScreens.play = () => {
			controls()
			runGravity()
			resolveContactsAndUpdatePosition()

			if (updateHUD) {
				clear()
				gl.clearColor(0, 0, 0, 0)
				gl.clear(gl.DEPTH_BUFFER_BIT | gl.COLOR_BUFFER_BIT)
				hud()
				ctx.drawImage(gl.canvas, 0, 0)
				updateHUD = false
				freezeFrame = false

				gl.clearColor(sky[0], sky[1], sky[2], 1.0)
			}
			defineWorld()
		}

		drawScreens.loading = () => {
			// This is really stupid, but it basically works by teleporting the player around to each chunk I'd like to load.
			// If chunks loaded from a save aren't generated, they're deleted from the save, so this loads them all.

			let sub = maxLoad - world.loadFrom.length - 9
			let standing = true
			if (world.loadFrom.length) {
				let load = world.loadFrom[0]
				p.x = load.x * 16
				p.y = load.y * 16
				p.z = load.z * 16
				standing = false
			} else {
				p.x = p2.x
				p.y = p2.y
				p.z = p2.z

				let cx = p.x >> 4
				let cz = p.z >> 4

				for (let x = cx - 1; x <= cx + 1; x++) {
					for (let z = cz - 1; z <= cz + 1; z++) {
						if (!world.chunks[x] || !world.chunks[x][z] || !world.chunks[x][z].buffer) {
							standing = false
						} else {
							sub++
						}
					}
				}
			}

			if (standing) {
				play()
				return
			}

			world.tick()

			let progress = Math.round(100 * sub / maxLoad)
			dirt()
			fill(255)
			textSize(30)
			ctx.textAlign = "center"
			text(`Loading... ${progress}% complete (${sub} / ${maxLoad})`, width / 2, height / 2)
		}

		drawScreens.inventory = drawInv

		drawScreens.pause = () => {
			strokeWeight(1)
			clear()
			ctx.drawImage(gl.canvas, 0, 0)

			textSize(60)
			fill(0, 0, 0)
			ctx.textAlign = 'center'
			text("Paused", width / 2, 60)
		}

		drawScreens.options = () => {
			clear()
		}
		drawScreens["creation menu"] = () => {
			dirt()
			ctx.textAlign = 'center'
			textSize(20)
			fill(255)
			text("Create New World", width / 2, 20)
		}
		drawScreens["loadsave menu"] = () => {
			dirt()
			ctx.textAlign = 'center'
			textSize(20)
			fill(255)
			text("Select World", width / 2, 20)
		}
		drawScreens.editworld = dirt
	})()

	// Give the font time to load and redraw the homescreen
	setTimeout(e => {
		drawScreens[screen]()
		Button.draw()
		Slider.draw()
	}, 100)

	let debugMenu = false
	function gameLoop() {
		let frameStart = win.performance.now()
		if (!gl) {
			initEverything()
			releasePointer()
		}

		if (screen === "play" || screen === "loading") {
			drawScreens[screen]()
		}

		if (Date.now() - analytics.lastUpdate > 500 && analytics.frames) {
			analytics.displayedTickTime = (analytics.totalTickTime / analytics.frames).toFixed(1)
			analytics.displayedRenderTime = (analytics.totalRenderTime / analytics.frames).toFixed(1)
			analytics.displayedFrameTime = (analytics.totalFrameTime / analytics.frames).toFixed(1)
			analytics.fps = Math.round(analytics.frames * 1000 / (Date.now() - analytics.lastUpdate))
			analytics.displayedwFrameTime = analytics.worstFrameTime.toFixed(1)
			analytics.frames = 0
			analytics.totalRenderTime = 0
			analytics.totalTickTime = 0
			analytics.totalFrameTime = 0
			analytics.worstFrameTime = 0
			analytics.lastUpdate = Date.now()
			updateHUD = true
		}

		analytics.frames++
		analytics.totalFrameTime += win.performance.now() - frameStart
		analytics.worstFrameTime = Math.max(win.performance.now() - frameStart, analytics.worstFrameTime)
		win.raf = requestAnimationFrame(gameLoop)
	}
	return gameLoop
}

init = MineKhan()
if (window.parent.raf) {
	window.cancelAnimationFrame(window.parent.raf)
	console.log("Canceled", window.parent.raf)
}
init()


	</script>
	</body>
</html>
