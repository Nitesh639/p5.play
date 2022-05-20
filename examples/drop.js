let icon;
function preload() {
	icon = loadImage('assets/quintos_logo.png');
}

function setup() {
	createCanvas(800, 400);
	new World(0, 9.8);
	new Sprite(width * 0.1, height * 0.5, [width, 40], 'static');
	new Sprite(width * 0.9, height * 0.5, [width, -40], 'static');
}
function draw() {
	background(50);
	drawSprites();
}

function drop(x) {
	let sprite;
	if (random() < 0.3) {
		sprite = new Sprite(icon, x, 20);
		// sprite.addImage(icon);
		// sprite.display = function () {
		// 	fill(255, 0, 0);
		// 	rect(0, 0, this.w, this.h);
		// };
	} else if (random() < 0.6) {
		//w is the circle's diameter
		sprite = new Sprite(x, 20, 20);
	} else {
		sprite = new Sprite(x, 20, 20, 10);
	}
	sprite.angularVelocity = random(-0.5, 0.5);
	sprite.restitution = 0.7;
}
function mousePressed() {
	for (let i = 1; i < 10; i++) {
		drop(width * i * 0.1);
	}
}
