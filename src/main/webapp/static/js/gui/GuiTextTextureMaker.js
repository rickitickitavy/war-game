GAME.GuiTextTextureMaker = function () {

    this.domCanvas = this.__createCanvas__();
    this.canvas2D = this.domCanvas.getContext("2d");
};

GAME.GuiTextTextureMaker.prototype = {
    constructor: GAME.GuiTextTextureMaker,

    __createCanvas__: function(){
        var domCanvas = document.createElement("canvas");
        domCanvas.setAttribute("width", "1024");
        domCanvas.setAttribute("height", "1024");
        return domCanvas;
    },
    //=================================================================================================================

    createTextMaterial: function(width, height, text, fontColor, fontSize){
        var texture = this.createTextTexture(width, height, text, fontColor, fontSize);
        return new THREE.MeshPhongMaterial({color: 0xffffff, map:texture, transparent: true});
    },
    //=================================================================================================================

    createTextTexture: function(width, height, text, fontColor, fontSize){
        this.domCanvas.setAttribute("width", width + "px");
        this.domCanvas.setAttribute("height", height + "px");
        this.canvas2D.clearRect(0, 0, width, height);

        this.canvas2D.globalAlpha = 1;
        this.canvas2D.font = " " + fontSize + "px Caveat";
        this.canvas2D.fillStyle = fontColor;
        this.canvas2D.fillText(text, 0, 50);

        return  new THREE.CanvasTexture(this.domCanvas);
    },
    //=================================================================================================================


};

GAME.TextMaterialMaker = new GAME.GuiTextTextureMaker();