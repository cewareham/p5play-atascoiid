class Game {
    constructor() {
        this.bricks = new Bricks()
        this.bat = new Bat()
        this.ball = new Ball(this.bat)

        this.ball.sprite.overlaps(this.bricks.bricks)   // disable ball/brick collisions initially
    }

    update() {
        this.bat.update()
        this.ball.update()
    }

    draw() {
        background('black');
    }
}
