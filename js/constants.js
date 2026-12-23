const cc = {
    CANVAS_WIDTH  : 640,    // canvas dimensions
    CANVAS_HEIGHT : 480,
    debug            : false,
    FPS              : 60,
    // BRICK CONSTANTS
    ROWS : 8,               // number of brick positions in level
    COLS : 16,   
    CELL_WIDTH  : 40,       // dimensions of each brick's grid cell
    CELL_HEIGHT : 36,
    BRICK_WIDTH  : 36,      // visible dimensions of each brick
    BRICK_HEIGHT : 32,
    GRID_X : 0,             // Starting position of brick grid
    GRID_Y : 40,
    // PADDLE (BAT) CONSTANTS
    BAT_WIDTH   : 128,
    BAT_HEIGHT  : 8,
    BAT_START_X : 324,
    BAT_START_Y : 420,
    BAT_COLOR   : '#ffffff',
    BAT_SPEED   : 8,
    // BALL CONSTANTS
    BALL_WIDTH    : 8,
    BALL_HEIGHT   : 8,
    BALL_COLOR    : '#ffffff',
    BALL_OFFSET_X : -8,
    BALL_GAP      : 2,
    BALL_SPEED_X : 4,
    BALL_SPEED_Y : 4,
    // Vertical speed multiplier when booster is active
    BALL_BOOST_MULTIPLIER : 2,
    // HUD configuration
    //GAME_TITLE: "1K ATASCOIID / F. HOLST",
    GAME_TITLE: "JavaScript ATASCOIID",
    HUD_FONT: "monospace",
    HUD_COLOR: "#ffffff",
    HUD_TITLE_SIZE: 20,
    HUD_SCORE_SIZE: 18,
    HUD_TITLE_Y: 20,
    HUD_SCORE_Y: 460,
    HUD_MARGIN: 20,
    HUD_SCORE_DIGITS: 5,
    SEPARATOR_DIST : 20,
    // Game states
    GAME_STATES: {
        READY: "ready",
        PLAYING: "playing",
        GAME_OVER: "gameOver",
        LEVEL_COMPLETE: "levelComplete"
    },

    PHYSICS_SUBSTEPS : 8,
    // Enable precise collision detection, see game.js update() method
    PRECISION_COLLISION : true,
    COLLISION_DELTA     : 0.00001,

    sprites: {
        //"mariowalk1" : { "path" : "assets/mario walk 1.png"},
    },
    spritesheets: {
        //"test" : { "path" : "assets/test.png"},
    },
    fonts: {
        //"freesandbold" :  { "path" : "assets/fonts/FreeSansBold.ttf"},
    },
    sounds : {
        //"shootsound"     : { "path" : "assets/player/player_bullet/player_shoot.mp3"},
    },

// One color for each of the 16 columns
// These are temporary colors, not the exact Atari palette

    BRICK_COLORS : [
        '#ff4040',
        '#ff8020',
        '#ffbc20',
        '#dada20',
        '#83cc25',
        '#25bc45',
        '#20b88a',
        '#20bbcc',
        '#20bbcc',
        '#3088ff',
        '#5055ee',
        '#8844dd',
        '#b144cc',
        '#dd4499',
        '#ee4477',
        '#ee4455'
    ],

    level1 : [
        [0,0,1,1,1,1,0,0,0,0,1,1,1,1,0,0],
        [0,1,1,0,0,1,1,0,0,1,1,0,0,1,1,0],
        [1,1,0,0,0,0,1,1,1,1,0,0,0,0,1,1],
        [1,1,0,0,0,0,1,1,1,1,0,0,0,0,1,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,1,0,0,0,0,1,1,1,1,0,0,0,0,1,1],
        [1,1,0,0,0,0,1,1,1,1,0,0,0,0,1,1],
        [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
    ],
    // temp level with 1 brick for testing
    // level1 : [
    //     [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    //     [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    //     [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    //     [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    //     [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    //     [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    //     [0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0],
    //     [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    // ],
}
