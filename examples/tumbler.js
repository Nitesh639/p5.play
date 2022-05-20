let x, y, sides, len, angle;

function setup() {
	createCanvas(800, 400);
	new World(0, 9.8);

	x = width * 0.5;
	y = height * 0.5;
	sides = 5;
	len = height / sides;
	angle = 360 / sides;

	let s = [len, angle, len, -angle, len, angle, sides];
	let tumbler = new Sprite(x, y, s, 'kinematic');
	tumbler.angularVelocity = 0.5;
}

function draw() {
	background(100);
	text('Click to add items to the tumbler', 20, 20);
	drawSprites();
}

function mousePressed() {
	len = (height * random(0.1, 0.3)) / sides;
	new Sprite(x, y, [len, angle, sides]);
}
