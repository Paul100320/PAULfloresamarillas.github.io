// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "At the time", time: 
  { text: "The whisper of birds", time: 
  { text: "Lonely before the sun cried", time: 
  { text: "Fell from the sky", time: 
  { text: "Like water drops", time:
  { text: "Where I'm now? I don't know why", time: 
  { text: "Nice butterflies in my hands", time: 
  { text: "Too much light for twilight", time: 
  { text: "In the mood for the flowers love", time: 
  { text: "That vision", time: 
  { text: "Really strong, blew my mind", time: 
  { text: "Silence Let me see what it was", time: 
  { text: "I only want to live in clouds", time: 
  { text: "Where I'm now? I don't know why", time: 
  { text: "Nice butterflies in my hands", time: 
  { text: "Too much light for twilight", time: 
  { text: "In the mood for the flowers love", time: 
  { text: "At the time", time: 
  { text: "The whisper of birds", time: 
  { text: "Lonely before the sun cried", time: 
  { text: "Fell from the sky", time: 
  { text: "Like water drops", time: 
  { text: "Where I'm now? I don't know why", time: 
  { text: "Nice butterflies in my hands", time: 
  { text: "Too much light for twilight", time: 
  { text: "In the mood for the flowers", time: 
  { text: "Love.", time:
    
// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

