class Game {
    constructor() {
        this.bricks = new Bricks()
        this.bat = new Bat()
        this.ball = new Ball(this.bat)
    }

    update() {
        this.bat.update()
        this.ball.update()

        if (cc.PRECISION_COLLISION) {
            // Enable precise collision detection
            // Divide each frame into smaller physics steps
            // to improve overlap detection at boosted speeds
            const dt = 1 / (cc.FPS * cc.PHYSICS_SUBSTEPS)

            for (let i = 0; i < cc.PHYSICS_SUBSTEPS; i++) {
                // save previous ball position
                this.ball.savePreviousPosition()
                // advance physics sim
                world.physicsUpdate(dt)
                // process pending brick collisions
                this.ball.sprite.overlaps(this.bricks.bricks, (ball, brick) => {
                    brick.remove()
                    console.log("physics substep = " + i, ", bricks left = " + this.bricks.bricks.length)
                })   // disable ball/brick collisions initially
            }
        }
    }

    draw() {
        background('black');
    }
}
