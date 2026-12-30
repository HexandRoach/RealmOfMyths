#!/data/data/com.termux/files/usr/bin/bash
set -e
cd "$(dirname "$0")"
PKG=com.mythic.realm
JAR=${ANDROID_JAR:-}
[ -z "$JAR" ] && JAR=$(ls $HOME/toolz/android.jar $PREFIX/opt/android-sdk/platforms/*/android.jar 2>/dev/null | tail -n1)
[ -f "$JAR" ] || { echo "android.jar not found. Set ANDROID_JAR=/path/to/android.jar"; exit 1; }
rm -rf build && mkdir -p build/classes build/gen
echo "1/6 aapt2 link"
RES=""
if [ -d res ]; then aapt2 compile --dir res -o build/res.zip && RES=build/res.zip; fi
aapt2 link -I "$JAR" --manifest AndroidManifest.xml -A assets $RES --java build/gen \
  --min-sdk-version 24 --target-sdk-version 34 -o build/base.apk
echo "2/6 javac"
javac --release 8 -d build/classes -cp "$JAR" src/com/mythic/realm/*.java $(find build/gen -name R.java) 2>&1 | grep -v "^Note\|warning" || true
echo "3/6 dex"
if command -v d8 >/dev/null; then d8 --min-api 24 --lib "$JAR" --output build $(find build/classes -name '*.class')
else (cd build/classes && dx --dex --output=../classes.dex $(find . -name '*.class')); fi
echo "4/6 add dex"
(cd build && zip -q -u base.apk classes.dex)
echo "5/6 align (python)"
python3 - build/base.apk build/aligned.apk <<'PY'
import sys, zipfile, struct
src, dst = sys.argv[1], sys.argv[2]
zi = zipfile.ZipFile(src)
zo = zipfile.ZipFile(dst, 'w')
for i in zi.infolist():
    data = zi.read(i.filename)
    n = ZipInfo = zipfile.ZipInfo(i.filename, i.date_time)
    n.compress_type = zipfile.ZIP_STORED if i.filename == 'resources.arsc' or i.filename.endswith('.so') else i.compress_type
    n.external_attr = i.external_attr
    if n.compress_type == zipfile.ZIP_STORED:
        pad = (-(zo.fp.tell() + 30 + len(i.filename.encode()))) % 4
        if pad:
            k = pad + 4
            n.extra = struct.pack('<HH', 0xD935, k - 4) + b'\0' * (k - 4)
    zo.writestr(n, data)
zo.close()
PY
echo "6/6 sign"
[ -f release.keystore ] || keytool -genkeypair -keystore release.keystore -storepass mythic123 -keypass mythic123 \
  -alias key -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=RealmOfMyths"
apksigner sign --ks release.keystore --ks-pass pass:mythic123 --key-pass pass:mythic123 --out build/RealmOfMyths.apk build/aligned.apk
mkdir -p ~/storage/downloads 2>/dev/null || true
cp build/RealmOfMyths.apk ~/storage/downloads/ 2>/dev/null && echo "Copied to Downloads/RealmOfMyths.apk" || true
echo "Done: build/RealmOfMyths.apk"
