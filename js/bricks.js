class Bricks {
    constructor() {
        this.bricks = new Group()
        this.bricks.w = cc.BRICK_WIDTH
        this.halfWidth = cc.BRICK_WIDTH / 2
        this.bricks.h = cc.BRICK_HEIGHT
        this.halfHeight = cc.BRICK_HEIGHT / 2
        this.bricks.strokeWeight = 0
        this.bricks.collider = 'static'

        this.brickMemory = []       // atari atascoiid brick memory
        this.createLevel(cc.level1)
        this.showAtariMemory()
        this.countNonzeroBytes()
    }

    formatHexRows(bytes, { bytesPerLine = 10, prefix = true, uppercase = false } = {}) {
        const lines = []

        for (let i = 0; i < bytes.length; i += bytesPerLine) {
            const chunk = Array.from(bytes.slice(i, i + bytesPerLine))
            
            const hexLine = chunk
            .map(byte => {
                let hex = byte.toString(16).padStart(2, '0')
                if (uppercase) hex = hex.toUpperCase()
                return prefix ? `0x${hex}` : hex
            })
            .join(' ')

            lines.push(hexLine)
        }

        return lines.join('\n')
    }
/*
    Example usage:
    const data = new Uint8Array(40).map((_, i) => i * 6);

    1. Lowercase with 0x prefix (default)
    console.log(formatHexRows(data))

    2. Lowercase without prefix
    console.log(formatHexRows(data, { prefix: false }))

    3. Uppercase with 0x prefix
    console.log(formatHexRows(data, { prefix: true, uppercase: true }))

*/
    showAtariMemory() {
        for (let row = 0; row < this.brickMemory.length; row++) {
            console.log(this.formatHexRows(this.brickMemory[row], { prefix: false }) + "\n")
        }
    }

    clearBrickMemory(row, col) {
        if (row < 0 || row >= this.brickMemory.length) return
        if (col < 0 || col >= cc.COLS) return
        const start = cc.ATARI_TILE_OFFSETS[col]
        const end = cc.ATARI_TILE_OFFSETS[col+1]
        this.brickMemory[row].fill(0, start, end)
    }

    createLevel(levelData) {
        for (let row = 0; row < cc.ROWS; row++) {         // loop thru each row
            // make atari memory from cc.ATARI_TILE_DATA array
            // will set 0-values below when no brick exists
            const memory = new Uint8Array(cc.ATARI_TILE_DATA)
            this.brickMemory.push(memory)

            for (let col = 0; col < cc.COLS; col++) {     // loop thru each column
                if (levelData[row][col] === 1) {          // if brick exists at this position
                    const x = cc.GRID_X + col * cc.CELL_WIDTH + cc.CELL_WIDTH/2    // calc brick x position
                    const y = cc.GRID_Y + row * cc.CELL_HEIGHT + cc.CELL_HEIGHT/2  // calc brick y position
                    const brick = new this.bricks.Sprite(x, y)      // create new brick sprite
                    brick.row = row
                    brick.col = col
                    brick.color = cc.BRICK_COLORS[col]              // set color of brick based on column
                } else if (levelData[row][col] === 0) {
                    // atari memory -> empty space, no brick
                    this.clearBrickMemory(row, col)
                }
            }
        }
    }

    countNonzeroBytes() {
        const nonzeroBytes = this.brickMemory.reduce(
            (total, row) =>
                total + row.filter(byte => byte !== 0).length, 0
        )

        console.log("Nonzero memory bytes:", nonzeroBytes)        
    }

    update() {
        if (!game.gameOver && this.bricks.length == 0) {
            // all bricks cleared, verify atari mem is all 0
            this.showAtariMemory()
            game.gameOver = true
        }
    }
}
