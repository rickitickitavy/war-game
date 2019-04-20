GAME.Utils = {
    extractFilePath: function(fullFileName){
        return fullFileName.split('/').reverse().splice(1).reverse().join('/');
    },

    extractFileName: function(fullFileName){
        return fullFileName.split('/').pop();
    },
};