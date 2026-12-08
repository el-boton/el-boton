#!/usr/bin/env bash
# Build the Android release APK and sign it with El Botón's release key plus
# the rotation lineage from the old public debug key (APK Signature Scheme v3).
#
# The lineage lets phones that installed a debug-signed build (1.0.2 and
# earlier) update in place, and Zapstore requires it because it pins the app
# to its original certificate. Never ship an APK without it.
#
# Needs ELBOTON_RELEASE_* in ~/.gradle/gradle.properties (see app/build.gradle).
set -euo pipefail
cd "$(dirname "$0")/.."

props="${GRADLE_USER_HOME:-$HOME/.gradle}/gradle.properties"
prop() { grep -E "^$1=" "$props" | head -1 | cut -d= -f2-; }
store="$(prop ELBOTON_RELEASE_STORE_FILE)"
alias="$(prop ELBOTON_RELEASE_KEY_ALIAS)"
export ELBOTON_PW="$(prop ELBOTON_RELEASE_STORE_PASSWORD)"
[ -n "$store" ] && [ -f "$store" ] || { echo "release keystore not configured in $props" >&2; exit 1; }

sdk="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-$HOME/Library/Android/sdk}}"
apksigner="$(ls -d "$sdk"/build-tools/* | sort -V | tail -1)/apksigner"

./gradlew assembleRelease

in=app/build/outputs/apk/release/app-release.apk
out=app/build/outputs/apk/release/app-release-rotated.apk
"$apksigner" sign \
  --ks app/debug.keystore --ks-pass pass:android --ks-key-alias androiddebugkey --key-pass pass:android \
  --next-signer --ks "$store" --ks-pass env:ELBOTON_PW --ks-key-alias "$alias" --key-pass env:ELBOTON_PW \
  --lineage app/signing-lineage.bin --rotation-min-sdk-version 28 \
  --out "$out" "$in"
mv "$out" "$in"
rm -f "$in.idsig"
"$apksigner" verify --print-certs "$in" | grep -E 'Signer #1 certificate (DN|SHA-256)'
echo "Signed: frontend/android/$in"
