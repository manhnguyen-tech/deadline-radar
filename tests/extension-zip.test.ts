import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

// The archive is stored uncompressed, so each file must appear in it verbatim.
test("ZIP tải về khớp thư mục extension", () => {
  const zip = readFileSync("public/deadline-radar-extension.zip").toString("latin1");
  for (const name of readdirSync("extension")) {
    const source = readFileSync("extension/" + name).toString("latin1").replaceAll("\r\n", "\n");
    assert.ok(zip.includes("deadline-radar-extension/" + name), name);
    assert.ok(zip.replaceAll("\r\n", "\n").includes(source), name + " đã cũ, tạo lại ZIP theo README");
  }
});
