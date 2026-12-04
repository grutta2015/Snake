class Snake extends GameObject {
    #head;
    #bodyParts;
    #direction;
    #pendingGrowth;

    constructor(xPos, yPos) {
        super(xPos, yPos);
        this.#head = new Head(xPos, yPos);
        this.#bodyParts = [];
        this.#direction = "right";
        this.#pendingGrowth = 0;
    }
    getParts() {
        return [this.#head, ...this.#bodyParts];
    }

    move(direction) {
        this.#direction = direction;
        const parts = this.getParts();

        // 1. guardar la posición de la cola ANTES de mover
        const tail = parts[parts.length - 1];
        const tailX = tail.xPos;
        const tailY = tail.yPos;

        // 2. mover como siempre
        for (let i = parts.length - 1; i > 0; i--) {
            parts[i].xPos = parts[i - 1].xPos;
            parts[i].yPos = parts[i - 1].yPos;
        }

        if (direction === "up") this.#head.yPos -= TILE;
        else if (direction === "down") this.#head.yPos += TILE;
        else if (direction === "left") this.#head.xPos -= TILE;
        else if (direction === "right") this.#head.xPos += TILE;

        // 3. si hay crecimiento pendiente, la parte nueva nace donde estaba la cola
        if (this.#pendingGrowth > 0) {
            this.#bodyParts.push(new BodyPart(tailX, tailY));
            this.#pendingGrowth--;
        }
    }
    hitsSelf() {
        //"para cada elemento de la lista #bodyParts, llámalo part y ejecuta el bloque".
        // En cada vuelta, part es la siguiente parte del cuerpo, de la primera a la última.
        // Es lo mismo que el for:
        // for (let i = 0; i < this.#bodyParts.length; i++) {
        //     const part = this.#bodyParts[i];
        //     // ...
        // }
        for (const part of this.#bodyParts) {
            if (part.xPos === this.#head.xPos && part.yPos === this.#head.yPos) {
                return true;
            }
        }

        return false;

    }
    willHitWall(direction) {
        let x = this.#head.xPos;
        let y = this.#head.yPos;

        if (direction === "up") y -= TILE;
        else if (direction === "down") y += TILE;
        else if (direction === "left") x -= TILE;
        else if (direction === "right") x += TILE;

        return x < 0 || y < 0 || x > BOARD - TILE || y > BOARD - TILE;
    }

    grow() {
        this.#pendingGrowth++;
    }

    // getters
    get head() {
        return this.#head;
    };
}

