# 🎵 Spotify Clone Music Player - Frontend Only

A beautiful, responsive music player built with **pure HTML, CSS, and vanilla JavaScript** - no frameworks, no servers, no dependencies!

## ✨ Features

- **Dark Spotify-inspired UI** with clean, modern design
- **Pure frontend** - works by simply opening the HTML file
- **Full audio controls** (play/pause, next/previous, seek, volume)
- **Responsive design** that works on desktop and mobile
- **Keyboard shortcuts** for easy navigation
- **Real-time progress tracking** with visual progress bar
- **Manual configuration** - add your music files directly in the code

## 🚀 Quick Start

### Method 1: Direct File Opening (Simplest)

1. **Download/Clone** this project to your computer
2. **Configure your music** (see Configuration section below)
3. **Double-click** `index.html` to open in your browser
4. **Start playing music!**

### Method 2: Drag and Drop

1. **Open your web browser** (Chrome, Firefox, Safari, Edge)
2. **Drag and drop** `index.html` into the browser window
3. **Configure your music** if needed
4. **Enjoy your music!**

## ⚙️ Configuration

Since browsers cannot read local directories directly, you need to manually configure your music files in the JavaScript code.

### Step 1: Edit the Music Library

Open `script.js` in any text editor and find the `MUSIC_LIBRARY` object:

```javascript
const MUSIC_LIBRARY = {
    "Your Album Name": {
        cover: "./songs/album/cover.jpg", // Optional: path to cover image
        songs: [
            {
                title: "Song Title",
                file: "./songs/album/song.mp3",
                duration: "3:45"
            }
        ]
    }
};
```

### Step 2: Add Your Albums

Replace the example albums with your actual music:

```javascript
const MUSIC_LIBRARY = {
    "My Favorite Artist": {
        cover: "./music/my-favorite-artist/cover.jpg", // Optional
        songs: [
            {
                title: "Amazing Song",
                file: "./music/my-favorite-artist/amazing-song.mp3",
                duration: "4:20"
            },
            {
                title: "Another Hit",
                file: "./music/my-favorite-artist/another-hit.mp3", 
                duration: "3:30"
            }
        ]
    },
    
    "Chill Vibes": {
        songs: [
            {
                title: "Relaxing Track",
                file: "./music/chill-vibes/relaxing-track.mp3",
                duration: "5:15"
            }
        ]
    }
};
```

### Step 3: File Paths

Use relative paths from your HTML file location:

- `./songs/artist/song.mp3` - if songs folder is in same directory
- `../music/artist/song.mp3` - if music folder is in parent directory  
- `./My Music/Artist/Song.mp3` - if your music is in a subfolder

## 📁 Recommended File Structure

```
your-music-player/
├── index.html
├── style.css
├── script.js
├── README.md
└── songs/                    # Your music folder
    ├── artist1/
    │   ├── song1.mp3
    │   ├── song2.mp3
    │   └── cover.jpg (optional)
    ├── artist2/
    │   ├── track1.mp3
    │   └── cover.jpg (optional)
    └── ...
```

## 🎮 How to Use

1. **Configure Music:** Edit `script.js` with your music files
2. **Open Player:** Double-click `index.html` or drag it into your browser
3. **Select Album:** Click on any album in the left sidebar
4. **Play Song:** Click on any song in the library to start playing
5. **Control Playback:** Use the bottom player controls or keyboard shortcuts:
   - `Space` - Play/Pause
   - `←` - Previous song
   - `→` - Next song
   - `Escape` - Close configuration modal

## 🎨 Customization

### Adding Cover Images

Place a `cover.jpg` file in each album folder and reference it in the configuration:

```javascript
"Album Name": {
    cover: "./songs/album-name/cover.jpg", // Add this line
    songs: [...]
}
```

### Supported Audio Formats

- MP3 (`.mp3`) - Most compatible
- WAV (`.wav`) - High quality, larger files
- M4A (`.m4a`) - Apple format
- FLAC (`.flac`) - Lossless, may not work in all browsers

### Changing the Songs Directory

Edit the file paths in the `MUSIC_LIBRARY` object to match your folder structure.

## 🛠️ Technical Details

### Architecture

- **Frontend:** Pure HTML, CSS, JavaScript (no frameworks)
- **Audio:** HTML5 Audio API for playback
- **Styling:** CSS Grid and Flexbox for responsive layout
- **Configuration:** Manual JavaScript object for music library

### Browser Compatibility

- Chrome 60+ ✅
- Firefox 55+ ✅
- Safari 11+ ✅
- Edge 79+ ✅

### File Access Limitations

- Browsers cannot read local directories for security reasons
- Manual configuration is required
- Some browsers may block local file access
- For best results, use Firefox or Safari

## 🎯 Features Breakdown

### Left Sidebar (Albums Panel)
- Lists all configured albums
- Shows album artwork (cover.jpg or default emoji)
- Displays album name and song count
- Active album highlighting

### Right Section (Library & Player)
- **Library:** Shows songs for the selected album
- **Player Controls:** Full audio control bar with:
  - Current song info and artwork
  - Play/pause, previous/next buttons
  - Progress bar with seek functionality
  - Volume control

### Responsive Design
- Desktop: Side-by-side layout
- Mobile: Stacked layout with horizontal scrolling albums

## 🐛 Troubleshooting

### Common Issues

1. **Songs not playing:**
   - Check file paths in `script.js`
   - Ensure audio files exist at specified locations
   - Try different audio formats (MP3 works best)

2. **Browser blocks local files:**
   - Use Firefox or Safari (better local file support)
   - For Chrome: Add `--allow-file-access-from-files` flag
   - Or use a simple HTTP server

3. **Cover images not showing:**
   - Check image file paths
   - Use JPG format for best compatibility
   - Ensure image files exist

### Browser-Specific Solutions

**Chrome:**
```bash
chrome.exe --allow-file-access-from-files
```

**Firefox:** Usually works without issues

**Safari:** Usually works without issues

**Edge:** Usually works without issues

## 🚀 Alternative: Simple HTTP Server

If you encounter file access issues, you can use a simple HTTP server:

### Python (if installed):
```bash
python -m http.server 8000
```
Then open: `http://localhost:8000`

### Node.js serve:
```bash
npx serve .
```

### VS Code Live Server:
Install "Live Server" extension and right-click `index.html` → "Open with Live Server"

## 📝 License

MIT License - feel free to use this project for learning or personal use!

## 🤝 Contributing

This is a demo project, but feel free to fork and enhance it with additional features like:
- Playlist creation
- Search functionality
- Equalizer
- Lyrics display
- Drag and drop file upload
- Local storage for playlists

## 🎵 Why This Approach?

This music player is built with **pure frontend technologies** to:

- **Zero Dependencies:** No Node.js, npm, or build tools required
- **Instant Setup:** Just edit the config and open the HTML file
- **Fast Loading:** No framework overhead
- **Educational:** Clear, readable code for learning
- **Portable:** Works on any system with a web browser
- **Offline:** Works without internet connection

---

**Enjoy your music! 🎶**

*Built with ❤️ using pure HTML, CSS, and vanilla JavaScript*