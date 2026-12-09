class Bat {
    constructor() {
        this.sprite = new Sprite(cc.BAT_START_X, cc.BAT_START_Y)
        this.sprite.w = cc.BAT_WIDTH
        this.sprite.h = cc.BAT_HEIGHT
        this.sprite.color = cc.BAT_COLOR
        this.sprite.strokeWeight = 0
        this.sprite.collider = 'kinematic'

        this.minX = cc.BAT_WIDTH / 2
        this.maxX = cc.CANVAS_WIDTH - cc.BAT_WIDTH / 2
    }

    checkBounds = (nextX) => {
        return constrain(nextX, this.minX, this.maxX)
    }

    update = () => {
        // must use Boolean function to get 0 or 1 for key pressing
        // otherwise p5play retuns # frames left or right is pressed
        let desiredVel = (Boolean(kb.pressing('right')) - Boolean(kb.pressing('left'))) * cc.BAT_SPEED;

        let nextX = this.sprite.x + desiredVel
        nextX = this.checkBounds(nextX)
        this.sprite.vel.x = nextX - this.sprite.x
    }
}
