let player, items, count;

function setup() {
	createCanvas(800, 400);

	player = createSprite(100, 360, 20, 20);
	items = new Group();
	count = 0;
}

function draw() {
	background(240);

	// player.overlaps(items, (p, item) => {
	// 	e1.remove();
	// });

	if (count >= 80) {
		let item = createSprite(random(10, 190), -10, 20, 20);
		item.velocity.y = 2;
		items.add(item);
		count = 0;
	}

	if (keyIsDown('ArrowLeft')) {
		player.setSpeed(-4, 0);
	} else if (keyIsDown('ArrowRight')) {
		player.setSpeed(4, 0);
	} else {
		player.setSpeed(0, 0);
	}

	drawSprites();
	count++;
}
