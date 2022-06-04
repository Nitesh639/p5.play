// Collision detection - Bouncing behavior

let circles;
let boxes;

function preload() {
	circles = new Group();
	circles.addAnimation('normal', 'assets/asterisk_circle0006.png', 'assets/asterisk_circle0008.png');
	circles.animations.normal.frameDelay = floor(random(120, 240));
	circles.shape = 'circle';

	boxes = new Group();
	boxes.addAnimation('normal', 'assets/box0001.png', 'assets/box0003.png');
	boxes.animations.normal.frameDelay = 60;
	boxes.collider = 'static';
}

function setup() {
	createCanvas(800, 400);

	for (let i = 0; i < 20; i++) {
		let circle = circles.sprite(random(0, width), random(0, height));
		circle.setSpeed(random(2, 3), random(0, 360));

		// scale affects the size of the collider
		circle.scale = random(0.2, 1);

		// mass determines the force exchange in case of bounce
		circle.mass = circle.scale;

		// restitution is the dispersion of energy at each bounce
		// if = 1 the circles will bounce forever
		// if < 1 the circles will slow down
		// if > 1 the circles will accelerate until they glitch
		circle.restitution = 0.9;
		circle.friction = 0;
	}

	for (let j = 0; j < 4; j++) {
		let box = boxes.sprite(random(0, width), random(0, height));
		if (j % 2 == 0) box.rotation = 90;
	}
}

function draw() {
	background(255);

	// all sprites bounce at the screen edges
	for (let i = 0; i < allSprites.length; i++) {
		let s = allSprites[i];
		if (s.x < 0) {
			s.x = 1;
			s.vel.x = abs(s.vel.x);
		}

		if (s.x > width) {
			s.x = width - 1;
			s.vel.x = -abs(s.vel.x);
		}

		if (s.y < 0) {
			s.y = 1;
			s.vel.y = abs(s.vel.y);
		}

		if (s.y > height) {
			s.y = height - 1;
			s.vel.y = -abs(s.vel.y);
		}
	}

	allSprites.debug = mouseIsPressed;
}
