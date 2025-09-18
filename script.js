/**
 * Spotify Clone Music Player - Pure Frontend Version
 * 
 * This is a pure HTML/CSS/JavaScript music player that works without any server.
 * Since browsers cannot read local directories directly, you need to manually
 * configure your music files in the MUSIC_LIBRARY object below.
 * 
 * HOW TO CONFIGURE YOUR MUSIC:
 * 1. Edit the MUSIC_LIBRARY object below with your albums and songs
 * 2. Use relative file paths from your HTML file location
 * 3. Save the file and open index.html in your browser
 * 
 * EXAMPLE FILE STRUCTURE:
 * your-project/
 * ├── index.html
 * ├── style.css
 * ├── script.js
 * └── songs/
 *     ├── artist1/
 *     │   ├── song1.mp3
 *     │   └── song2.mp3
 *     └── artist2/
 *         └── song.mp3
 */

// ============================================================================
// CONFIGURATION - EDIT THIS SECTION WITH YOUR MUSIC FILES
// ============================================================================

const MUSIC_LIBRARY = {
    // Example album - replace with your actual albums
    "Aditya Rikhari": {
        cover: "./songs/aditya rikhari/cover.jpg", // Optional: path to cover image
        songs: [
            {
                title: "Paro",
                file: "./songs/aditya rikhari/paro.mp3",
                duration: "1:10"
            },
            {
                title: "jaana Samjho na", 
                file: "./songs/aditya rikhari/jaanaSamjhoNa.mp3",
                duration: "3:32"
            },
            {
                title: "Sahiba", 
                file: "./songs/aditya rikhari/Sahiba.mp3",
                duration: "3:37"
            }
        ]
    },
    
    "Bollywood Songs": {
        cover: "./songs/bollywoodsongs/cover.jpg", // Optional
        songs: [
            {
                title: "Baarish",
                file: "./songs/bollywoodsongs/Baarish.mp3",
                duration: "6:14"
            },
            {
                title: "Haareya",
                file: "./songs/bollywoodsongs/Haareya .mp3", 
                duration: "3:34"
            },
            {
                title: "Mere Bina",
                file: "./songs/bollywoodsongs/Mere Bina.mp3", 
                duration: "4:49"
            },
            {
                title: "Subhanallah",
                file: "./songs/bollywoodsongs/Subhanallah.mp3", 
                duration: "4:09"
            },
            {
                title: "Tu Hai Ki Nahi",
                file: "./songs/bollywoodsongs/Tu Hai Ki Nahi.mp3", 
                duration: "5:34"
            },
            {
                title: "Tum Ho",
                file: "./songs/bollywoodsongs/Tum Ho.mp3", 
                duration: "5:18"
            }
        ]
    },
    
    "Calm Songs": {
        cover: "./songs/calmsongs/cover.jpg",
        songs: [
           
            {
                title: "By Myself",
                file: "./songs/calmsongs/By Myself.mp3",
                duration: "2:54"
            },
            {
                title: "Claim To Fame",
                file: "./songs/calmsongs/Claim To Fame.mp3",
                duration: "3:23"
            },
            {
                title: "Forever Ever",
                file: "./songs/calmsongs/Forever evers.mp3",
                duration: "2:32"
            }
        ]
    },
    
    "Diljit Dosanjh": {
        cover: "./songs/diljit dosanjh/cover.jpg",
        songs: [
            {
                title: "G.O.A.T",
                file: "./songs/diljit dosanjh/G.O.A.T.mp3",
                duration: "3:43"
            },
            {
                title: "Hass Hass",
                file: "./songs/diljit dosanjh/Hass Hass.mp3",
                duration: "2:33"
            },
            {
                title: "Kinni Kinni",
                file: "./songs/diljit dosanjh/Kinni Kinni.mp3",
                duration: "3:33"
            },
        ]
    },
    
    "Guru Randhawa": {
        cover: "./songs/guru randhawa/cover.jpg",
        songs: [
            {
                title: "From Ages",
                file: "./songs/guru randhawa/From Ages.mp3",
                duration: "2:15"
            },
            {
                title: "Gallan Battan",
                file: "./songs/guru randhawa/Gallan Battan.mp3",
                duration: "2:50"
            },
           
            {
                title: "Jaaneman",
                file: "./songs/guru randhawa/Jaaneman.mp3",
                duration: "2:26"
            },
            {
                title: "Kithe Vasde Ne",
                file: "./songs/guru randhawa/Kithe Vasde Ne.mp3",
                duration: "2:36"
            },
            {
                title: "New Age",
                file: "./songs/guru randhawa/New Age.mp3",
                duration: "2:22"
            },
            {
                title: "Qatal",
                file: "./songs/guru randhawa/Qatal.mp3",
                duration: "2:51"
            },
            {
                title: "Sirra",
                file: "./songs/guru randhawa/Sirra.mp3",
                duration: "2:26"
            }
        ]
    },
    
    "Karan Aujla": {
        cover: "./songs/karan aujla/cover1.jpg",
        songs: [
            {
                title: "7.7 Magnitude",
                file: "./songs/karan aujla/7.7 Magnitude.mp3",
                duration: "4:03"
            },
            {
                title: "Admirin You",
                file: "./songs/karan aujla/Admirin You.mp3",
                duration: "3:34"
            },
            {
                title: "Boyfriend",
                file: "./songs/karan aujla/Boyfriend.mp3",
                duration: "2:40"
            },
            {
                title: "For A Reason",
                file: "./songs/karan aujla/For A Reason.mp3",
                duration: "3:00"
            },
            {
                title: "HIM",
                file: "./songs/karan aujla/HIM..mp3",
                duration: "3:11"
            },
            {
                title: "I Really Do",
                file: "./songs/karan aujla/I Really Do....mp3",
                duration: "3:13"
            },
            {
                title: "MF Gabhru!",
                file: "./songs/karan aujla/MF Gabhru!.mp3",
                duration: "3:20"
            },
            {
                title: "Youre U Tho",
                file: "./songs/karan aujla/Youre U Tho.mp3",
                duration: "3:03"
            }
        ]
    }
    
    // Add more albums here following the same format:
    // "Album Name": {
    //     cover: "path/to/cover.jpg", // Optional
    //     songs: [
    //         {
    //             title: "Song Title",
    //             file: "path/to/song.mp3",
    //             duration: "3:45"
    //         }
    //     ]
    // }
};

// ============================================================================
// APPLICATION CODE - DO NOT EDIT BELOW THIS LINE
// ============================================================================

// Global state
let currentAlbum = null;
let currentSongIndex = 0;
let songs = [];
let albums = [];

// DOM elements
const albumsList = document.getElementById('albumsList');
const songsList = document.getElementById('songsList');
const currentAlbumTitle = document.getElementById('currentAlbumTitle');
const audioPlayer = document.getElementById('audioPlayer');
const playPauseBtn = document.getElementById('playPauseBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const progressSlider = document.getElementById('progressSlider');
const progress = document.getElementById('progress');
const currentTime = document.getElementById('currentTime');
const duration = document.getElementById('duration');
const volumeSlider = document.getElementById('volumeSlider');
const songTitle = document.getElementById('songTitle');
const songArtist = document.getElementById('songArtist');
const songArtwork = document.getElementById('songArtwork');
const configModal = document.getElementById('configModal');
const closeModal = document.getElementById('closeModal');

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    setInitialVolume();
    loadMusicLibrary();
});

/**
 * Load the music library from the configuration
 */
function loadMusicLibrary() {
    try {
        // Convert MUSIC_LIBRARY object to albums array
        albums = Object.keys(MUSIC_LIBRARY).map(albumName => ({
            name: albumName,
            path: albumName,
            songCount: MUSIC_LIBRARY[albumName].songs.length,
            cover: MUSIC_LIBRARY[albumName].cover || null,
            songs: MUSIC_LIBRARY[albumName].songs
        }));
        
        renderAlbums();
        
        // Load first album by default
        if (albums.length > 0) {
            selectAlbum(0);
        } else {
            showConfigModal();
        }
    } catch (error) {
        console.error('Error loading music library:', error);
        showConfigModal();
    }
}

/**
 * Render the albums list in the sidebar
 */
function renderAlbums() {
    albumsList.innerHTML = '';
    
    if (albums.length === 0) {
        albumsList.innerHTML = '<div class="no-songs-message">No albums configured</div>';
        return;
    }
    
    albums.forEach((album, index) => {
        const albumElement = document.createElement('button');
        albumElement.className = 'album-item';
        albumElement.dataset.albumIndex = index;
        
        albumElement.innerHTML = `
            <div class="album-artwork">
                ${album.cover ? `<img src="${album.cover}" alt="${album.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                <div class="default-artwork" style="display:none;">🎵</div>` : '<div class="default-artwork">🎵</div>'}
            </div>
            <div class="album-info">
                <div class="album-name">${album.name}</div>
                <div class="album-song-count">${album.songCount} songs</div>
            </div>
        `;
        
        albumElement.addEventListener('click', () => selectAlbum(index));
        albumsList.appendChild(albumElement);
    });
}

/**
 * Select an album and load its songs
 */
function selectAlbum(albumIndex) {
    try {
        // Update active album in UI
        document.querySelectorAll('.album-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-album-index="${albumIndex}"]`).classList.add('active');
        
        // Load songs for the selected album
        loadAlbumSongs(albums[albumIndex]);
    } catch (error) {
        console.error('Error selecting album:', error);
        showError('Failed to load album songs.');
    }
}

/**
 * Load songs for a specific album
 */
function loadAlbumSongs(album) {
    try {
        currentAlbum = album;
        currentAlbumTitle.textContent = album.name;
        
        // Get songs from the album
        songs = album.songs.map(song => ({
            ...song,
            album: album.name
        }));
        
        renderSongs();
        
        // Reset player state
        currentSongIndex = 0;
        audioPlayer.src = '';
        updatePlayerUI();
    } catch (error) {
        console.error('Error loading album songs:', error);
        throw error;
    }
}

/**
 * Render the songs list
 */
function renderSongs() {
    songsList.innerHTML = '';
    
    if (songs.length === 0) {
        songsList.innerHTML = '<div class="no-songs-message">No songs available</div>';
        return;
    }
    
    songs.forEach((song, index) => {
        const songElement = document.createElement('button');
        songElement.className = 'song-item';
        songElement.dataset.songIndex = index;
        
        songElement.innerHTML = `
            <div class="song-number">${index + 1}</div>
            <div class="song-info">
                <div class="song-title">${song.title}</div>
                <div class="song-duration">${song.duration}</div>
            </div>
        `;
        
        songElement.addEventListener('click', () => playSong(index));
        songsList.appendChild(songElement);
    });
}

/**
 * Play a specific song
 */
function playSong(songIndex) {
    if (songIndex < 0 || songIndex >= songs.length) return;
    
    currentSongIndex = songIndex;
    const song = songs[currentSongIndex];
    
    // Update audio source
    audioPlayer.src = song.file;
    
    // Update UI
    updatePlayerUI();
    updateSongsListUI();
    
    // Play the song
    audioPlayer.play().catch(error => {
        console.error('Error playing song:', error);
        showError(`Could not play song: ${song.title}. Please check the file path: ${song.file}`);
    });
}

/**
 * Update the player UI with current song information
 */
function updatePlayerUI() {
    if (songs.length === 0) {
        songTitle.textContent = 'No song selected';
        songArtist.textContent = 'Select a song to play';
        songArtwork.innerHTML = '<div class="default-artwork">🎵</div>';
        return;
    }
    
    const song = songs[currentSongIndex];
    songTitle.textContent = song.title;
    songArtist.textContent = song.album;
    
    // Update artwork
    if (currentAlbum && currentAlbum.cover) {
        songArtwork.innerHTML = `<img src="${currentAlbum.cover}" alt="${currentAlbum.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
        <div class="default-artwork" style="display:none;">🎵</div>`;
    } else {
        songArtwork.innerHTML = '<div class="default-artwork">🎵</div>';
    }
}

/**
 * Update the songs list UI to highlight the current song
 */
function updateSongsListUI() {
    document.querySelectorAll('.song-item').forEach((item, index) => {
        item.classList.toggle('playing', index === currentSongIndex);
    });
}

/**
 * Setup all event listeners
 */
function setupEventListeners() {
    // Play/Pause button
    playPauseBtn.addEventListener('click', togglePlayPause);
    
    // Previous/Next buttons
    prevBtn.addEventListener('click', playPrevious);
    nextBtn.addEventListener('click', playNext);
    
    // Progress slider
    progressSlider.addEventListener('input', seekTo);
    
    // Volume slider
    volumeSlider.addEventListener('input', setVolume);
    
    // Audio events
    audioPlayer.addEventListener('timeupdate', updateProgress);
    audioPlayer.addEventListener('loadedmetadata', updateDuration);
    audioPlayer.addEventListener('ended', playNext);
    audioPlayer.addEventListener('play', () => {
        playPauseBtn.textContent = '⏸';
    });
    audioPlayer.addEventListener('pause', () => {
        playPauseBtn.textContent = '▶';
    });
    
    // Modal events
    closeModal.addEventListener('click', hideConfigModal);
    
    // Close modal when clicking outside
    configModal.addEventListener('click', (e) => {
        if (e.target === configModal) {
            hideConfigModal();
        }
    });
}

/**
 * Toggle play/pause
 */
function togglePlayPause() {
    if (audioPlayer.paused) {
        if (audioPlayer.src) {
            audioPlayer.play();
        } else if (songs.length > 0) {
            playSong(0);
        }
    } else {
        audioPlayer.pause();
    }
}

/**
 * Play previous song
 */
function playPrevious() {
    if (songs.length === 0) return;
    
    currentSongIndex = currentSongIndex > 0 ? currentSongIndex - 1 : songs.length - 1;
    playSong(currentSongIndex);
}

/**
 * Play next song
 */
function playNext() {
    if (songs.length === 0) return;
    
    currentSongIndex = currentSongIndex < songs.length - 1 ? currentSongIndex + 1 : 0;
    playSong(currentSongIndex);
}

/**
 * Seek to a specific position in the song
 */
function seekTo() {
    const seekTime = (progressSlider.value / 100) * audioPlayer.duration;
    audioPlayer.currentTime = seekTime;
}

/**
 * Update progress bar and time display
 */
function updateProgress() {
    if (audioPlayer.duration) {
        const progressPercent = (audioPlayer.currentTime / audioPlayer.duration) * 100;
        progress.style.width = `${progressPercent}%`;
        progressSlider.value = progressPercent;
        
        currentTime.textContent = formatTime(audioPlayer.currentTime);
    }
}

/**
 * Update duration display
 */
function updateDuration() {
    duration.textContent = formatTime(audioPlayer.duration);
}

/**
 * Set volume
 */
function setVolume() {
    audioPlayer.volume = volumeSlider.value / 100;
}

/**
 * Set initial volume
 */
function setInitialVolume() {
    audioPlayer.volume = 0.7; // 70% volume
    volumeSlider.value = 70;
}

/**
 * Format time in MM:SS format
 */
function formatTime(seconds) {
    if (!seconds || isNaN(seconds)) return '0:00';
    
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
}

/**
 * Show configuration modal
 */
function showConfigModal() {
    configModal.style.display = 'block';
}

/**
 * Hide configuration modal
 */
function hideConfigModal() {
    configModal.style.display = 'none';
}

/**
 * Show error message to user
 */
function showError(message) {
    // Simple error display
    alert(`Error: ${message}`);
}

/**
 * Keyboard shortcuts
 */
document.addEventListener('keydown', (event) => {
    switch (event.code) {
        case 'Space':
            event.preventDefault();
            togglePlayPause();
            break;
        case 'ArrowLeft':
            event.preventDefault();
            playPrevious();
            break;
        case 'ArrowRight':
            event.preventDefault();
            playNext();
            break;
        case 'Escape':
            hideConfigModal();
            break;
    }
});

// Export functions for potential external use
window.MusicPlayer = {
    playSong,
    togglePlayPause,
    playPrevious,
    playNext,
    setVolume,
    seekTo,
    showConfigModal,
    hideConfigModal,
    MUSIC_LIBRARY // Expose for easy editing
};