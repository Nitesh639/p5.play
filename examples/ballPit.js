let circles;
let numOfBigCircles = 3;
let numOfLittleCircles = 150;

function setup() {
	createCanvas(400, 400);

	circles = new Group();

	// radius and speed of large circles
	for (let i = 0; i < numOfBigCircles; i++) {
		// big circle(s)
		circles.add(makeCircle(50, 2));
	}

	// radius and speed of small circles
	for (let i = 0; i < numOfLittleCircles; i++) {
		// lots of little circles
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
