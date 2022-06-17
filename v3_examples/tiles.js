let world, player, tileSize, logo;

function preload() {
	logo = loadImage('assets/quintos_logo.png');
}

function setup() {
	createCanvas(384, 200);
	gridSize = 32;
	world = new World(0, 0, gridSize);

	player = new Sprite(1, 1);

	playerAnis = {};

	player.fixedRotation = true;

	new Sprite(4, 5).fixedRotation = true;
	new Sprite(3, 2).fixedRotation = true;
	new Sprite(6, 0).fixedRotation = true;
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
	if (key == 'ArrowUp') {
		player.move('up');
	}
	if (key == 'ArrowDown') {
		player.move('down');
	}
	if (key == 'ArrowLeft') {
		player.move('left');
	}
	if (key == 'ArrowRight') {
		player.move('right');
	}
}

function mousePressed() {
	console.log(getSpriteAt(mouseX, mouseY));
}
