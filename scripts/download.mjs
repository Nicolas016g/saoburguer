import { createWriteStream } from "node:fs";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { pipeline } from "node:stream/promises";

const ids = ["b1","b2","b3","p22","p23","p167","p50","p52","p55","p59","p54","p63","p92","p103","p107","p113","p119","p173","p108","p3","p4","p5","p6","p7","p8","p9","p10","p11","p68","p74","p105","p106","p114","p118","p140","p160","p164","p95","p180","p28","p29","p98","p109"];
const root = path.resolve("public/cardapio");
await mkdir(root, { recursive: true });
for (const id of ids) {
  const folder = id.startsWith("b") ? "banner" : "prod";
  const url = `https://seupedido.net.br/files/saoburger/${folder}/${id}.jpg`;
  const res = await fetch(url);
  if (!res.ok || !res.body) { console.log("FAIL", id, res.status); continue; }
  await pipeline(res.body, createWriteStream(path.join(root, `${id}.jpg`)));
  console.log("OK", id);
}
