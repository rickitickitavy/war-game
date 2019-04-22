GAME.GuiText = function(x, y, width, height, text, fontSize, color, form){
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.text = text;
    this.fontSize = fontSize;
    this.color = color;
    this.material = undefined;
    this.form = form;

    this.isText = true;
};

GAME.GuiText.prototype = {
    constructor: GAME.GuiText,

    dispose: function(){
        if (this.material){
            this.material.map.dispose();
            this.material.dispose();
            this.material = undefined;
        }
    },

    draw: function (){
        this.form.guiFormManager.text;
    }

};