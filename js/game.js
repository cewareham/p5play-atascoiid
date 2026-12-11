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

        // Divide each frame into smaller physics steps
        // to improve overlap detection at boosted speeds.
        const dt = 1 / (cc.FPS * cc.PHYSICS_SUBSTEPS)

        for (let i = 0; i < cc.PHYSICS_SUBSTEPS; i++) {
            world.physicsUpdate(dt)
        }
    }
}
