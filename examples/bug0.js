// diagonal slow bounce error

let ball, walls;

function setup() {
	createCanvas(800, 400);
	let centerX = width * 0.5;
	let centerY = height * 0.5;

	ball = new Sprite(centerX + 20, centerY, 20);
	ball.velocity.x = 1; // if the velocity is less than 1, it doesn't bounce
	ball.velocity.y = 1; // if the velocity is less than 1, it doesn't bounce
	ball.restitution = 1;
	ball.friction = 0;
	// none of these changes fix it
	// ball.mass = PI * ball.r * ball.r;
	// ball.mass = 0;
	// ball.density = 100;
	// ball.density = 0;

	walls = new Group();
	walls.add(createSprite(centerX, height * 0.25, width * 0.46, 20, 'static'));
	walls.add(createSprite(centerX, height * 0.75, width * 0.46, 20, 'static'));
	walls.add(createSprite(width * 0.25, centerY, 20, height * 0.46, 'static'));
	walls.add(createSprite(width * 0.75, centerY, 20, height * 0.46, 'static'));
}

function draw() {
	background(150);
	text(Math.abs(ball.velocity.x) + Math.abs(ball.velocity.y), 20, 20);
}
