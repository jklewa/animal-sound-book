"""AST (MIT ast-finetuned-audioset, ONNX), AudioSet's 527 labels, preprocessing in numpy as transformers does without torchaudio."""
import json, subprocess, numpy as np, onnxruntime as ort
from transformers.audio_utils import mel_filter_bank, spectrogram, window_function
import os
M = os.path.join(os.environ.get("SOUNDCHECK_MODELS", os.path.join(os.path.dirname(os.path.abspath(__file__)), "models")), "ast") + "/"
LABELS = [v for k, v in sorted(json.load(open(M + "config.json"))["id2label"].items(), key=lambda kv: int(kv[0]))]
S = ort.InferenceSession(M + "onnx/model.onnx")
_MEL = mel_filter_bank(num_frequency_bins=257, num_mel_filters=128, min_frequency=20, max_frequency=8000, sampling_rate=16000, norm=None, mel_scale="kaldi", triangularize_in_mel_space=True)
_WIN = window_function(400, "hann", periodic=False)
def load(path, start=0, dur=None):
    cmd = ["ffmpeg", "-v", "error", "-ss", str(start)] + (["-t", str(dur)] if dur else []) + ["-i", path, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"]
    return np.frombuffer(subprocess.run(cmd, capture_output=True).stdout, dtype=np.float32).copy()
def _features(a):
    fb = spectrogram(a, _WIN, frame_length=400, hop_length=160, fft_length=512, power=2.0, center=False, preemphasis=0.97,
                     mel_filters=_MEL, log_mel="log", mel_floor=1.192092955078125e-07, remove_dc_offset=True).T
    fb = fb[:1024] if fb.shape[0] >= 1024 else np.pad(fb, ((0, 1024 - fb.shape[0]), (0, 0)))
    return ((fb - (-4.2677393)) / (4.5689974 * 2))[None].astype(np.float32)
def probs_wave(a):
    return 1 / (1 + np.exp(-S.run(None, {"input_values": _features(a)})[0][0]))
def probs(path, start=0, dur=None, win=10.0, hop=5.0):
    """max over windows (a sound present anywhere counts), and the windows"""
    a = load(path, start, dur); n = len(a) / 16000
    if n <= win: p = probs_wave(a); return p, [(start, n, p)]
    ws = []; t = 0.0
    while t + 1.5 < n:
        seg = a[int(t * 16000): int(min(n, t + win) * 16000)]; ws.append((start + t, len(seg) / 16000, probs_wave(seg))); t += hop
    return np.max([w[2] for w in ws], 0), ws
def top(p, k=5): return [(LABELS[i], float(p[i])) for i in np.argsort(-p)[:k]]
def score(p, labels): return max([float(p[LABELS.index(l)]) for l in labels if l in LABELS] or [0.0])
