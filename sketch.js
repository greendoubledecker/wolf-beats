let pitch = 261.63;
let num = 3;
let den = 2;
let current = num / den;
let powOf2 = 1;
let records = [0];
let numLines = 0;
let size = 20;
let oscillator1;
let oscillator2;
let play = false;
let running = true;
function setup() {
  createCanvas(windowWidth, size);
  textAlign(LEFT, TOP);
  fill(0, 200, 0);
  textSize(size);
  //howl(2);
  //frameRate(1);
  let intervalId = setInterval(() => {
    if (!running) {
      clearInterval(intervalId);
      console.log("Loop stopped");
      return;
    }
    background(220);
    current *= num;
    current /= den;
    if (current / powOf2 > 1.414213562) {
      powOf2 *= 2;
    }
    if (current / powOf2 < 1.05 && current / powOf2 > 0.95) {
      //console.log("Wolf beat: " + current + ", octave" + powOf2);
      //console.log("Ratio: " + current / powOf2);
      if (
        Math.abs(1 - current / powOf2) <
        Math.abs(1 - records[records.length - 1])
      ) {
        console.log(current / powOf2);
        howl(current / powOf2);
        records.push(current / powOf2);
        console.log("Ratio: " + current / powOf2);
        for (let i = 0; i < records.length - 1; i++) {
          //console.log("Records: " + records[i])
        }
        resizeCanvas(windowWidth, (records.length + 1) * size);
        //console.log("Records: " + records);
      }
    }
    for (let i = 1; i < records.length; i++) {
      text(records[i], size, i * size);
    }
    // Your repeated code here
    console.log("Running...");
  }, 100);
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function howl(ratio) {
  //play = false;
  await sleep(500);
  console.log("start" + play);
  // Create an audio context
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

  // Create first oscillator (frequency 1)
  oscillator1 = audioCtx.createOscillator();
  oscillator1.type = "sine"; // waveform type: sine, square, sawtooth, triangle
  oscillator1.frequency.setValueAtTime(pitch, audioCtx.currentTime); // A4 = 440Hz

  // Create second oscillator (frequency 2)
  oscillator2 = audioCtx.createOscillator();
  oscillator2.type = "sine";
  oscillator2.frequency.setValueAtTime(pitch * ratio, audioCtx.currentTime); // E5 = 660Hz

  if (play) {
    console.log("stopping" + play);
    oscillator1.stop();
    oscillator2.stop();
    play = false;
  }

  // Connect both oscillators to the destination (speakers)
  oscillator1.connect(audioCtx.destination);
  oscillator2.connect(audioCtx.destination);

  // Start both oscillators
  oscillator1.start();
  oscillator2.start();
  play = true;

  // Stop them after 2 seconds
  // setTimeout(() => {
  //   oscillator1.stop();
  //   oscillator2.stop();
  //   play = false;
  // }, 10000);
  // from ChatGPT
}

function draw() {}
