/**
 * Класс лагеря отряда
 * @param scene
 * @constructor
 */
GAME.CampaignCamp = function(scene){
    this.scene = scene;
    this.object3D = new THREE.Group();
    this.fire = this.__createFire__();

};

GAME.CampaignCamp.prototype = {
    constructor: GAME.CampainCamp,

    __createFire__: function(){
        var firePlace = new THREE.Group();
        var plane = new THREE.PlaneBufferGeometry( 3, 5 );
        var fire = new THREE.Fire( plane, {
            textureWidth: 512,
            textureHeight: 1024,
            debug: false
        } );

        fire.addSource( 0.45, 0.1, 0.1, 0.5, 0.0, 1.0 );
        fire.addSource( 0.55, 0.12, 0.1, 0.5, 0.0, 1.0 );
        fire.addSource( 0.65, 0.1, 0.1, 0.5, 0.0, 1.0 );
        fire.drag = 0;
        fire.swirl = 29.16;
        fire.speed = 767;
        fire.burnRate = 1.61;
        fire.colorBias = 0.88;
        fire.color1.set(0xfff784);
        fire.color2.set(0xff6800);
        // fire.color3.set(0xcac9de);
        fire.color3.set(0x202020);
        fire.position.set(0, 1.3, 0);
        this.scene.add( fire );
        firePlace.add(fire);
        this.object3D.add(firePlace);

        var fireLight = new THREE.PointLight(0xff6600, 4, 17, 1.0);
        fireLight.position.set(0, 1, 0);
        fireLight.castShadow = true;

        firePlace.add(fireLight);

        return firePlace;
    }
};