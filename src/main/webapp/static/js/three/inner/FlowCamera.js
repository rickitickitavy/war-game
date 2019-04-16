THREE.FlowCamera = function (camera, position, target, sceneSize) {
    this.subPosition = new THREE.Vector3(0, 0, 0);

    this.camera = camera;

    this.isMoving = false;

    this.delta = new THREE.Vector3(position.x - target.x
        , position.y - target.y
        , position.z - target.z);

    if (sceneSize != undefined && sceneSize != null) {
        // Размер карты
        this.sceneSize = {
            topLeft: new THREE.Vector2(sceneSize.topLeft.x, sceneSize.topLeft.y),
            bottomRight: new THREE.Vector2(sceneSize.bottomRight.x, sceneSize.bottomRight.y)
        }
    } else {
        // Размер карты
        this.sceneSize = {
            topLeft: new THREE.Vector2(-7.5, -7.5),
            bottomRight: new THREE.Vector2(7.5, 7.5)
        }
    }

    //дата последнего перемещения
    this.lastTime = 0;

    //координаты мыши при предыдущем расчете
    this.oldMousePosition = new THREE.Vector2();

    // Ускорение (коэффициент для SMA)
    this.speedAcceleration = 10.0;

    // куда камера стремится
    this.destenation = new THREE.Vector3(0, 0, 0);

    //минимальная скорость передвижения
    this.minMoveSpeed = 0.001;

    camera.position.x = position.x;
    camera.position.y = position.y;
    camera.position.z = position.z;
    camera.lookAt(target.x, target.y, target.z);
};

THREE.FlowCamera.prototype = {

    constructor: THREE.FlowCamera,

    _calcSpeed: function (sourceCoord, destCoord, timeMs) {
        var delta = (destCoord - sourceCoord) * timeMs * this.speedAcceleration / 1000.0;

        // Контроль на минимальную скорость
        if (Math.abs(delta) < this.minMoveSpeed * timeMs) {
            delta = delta > 0
                ? this.minMoveSpeed * timeMs
                : -this.minMoveSpeed * timeMs;
        }

        // Контроль на не пролететь точку назначения
        if (Math.abs(destCoord - sourceCoord) < Math.abs(delta)){
            // перелет. подправим, чтобы попасть точно
            delta = destCoord - sourceCoord;
        }

        return delta;
    },


    /**
     * обработка позиции камеры
     * @param mousePosition
     */
    updateCamera: function (mousePosition) {

        if (this.lastTime === 0) {
            this.lastTime = new Date().getMilliseconds();
            return;
        }

        // тут расчет новых координат
        if (mousePosition.x !== this.oldMousePosition.x
            || mousePosition.y !== this.oldMousePosition.y) {

            this.destenation.x = (this.sceneSize.bottomRight.x - this.sceneSize.topLeft.x) * (mousePosition.x + 1.0) / 2.0
                + this.sceneSize.topLeft.x;

            this.destenation.z = (this.sceneSize.bottomRight.y - this.sceneSize.topLeft.y) * (1.0 - mousePosition.y) / 2.0
                + this.sceneSize.topLeft.y;

            this.oldMousePosition.x = mousePosition.x;
            this.oldMousePosition.y = mousePosition.y;
        }

        var operDate = new Date();

        // перемещение камеры, если надо перемещать
        var deltaX = this.destenation.x - this.camera.position.x + this.delta.x;
        var deltaZ = this.destenation.z - this.camera.position.z + this.delta.z;

        if (Math.abs(deltaX) > 0.0001 || Math.abs(deltaZ) > 0.0001) {
            // надо двигать
            var movementX = this._calcSpeed(this.camera.position.x - this.delta.x
                , this.destenation.x
                , operDate - this.lastTime);

            var movementZ = this._calcSpeed(this.camera.position.z - this.delta.z
                , this.destenation.z
                , operDate - this.lastTime);

            var newX = this.camera.position.x - this.delta.x + movementX;
            var newZ = this.camera.position.z - this.delta.z + movementZ;

            this.camera.lookAt(newX, this.destenation.y, newZ);

            this.camera.position.x = newX + this.delta.x;
            this.camera.position.z = newZ + this.delta.z;
            this.isMoving = true;
        } else {
            this.isMoving = false;
        }

        this.lastTime = operDate;
    }
}
