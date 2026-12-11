const fs = require("node:fs");
const path = require("node:path");
const sharp = require("sharp");

async function main() {
  const assets = path.join(__dirname, "..", "assets");
  const svg = fs.readFileSync(path.join(assets, "wity-box.svg"));
  const png = await sharp(svg).resize(512, 512).png().toBuffer();
  fs.writeFileSync(path.join(assets, "wity-box.png"), png);

  // Windows ICO containing a 256x256 PNG image payload.
  const image = await sharp(svg).resize(256, 256).png().toBuffer();
  const header = Buffer.alloc(22);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  header.writeUInt8(0, 6); header.writeUInt8(0, 7);
  header.writeUInt8(0, 8); header.writeUInt8(0, 9);
  header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12);
  header.writeUInt32LE(image.length, 14); header.writeUInt32LE(22, 18);
  fs.writeFileSync(path.join(assets, "wity-box.ico"), Buffer.concat([header, image]));
}
main().catch(error => { console.error(error); process.exit(1); });
