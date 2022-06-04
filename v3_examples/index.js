let args = {};
{
	let params = new URLSearchParams(location.href.split('?')[1]);
	for (let pair of params.entries()) {
		args[pair[0]] = pair[1];
	}
}

let examples = {
	Animation: {
		aniImages: 'Image based',
		aniSpriteSheet: 'SpriteSheet based',
		aniControl: 'control'
	},
	Sprites: {
		creation: 'creation',
		appearance: 'appearance',
		changeAni: 'change animation',
		spritesheets: 'Sprite Sheets',
		movements: 'movements',
		removal: 'access and deletion',
		life: 'lifespan and visibility',
		layer: 'layer and drawing order',
		groups: 'groups',
		customDraw: 'custom draw function'
	},
	Collisions: {
		collisions: 'overlap, collide, displace [BUG]',
		groupCollisions: 'group collisions and events',
		customColliders: 'custom colliders',
		bounces: 'bounces [BUG]',
		collisions5: 'point and pixel overlap [TODO]',
		displace: 'Group Displacement*',
		culling: 'Culling offscreen sprites'
	},
	'User Input': {
		mouseEvents: 'Mouse events on sprites',
		keyPresses: 'Keyboard and mouse input'
	},
	Advanced: {
		camera: 'Using the virtual camera',
		mouseCamera: 'Mouse events on sprites with camera',
		extends: 'Extending the Sprite class'
	},
	Physics: {
		ballPit: 'Ball Pit*',
		drop: 'Drop*',
		hourglass: 'Hourglass*',
		star: 'Star*',
		tumbler: 'Tumbler*',
		tunneling: 'Tunneling*'
	},
	Shapes: {
		hexagon: 'Hexagon*',
		polygons: 'Polygons*'
	},
	Tiles: {
		tiles: 'Tiles*'
	},
	Games: {
		pong: 'Pong',
		asteroids: 'Asteroids',
		breakout: 'Breakout',
		flappyBird: 'Flappy Bird'
	},
	Fixed: {
		bug0: 'Slow Bounce'
	},
	'Known Bugs': {
		pickup: 'Pickup*'
	}
};

let loc = location.href.includes('index') ? 'index' : 'v3';

let ih = '';
for (let category in examples) {
	ih += `<div><h4>${category}</h4>`;
	for (let name in examples[category]) {
		let description = examples[category][name];
		ih += `
<a class="dropdown-item" role="menuitem" href="${loc}.html?fileName=${name}.js">${description}</a>
`;
	}
	ih += `</div>`;
}
let ul = document.getElementById('examples');
ul.innerHTML += ih;

let originalCode;

$(async () => {
	let file = args.fileName || 'aniImages.js';
	originalCode = `console.log('running ${file}');\n\n`;
	originalCode += await (await fetch(file)).text();
	startMain();
	console.log('example loaded');
	editor.setValue(originalCode, -1);
	playEditor();
});

function reset() {
	editor.setValue(originalCode, -1);
	playEditor();
}

function run() {
	playEditor();
}
