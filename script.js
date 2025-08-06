const audioPlayer = document.getElementById('audio-player');
const playPauseBtn = document.getElementById('play-pause-btn');

const stations = [
    { name: 'NPO Radio 1', url: 'https://icecast.omroep.nl/radio1-bb-mp3', freq: '98.9 MHz' },
    { name: 'NPO Radio 2', url: 'https://icecast.omroep.nl/radio2-bb-mp3', freq: '92.6 MHz' },
    { name: 'NPO 3FM', url: 'https://icecast.omroep.nl/3fm-bb-mp3', freq: '96.8 MHz' },
    { name: 'Qmusic', url: 'https://icecast-qmusicnl-cdp.triple-it.nl/Qmusic_nl_live_96.mp3', freq: '100.7 MHz' },
    { name: 'Radio 538', url: 'https://playerservices.streamtheworld.com/api/livestream-redirect/RADIO538.mp3', freq: '102.1 MHz' }
];

let currentStationIndex = 0;
audioPlayer.src = stations[currentStationIndex].url;

const stationList = document.getElementById('station-list');
const stationName = document.getElementById('station-name');
const stationFreq = document.getElementById('station-freq');

function loadStations() {
    stations.forEach((station, index) => {
        const li = document.createElement('li');
        li.textContent = station.name;
        li.addEventListener('click', () => {
            currentStationIndex = index;
            audioPlayer.src = stations[currentStationIndex].url;
            audioPlayer.play();
            updateStationInfo();
            playPauseBtn.textContent = 'Pause';
        });
        stationList.appendChild(li);
    });
}

function updateStationInfo() {
    stationName.textContent = stations[currentStationIndex].name;
    stationFreq.textContent = stations[currentStationIndex].freq;
}

playPauseBtn.addEventListener('click', () => {
    if (audioPlayer.paused) {
        audioPlayer.play();
        playPauseBtn.textContent = 'Pause';
    } else {
        audioPlayer.pause();
        playPauseBtn.textContent = 'Play';
    }
});

loadStations();
updateStationInfo();
