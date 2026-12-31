/**
 * scripts/sync-shared.mjs
 * 将根仓 `shared-core/` 通用底座一键镜像至：
 *   - 《爱智之径 · Sophia》: src/shared-core/
 *   - 《道枢 · DaoShu》: eastern-cultivation/src/shared-core/
 * 确保两个 GitHub 仓库依然 100% 独立可构建，同时核心引擎只需维护一份。
 */
import fs from 'fs';
import path from 'path';

const ROOT = '/Users/caiyuanjie/Desktop/Projects/philosophy learning';
const SHARED_DIR = path.join(ROOT, 'shared-core');
const TARGETS = [
  path.join(ROOT, 'src', 'shared-core'),
  path.join(ROOT, 'eastern-cultivation', 'src', 'shared-core'),
];

const files = fs.readdirSync(SHARED_DIR).filter((f) => f.endsWith('.ts') && !f.startsWith('.'));
for (const target of TARGETS) {
  fs.mkdirSync(target, { recursive: true });
  for (const file of files) {
    const src = path.join(SHARED_DIR, file);
    const dst = path.join(target, file);
    fs.copyFileSync(src, dst);
  }
  console.log(`Synced ${files.length} shared-core module(s) -> ${path.relative(ROOT, target)}`);
}
