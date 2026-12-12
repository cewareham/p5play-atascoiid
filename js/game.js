class Game {
    constructor() {
        this.bricks = new Bricks()
        this.bat = new Bat()
        this.ball = new Ball(this.bat)
        this.deleteBricks = []  // array to store bricks that need to be deleted

        this.ball.sprite.overlaps(this.bricks.bricks, (ball, brick) => {
            console.log("***Brick overlap callback***")
            this.deleteBricks.push(brick)  // add brick to delete array
        })
    }

    bounceOffBrick(brick) {
        // calc brick boundaries
        const brickLeft = brick.x - brick.halfWidth
        const brickRight = brick.x + brick.halfWidth
        const brickTop = brick.y - brick.halfHeight 
        const brickBottom = brick.y + brick.halfHeight
        // calc previous ball boundaries
        const prevLeft = this.ball.prevX - this.ball.halfWidth
        const prevRight = this.ball.prevX + this.ball.halfWidth
        const prevTop = this.ball.prevY - this.ball.halfHeight
        const prevBottom = this.ball.prevY + this.ball.halfHeight

        let horizontalCollision = false
        let verticalCollision = false
        let cornerCollision = false

        if (prevRight <= brickLeft || prevLeft >= brickRight) { horizontalCollision = true }
        if (prevBottom <= brickTop || prevTop >= brickBottom) { verticalCollision = true }
        if (horizontalCollision && verticalCollision) { cornerCollision = true }

        if (cornerCollision) {
            this.ball.dirX *= -1
            this.ball.dirY *= -1
        } else if (horizontalCollision) {
            this.ball.dirX *= -1
        } else if (verticalCollision) {
            this.ball.dirY *= -1
        } else {
            console.log("Ambiguous collision detected")
        }
    }

    processBrickCollisions() {
        if (this.deleteBricks.length > 0) {
            const brick = this.deleteBricks[0]
            this.bounceOffBrick(brick)
            brick.remove()
            this.deleteBricks = []
        }
    }

    update() {
        this.bat.update()
        this.ball.update()

        const subSteps = cc.PRECISION_COLLISION ? cc.PHYSICS_SUBSTEPS : 1
        // cc.PRECISION_COLLISION=true -> use multiple sub-steps for more accurate collision detection
        // otherwisse use a single physics step per frame
        const dt = 1 / (cc.FPS * subSteps)

        for (let i = 0; i < subSteps; i++) {
            console.log("Before physics: ", i)
            // save previous ball position
            this.ball.savePreviousPosition()
            // advance physics sim
            world.physicsUpdate(dt)
            console.log("After physics: ", i)
            // Process pending brick collisions
            this.processBrickCollisions()
        }
    }

    draw() {
        background('black');
    }
}
