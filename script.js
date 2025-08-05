document.addEventListener('DOMContentLoaded', function() {
    // Song data
    const songs = [
        {
            title: "Blinding Lights",
            artist: "The Weeknd",
            src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
            cover: "https://placehold.co/300x300/4a76a8/white?text=Blinding+Lights"
        },
        {
            title: "Save Your Tears",
            artist: "The Weeknd",
            src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
            cover: "https://placehold.co/300x300/4a76a8/white?text=Save+Your+Tears"
        },
        {
            title: "Stay",
            artist: "The Kid LAROI, Justin Bieber",
            src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
            cover: "https://placehold.co/300x300/4a76a8/white?text=Stay"
        },
        {
            title: "Levitating",
            artist: "Dua Lipa",
            src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
            cover: "https://placehold.co/300x300/4a76a8/white?text=Levitating"
        },
        {
            title: "Good 4 U",
            artist: "Olivia Rodrigo",
            src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
            cover: "https://placehold.co/300x300/4a76a8/white?text=Good+4+U"
        }
    ];

 
    const audio = new Audio();
    const playBtn = document.getElementById('play-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const progressBar = document.getElementById('progress-bar');
    const volumeBar = document.getElementById('volume-bar');
    const currentTimeEl = document.getElementById('current-time');
    const durationEl = document.getElementById('duration');
    const songTitle = document.getElementById('song-title');
    const songArtist = document.getElementById('song-artist');
    const albumArt = document.getElementById('album-art');
    const playlistEl = document.getElementById('playlist');
    const musicPlayer = document.querySelector('.music-player');

    // State variables
    let currentSongIndex = 0;
    let isPlaying = false;

   
    function initPlayer() {
        loadSong(currentSongIndex);
        renderPlaylist();
        
       
        audio.volume = volumeBar.value;
    }

   
    function loadSong(index) {
        const song = songs[index];
        songTitle.textContent = song.title;
        songArtist.textContent = song.artist;
        albumArt.src = song.cover;
        audio.src = song.src;
        
        // Highlight current song in playlist
        updatePlaylistHighlight(index);
    }


    function playSong() {
        isPlaying = true;
        musicPlayer.classList.add('playing');
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        audio.play();
    }

  
    function pauseSong() {
        isPlaying = false;
        musicPlayer.classList.remove('playing');
        playBtn.innerHTML = '<i class="fas fa-play"></i>';
        audio.pause();
    }

    
    function prevSong() {
        currentSongIndex--;
        if (currentSongIndex < 0) {
            currentSongIndex = songs.length - 1;
        }
        loadSong(currentSongIndex);
        if (isPlaying) {
            playSong();
        }
    }

  
    function nextSong() {
        currentSongIndex++;
        if (currentSongIndex >= songs.length) {
            currentSongIndex = 0;
        }
        loadSong(currentSongIndex);
        if (isPlaying) {
            playSong();
        }
    }

 
    function updateProgressBar() {
        const { currentTime, duration } = audio;
        const progressPercent = (currentTime / duration) * 100;
        progressBar.value = progressPercent;
        
        // Update time display
        currentTimeEl.textContent = formatTime(currentTime);
        
        // Update duration if not NaN
        if (!isNaN(duration)) {
            durationEl.textContent = formatTime(duration);
        }
    }

 
    function setProgress(e) {
        const width = this.clientWidth;
        const clickX = e.offsetX;
        const duration = audio.duration;
        audio.currentTime = (clickX / width) * duration;
    }

   
    function formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }

  
    function setVolume() {
        audio.volume = this.value;
    }

 
    function renderPlaylist() {
        playlistEl.innerHTML = '';
        songs.forEach((song, index) => {
            const li = document.createElement('li');
            li.textContent = `${song.title} - ${song.artist}`;
            li.addEventListener('click', () => {
                currentSongIndex = index;
                loadSong(currentSongIndex);
                playSong();
            });
            playlistEl.appendChild(li);
        });
        updatePlaylistHighlight(currentSongIndex);
    }

   
    function updatePlaylistHighlight(index) {
        const playlistItems = playlistEl.querySelectorAll('li');
        playlistItems.forEach((item, i) => {
            if (i === index) {
                item.classList.add('playing');
            } else {
                item.classList.remove('playing');
            }
        });
    }

    
    playBtn.addEventListener('click', () => {
        isPlaying ? pauseSong() : playSong();
    });

    prevBtn.addEventListener('click', prevSong);
    nextBtn.addEventListener('click', nextSong);

    progressBar.addEventListener('click', setProgress);
    volumeBar.addEventListener('input', setVolume);

    audio.addEventListener('timeupdate', updateProgressBar);
    audio.addEventListener('ended', nextSong);
    audio.addEventListener('loadedmetadata', updateProgressBar);

   
    initPlayer();
});