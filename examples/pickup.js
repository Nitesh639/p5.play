let player, items, score, count;

function setup() {
	createCanvas(800, 200);
	let centerX = width * 0.5;

	score = 0;

	items = new Group();

	player = createSprite(centerX, height - 30, 50, 20);
	player.overlap(items, (a, b) => {
		console.log('hi');
		b.remove();
	});

	count = 0;
}

function draw() {
	background(240);
	text('Use the left and right arrow keys to move the player to pickup items', 20, 20);

	if (count >= 80) {
		let item = createSprite(random(10, width - 10), -10, 20, 20);
		item.velocity.y = 2;
		items.add(item);
		count = 0;
	}

	if (keyIsDown('ArrowLeft')) {
		player.velocity.x = -10;
	} else if (keyIsDown('ArrowRight')) {
		player.velocity.x = 10;
	} else {
		player.velocity.x = 0;
	}

	count++;
}
