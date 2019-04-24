GAME.GuiTextPaper = function (width, height) {
    this.width = width;
    this.height = height;
    this.color = "#000000";
    this.fontSize = 50;
    this.opacity = 1;

    this.domCanvas = undefined;
    this.canvas2D = undefined;
    this.texture = undefined;
    this.material = undefined;
};

GAME.GuiTextPaper.prototype = {
    constructor: GAME.GuiTextPaper,

    /**
     * Готовит объект к формированию текстуры вывода текста
     */
    init: function () {
        this.domCanvas  = document.createElement("canvas");
        this.domCanvas.setAttribute("width", this.width);
        this.domCanvas.setAttribute("height", this.height);

        this.canvas2D = this.domCanvas.getContext("2d");

        this.texture = new THREE.CanvasTexture(this.domCanvas);
        //this.texture.center.x = -1;
        this.material = new THREE.MeshPhongMaterial({color: 0xffffff, map: this.texture, transparent: true});

        return this.material;

    },
    //=================================================================================================================

    /**
     * освобождает ресурс. вызывать при скрытии формы
     */
    free: function () {
        if(this.material) {
            this.material.map.dispose();
            this.material.dispose();
            this.domCanvas = undefined;
            this.canvas2D = undefined;
            this.texture = undefined;
            this.material = undefined;
        }
    },
    //=================================================================================================================

    fillText: function (text, x, y, width, height, withClean) {
        width = width || 0;
        height = height || 0;
        if ((width > 0 || height > 0) && withClean || true){
            this.canvas2D.clearRect(x || 0, (y - height ) || 0, width || 0, height || 0);
        }
        this.canvas2D.globalAlpha = this.opacity;
        this.canvas2D.font = " " + this.fontSize + "px Caveat";
        this.canvas2D.fillStyle = this.color;
        this.canvas2D.fillText(text, x || 0, y || 50);
        this.material.needsUpdate = true;
        this.texture.needsUpdate = true;
    },
    //=================================================================================================================

    /**
     * Очистить фрагмент или весь лист
     */
    clear: function (x, y, width, height) {
        this.canvas2D.clearRect(x || 0, y || 0, width || this.width, height || this.height);
        this.material.needsUpdate = true;
        this.material.map.needsUpdate = true;
    }

};
