const express = require('express');
const router = express.Router();
const albumService = require('../services/AlbumService');

router.get('/', async (req, res) => {
    try {
        const albums = await albumService.getAllAlbums();
        res.json(albums);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const album = await albumService.createAlbum(req.body);
        res.json(album);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const album = await albumService.getAlbumById(req.params.id);
        if (!album) {
            return res.status(404).json({ error: 'Album not found' });
        }
        res.json(album);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
