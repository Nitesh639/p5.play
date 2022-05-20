function setup() {
	createCanvas(800, 400);
	new World();

	// 12 is the maximum number of sides a polygon
	// can have in planck.js
	let sides = 5;

	// draws a star
	let x = width * 0.5;
	let y = height * 0.25;
	let len = (width / sides) * (1 / sides);
	let angle = 360 / sides;
	//          [length, angle, repeat]
	new Sprite(x, y, [len, angle, sides]);

	// shows the steps for drawing stars
	y = height * 0.75;
	for (let i = 1; i <= sides; i++) {
		x = width * (((i - 0.5) * 1) / sides);
		new Sprite(x, y, [len, angle * 2, len, -angle, i]);

		// create a dot to mark the center of the sprite
		if (i != 1 && i != sides) {
			new Sprite(x, y, 1, 1, 'static');
		}
	}
}

function draw() {
	background(100);
	drawSprites();
}
