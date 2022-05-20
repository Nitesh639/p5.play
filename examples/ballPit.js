let circles;
let numOfBigCircles = 3;
let numOfLittleCircles = 150;

function setup() {
	createCanvas(400, 400);

	bigCircles = new Group();
	littleCircles = new Group();

	// radius and speed of large circles
	let R = 50;
	let S = 2;
	for (let i = 0; i < numOfBigCircles; i++) {
		// big circle(s)
		bigCircles.add(makeCircle(R, S));
	}

	// radius and speed of small circles
	let r = 5;
	let s = 1;
	for (let i = 0; i < numOfLittleCircles; i++) {
		// lots of little circles
		littleCircles.add(makeCircle(r, s * random(0, 1)));
	}

	circles = new Group().concat(bigCircles, littleCircles);

	walls = new Group();

	walls.add(createSprite(width / 2, 10, [width, 0], 'static'));
	walls.add(createSprite(width / 2, height - 10, [width, 0], 'static'));
	walls.add(createSprite(10, height / 2, [height, 90], 'static'));
	walls.add(createSprite(width - 10, height / 2, [height, 90], 'static'));
}

function makeCircle(r, s) {
	let col = [random(255), random(255), random(255)];
	c = createSprite(random(50, width - 50), random(50, height - 50), r);
	c.setSpeed(s, random(0, 360));
	c.mass = PI * r * r;
	c.scale = 1;
	return c;
}

function draw() {
	background(220);

	circles.bounce(walls);
	circles.bounce(circles);

	drawSprites();
	status();
}

function status() {
	textSize(12);
	let s = 0;
	for (let c of circles) {
		s += c.speed * c.mass;
	}
	s = s.toFixed(0);
	text('Momentum ' + s, 30, 30);
}
