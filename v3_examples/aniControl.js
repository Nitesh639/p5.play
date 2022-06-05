// Controlling animations
// click, press and hold to see different behaviors
let circle, explode, sleep, glitch;

function preload() {
	sleep = loadAnimation('assets/asterisk_stretching0001.png', 8);

	circle = loadAnimation('assets/asterisk_circle0000.png', 8);

	// by default animations loop but it can be changed
	circle.looping = false;

	explode = loadAnimation('assets/asterisk_explode0001.png', 11);

	glitch = loadAnimation(
		'assets/asterisk.png',
		'assets/triangle.png',
		'assets/square.png',
		'assets/cloud.png',
		'assets/star.png',
		'assets/mess.png',
		'assets/monster.png'
	);
	//by default an animation plays but you may not want that
	glitch.playing = false;
}

function setup() {
	createCanvas(800, 300);
}

function draw() {
	background(255);

	//playing an pausing an animation
	if (mouseIsPressed) {
		sleep.play();
	} else {
		sleep.stop();
	}

	//reading and changing the current frame
	if (explode.frame == explode.lastFrame) {
		explode.changeFrame(7);
	}

	//playing backward or forward toward a specific frame
	//returns to the initial frame if click and hold
	if (mouseIsPressed) {
		circle.goToFrame(0);
	} else {
		circle.goToFrame(circle.lastFrame);
	}

	animation(sleep, 100, 150);
	animation(explode, 300, 150);
	animation(glitch, 500, 150);
	animation(circle, 700, 150);
}

function mousePressed() {
	//rewind on mouse pressed - change frame to 0
	explode.rewind();

	//move ahead one frame
	glitch.nextFrame();
	//glitch.previousFrame();
}
