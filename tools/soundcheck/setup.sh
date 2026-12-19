#!/bin/sh
# Installs what the sound check needs and downloads its two listening models (about 1.1 GB) into ./models.
# CLAP (laion/larger_clap_general, as ONNX by Xenova) compares a sound with a written description;
# AST (MIT ast-finetuned-audioset, as ONNX) names a sound with AudioSet's 527 labels. No PyTorch needed.
set -e
cd "$(dirname "$0")"
pip install -q onnxruntime transformers numpy
get() { mkdir -p "models/$1/$(dirname "$3")"; [ -s "models/$1/$3" ] || curl -sSfL -o "models/$1/$3" "https://huggingface.co/$2/resolve/main/$3"; }
for f in config.json preprocessor_config.json special_tokens_map.json tokenizer.json tokenizer_config.json vocab.json merges.txt onnx/audio_model.onnx onnx/text_model.onnx; do get clap Xenova/larger_clap_general "$f"; done
for f in config.json preprocessor_config.json onnx/model.onnx; do get ast onnx-community/ast-finetuned-audioset-10-10-0.4593-ONNX "$f"; done
echo ready
