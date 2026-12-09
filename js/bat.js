class Bat {
    constructor() {
        this.sprite = new Sprite(cc.BAT_START_X, cc.BAT_START_Y)
        this.sprite.w = cc.BAT_WIDTH
        this.sprite.h = cc.BAT_HEIGHT
        this.sprite.color = cc.BAT_COLOR
        this.sprite.strokeWeight = 0
        this.sprite.collider = 'none'

        this.minX = cc.BAT_WIDTH / 2
        this.maxX = cc.CANVAS_WIDTH - cc.BAT_WIDTH / 2
    }

    checkBounds = (batX) => {
        return constrain(batX, this.minX, this.maxX)
    }

    update = () => {
        let batX = this.sprite.x
        if (kb.pressing('left')) {
            batX -= cc.BAT_SPEED
        } else if (kb.pressing('right')) {
            batX += cc.BAT_SPEED
        }
        this.sprite.x = this.checkBounds(batX)
    }
}
