class Game {
    constructor() {
        this.bricks = new Bricks()
        this.bat = new Bat()
        this.ball = new Ball(this.bat)
        this.deleteBricks = []  // array to store bricks that need to be deleted
        this.score = 0
        this.highScore = 0
        this.level = 1
        this.state = cc.GAME_STATES.READY

        this.ball.sprite.overlapping(this.bricks.bricks, (ball, brick) => {
            if (this.state === cc.GAME_STATES.PLAYING && this.ball.active) {
                this.deleteBricks.push(brick)  // add brick to delete array
            }
        })
    }

    prepareLevel(levelData) {
        this.deleteBricks = []
        this.bricks.resetLevel(levelData)

        if (cc.debug) {
            console.log(
                "Level:", this.level,
                "Bricks:", this.bricks.bricks.length,
                "Score:", this.score,
                "High:", this.highScore
            )
        }
        
        this.ball.reset()
        this.setState(cc.GAME_STATES.READY)
    }

    checkLevelComplete() {
        if (this.bricks.bricks.length === 0) {
            this.ball.deactivate()
            this.setState(cc.GAME_STATES.LEVEL_COMPLETE)
        }
    }

    startNextLevel() {
        this.level++
        this.prepareLevel(cc.level1)
    }

    startNewGame() {
        this.score = 0
        this.level = 1
        this.prepareLevel(cc.level1)
    }

    setState(newState) {
        if (newState === this.state) return
        if (cc.debug) console.log(`Game state: ${this.state} -> ${newState}`)
        this.state = newState
    }

    formatScore(score) {
        return score.toString().padStart(cc.HUD_SCORE_DIGITS, '0')
    }

    incrementScore() {
        this.score++
        if (this.score > this.highScore) {
            this.highScore = this.score
        }
    }

    drawHUD() {
        push()
        fill(cc.HUD_COLOR)
        noStroke()
        textFont(cc.HUD_FONT)
        // Draw title
        textSize(cc.HUD_TITLE_SIZE)
        textAlign(CENTER, CENTER)
        text(cc.GAME_TITLE, width / 2, cc.HUD_TITLE_Y)
        // draw score
        textSize(cc.HUD_SCORE_SIZE)
        textAlign(LEFT, CENTER)
        text(`SCORE: ${this.formatScore(this.score)}`, cc.HUD_MARGIN, cc.HUD_SCORE_Y)
        // draw high score
        textAlign(RIGHT, CENTER)
        text(`HIGH: ${this.formatScore(this.highScore)}`, width - cc.HUD_MARGIN, cc.HUD_SCORE_Y)
        // draw HUD separator line
        stroke('gray')
        line(cc.HUD_MARGIN, cc.HUD_SCORE_Y - cc.SEPARATOR_DIST,
            width-cc.HUD_MARGIN, cc.HUD_SCORE_Y - cc.SEPARATOR_DIST)
        pop()
    }

    analyzeBrickCollision(brick) {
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
        const movingRight = deltaX > 0
        const movingLeft = deltaX < 0
        const movingDown = deltaY > 0
        const movingUp = deltaY < 0
        // calc side of brick the ball is colliding with
        const brickLeftCollision = prevRight <= brickLeft
        const brickRightCollision = prevLeft >= brickRight
        const brickTopCollision = prevBottom <= brickTop
        const brickBottomCollision = prevTop >= brickBottom

        // *** BEGIN DIAGNOSTIC LOGGING CALCS ***
        const ballLeft = this.ball.sprite.x - this.ball.sprite.w / 2
        const ballRight = this.ball.sprite.x + this.ball.sprite.w / 2
        const ballTop = this.ball.sprite.y - this.ball.sprite.h / 2
        const ballBottom = this.ball.sprite.y + this.ball.sprite.h / 2

        const geometricOverlap =
            ballRight > brickLeft &&
            ballLeft < brickRight &&
            ballBottom > brickTop &&
            ballTop < brickBottom
        // *** END DIAGNOSTIC LOGGING CALCS ***

        let horizontalCollision = false
        let verticalCollision = false

        // brick left collision && ball moving right OR brick right collision && ball moving left
        if ((brickLeftCollision && movingRight) || (brickRightCollision && movingLeft)) { horizontalCollision = true }
        // brick top collision && ball moving down OR brick bottom collision && ball moving up
        if ((brickTopCollision && movingDown) || (brickBottomCollision && movingUp)) { verticalCollision = true }
        
        let timeX = 0,
            timeY = 0,
            entryTime = 0

        if (horizontalCollision) {
            if (movingRight) {
                timeX = (brickLeft - prevRight) / deltaX
            } else if (movingLeft) {
                timeX = (brickRight - prevLeft) / deltaX
            }
        }

        if (verticalCollision) {
            if (movingDown) {
                timeY = (brickTop - prevBottom) / deltaY
            } else if (movingUp) {
                timeY = (brickBottom - prevTop) / deltaY
            }
        }
    
        if (horizontalCollision && verticalCollision) {
            if (timeX - timeY >= cc.COLLISION_DELTA) {
                verticalCollision = false
            } else if (timeY - timeX >= cc.COLLISION_DELTA) {
                horizontalCollision = false
            }
        }

        if (!horizontalCollision && !verticalCollision) {
            if (geometricOverlap) {
                console.warn("Geometric overlap without valid collision direction")
            }
            return null
        }

        entryTime = Math.max(timeX, timeY)

        if (!Number.isFinite(entryTime)) {
            console.warn("Invalid numerical entry time:", entryTime)
            return null
        }

        if (entryTime < -cc.COLLISION_DELTA ) {
            console.warn("Unexpected negative entry time:", entryTime)
            return null
        }

        if (entryTime > 1 + cc.COLLISION_DELTA) {
            if (geometricOverlap) {
                console.warn("Unexpected geometric penetration:", JSON.stringify({
                    prevX: this.ball.prevX,
                    prevY: this.ball.prevY,

                    ballX: this.ball.sprite.x,
                    ballY: this.ball.sprite.y,

                    prevLeft,
                    prevRight,
                    prevTop,
                    prevBottom,

                    brickLeft,
                    brickRight,
                    brickTop,
                    brickBottom,

                    deltaX,
                    deltaY,

                    geometricOverlap
                }))
            }
            return null
        }

        return{
            brick,
            horizontalCollision,
            verticalCollision,
            deltaX,
            deltaY,
            entryTime
        } 
    }

    bounceOffBrick(collision) {
        /*
            JS object destructuring - unpack 4 properties from collision object
             into standalone local variables with same names
            Instead of repeatedly writing collision.horizontalCollision or
             collision.deltaX in bounceOffBrick method, this line extracts
             them so can use them directly as short variable names
        */
        const { horizontalCollision, verticalCollision, deltaX, deltaY } = collision

        if (horizontalCollision) {
            this.ball.dirX = -Math.sign(deltaX)
            this.ball.sprite.vel.x = this.ball.dirX * cc.BALL_SPEED_X
        }
        if (verticalCollision) {
            this.ball.dirY = -Math.sign(deltaY)
            this.ball.sprite.vel.y = this.ball.dirY * this.ball.getVerticalSpeed()
        }
    }

    processBrickCollisions() {
        if (this.state !== cc.GAME_STATES.PLAYING || !this.ball.active) {
            this.deleteBricks = []
            return
        }
        if (this.deleteBricks.length === 0) return

        let earliestCollision = null
        // calc entry times for all contacted bricks
        for (const brick of this.deleteBricks) {
            const collisionData = this.analyzeBrickCollision(brick)

            if (collisionData) {
                if (earliestCollision === null || collisionData.entryTime < earliestCollision.entryTime - cc.COLLISION_DELTA) {
                    earliestCollision = collisionData
                }
            }
        }

        if (earliestCollision) {
            this.bounceOffBrick(earliestCollision)
            earliestCollision.brick.remove()
            this.incrementScore()
            this.checkLevelComplete()
            //if (cc.debug) console.log("->Score+remaining bricks:", this.score + this.bricks.bricks.length)
        }

        this.deleteBricks = []
    }

    update() {
        this.bat.update()
 
        switch (this.state) {
            case cc.GAME_STATES.READY:
                if (kb.presses("space")) {
                    this.ball.launch()
                    this.setState(cc.GAME_STATES.PLAYING)
                } else {
                    this.ball.attachToBat()
                }
                break

            case cc.GAME_STATES.PLAYING:
                this.ball.move()
                if (!this.ball.active) {
                    this.setState(cc.GAME_STATES.GAME_OVER)
                }
                break

            case cc.GAME_STATES.GAME_OVER:
                if (kb.presses("space")) {
                    this.startNewGame()
                }
                break

            case cc.GAME_STATES.LEVEL_COMPLETE:
                if (kb.presses("space")) {
                    this.startNextLevel()
                }
                break
        }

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
        background('black')
        this.drawHUD()
    }
}
