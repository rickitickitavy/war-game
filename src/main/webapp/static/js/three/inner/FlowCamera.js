THREE.FlowCamera = function (camera, position, target) {
    this.camera = camera;

    this.delta = new THREE.Vector3(position.x - target.x
        , position.y - target.y
        , position.z - target.z);

    //дата последнего перемещения
    this.lastTime = 0;

    //координаты мыши при предыдущем расчете
    this.oldMousePosition = new THREE.Vector2();


    // куда камера стремится
    this.destenation = new THREE.Vector3(0, 0, 0);

    // максимальная скорость передвижения
    this.maxMoveSpeed = 2.0;

    //минимальная скорость передвижения
    this.minMoveSpeed = 0.1;

    // Размер карты
    this.sceneSize = {
        topLeft: new THREE.Vector2(-7.5, -7.5),
        bottomRight: new THREE.Vector2(7.5, 7.5)
    }

    camera.position.x = position.x;
    camera.position.y = position.y;
    camera.position.z = position.z;
    camera.lookAt(target.x, target.y, target.z);
};

THREE.FlowCamera.prototype = {

    constructor: THREE.FlowCamera,

    /**
     * обработка позиции камеры
     * @param mousePosition
     */
    updateCamera: function (mousePosition) {
        if (Math.abs(mousePosition.x - this.oldMousePosition.x) > 0.009
            || Math.abs(mousePosition.y - this.oldMousePosition.y) > 0.009){

            var newX = (this.sceneSize.bottomRight.x - this.sceneSize.topLeft.x) * (mousePosition.x + 1.0) / 2.0
                + this.sceneSize.topLeft.x;

            var newZ = (this.sceneSize.bottomRight.y - this.sceneSize.topLeft.y) * (1.0 - mousePosition.y) / 2.0
                + this.sceneSize.topLeft.y;

            this.camera.lookAt(newX, this.destenation.y, newZ);

            this.camera.position.x = newX + this.delta.x;
            this.camera.position.z = newZ + this.delta.z;

            this.oldMousePosition.x = mousePosition.x;
            this.oldMousePosition.y = mousePosition.y;
        }
    }
}
