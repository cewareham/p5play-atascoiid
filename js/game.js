class Game {
    constructor() {
        this.bricks = new Bricks()
        this.bat = new Bat()
        this.ball = new Ball(this.bat)
    }

    update() {
        this.bat.update()
        this.ball.update()
    }

    draw() {
        background('black');
    }
}
