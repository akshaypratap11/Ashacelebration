/**
 * Pre-build validation script.
 * Fails production build if visible strings contain TODO markers
 * and NEXT_PUBLIC_PREVIEW is not explicitly "1".
 */

import * as fs from "fs";
import * as path from "path";

const isPreview = process.env.NEXT_PUBLIC_PREVIEW === "1";

console.log(`[check-placeholders] Checking for TODO markers... (Preview mode: ${isPreview})`);

if (!isPreview) {
  const dirsToScan = [
    path.join(process.cwd(), "messages"),
    path.join(process.cwd(), "src/components"),
    path.join(process.cwd(), "src/app"),
  ];

  const forbiddenPattern = /\bTODO_[A-Z0-9_]+\b/;
  const violations: Array<{ file: string; line: number; match: string }> = [];

  function scanDir(dir: string) {
    if (!fs.existsSync(dir)) return;
    const entries = fs.readdirSync(dir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        scanDir(fullPath);
      } else if (entry.isFile() && (entry.name.endsWith(".tsx") || entry.name.endsWith(".json"))) {
        const content = fs.readFileSync(fullPath, "utf-8");
        const lines = content.split("\n");

        lines.forEach((lineText, idx) => {
          // Ignore comments or tests or definition lines
          if (lineText.trim().startsWith("//") || lineText.trim().startsWith("/*")) return;
          const match = lineText.match(forbiddenPattern);
          if (match) {
            violations.push({
              file: path.relative(process.cwd(), fullPath),
              line: idx + 1,
              match: match[0],
            });
          }
        });
      }
    }
  }

  for (const dir of dirsToScan) {
    scanDir(dir);
  }

  if (violations.length > 0) {
    console.error("\n❌ [BUILD FAILURE] Raw TODO placeholder markers found in production code/messages:");
    violations.forEach((v) => {
      console.error(`   - ${v.file}:${v.line} -> ${v.match}`);
    });
    console.error("\nPlease remove or guard TODO placeholders with isPlaceholder() before building for production.\n");
    process.exit(1);
  }
}

console.log("✅ [check-placeholders] No raw TODO markers leaking in production code/messages.");
process.exit(0);
