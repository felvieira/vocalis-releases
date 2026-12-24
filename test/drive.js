// Runs inside the app's webview: records spoken audio through the real pipeline and returns the transcript.
window.__vocalisAudioCheck = async () => {
  const api = window.__TAURI_INTERNALS__;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const out = { steps: [], transcripts: [] };
  const call = async (cmd, args = {}) => {
    try { const v = await api.invoke(cmd, args); out.steps.push(`${cmd}: OK ${JSON.stringify(v ?? null).slice(0, 600)}`); return v; }
    catch (e) { out.steps.push(`${cmd}: ERR ${String(e)}`); throw e; }
  };
  try {
    await call('license_status');
    await call('get_audio_devices');
    await call('parakeet_init');
    await call('parakeet_download_model', { modelName: 'parakeet-tdt-0.6b-v3-int8' });
    await call('parakeet_validate_model_ready');
    await api.invoke('plugin:event|listen', { event: 'transcript-update', target: { kind: 'Any' },
      handler: api.transformCallback(e => out.transcripts.push(`${e.payload.source ?? e.payload.speaker ?? '?'}: ${e.payload.text}`)) });
    await call('start_recording_with_devices_and_meeting', { micDeviceName: null, systemDeviceName: null, meetingName: 'ci-audio-check' });
    out.recording = true;
    window.__vocalisRecording = true;
    await sleep(60000);
    await call('is_recording');
    await call('stop_recording', { args: { save_path: 'ci-audio-check.wav' } });
    await sleep(30000);
  } catch (e) { out.error = String(e); }
  return out;
};
