let ball, walls;

function setup() {
	createCanvas(800, 400);
	let centerX = width * 0.5;
	let centerY = height * 0.5;

	ball = new Sprite(centerX + 20, centerY, 20);
	ball.velocity.x = 1;
	ball.velocity.y = 1;
	ball.restitution = 1;
	ball.friction = 0;
	// these changes don't fix it
	// ball.mass = PI * ball.r * ball.r;
	// ball.mass = 0;
	// ball.density = 100;
	// ball.density = 0;

	walls = new Group();
	walls.add(createSprite(centerX, height * 0.25, width, 20, 'static'));
	walls.add(createSprite(centerX, height * 0.75, width, 20, 'static'));
	walls.add(createSprite(width * 0.25, centerY, 20, height, 'static'));
	walls.add(createSprite(width * 0.75, centerY, 20, height, 'static'));
}

function draw() {
	background(150);
	text(Math.abs(ball.velocity.x) + Math.abs(ball.velocity.y), 20, 20);
}
