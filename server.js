/**
 * Simple Express Server for Spotify Clone Music Player
 * 
 * This server serves the music player files and provides API endpoints
 * to list albums and songs from the local songs directory.
 * 
 * SETUP:
 * 1. Install Node.js and npm
 * 2. Run: npm install express
 * 3. Run: node server.js
 * 4. Open http://localhost:3000 in your browser
 * 
 * OR use the frontend-only version without this server:
 * Just run: python -m http.server 8000
 * Then open: http://localhost:8000
 */

const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;
const SONGS_DIRECTORY = path.join(__dirname, 'songs');

// Serve static files
app.use(express.static(__dirname));

// Serve songs directory
app.use('/songs', express.static(SONGS_DIRECTORY));

// API endpoint to get albums
app.get('/api/albums', (req, res) => {
    try {
        const albums = [];
        
        if (!fs.existsSync(SONGS_DIRECTORY)) {
            return res.json([]);
        }
        
        const items = fs.readdirSync(SONGS_DIRECTORY, { withFileTypes: true });
        
        items.forEach(item => {
            if (item.isDirectory()) {
                const albumPath = path.join(SONGS_DIRECTORY, item.name);
                const songs = fs.readdirSync(albumPath).filter(file => 
                    file.toLowerCase().endsWith('.mp3') || 
                    file.toLowerCase().endsWith('.wav') || 
                    file.toLowerCase().endsWith('.m4a') ||
                    file.toLowerCase().endsWith('.flac')
                );
                
                albums.push({
                    name: item.name,
                    path: item.name,
                    songCount: songs.length,
                    songs: songs.map(song => ({
                        filename: song,
                        title: song.replace(/\.[^/.]+$/, ""), // Remove extension
                        path: `/songs/${item.name}/${song}`
                    }))
                });
            }
        });
        
        res.json(albums);
    } catch (error) {
        console.error('Error reading albums:', error);
        res.status(500).json({ error: 'Failed to read albums directory' });
    }
});

// API endpoint to get songs for a specific album
app.get('/api/albums/:albumName/songs', (req, res) => {
    try {
        const albumName = req.params.albumName;
        const albumPath = path.join(SONGS_DIRECTORY, albumName);
        
        if (!fs.existsSync(albumPath)) {
            return res.status(404).json({ error: 'Album not found' });
        }
        
        const files = fs.readdirSync(albumPath);
        const songs = files
            .filter(file => {
                const ext = path.extname(file).toLowerCase();
                return ['.mp3', '.wav', '.m4a', '.flac'].includes(ext);
            })
            .map(song => ({
                filename: song,
                title: song.replace(/\.[^/.]+$/, ""), // Remove extension
                path: `/songs/${albumName}/${song}`,
                album: albumName
            }));
        
        res.json(songs);
    } catch (error) {
        console.error('Error reading songs:', error);
        res.status(500).json({ error: 'Failed to read songs directory' });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`🎵 Spotify Clone Music Player Server running on http://localhost:${PORT}`);
    console.log(`📁 Serving songs from: ${SONGS_DIRECTORY}`);
    console.log(`\n📋 Available endpoints:`);
    console.log(`   GET /api/albums - List all albums`);
    console.log(`   GET /api/albums/:albumName/songs - List songs in an album`);
    console.log(`\n🌐 Open http://localhost:${PORT} in your browser to use the music player!`);
});