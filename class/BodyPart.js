class BodyPart extends GameObject {
    #snakePart;

    constructor(xPos, yPos, snakePart = "body") {
        super(xPos, yPos);
        this.#snakePart = snakePart;
    }

    empty() {} // pospuesto
}

