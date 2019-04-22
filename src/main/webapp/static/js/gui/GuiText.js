GAME.GuiText = function (x, y, width, height, text, fontSize, color) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.text = text;
    this.fontSize = fontSize;
    this.color = color;
    this.material = undefined;

    this.isText = true;
};

GAME.GuiText.prototype = {
    constructor: GAME.GuiText,

    dispose: function () {
        if (this.material) {
            this.material.map.dispose();
            this.material.dispose();
            this.material = undefined;
        }
    },

    draw: function () {
        this.material = GAME.TextMaterialMaker.createTextMaterial(
            this.width
            , this.height
            , this.text
            , this.color
            , this.fontSize);
        return this.material;
    }

};