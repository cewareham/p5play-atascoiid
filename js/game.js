class Game {
    constructor() {
        this.bricks = new Bricks()
        this.bat = new Bat()
    }

    update() {
        this.bat.update()
    }

    draw() {
        background('black');
    }
}
