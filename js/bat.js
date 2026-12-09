class Bat {
    constructor() {
        this.sprite = new Sprite(cc.BAT_START_X, cc.BAT_START_Y)
        this.sprite.w = cc.BAT_WIDTH
        this.sprite.h = cc.BAT_HEIGHT
        this.sprite.color = cc.BAT_COLOR
        this.sprite.strokeWeight = 0
        this.sprite.collider = 'none'
    }

    update = () => {
        
    }
}
