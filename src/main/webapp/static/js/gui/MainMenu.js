GAME.MainMenu = function (parentDom) {
    this.domElement = document.createElement("div");
    this.domElement.setAttribute("style", "position: absolute; left: 0px; top:0px; width: 100%; height: 30px; background-color: black; opacity: 0.2");
    parentDom.appendChild(this.domElement);

    this.buttons = [];
};

GAME.MainMenu.prototype = {
    constructor: GAME.MainMenu,

    addButton: function(width, height, title, tooltip, clickCallback){

    },

}