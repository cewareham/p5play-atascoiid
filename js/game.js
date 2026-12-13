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

    bounceOffBrick(brick) {
        // calc brick boundaries
        const brickLeft = brick.x - this.bricks.halfWidth
        const brickRight = brick.x + this.bricks.halfWidth
        const brickTop = brick.y - this.bricks.halfHeight
        const brickBottom = brick.y + this.bricks.halfHeight
        // calc previous ball boundaries
        const prevLeft = this.ball.prevX - this.ball.halfWidth
        const prevRight = this.ball.prevX + this.ball.halfWidth
        const prevTop = this.ball.prevY - this.ball.halfHeight
        const prevBottom = this.ball.prevY + this.ball.halfHeight
        // calc ball movement direction
        const deltaX = this.ball.sprite.x - this.ball.prevX
        const deltaY = this.ball.sprite.y - this.ball.prevY

        let horizontalCollision = false
        let verticalCollision = false
        let cornerCollision = false
        // determine type of collision based on previous ball position and movement direction
        // brick left collision && ball moving right OR brick right collision && ball moving left
        if ((prevRight <= brickLeft && deltaX > 0) || (prevLeft >= brickRight && deltaX < 0)) { horizontalCollision = true }
        // brick top collision && ball moving down OR brick bottom collision && ball moving up
        if ((prevBottom <= brickTop && deltaY > 0) || (prevTop >= brickBottom && deltaY < 0)) { verticalCollision = true }
        if (horizontalCollision && verticalCollision) { cornerCollision = true }

        if (cornerCollision) {
            this.ball.dirX *= -1
            this.ball.dirY *= -1
        } else if (horizontalCollision) {
            //this.ball.dirX *= -1
            this.ball.dirX = -Math.sign(deltaX)
            this.ball.sprite.vel.x = this.ball.dirX * cc.BALL_SPEED_X
        } else if (verticalCollision) {
            //this.ball.dirY *= -1
            this.ball.dirY = -Math.sign(deltaY)
            this.ball.sprite.vel.y = this.ball.dirY * this.ball.getVerticalSpeed()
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
            // save previous ball position
            this.ball.savePreviousPosition()
            // advance physics sim
            world.physicsUpdate(dt)
            // Process pending brick collisions
            this.processBrickCollisions()
        }
    }

    draw() {
        background('black');
    }
}
