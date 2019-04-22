GAME.GuiText = function(x, y, width, height, text, fontSize, color, modelsLibrary, guiFormManager){
    this.canvas2D = guiFormManager.canvas2D;
    this.x = x;
    this.y = y;
    this.guiFormManager = guiFormManager;

    this.sizeCoef = 2048 / 3.0;

    color = color == undefined ? "black" : color;

    this.paper = this.__createPaper__(x, y, width, height, text, fontSize, color, modelsLibrary);
};

GAME.GuiText.prototype = {
    constructor: GAME.GuiText,

    __createPaper__: function(x, y, width, height, text, fontSize, color, modelsLibrary){
        // DOMcanvas2D.setAttribute("width")
        var canvas2D = this.guiFormManager.canvas2D;
        canvas2D.clearRect(0, 0, 2048, 1024);
        canvas2D.globalAlpha = 1;
        canvas2D.font = " " + fontSize + "px Caveat, cyrilic";
        canvas2D.strokeStyle = color;
        canvas2D.fillText(text, 10, 10);

        // var data = canvas2D.getImageData(0, 0, 2048, 1024);
        var data = new Uint8Array(32 * 32 * 3);

        for (i = 0; i < 32 * 32; i++){
            var pixAdr = i * 3;
            data[pixAdr] = 0xff;
            data[pixAdr + 1] = 0x88;
            data[pixAdr + 2] = 0xff;
            // data[pixAdr + 3] = 0x88;
        }
        var dataTex = new THREE.DataTexture(data, 32, 32, THREE.RGBFormat);
        dataTex.unpackAlignment = 1;

        // var texture = modelsLibrary.textures.grass;//.clone();
        var texture = new THREE.CanvasTexture(this.guiFormManager.canvasDom);//.clone();
        // texture.unpackAlignment = 1;

        var mat = new THREE.MeshPhongMaterial({color: 0xffffff, map: texture});

        var geo = new THREE.PlaneBufferGeometry(3, 2, 1, 1);
        var paper = new THREE.Mesh(geo, mat);

        // this.guiFormManager.renderer.copyTextureToTexture( new THREE.Vector2(2  , 2), dataTex, texture );

            // modelsLibrary.textures.guiFormTexture.width, modelsLibrary.textures.guiFormTexture.height, THREE.RGBFormat);
        // var mat = new THREE.MeshPhongMaterial({color: 0xffffff, map: modelsLibrary.textures.guiFormTexture.clone()});

        paper.position.z = 0.001;
        paper.position.x = x;
        paper.position.y = y;

        return paper;
    },


}