let icon;

function preload() {
	icon = loadImage('assets/quintos_logo.png');
}

function setup() {
	createCanvas(800, 400);
	new World(0, 9.8); // creates a world with gravity
	new Sprite(width * 0.1, height * 0.5, [width, 40], 'static');
	new Sprite(width * 0.9, height * 0.5, [width, -40], 'static');
}

function draw() {
	background(50);
	rect(15, 5, 120, 65);
	text('Click to drop sprites', 20, 20);
	text('sprites: ' + allSprites.length, 20, 40);
	text('fps: ' + round(getFrameRate()), 20, 60);
	drawSprites();
}

function drop(x) {
	let sprite;
	let chance = random(); // returns a random decimal number, 0 to 1
	if (chance < 0.3) {
		sprite = new Sprite(icon, x, 14);
	} else if (chance < 0.6) {
		sprite = new Sprite(x, 20, 20);
		sprite.friction = 0.5;
		sprite.bounciness = 0.2;
	} else {
		sprite = new Sprite(x, 20, 20, 10);
	}
	// give it a little spin
	sprite.angularVelocity = random(-0.5, 0.5);
	// bounciness, in a range from 0 to 1
	sprite.restitution = 0.7;
}

function mousePressed() {
	for (let i = 1; i < 10; i++) {
		drop(width * i * 0.1);
	}
}
