// BREAKOUT!
// move the mouse to control the paddle, click to start

let walls, paddle, ball, bricks;

function setup() {
	createCanvas(800, 600);

	allSprites.collider = 'static';
	allSprites.shapeColor = color(255);

	walls = new Group();
	walls.w = 30;
	walls.h = 800;

	let wallTop = new walls.Sprite(width / 2, 0);
	wallTop.rotation = 90;

	// left and right walls
	new walls.Sprite(0, height / 2);
	new walls.Sprite(width, height / 2);

	ball = new Sprite(width / 2, height - 200, 11, 'dynamic');
	ball.bounciness = 1;
	ball.friction = 0;

	paddle = new Sprite(width / 2, height - 50, 100, 10, 'dynamic');
	paddle.rotationLocked = true;

	bricks = new Group();
	bricks.w = 40;
	bricks.h = 20;

	ball.collide(bricks, (ball, brick) => {
		brick.remove();
	});

	ball.collide(paddle, (ball, paddle) => {
		ball.direction += (ball.x - paddle.x) / 2;
		ball.speed = 10;
	});
}

function draw() {
	background(247, 134, 131);

	paddle.moveTowards(mouseX, paddle.y, 1);
}

function mousePressed() {
	// start or restart the game
	bricks.removeAll();

	let brickLayout = [
		'.....   ......',
		'......  ......',
		'..  ..  ..    ',
		'..  ..  ..    ',
		'......  ..... ',
		'.....   ......',
		'..          ..',
		'..          ..',
		'..      ......',
		'..      ..... '
	];

	let brickMargin = 4;
	let rows = brickLayout.length;
	let cols = brickLayout[0].length;
	let offsetX = width / 2 - ((cols - 1) * (brickMargin + bricks.w)) / 2;
	let offsetY = 80;

	for (let r = 0; r < rows; r++) {
		for (let c = 0; c < cols; c++) {
			if (brickLayout[r][c] == ' ') continue;
			new bricks.Sprite(offsetX + c * (bricks.w + brickMargin), offsetY + r * (bricks.h + brickMargin));
		}
	}

	ball.x = width / 2;
	ball.y = height - 200;
	ball.direction = 90 + random(-10, 10);
	ball.speed = 10;
}
