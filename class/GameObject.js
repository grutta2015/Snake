class GameObject {
    xPos = 0;
    yPos = 0;
    constructor(xPos, yPos) {
        if (new.target === GameObject) {  //es = a if (this.constructor == GameObject)
            throw new Error("GameObject es abstracta");
        }
        this.xPos = xPos;
        this.yPos = yPos;
    }

}