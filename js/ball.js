class Ball {
    constructor(bat) {
        this.bat = bat

        this.sprite = new Sprite()
        this.sprite.width = cc.BALL_WIDTH
        this.halfWidth = cc.BALL_WIDTH / 2
        this.sprite.height = cc.BALL_HEIGHT
        this.halfHeight = cc.BALL_HEIGHT / 2
        this.sprite.color = cc.BALL_COLOR
        this.sprite.strokeWeight = 0
        this.sprite.collider = 'none'

        this.active = false     // false->attached to bat, true->ball moves
        this.dirX = 1           // initial x dir, 1->right, -1->left
        this.dirY = -1          // initial y dir, -1->up, 1->down
        // wall boundaries
        this.minX = cc.BALL_WIDTH/2
        this.maxX = cc.CANVAS_WIDTH - cc.BALL_WIDTH/2
        this.minY = cc.BALL_HEIGHT/2
        this.maxY = cc.CANVAS_HEIGHT - cc.BALL_HEIGHT/2

        this.attachToBat()
   }

    attachToBat() {
        // set ball's pos based on bat's pos
        this.sprite.x = this.bat.sprite.x + cc.BALL_OFFSET_X
        this.sprite.y = this.bat.sprite.y - cc.BALL_HEIGHT/2 - cc.BAT_HEIGHT/2 - cc.BALL_GAP
        // set ball's velocity to bat's velocity so it moves with bat
        this.sprite.vel.x = this.bat.sprite.vel.x
        this.sprite.vel.y = 0
    }

    reset() {
        this.sprite.collider = 'none'
        this.active = false
        this.sprite.vel.x = 0
        this.sprite.vel.y = 0
        this.dirX = 1
        this.dirY = -1
        this.attachToBat()
    }

    launch() {
        this.sprite.collider = 'dynamic'
        this.sprite.rotationLock = true
        this.sprite.friction = 0
        this.sprite.drag = 0
        this.sprite.bounciness = 0

        this.active = true
        this.dirX = 1
        this.dirY = -1
        this.move()
    }

    checkBounds(nextX, nextY) {
        if (nextX <= this.minX && this.dirX === -1) {
            nextX = this.minX
            this.dirX *= -1
        } else if (nextX >= this.maxX && this.dirX === 1) {
            nextX = this.maxX
            this.dirX *= -1
        }

        if (nextY <= this.minY && this.dirY === -1) {
            nextY = this.minY
            this.dirY *= -1
        } else if (nextY >= this.maxY && this.dirY === 1) {
            this.reset()
        }
        return { nextX, nextY }
    }

    checkBatCollision() {
        this.sprite.overlaps(this.bat.sprite, () => {
            if (this.dirY === 1) {
                if (this.sprite.y <= this.bat.sprite.y) {
                    this.dirY = -1
                }
            }
        })
    }

    savePreviousPosition() {
        this.prevX = this.sprite.x
        this.prevY = this.sprite.y
    }

    move() {
        this.checkBatCollision()

        let desiredVelX = this.dirX * cc.BALL_SPEED_X
        let nextX = this.sprite.x + desiredVelX
        // getVerticalSpeed(..) implements booster status
        let desiredVelY = this.dirY * this.getVerticalSpeed()
        let nextY = this.sprite.y + desiredVelY
        const pos = this.checkBounds(nextX, nextY)

        // If ball was reset exit immediately
        if (!this.active) return

        // otherwise assign allowed velocities
        this.sprite.vel.x = pos.nextX - this.sprite.x
        this.sprite.vel.y = pos.nextY - this.sprite.y
    }

    getVerticalSpeed() {
        // booster activated with space key
        const boosted = Boolean(kb.pressing('space'))

        // select vertical speed multiplier.
        const multiplier = boosted ? cc.BALL_BOOST_MULTIPLIER : 1
        // return vertical speed with multiplier applied
        return cc.BALL_SPEED_Y * multiplier
    }

    update = () => {
        if (!this.active) {     // not active->attached to bat
            // detect space key here so can't repeatedly launch ball
            if (kb.presses("space")) this.launch()
            else this.attachToBat()
        } else {
            this.move()
        }
    }
}
