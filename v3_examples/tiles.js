let world, player, tileSize, logo;

function preload() {
	logo = loadImage('assets/quintos_logo.png');
}

function setup() {
	createCanvas(384, 200);
	gridSize = 32;
	world = new World(0, 0, gridSize);

	allSprites.rotationLocked = true;

	player = new Sprite(1, 1);

	new Sprite(4, 5);
	new Sprite(3, 2);
	new Sprite(6, 0);
}

function draw() {
	background(100);
	fill(100);
	for (let i = 0; i < width / gridSize; i++) {
		for (let j = 0; j < height / gridSize; j++) {
			rect(i * gridSize, j * gridSize, gridSize, gridSize);
		}
	}
}

function keyPressed() {
	if (key == 'w') {
		player.move('up');
	}
	if (key == 's') {
		player.move('down');
	}
	if (key == 'a') {
		player.move('left');
	}
	if (key == 'd') {
		player.move('right');
	}
}

function mousePressed() {
	console.log(getSpriteAt(mouseX, mouseY));
}
