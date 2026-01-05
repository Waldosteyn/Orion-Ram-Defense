
let isMuted = false;

export function setGlobalMute(mute: boolean) {
  isMuted = mute;
}

export function getGlobalMute() {
  return isMuted;
}

export async function playRawAudio(base64Data: string) {
  if (isMuted) return;

  const outputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({
    sampleRate: 24000
  });

  const binaryString = atob(base64Data);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }

  const dataInt16 = new Int16Array(bytes.buffer);
  const frameCount = dataInt16.length;
  const buffer = outputAudioContext.createBuffer(1, frameCount, 24000);
  const channelData = buffer.getChannelData(0);

  for (let i = 0; i < frameCount; i++) {
    channelData[i] = dataInt16[i] / 32768.0;
  }

  const source = outputAudioContext.createBufferSource();
  source.buffer = buffer;
  source.connect(outputAudioContext.destination);
  source.start();
  
  return new Promise((resolve) => {
    source.onended = () => {
      outputAudioContext.close();
      resolve(true);
    };
  });
}
