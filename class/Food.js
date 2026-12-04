class Food extends GameObject {
    constructor(xPos, yPos) {
        super(xPos, yPos);
        if (xPos === undefined || yPos === undefined) {
            this.respawn();
        }
    }

    respawn() {
        this.xPos = Math.floor(Math.random() * CELLS) * TILE;
        this.yPos = Math.floor(Math.random() * CELLS) * TILE;
    }
}

