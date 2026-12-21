import { readFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve, extname } from 'node:path';
import { runInThisContext } from 'node:vm';
import swc from 'next/dist/build/swc/index.js';

await swc.loadBindings();

// Compile the actual application modules for Node's test runner, including JSX.
// Only styles are omitted; React and Next components retain their real exports.
export function loadAppModule(path) {
  const cache = new Map();
  function load(filename) {
    if (cache.has(filename)) return cache.get(filename).exports;
    const module = { exports: {} };
    cache.set(filename, module);
    const nativeRequire = createRequire(filename);
    function require(specifier) {
      if (specifier.endsWith('.css')) return {};
      if (!specifier.startsWith('.')) return nativeRequire(specifier);
      const base = resolve(dirname(filename), specifier);
      const target = [base, `${base}.js`, `${base}.jsx`, `${base}.mjs`, `${base}/index.js`, `${base}/index.jsx`]
        .find(candidate => existsSync(candidate) && extname(candidate));
      if (!target) throw new Error(`Cannot resolve ${specifier} from ${filename}`);
      if (target.endsWith('.json')) return nativeRequire(target);
      return load(target);
    }
    const { code } = swc.transformSync(readFileSync(filename, 'utf8'), {
      filename,
      jsc: { parser: { syntax: 'ecmascript', jsx: true }, transform: { react: { runtime: 'automatic' } } },
      module: { type: 'commonjs' },
    });
    runInThisContext(`(function(require,module,exports){${code}\n})`, { filename })(require, module, module.exports);
    return module.exports;
  }
  return load(resolve(path));
}
