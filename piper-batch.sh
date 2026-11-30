#!/usr/bin/env bash
set -euo pipefail

if [[ $# -eq 0 ]]; then
  echo "Usage: PIPER_MODEL=/path/to/voice.onnx $0 \"Narration one\" [\"Narration two\" ...]" >&2
  exit 2
fi

if [[ -z "${PIPER_MODEL:-}" || ! -f "$PIPER_MODEL" ]]; then
  echo "Set PIPER_MODEL to the path of a Piper .onnx voice model." >&2
  exit 2
fi

if [[ -n "${PIPER_BIN:-}" ]]; then
  piper_bin="$PIPER_BIN"
elif command -v piper >/dev/null 2>&1; then
  piper_bin="$(command -v piper)"
elif [[ -x "$HOME/piper-venv/bin/piper" ]]; then
  piper_bin="$HOME/piper-venv/bin/piper"
else
  echo "Piper is not installed or is not available on PATH." >&2
  exit 127
fi

if [[ ! -x "$piper_bin" ]]; then
  echo "PIPER_BIN must point to an executable Piper command." >&2
  exit 127
fi

script_dir="$(cd -- "$(dirname -- "$0")" && pwd)"
output_dir="$script_dir/video"

index=1
for narration in "$@"; do
  printf -v output_name 'narration-%02d.wav' "$index"
  output_path="$output_dir/$output_name"
  if [[ -e "$output_path" ]]; then
    echo "Refusing to overwrite existing file: $output_path" >&2
    exit 1
  fi
  index=$((index + 1))
done

index=1
for narration in "$@"; do
  printf -v output_name 'narration-%02d.wav' "$index"
  printf '%s\n' "$narration" | "$piper_bin" --model "$PIPER_MODEL" --output_file "$output_dir/$output_name"
  index=$((index + 1))
done
