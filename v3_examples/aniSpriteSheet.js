//Creating animations from sprite sheets
let spriteSheetImage;
let spritesheet;
let explodeAnimation;

function preload() {
	// specify width and height of each frame and number of frames
	spritesheet = loadSpriteSheet('assets/explode_sprite_sheet.png', 171, 158, 11);
	explodeAnimation = loadAnimation(spritesheet);

	// load the full sprite sheet for example reference only
	spriteSheetImage = loadImage('assets/explode_sprite_sheet.png');
}

function setup() {
	createCanvas(800, 225);
}

function draw() {
	clear();

	// animate the sprite sheet
	animation(explodeAnimation, 100, 130);

	// show full sheet for example reference
	image(spriteSheetImage, 250, 40, 500, 154);
}
