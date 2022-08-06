// mouse events on sprites while using the camera
// rollover sprites to trigger mouse events

let s1, s2;

function setup() {
	createCanvas(800, 400);

	s1 = new Sprite(width / 2, height / 2, 200, 200);

	s1.onMouseOver = () => {
		s1.rotation += 10;
	};

	s2 = new Sprite(30, 30, 20, 20);

	s2.onMouseOver = () => {
		s2.rotation += 10;
	};
}

function draw() {
	background(255);

	camera.x++;

	if (s1.mouseIsOver) {
		s1.shapeColor = '#ff0000';
	} else {
		s1.shapeColor = '#224477';
	}

	s1.draw();

	camera.off();

	// camera is off - this sprite is drawn in the screen space like a UI

	if (s2.mouseIsOver) {
		s2.shapeColor = '#ff0000';
	} else {
		s2.shapeColor = '#224477';
	}

	s2.draw();
}

// TODO only use camera bounds to draw sprites if camera is active
// TODO only draw allSprites if sprite.draw() is not called in draw()
