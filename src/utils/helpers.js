// PCM to WAV Utility for TTS Playback
export function pcmToWav(pcmData, sampleRate) {
  const buffer = new ArrayBuffer(44 + pcmData.length * 2);
  const view = new DataView(buffer);
  
  const writeString = (offset, string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  };
  
  writeString(0, 'RIFF');
  view.setUint32(4, 32 + pcmData.length * 2, true);
  writeString(8, 'WAVE');
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(36, 'data');
  view.setUint32(40, pcmData.length * 2, true);
  
  const pcm16 = new Int16Array(pcmData.buffer);
  for (let i = 0; i < pcm16.length; i++) {
    view.setInt16(44 + i * 2, pcm16[i], true);
  }
  
  return new Blob([buffer], { type: 'audio/wav' });
}

// Generate a random icebreaker
export function getRandomIcebreaker(icebreakers) {
  return icebreakers[Math.floor(Math.random() * icebreakers.length)];
}

// Generate chat ID from two user IDs (consistent ordering)
export function getChatId(userId1, userId2) {
  return [userId1, userId2].sort().join("_");
}

// Format timestamp for display
export function formatTime(date = new Date()) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Get user's current location using Geolocation API
export async function getUserLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: Math.round(position.coords.accuracy)
        });
      },
      (error) => {
        switch (error.code) {
          case error.PERMISSION_DENIED:
            reject(new Error('Location permission denied. Please allow location access.'));
            break;
          case error.POSITION_UNAVAILABLE:
            reject(new Error('Location information unavailable.'));
            break;
          case error.TIMEOUT:
            reject(new Error('Location request timed out.'));
            break;
          default:
            reject(new Error('An unknown error occurred.'));
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  });
}

// Format location as Google Maps link for SMS/sharing
export function formatLocationForSMS(lat, lng) {
  return `My location: https://maps.google.com/maps?q=${lat},${lng}`;
}

// Generate emergency SMS body with location
export function generateEmergencySMS(location, userName = 'Someone') {
  const mapsLink = `https://maps.google.com/maps?q=${location.latitude},${location.longitude}`;
  return encodeURIComponent(
    `🆘 EMERGENCY - ${userName} needs help!\n📍 Location: ${mapsLink}\n⏰ Time: ${new Date().toLocaleString()}\nPlease send help immediately.`
  );
}
