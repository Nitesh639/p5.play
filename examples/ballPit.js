let circles;
let numOfBigCircles = 3;
let numOfLittleCircles = 150;

function setup() {
	createCanvas(400, 400);
	planck.Settings.velocityThreshold = 0;

	circles = new Group();

	for (let i = 0; i < numOfBigCircles; i++) {
		circles.add(makeCircle(50, 2));
	}

	for (let i = 0; i < numOfLittleCircles; i++) {
		circles.add(makeCircle(5, random(0, 1)));
	}

	walls = new Group();
	walls.add(createSprite(width / 2, 10, [width, 0], 'static'));
	walls.add(createSprite(width / 2, height - 10, [width, 0], 'static'));
	walls.add(createSprite(10, height / 2, [height, 90], 'static'));
	walls.add(createSprite(width - 10, height / 2, [height, 90], 'static'));
}

function makeCircle(r, s) {
	let x = random(50, width - 50);
	let y = random(50, height - 50);
	let c = createSprite(x, y, r);
	c.setSpeed(s, random(0, 360));
	c.mass = PI * r * r;
	c.bounciness = 1;
	c.friction = 0;
	return c;
}

function draw() {
	background(220);
	status();
}

function status() {
	let tm = 0;
	for (let c of circles) {
		tm += c.speed * c.mass;
	}
	textSize(12);
	text('Momentum ' + tm.toFixed(0), 30, 30);
}
