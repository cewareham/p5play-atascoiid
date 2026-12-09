class Ball {
    constructor(bat) {
        this.bat = bat

        this.sprite = new Sprite()
        this.sprite.width = cc.BALL_WIDTH
        this.sprite.height = cc.BALL_HEIGHT
        this.sprite.color = cc.BALL_COLOR
        this.sprite.strokeWeight = 0
        this.sprite.collider = 'none'

        this.attachToBat()
        console.log(this.sprite.x, this.sprite.y)
    }

    attachToBat() {
        // set ball's pos based on bat's pos
        this.sprite.x = this.bat.sprite.x + cc.BALL_OFFSET_X
        this.sprite.y = this.bat.sprite.y - cc.BALL_HEIGHT - cc.BALL_GAP
        // set ball's velocity to bat's velocity so it moves with bat
        this.sprite.vel.x = this.bat.sprite.vel.x
    }

    update = () => {
        this.attachToBat()
    }
}
