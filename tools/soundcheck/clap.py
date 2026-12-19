"""CLAP (laion/larger_clap_general, ONNX) without torch: compare sounds with written descriptions."""
import subprocess, numpy as np, onnxruntime as ort
from transformers import AutoTokenizer
from transformers.audio_utils import mel_filter_bank, spectrogram, window_function
import os
M = os.path.join(os.environ.get("SOUNDCHECK_MODELS", os.path.join(os.path.dirname(os.path.abspath(__file__)), "models")), "clap") + "/"
tok = AutoTokenizer.from_pretrained(M)
# the model's own preprocessing (ClapFeatureExtractor, "rand_trunc" mode, clips up to 10 s), in numpy:
# repeat the clip to fill 10 s, pad, then a 64-band log-mel spectrogram with librosa-style (slaney) filters
_MEL = mel_filter_bank(num_frequency_bins=513, num_mel_filters=64, min_frequency=50, max_frequency=14000, sampling_rate=48000, norm="slaney", mel_scale="slaney")
_WIN = window_function(1024, "hann")
def _features(a):
    L = 480000
    a = a[:L]
    if len(a) < L:
        a = np.tile(a, int(L / max(1, len(a))))
        a = np.pad(a, (0, L - len(a)))
    m = spectrogram(a, _WIN, frame_length=1024, hop_length=480, power=2.0, mel_filters=_MEL, log_mel="dB").T
    return m[None, None, :, :].astype(np.float32)
A = ort.InferenceSession(M + "onnx/audio_model.onnx"); T = ort.InferenceSession(M + "onnx/text_model.onnx")
SR = 48000
def load(path, start=0, dur=None):
    cmd = ["ffmpeg", "-v", "error", "-ss", str(start)] + (["-t", str(dur)] if dur else []) + ["-i", path, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"]
    return np.frombuffer(subprocess.run(cmd, capture_output=True).stdout, dtype=np.float32)
def _norm(x): return x / np.linalg.norm(x, axis=-1, keepdims=True)
def embed_wave(a):
    f = _features(a)
    return _norm(A.run(None, {"input_features": f})[0])[0]
def embed_audio(path, start=0, dur=None, win=10.0, hop=5.0):
    """mean embedding over windows of at most `win` seconds; also returns the windows"""
    a = load(path, start, dur); n = len(a) / SR
    if n <= win: e = embed_wave(a); return e, [(start, n, e)]
    ws = []; t = 0.0
    while t + 2 < n:
        seg = a[int(t * SR): int(min(n, t + win) * SR)]; ws.append((start + t, len(seg) / SR, embed_wave(seg))); t += hop
    return _norm(np.mean([w[2] for w in ws], 0)), ws
_tc = {}
def embed_text(texts):
    out = []
    for t in texts:
        if t not in _tc:
            ids = np.array([tok(t)["input_ids"]], dtype=np.int64)
            _tc[t] = _norm(T.run(None, {"input_ids": ids})[0])[0]
        out.append(_tc[t])
    return np.array(out)
def rank(audio_emb, labels, scale=100.0):
    s = embed_text(labels) @ audio_emb; p = np.exp((s - s.max()) * scale / 10); p /= p.sum()   # temperature 10 for readable probabilities
    order = np.argsort(-s)
    return [(labels[i], float(s[i]), float(p[i])) for i in order]
