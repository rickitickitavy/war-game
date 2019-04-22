GAME.TestBall = function (scene) {

    this.domCanvas2 = document.createElement("canvas");
    this.domCanvas2.setAttribute("width", "512");
    this.domCanvas2.setAttribute("height", "512");
    this.canvas2D2 = this.domCanvas2.getContext("2d");
    this.__draw__(this.canvas2D2, "Проба");
    this.mesh = this.__createMesh__(scene);
};

GAME.TestBall.prototype = {
    constructor: GAME.TestBall,

    __createMesh__: function (scene) {
        texture = new THREE.CanvasTexture(this.domCanvas2);
        // texture = new THREE.CanvasTexture(this.domCanvas2, undefined, undefined, undefined, undefined, undefined, THREE.RGBAFormat);

        var mat = new THREE.MeshPhongMaterial({color: 0x4488cc, map:texture, transparent: true});
        var geo = new THREE.SphereBufferGeometry(2, 64, 64);
        var mesh = new THREE.Mesh(geo, mat);

        scene.add(mesh);

        mesh.position.set(0, 0, 6);

    },

    __draw__: function (canvas2D, text) {
        canvas2D.clearRect(0, 0, 512, 512);

        canvas2D.fillStyle = "#44aaff";
        canvas2D.globalAlpha = 0.5;
        canvas2D.fillRect(240, 140, 32, 32);

        canvas2D.globalAlpha = 0.3;
        canvas2D.fillStyle = "#ffaa44";
        canvas2D.fillRect(400, 140, 32, 32);

        canvas2D.globalAlpha = 1;
        canvas2D.font = ' 70px Caveat, cyrilic';
        canvas2D.strokeStyle = '#888888';
        canvas2D.fillText(text, 40, 180);

    },
};