THREE.Amimator = function(object3D){
    this.object3D = object3D;
    if (object3D.hasAnimator){

    } else {
        object3D.hasAnimator = true;
        object3D.animator = this;
    }
};

THREE.Animator.prototype = {
    constructor: THREE.Amimator,

};