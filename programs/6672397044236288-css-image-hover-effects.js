<!DOCTYPE html>
<html>
    <head>
        <meta charset="utf-8">
        <title>CSS Image Hover Effects</title>
        <link rel="preconnect" href="https://fonts.gstatic.com">
<link href="https://fonts.googleapis.com/css2?family=Raleway:wght@200&display=swap" rel="stylesheet">
        <link rel="stylesheet" href="https://fonts.googleapis.com/icon?family=Material+Icons">
        <style>
        h1 {
          text-align: center;
          font-family: Raleway;
          color: #34495e;
        }
        
        #flex-cont {
        	display: flex;
        	justify-content: center;
        	align-items: center;
        }
        
        .item {
        	min-width: 120px;
        	max-width: 320px;
        	width: 100%;
        	position: relative;
        	margin: 10px 1%;
        	text-align: center;
        	cursor: pointer;
        }
        
        .item * {
        	transition: all 300ms cubic-bezier(0.6, -0.28, 0.735, 0.045) 0s;
        }
        
        .item img {
        	vertical-align: top;
        	width: 100%;
        	height: 120px;
        }
        
        .item i {
        	font-size: 1.8rem;
        	position: absolute;
        	top: 50%;
        	left: 50%;
        	border-radius: 50%;
        	background: white;
        	padding: 12px;
        	transform: translate(-50%, -50%) scale(0);
        }
        
        .item.red {
        	background: #e74c3c;
        }
        
        .item.blue {
        	background: #34495e;
        }
        
        .item.green {
        	background: #16a085;
        }
        
        .item.red i {
        	color: #e74c3c;
        }
        
        .item.blue i {
        	color: #34495e;
        }
        
        .item.green i {
        	color: #16a085;
        }
        
        .item:hover img {
        	opacity: 0.3;
        	filter: grayscale(100%);
        }
        
        .item:hover i {
        	transform: translate(-50%, -50%) scale(1);
        }
        </style>
    </head>
    
    <body>
        <h1>An Image Gallery</h1>
        <div id="flex-cont">
        	<div class="item red">
        		<img src="https://cdn.kastatic.org/third_party/javascript-khansrc/live-editor/build/images/animals/horse.png">
        		<i class="material-icons">assistant_photo</i>
        	</div>
        	<div class="item blue">
        		<img src="https://cdn.kastatic.org/third_party/javascript-khansrc/live-editor/build/images/animals/butterfly.png">
        		<i class="material-icons">color_lens</i>
        	</div>
        	<div class="item green">
        		<img src="https://cdn.kastatic.org/third_party/javascript-khansrc/live-editor/build/images/seasonal/fireworks-over-harbor.png">
        		<i class="material-icons">whatshot</i>
        	</div>
        </div>

    </body>
</html>