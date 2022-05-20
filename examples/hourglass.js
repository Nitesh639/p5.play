let hourglass;

function setup() {
	createCanvas(400, 400);
	new World(0, 9.8);
	let x = width * 0.5;
	let y = height * 0.5;
	hourglass = new Sprite(x, y, [200, 60, 200, 60, 212, -120, 200, -120, 200, 60, 212, -120], 'kinematic');
	hourglass.angularDamping = 1000;

	for (let i = 0; i < 100; i++) {
		let sandTop = new Sprite(x + ((i % 12) - 6) * 6, y - 64 - (i / 12) * 6, 6);
		let sandBottom = new Sprite(x + ((i % 12) - 6) * 6, y + 64 + (i / 12) * 6, 6);
		sandTop.friction = 0;
		sandBottom.friction = 0;
	}
}
function draw() {
	// if (frameCount % 10 != 0) return;
	background(50);
	drawSprites();
}

function mousePressed() {
	hourglass.rotate(180, 2);
}
