/**
 * Класс трехмерной сцены арены
 */

GAME.ArenaScene = function () {
    GAME.arenaScene = this;
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    // this.flowCamera = null;
    this.stats = null;

    this.gameMetadata = null;
    this.modelsLibrary = null;
    this.guiFormManager = null;

    this.preloadDownCounter = 0;

    this.isInitialized = false;
    this.loadGauge = null;
    this.mainMenu = document.getElementById("menuButtonsPlace");

    this.callbackWhenLoaded = null
};

GAME.ArenaScene.prototype = {
    constructor: GAME.ArenaScene,

    //=================================================================================
    /**
     * Загрузка всех необходимых текстур, моделей и прочего
     */
    loadSceneObjects: function (callbackWhenLoaded, errorCallback) {
        this.callbackWhenLoaded = callbackWhenLoaded;
    },
    //=================================================================================

    /**
     * Запуск сцены
     */
    start: function () {

        this.scene = new THREE.Scene();
        GAME.scene = this.scene;

        this.camera = new THREE.PerspectiveCamera(30, window.innerWidth / window.innerHeight, 0.1, 1000);

        this.renderer = new THREE.WebGLRenderer({
            antialias: GAME.userSettingsKeeper.render.antialias,
        });

        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.physicallyCorrectLights = true;

        document.body.appendChild(this.renderer.domElement);

        window.onresize = this.__onWindowResize__.bind(this);
        this.__onWindowResize__();


        this.stats = new Stats();
        var container = document.createElement('div');
        container.setAttribute("style", "left: 100%; position: fixed; margin-left: -78px; top: 0px");
        container.setAttribute("id", "statContainer");
        container.appendChild(this.stats.dom);
        document.body.appendChild(container);
        container.firstChild.setAttribute("style", "");

        this.loadGauge = new GAME.LoadGauge(this.scene);
        this.loadGauge.total = 23;

        this.render();
    },
    //=================================================================================

    /**
     * Функция отрисовки сцены, периодически вызывемая браузером
     */
    render: function () {
        requestAnimationFrame(this.render.bind(this));
        if (this.isInitialized) {
            // this.flowCamera.updateCamera();
            // this.armyEditorDecorator.lightBugsHolder.moveLightBugsCycle();
            this.guiFormManager.dispatch();
        }
        this.stats.begin();
        this.renderer.render(this.scene, this.camera);
        this.stats.end();
    },
//=================================================================================

    /**
     * реакция на изменение размеров окна
     * @private
     */
    __onWindowResize__: function () {
        var width = window.innerWidth;
        var height = window.innerHeight;
        this.camera.aspect = width / height;
        var fov = 1920 / window.innerWidth * 30;
        fov *= height / 984;
        this.camera.fov = fov;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    },

//===================================================================================
    //=================================================================================

};