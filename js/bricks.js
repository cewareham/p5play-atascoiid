class Bricks {
    constructor() {
        this.bricks = new Group()
        this.bricks.collider = 'none'
        this.createLevel(cc.level1)
    }

    createLevel(levelData) {
        for (let row = 0; row < cc.ROWS; row++) {         // loop thru each row
            for (let col = 0; col < cc.COLS; col++) {     // loop thru each column
                if (levelData[row][col] === 1) {          // if brick exists at this position
                    const x = cc.GRID_X + col * cc.CELL_WIDTH + cc.BRICK_WIDTH/2    // calc brick x position
                    const y = cc.GRID_Y + row * cc.CELL_HEIGHT + cc.BRICK_HEIGHT/2  // calc brick y position
                    const brick = new this.bricks.Sprite(x, y, cc.BRICK_WIDTH, cc.BRICK_HEIGHT)      // create new brick sprite
                    brick.color = cc.BRICK_COLORS[col]    // set color of brick based on column
                    brick.strokeWeight = 0                // remove sprite outline
                }
            }
        }
    }
}
