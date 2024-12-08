const Album = require('../models/Album');

module.exports = {
    async getAllAlbums() {
        return await Album.findAll();
    },

    async createAlbum(data) {
        return await Album.create(data);
    },

    async getAlbumById(id) {
        return await Album.findByPk(id);
    }
};
