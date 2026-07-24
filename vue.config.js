const path = require('path')
module.exports = {
    transpileDependencies: [
        'vuetify'
    ],
    publicPath: process.env.NODE_ENV === 'production' ?
        '/si/' : '/',
    outputDir: path.resolve(__dirname, '../SI_DIST') // ubicacion de archivo de dist

}