class Bricks {
    constructor() {
        this.bricks = new Group()
        this.bricks.w = cc.BRICK_WIDTH
        this.halfWidth = cc.BRICK_WIDTH / 2
        this.bricks.h = cc.BRICK_HEIGHT
        this.halfHeight = cc.BRICK_HEIGHT / 2
        this.bricks.strokeWeight = 0
        this.bricks.collider = 'static'

        this.createLevel(cc.level1)
    }

    clearLevel() {
        this.bricks.removeAll()
    }

    resetLevel(levelData) {
        this.clearLevel()
        this.createLevel(levelData)
    }

    createLevel(levelData) {
        for (let row = 0; row < cc.ROWS; row++) {         // loop thru each row
            for (let col = 0; col < cc.COLS; col++) {     // loop thru each column
                if (levelData[row][col] === 1) {          // if brick exists at this position
                    const x = cc.GRID_X + col * cc.CELL_WIDTH + cc.CELL_WIDTH/2    // calc brick x position
                    const y = cc.GRID_Y + row * cc.CELL_HEIGHT + cc.CELL_HEIGHT/2  // calc brick y position
                    const brick = new this.bricks.Sprite(x, y)      // create new brick sprite
                    brick.row = row
                    brick.col = col
                    brick.color = cc.BRICK_COLORS[col]              // set color of brick based on column
                }
            }
        }
    }
}
