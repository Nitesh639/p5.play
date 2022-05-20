let circles, walls;

function setup() {
	createCanvas(400, 400);

	let centerX = width * 0.5;
	let centerY = height * 0.5;

	circles = new Group();
	let r = 5;
	let circle = createSprite(centerX, centerY, r);
	circle.shapeColor = '#fff'; // white
	circle.mass = PI * r * r;

	// this test determines whether tunneling is prevented
	// by the planck.js physics simulation
	// tunneling is when an object is moving so fast that
	// within one frame it would move to the other side of
	// a thin wall
	circle.setSpeed(20, 44);

	circles.add(circle);

	walls = new Group();
	walls.add(createSprite(centerX, height * 0.25, width, 2, 'static'));
	walls.add(createSprite(centerX, height * 0.75, width, 2, 'static'));
	walls.add(createSprite(width * 0.25, centerY, 2, height, 'static'));
	walls.add(createSprite(width * 0.75, centerY, 2, height, 'static'));

	for (let wall of walls) {
		wall.immovable = true;
	}
}

function draw() {
	background(50);

	circles.bounce(walls);

	drawSprites();
}
