class Game {
    constructor() {
        this.bricks = new Bricks()
        this.bat = new Bat()
        this.ball = new Ball(this.bat)
        this.deleteBricks = []  // array to store bricks that need to be deleted

        this.ball.sprite.overlaps(this.bricks.bricks, (ball, brick) => {
            this.deleteBricks.push(brick)  // add brick to delete array
        })
    }

    update() {
        this.bat.update()
        this.ball.update()

        const subSteps = cc.PRECISION_COLLISION ? cc.PHYSICS_SUBSTEPS : 1
        // cc.PRECISION_COLLISION=true -> use multiple sub-steps for more accurate collision detection
        // otherwisse use a single physics step per frame
        const dt = 1 / (cc.FPS * subSteps)

        for (let i = 0; i < subSteps; i++) {
            // save previous ball position
            this.ball.savePreviousPosition()
            // advance physics sim
            world.physicsUpdate(dt)
            // process pending brick collisions
            if (this.deleteBricks.length > 0) {
                this.deleteBricks.forEach(brick => brick.remove())
                this.deleteBricks = []
                console.log("physics substep = " + i, ", bricks left = " + this.bricks.bricks.length)
            }
        }
    }

    draw() {
        background('black');
    }
}
