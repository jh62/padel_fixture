// modules are defined as an array
// [ module function, map of requires ]
//
// map of requires is short require name -> numeric require
//
// anything defined in a previous bundle is accessed via the
// orig method which is the require for previous bundles

(function (
  modules,
  entry,
  mainEntry,
  parcelRequireName,
  externals,
  distDir,
  publicUrl,
  devServer
) {
  /* eslint-disable no-undef */
  var globalObject =
    typeof globalThis !== 'undefined'
      ? globalThis
      : typeof self !== 'undefined'
      ? self
      : typeof window !== 'undefined'
      ? window
      : typeof global !== 'undefined'
      ? global
      : {};
  /* eslint-enable no-undef */

  // Save the require from previous bundle to this closure if any
  var previousRequire =
    typeof globalObject[parcelRequireName] === 'function' &&
    globalObject[parcelRequireName];

  var importMap = previousRequire.i || {};
  var cache = previousRequire.cache || {};
  // Do not use `require` to prevent Webpack from trying to bundle this call
  var nodeRequire =
    typeof module !== 'undefined' &&
    typeof module.require === 'function' &&
    module.require.bind(module);

  function newRequire(name, jumped) {
    if (!cache[name]) {
      if (!modules[name]) {
        if (externals[name]) {
          return externals[name];
        }
        // if we cannot find the module within our internal map or
        // cache jump to the current global require ie. the last bundle
        // that was added to the page.
        var currentRequire =
          typeof globalObject[parcelRequireName] === 'function' &&
          globalObject[parcelRequireName];
        if (!jumped && currentRequire) {
          return currentRequire(name, true);
        }

        // If there are other bundles on this page the require from the
        // previous one is saved to 'previousRequire'. Repeat this as
        // many times as there are bundles until the module is found or
        // we exhaust the require chain.
        if (previousRequire) {
          return previousRequire(name, true);
        }

        // Try the node require function if it exists.
        if (nodeRequire && typeof name === 'string') {
          return nodeRequire(name);
        }

        var err = new Error("Cannot find module '" + name + "'");
        err.code = 'MODULE_NOT_FOUND';
        throw err;
      }

      localRequire.resolve = resolve;
      localRequire.cache = {};

      var module = (cache[name] = new newRequire.Module(name));

      modules[name][0].call(
        module.exports,
        localRequire,
        module,
        module.exports,
        globalObject
      );
    }

    return cache[name].exports;

    function localRequire(x) {
      var res = localRequire.resolve(x);
      if (res === false) {
        return {};
      }
      // Synthesize a module to follow re-exports.
      if (Array.isArray(res)) {
        var m = {__esModule: true};
        res.forEach(function (v) {
          var key = v[0];
          var id = v[1];
          var exp = v[2] || v[0];
          var x = newRequire(id);
          if (key === '*') {
            Object.keys(x).forEach(function (key) {
              if (
                key === 'default' ||
                key === '__esModule' ||
                Object.prototype.hasOwnProperty.call(m, key)
              ) {
                return;
              }

              Object.defineProperty(m, key, {
                enumerable: true,
                get: function () {
                  return x[key];
                },
              });
            });
          } else if (exp === '*') {
            Object.defineProperty(m, key, {
              enumerable: true,
              value: x,
            });
          } else {
            Object.defineProperty(m, key, {
              enumerable: true,
              get: function () {
                if (exp === 'default') {
                  return x.__esModule ? x.default : x;
                }
                return x[exp];
              },
            });
          }
        });
        return m;
      }
      return newRequire(res);
    }

    function resolve(x) {
      var id = modules[name][1][x];
      return id != null ? id : x;
    }
  }

  function Module(moduleName) {
    this.id = moduleName;
    this.bundle = newRequire;
    this.require = nodeRequire;
    this.exports = {};
  }

  newRequire.isParcelRequire = true;
  newRequire.Module = Module;
  newRequire.modules = modules;
  newRequire.cache = cache;
  newRequire.parent = previousRequire;
  newRequire.distDir = distDir;
  newRequire.publicUrl = publicUrl;
  newRequire.devServer = devServer;
  newRequire.i = importMap;
  newRequire.register = function (id, exports) {
    modules[id] = [
      function (require, module) {
        module.exports = exports;
      },
      {},
    ];
  };

  // Only insert newRequire.load when it is actually used.
  // The code in this file is linted against ES5, so dynamic import is not allowed.
  // INSERT_LOAD_HERE

  Object.defineProperty(newRequire, 'root', {
    get: function () {
      return globalObject[parcelRequireName];
    },
  });

  globalObject[parcelRequireName] = newRequire;

  for (var i = 0; i < entry.length; i++) {
    newRequire(entry[i]);
  }

  if (mainEntry) {
    // Expose entry point to Node, AMD or browser globals
    // Based on https://github.com/ForbesLindesay/umd/blob/master/template.js
    var mainExports = newRequire(mainEntry);

    // CommonJS
    if (typeof exports === 'object' && typeof module !== 'undefined') {
      module.exports = mainExports;

      // RequireJS
    } else if (typeof define === 'function' && define.amd) {
      define(function () {
        return mainExports;
      });
    }
  }
})({"aj62f":[function(require,module,exports,__globalThis) {
var global = arguments[3];
var HMR_HOST = null;
var HMR_PORT = null;
var HMR_SERVER_PORT = 1234;
var HMR_SECURE = false;
var HMR_ENV_HASH = "439701173a9199ea";
var HMR_USE_SSE = false;
module.bundle.HMR_BUNDLE_ID = "cb5ea115f72d0d54";
"use strict";
/* global HMR_HOST, HMR_PORT, HMR_SERVER_PORT, HMR_ENV_HASH, HMR_SECURE, HMR_USE_SSE, chrome, browser, __parcel__import__, __parcel__importScripts__, ServiceWorkerGlobalScope */ /*::
import type {
  HMRAsset,
  HMRMessage,
} from '@parcel/reporter-dev-server/src/HMRServer.js';
interface ParcelRequire {
  (string): mixed;
  cache: {|[string]: ParcelModule|};
  hotData: {|[string]: mixed|};
  Module: any;
  parent: ?ParcelRequire;
  isParcelRequire: true;
  modules: {|[string]: [Function, {|[string]: string|}]|};
  HMR_BUNDLE_ID: string;
  root: ParcelRequire;
}
interface ParcelModule {
  hot: {|
    data: mixed,
    accept(cb: (Function) => void): void,
    dispose(cb: (mixed) => void): void,
    // accept(deps: Array<string> | string, cb: (Function) => void): void,
    // decline(): void,
    _acceptCallbacks: Array<(Function) => void>,
    _disposeCallbacks: Array<(mixed) => void>,
  |};
}
interface ExtensionContext {
  runtime: {|
    reload(): void,
    getURL(url: string): string;
    getManifest(): {manifest_version: number, ...};
  |};
}
declare var module: {bundle: ParcelRequire, ...};
declare var HMR_HOST: string;
declare var HMR_PORT: string;
declare var HMR_SERVER_PORT: string;
declare var HMR_ENV_HASH: string;
declare var HMR_SECURE: boolean;
declare var HMR_USE_SSE: boolean;
declare var chrome: ExtensionContext;
declare var browser: ExtensionContext;
declare var __parcel__import__: (string) => Promise<void>;
declare var __parcel__importScripts__: (string) => Promise<void>;
declare var globalThis: typeof self;
declare var ServiceWorkerGlobalScope: Object;
*/ var OVERLAY_ID = '__parcel__error__overlay__';
var OldModule = module.bundle.Module;
function Module(moduleName) {
    OldModule.call(this, moduleName);
    this.hot = {
        data: module.bundle.hotData[moduleName],
        _acceptCallbacks: [],
        _disposeCallbacks: [],
        accept: function(fn) {
            this._acceptCallbacks.push(fn || function() {});
        },
        dispose: function(fn) {
            this._disposeCallbacks.push(fn);
        }
    };
    module.bundle.hotData[moduleName] = undefined;
}
module.bundle.Module = Module;
module.bundle.hotData = {};
var checkedAssets /*: {|[string]: boolean|} */ , disposedAssets /*: {|[string]: boolean|} */ , assetsToDispose /*: Array<[ParcelRequire, string]> */ , assetsToAccept /*: Array<[ParcelRequire, string]> */ , bundleNotFound = false;
function getHostname() {
    return HMR_HOST || (typeof location !== 'undefined' && location.protocol.indexOf('http') === 0 ? location.hostname : 'localhost');
}
function getPort() {
    return HMR_PORT || (typeof location !== 'undefined' ? location.port : HMR_SERVER_PORT);
}
// eslint-disable-next-line no-redeclare
let WebSocket = globalThis.WebSocket;
if (!WebSocket && typeof module.bundle.root === 'function') try {
    // eslint-disable-next-line no-global-assign
    WebSocket = module.bundle.root('ws');
} catch  {
// ignore.
}
var hostname = getHostname();
var port = getPort();
var protocol = HMR_SECURE || typeof location !== 'undefined' && location.protocol === 'https:' && ![
    'localhost',
    '127.0.0.1',
    '0.0.0.0'
].includes(hostname) ? 'wss' : 'ws';
// eslint-disable-next-line no-redeclare
var parent = module.bundle.parent;
if (!parent || !parent.isParcelRequire) {
    // Web extension context
    var extCtx = typeof browser === 'undefined' ? typeof chrome === 'undefined' ? null : chrome : browser;
    // Safari doesn't support sourceURL in error stacks.
    // eval may also be disabled via CSP, so do a quick check.
    var supportsSourceURL = false;
    try {
        (0, eval)('throw new Error("test"); //# sourceURL=test.js');
    } catch (err) {
        supportsSourceURL = err.stack.includes('test.js');
    }
    var ws;
    if (HMR_USE_SSE) ws = new EventSource('/__parcel_hmr');
    else try {
        // If we're running in the dev server's node runner, listen for messages on the parent port.
        let { workerData, parentPort } = module.bundle.root('node:worker_threads') /*: any*/ ;
        if (workerData !== null && workerData !== void 0 && workerData.__parcel) {
            parentPort.on('message', async (message)=>{
                try {
                    await handleMessage(message);
                    parentPort.postMessage('updated');
                } catch  {
                    parentPort.postMessage('restart');
                }
            });
            // After the bundle has finished running, notify the dev server that the HMR update is complete.
            queueMicrotask(()=>parentPort.postMessage('ready'));
        }
    } catch  {
        if (typeof WebSocket !== 'undefined') try {
            ws = new WebSocket(protocol + '://' + hostname + (port ? ':' + port : '') + '/');
        } catch (err) {
            // Ignore cloudflare workers error.
            if (err.message && !err.message.includes('Disallowed operation called within global scope')) console.error(err.message);
        }
    }
    if (ws) {
        // $FlowFixMe
        ws.onmessage = async function(event /*: {data: string, ...} */ ) {
            var data /*: HMRMessage */  = JSON.parse(event.data);
            await handleMessage(data);
        };
        if (ws instanceof WebSocket) {
            ws.onerror = function(e) {
                if (e.message) console.error(e.message);
            };
            ws.onclose = function() {
                console.warn("[parcel] \uD83D\uDEA8 Connection to the HMR server was lost");
            };
        }
    }
}
async function handleMessage(data /*: HMRMessage */ ) {
    checkedAssets = {} /*: {|[string]: boolean|} */ ;
    disposedAssets = {} /*: {|[string]: boolean|} */ ;
    assetsToAccept = [];
    assetsToDispose = [];
    bundleNotFound = false;
    if (data.type === 'reload') fullReload();
    else if (data.type === 'update') {
        // Remove error overlay if there is one
        if (typeof document !== 'undefined') removeErrorOverlay();
        let assets = data.assets;
        // Handle HMR Update
        let handled = assets.every((asset)=>{
            return asset.type === 'css' || asset.type === 'js' && hmrAcceptCheck(module.bundle.root, asset.id, asset.depsByBundle);
        });
        // Dispatch a custom event in case a bundle was not found. This might mean
        // an asset on the server changed and we should reload the page. This event
        // gives the client an opportunity to refresh without losing state
        // (e.g. via React Server Components). If e.preventDefault() is not called,
        // we will trigger a full page reload.
        if (handled && bundleNotFound && assets.some((a)=>a.envHash !== HMR_ENV_HASH) && typeof window !== 'undefined' && typeof CustomEvent !== 'undefined') handled = !window.dispatchEvent(new CustomEvent('parcelhmrreload', {
            cancelable: true
        }));
        if (handled) {
            console.clear();
            // Dispatch custom event so other runtimes (e.g React Refresh) are aware.
            if (typeof window !== 'undefined' && typeof CustomEvent !== 'undefined') window.dispatchEvent(new CustomEvent('parcelhmraccept'));
            await hmrApplyUpdates(assets);
            hmrDisposeQueue();
            // Run accept callbacks. This will also re-execute other disposed assets in topological order.
            let processedAssets = {};
            for(let i = 0; i < assetsToAccept.length; i++){
                let id = assetsToAccept[i][1];
                if (!processedAssets[id]) {
                    hmrAccept(assetsToAccept[i][0], id);
                    processedAssets[id] = true;
                }
            }
        } else fullReload();
    }
    if (data.type === 'error') {
        // Log parcel errors to console
        for (let ansiDiagnostic of data.diagnostics.ansi){
            let stack = ansiDiagnostic.codeframe ? ansiDiagnostic.codeframe : ansiDiagnostic.stack;
            console.error("\uD83D\uDEA8 [parcel]: " + ansiDiagnostic.message + '\n' + stack + '\n\n' + ansiDiagnostic.hints.join('\n'));
        }
        if (typeof document !== 'undefined') {
            // Render the fancy html overlay
            removeErrorOverlay();
            var overlay = createErrorOverlay(data.diagnostics.html);
            // $FlowFixMe
            document.body.appendChild(overlay);
        }
    }
}
function removeErrorOverlay() {
    var overlay = document.getElementById(OVERLAY_ID);
    if (overlay) {
        overlay.remove();
        console.log("[parcel] \u2728 Error resolved");
    }
}
function createErrorOverlay(diagnostics) {
    var overlay = document.createElement('div');
    overlay.id = OVERLAY_ID;
    let errorHTML = '<div style="background: black; opacity: 0.85; font-size: 16px; color: white; position: fixed; height: 100%; width: 100%; top: 0px; left: 0px; padding: 30px; font-family: Menlo, Consolas, monospace; z-index: 9999;">';
    for (let diagnostic of diagnostics){
        let stack = diagnostic.frames.length ? diagnostic.frames.reduce((p, frame)=>{
            return `${p}
<a href="${protocol === 'wss' ? 'https' : 'http'}://${hostname}:${port}/__parcel_launch_editor?file=${encodeURIComponent(frame.location)}" style="text-decoration: underline; color: #888" onclick="fetch(this.href); return false">${frame.location}</a>
${frame.code}`;
        }, '') : diagnostic.stack;
        errorHTML += `
      <div>
        <div style="font-size: 18px; font-weight: bold; margin-top: 20px;">
          \u{1F6A8} ${diagnostic.message}
        </div>
        <pre>${stack}</pre>
        <div>
          ${diagnostic.hints.map((hint)=>"<div>\uD83D\uDCA1 " + hint + '</div>').join('')}
        </div>
        ${diagnostic.documentation ? `<div>\u{1F4DD} <a style="color: violet" href="${diagnostic.documentation}" target="_blank">Learn more</a></div>` : ''}
      </div>
    `;
    }
    errorHTML += '</div>';
    overlay.innerHTML = errorHTML;
    return overlay;
}
function fullReload() {
    if (typeof location !== 'undefined' && 'reload' in location) location.reload();
    else if (typeof extCtx !== 'undefined' && extCtx && extCtx.runtime && extCtx.runtime.reload) extCtx.runtime.reload();
    else try {
        let { workerData, parentPort } = module.bundle.root('node:worker_threads') /*: any*/ ;
        if (workerData !== null && workerData !== void 0 && workerData.__parcel) parentPort.postMessage('restart');
    } catch (err) {
        console.error("[parcel] \u26A0\uFE0F An HMR update was not accepted. Please restart the process.");
    }
}
function getParents(bundle, id) /*: Array<[ParcelRequire, string]> */ {
    var modules = bundle.modules;
    if (!modules) return [];
    var parents = [];
    var k, d, dep;
    for(k in modules)for(d in modules[k][1]){
        dep = modules[k][1][d];
        if (dep === id || Array.isArray(dep) && dep[dep.length - 1] === id) parents.push([
            bundle,
            k
        ]);
    }
    if (bundle.parent) parents = parents.concat(getParents(bundle.parent, id));
    return parents;
}
function updateLink(link) {
    var href = link.getAttribute('href');
    if (!href) return;
    var newLink = link.cloneNode();
    newLink.onload = function() {
        if (link.parentNode !== null) // $FlowFixMe
        link.parentNode.removeChild(link);
    };
    newLink.setAttribute('href', // $FlowFixMe
    href.split('?')[0] + '?' + Date.now());
    // $FlowFixMe
    link.parentNode.insertBefore(newLink, link.nextSibling);
}
var cssTimeout = null;
function reloadCSS() {
    if (cssTimeout || typeof document === 'undefined') return;
    cssTimeout = setTimeout(function() {
        var links = document.querySelectorAll('link[rel="stylesheet"]');
        for(var i = 0; i < links.length; i++){
            // $FlowFixMe[incompatible-type]
            var href /*: string */  = links[i].getAttribute('href');
            var hostname = getHostname();
            var servedFromHMRServer = hostname === 'localhost' ? new RegExp('^(https?:\\/\\/(0.0.0.0|127.0.0.1)|localhost):' + getPort()).test(href) : href.indexOf(hostname + ':' + getPort());
            var absolute = /^https?:\/\//i.test(href) && href.indexOf(location.origin) !== 0 && !servedFromHMRServer;
            if (!absolute) updateLink(links[i]);
        }
        cssTimeout = null;
    }, 50);
}
function hmrDownload(asset) {
    if (asset.type === 'js') {
        if (typeof document !== 'undefined') {
            let script = document.createElement('script');
            script.src = asset.url + '?t=' + Date.now();
            if (asset.outputFormat === 'esmodule') script.type = 'module';
            return new Promise((resolve, reject)=>{
                var _document$head;
                script.onload = ()=>resolve(script);
                script.onerror = reject;
                (_document$head = document.head) === null || _document$head === void 0 || _document$head.appendChild(script);
            });
        } else if (typeof importScripts === 'function') {
            // Worker scripts
            if (asset.outputFormat === 'esmodule') return import(asset.url + '?t=' + Date.now());
            else return new Promise((resolve, reject)=>{
                try {
                    importScripts(asset.url + '?t=' + Date.now());
                    resolve();
                } catch (err) {
                    reject(err);
                }
            });
        }
    }
}
async function hmrApplyUpdates(assets) {
    global.parcelHotUpdate = Object.create(null);
    let scriptsToRemove;
    try {
        // If sourceURL comments aren't supported in eval, we need to load
        // the update from the dev server over HTTP so that stack traces
        // are correct in errors/logs. This is much slower than eval, so
        // we only do it if needed (currently just Safari).
        // https://bugs.webkit.org/show_bug.cgi?id=137297
        // This path is also taken if a CSP disallows eval.
        if (!supportsSourceURL) {
            let promises = assets.map((asset)=>{
                var _hmrDownload;
                return (_hmrDownload = hmrDownload(asset)) === null || _hmrDownload === void 0 ? void 0 : _hmrDownload.catch((err)=>{
                    // Web extension fix
                    if (extCtx && extCtx.runtime && extCtx.runtime.getManifest().manifest_version == 3 && typeof ServiceWorkerGlobalScope != 'undefined' && global instanceof ServiceWorkerGlobalScope) {
                        extCtx.runtime.reload();
                        return;
                    }
                    throw err;
                });
            });
            scriptsToRemove = await Promise.all(promises);
        }
        assets.forEach(function(asset) {
            hmrApply(module.bundle.root, asset);
        });
    } finally{
        delete global.parcelHotUpdate;
        if (scriptsToRemove) scriptsToRemove.forEach((script)=>{
            if (script) {
                var _document$head2;
                (_document$head2 = document.head) === null || _document$head2 === void 0 || _document$head2.removeChild(script);
            }
        });
    }
}
function hmrApply(bundle /*: ParcelRequire */ , asset /*:  HMRAsset */ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (asset.type === 'css') reloadCSS();
    else if (asset.type === 'js') {
        let deps = asset.depsByBundle[bundle.HMR_BUNDLE_ID];
        if (deps) {
            if (modules[asset.id]) {
                // Remove dependencies that are removed and will become orphaned.
                // This is necessary so that if the asset is added back again, the cache is gone, and we prevent a full page reload.
                let oldDeps = modules[asset.id][1];
                for(let dep in oldDeps)if (!deps[dep] || deps[dep] !== oldDeps[dep]) {
                    let id = oldDeps[dep];
                    let parents = getParents(module.bundle.root, id);
                    if (parents.length === 1) hmrDelete(module.bundle.root, id);
                }
            }
            if (supportsSourceURL) // Global eval. We would use `new Function` here but browser
            // support for source maps is better with eval.
            (0, eval)(asset.output);
            // $FlowFixMe
            let fn = global.parcelHotUpdate[asset.id];
            modules[asset.id] = [
                fn,
                deps
            ];
        }
        // Always traverse to the parent bundle, even if we already replaced the asset in this bundle.
        // This is required in case modules are duplicated. We need to ensure all instances have the updated code.
        if (bundle.parent) hmrApply(bundle.parent, asset);
    }
}
function hmrDelete(bundle, id) {
    let modules = bundle.modules;
    if (!modules) return;
    if (modules[id]) {
        // Collect dependencies that will become orphaned when this module is deleted.
        let deps = modules[id][1];
        let orphans = [];
        for(let dep in deps){
            let parents = getParents(module.bundle.root, deps[dep]);
            if (parents.length === 1) orphans.push(deps[dep]);
        }
        // Delete the module. This must be done before deleting dependencies in case of circular dependencies.
        delete modules[id];
        delete bundle.cache[id];
        // Now delete the orphans.
        orphans.forEach((id)=>{
            hmrDelete(module.bundle.root, id);
        });
    } else if (bundle.parent) hmrDelete(bundle.parent, id);
}
function hmrAcceptCheck(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    checkedAssets = {};
    if (hmrAcceptCheckOne(bundle, id, depsByBundle)) return true;
    // Traverse parents breadth first. All possible ancestries must accept the HMR update, or we'll reload.
    let parents = getParents(module.bundle.root, id);
    let accepted = false;
    while(parents.length > 0){
        let v = parents.shift();
        let a = hmrAcceptCheckOne(v[0], v[1], null);
        if (a) // If this parent accepts, stop traversing upward, but still consider siblings.
        accepted = true;
        else if (a !== null) {
            // Otherwise, queue the parents in the next level upward.
            let p = getParents(module.bundle.root, v[1]);
            if (p.length === 0) {
                // If there are no parents, then we've reached an entry without accepting. Reload.
                accepted = false;
                break;
            }
            parents.push(...p);
        }
    }
    return accepted;
}
function hmrAcceptCheckOne(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (depsByBundle && !depsByBundle[bundle.HMR_BUNDLE_ID]) {
        // If we reached the root bundle without finding where the asset should go,
        // there's nothing to do. Mark as "accepted" so we don't reload the page.
        if (!bundle.parent) {
            bundleNotFound = true;
            return true;
        }
        return hmrAcceptCheckOne(bundle.parent, id, depsByBundle);
    }
    if (checkedAssets[id]) return null;
    checkedAssets[id] = true;
    var cached = bundle.cache[id];
    if (!cached) return true;
    assetsToDispose.push([
        bundle,
        id
    ]);
    if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
        assetsToAccept.push([
            bundle,
            id
        ]);
        return true;
    }
    return false;
}
function hmrDisposeQueue() {
    // Dispose all old assets.
    for(let i = 0; i < assetsToDispose.length; i++){
        let id = assetsToDispose[i][1];
        if (!disposedAssets[id]) {
            hmrDispose(assetsToDispose[i][0], id);
            disposedAssets[id] = true;
        }
    }
    assetsToDispose = [];
}
function hmrDispose(bundle /*: ParcelRequire */ , id /*: string */ ) {
    var cached = bundle.cache[id];
    bundle.hotData[id] = {};
    if (cached && cached.hot) cached.hot.data = bundle.hotData[id];
    if (cached && cached.hot && cached.hot._disposeCallbacks.length) cached.hot._disposeCallbacks.forEach(function(cb) {
        cb(bundle.hotData[id]);
    });
    delete bundle.cache[id];
}
function hmrAccept(bundle /*: ParcelRequire */ , id /*: string */ ) {
    // Execute the module.
    bundle(id);
    // Run the accept callbacks in the new version of the module.
    var cached = bundle.cache[id];
    if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
        let assetsToAlsoAccept = [];
        cached.hot._acceptCallbacks.forEach(function(cb) {
            let additionalAssets = cb(function() {
                return getParents(module.bundle.root, id);
            });
            if (Array.isArray(additionalAssets) && additionalAssets.length) assetsToAlsoAccept.push(...additionalAssets);
        });
        if (assetsToAlsoAccept.length) {
            let handled = assetsToAlsoAccept.every(function(a) {
                return hmrAcceptCheck(a[0], a[1]);
            });
            if (!handled) return fullReload();
            hmrDisposeQueue();
        }
    }
}

},{}],"4ZGjQ":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "App", ()=>App);
var _lit = require("lit");
var _homePage = require("./src/home-page");
class App extends (0, _lit.LitElement) {
    static properties = {};
    static styles = (0, _lit.css)`
    :host {
      display: block;
    }
  `;
    createRenderRoot() {
        return this;
    }
    render() {
        return (0, _lit.html)`<home-page></home-page> `;
    }
}
customElements.define("app-root", App);

},{"lit":"hh14x","./src/home-page":"9M9yP","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"hh14x":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _reactiveElement = require("@lit/reactive-element");
var _litHtml = require("lit-html");
var _litElementJs = require("lit-element/lit-element.js");
parcelHelpers.exportAll(_litElementJs, exports);
var _isServerJs = require("lit-html/is-server.js");
parcelHelpers.exportAll(_isServerJs, exports);

},{"@lit/reactive-element":"c9cs8","lit-html":"l15as","lit-element/lit-element.js":"aJ236","lit-html/is-server.js":"4BoSu","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"c9cs8":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "CSSResult", ()=>(0, _cssTagJs.CSSResult));
parcelHelpers.export(exports, "css", ()=>(0, _cssTagJs.css));
parcelHelpers.export(exports, "supportsAdoptingStyleSheets", ()=>(0, _cssTagJs.supportsAdoptingStyleSheets));
parcelHelpers.export(exports, "unsafeCSS", ()=>(0, _cssTagJs.unsafeCSS));
parcelHelpers.export(exports, "ReactiveElement", ()=>y);
parcelHelpers.export(exports, "adoptStyles", ()=>(0, _cssTagJs.adoptStyles));
parcelHelpers.export(exports, "defaultConverter", ()=>u);
parcelHelpers.export(exports, "getCompatibleStyle", ()=>(0, _cssTagJs.getCompatibleStyle));
parcelHelpers.export(exports, "notEqual", ()=>f);
var _cssTagJs = require("./css-tag.js");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */ const { is: i, defineProperty: e, getOwnPropertyDescriptor: h, getOwnPropertyNames: r, getOwnPropertySymbols: o, getPrototypeOf: n } = Object, a = globalThis, c = a.trustedTypes, l = c ? c.emptyScript : "", p = a.reactiveElementPolyfillSupport, d = (t, s)=>t, u = {
    toAttribute (t, s) {
        switch(s){
            case Boolean:
                t = t ? l : null;
                break;
            case Object:
            case Array:
                t = null == t ? t : JSON.stringify(t);
        }
        return t;
    },
    fromAttribute (t, s) {
        let i = t;
        switch(s){
            case Boolean:
                i = null !== t;
                break;
            case Number:
                i = null === t ? null : Number(t);
                break;
            case Object:
            case Array:
                try {
                    i = JSON.parse(t);
                } catch (t) {
                    i = null;
                }
        }
        return i;
    }
}, f = (t, s)=>!i(t, s), b = {
    attribute: !0,
    type: String,
    converter: u,
    reflect: !1,
    useDefault: !1,
    hasChanged: f
};
Symbol.metadata ??= Symbol("metadata"), a.litPropertyMetadata ??= new WeakMap;
class y extends HTMLElement {
    static addInitializer(t) {
        this._$Ei(), (this.l ??= []).push(t);
    }
    static get observedAttributes() {
        return this.finalize(), this._$Eh && [
            ...this._$Eh.keys()
        ];
    }
    static createProperty(t, s = b) {
        if (s.state && (s.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((s = Object.create(s)).wrapped = !0), this.elementProperties.set(t, s), !s.noAccessor) {
            const i = Symbol(), h = this.getPropertyDescriptor(t, i, s);
            void 0 !== h && e(this.prototype, t, h);
        }
    }
    static getPropertyDescriptor(t, s, i) {
        const { get: e, set: r } = h(this.prototype, t) ?? {
            get () {
                return this[s];
            },
            set (t) {
                this[s] = t;
            }
        };
        return {
            get: e,
            set (s) {
                const h = e?.call(this);
                r?.call(this, s), this.requestUpdate(t, h, i);
            },
            configurable: !0,
            enumerable: !0
        };
    }
    static getPropertyOptions(t) {
        return this.elementProperties.get(t) ?? b;
    }
    static _$Ei() {
        if (this.hasOwnProperty(d("elementProperties"))) return;
        const t = n(this);
        t.finalize(), void 0 !== t.l && (this.l = [
            ...t.l
        ]), this.elementProperties = new Map(t.elementProperties);
    }
    static finalize() {
        if (this.hasOwnProperty(d("finalized"))) return;
        if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(d("properties"))) {
            const t = this.properties, s = [
                ...r(t),
                ...o(t)
            ];
            for (const i of s)this.createProperty(i, t[i]);
        }
        const t = this[Symbol.metadata];
        if (null !== t) {
            const s = litPropertyMetadata.get(t);
            if (void 0 !== s) for (const [t, i] of s)this.elementProperties.set(t, i);
        }
        this._$Eh = new Map;
        for (const [t, s] of this.elementProperties){
            const i = this._$Eu(t, s);
            void 0 !== i && this._$Eh.set(i, t);
        }
        this.elementStyles = this.finalizeStyles(this.styles);
    }
    static finalizeStyles(s) {
        const i = [];
        if (Array.isArray(s)) {
            const e = new Set(s.flat(1 / 0).reverse());
            for (const s of e)i.unshift((0, _cssTagJs.getCompatibleStyle)(s));
        } else void 0 !== s && i.push((0, _cssTagJs.getCompatibleStyle)(s));
        return i;
    }
    static _$Eu(t, s) {
        const i = s.attribute;
        return !1 === i ? void 0 : "string" == typeof i ? i : "string" == typeof t ? t.toLowerCase() : void 0;
    }
    constructor(){
        super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
    }
    _$Ev() {
        this._$ES = new Promise((t)=>this.enableUpdating = t), this._$AL = new Map, this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t)=>t(this));
    }
    addController(t) {
        (this._$EO ??= new Set).add(t), void 0 !== this.renderRoot && this.isConnected && t.hostConnected?.();
    }
    removeController(t) {
        this._$EO?.delete(t);
    }
    _$E_() {
        const t = new Map, s = this.constructor.elementProperties;
        for (const i of s.keys())this.hasOwnProperty(i) && (t.set(i, this[i]), delete this[i]);
        t.size > 0 && (this._$Ep = t);
    }
    createRenderRoot() {
        const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
        return (0, _cssTagJs.adoptStyles)(t, this.constructor.elementStyles), t;
    }
    connectedCallback() {
        this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((t)=>t.hostConnected?.());
    }
    enableUpdating(t) {}
    disconnectedCallback() {
        this._$EO?.forEach((t)=>t.hostDisconnected?.());
    }
    attributeChangedCallback(t, s, i) {
        this._$AK(t, i);
    }
    _$ET(t, s) {
        const i = this.constructor.elementProperties.get(t), e = this.constructor._$Eu(t, i);
        if (void 0 !== e && !0 === i.reflect) {
            const h = (void 0 !== i.converter?.toAttribute ? i.converter : u).toAttribute(s, i.type);
            this._$Em = t, null == h ? this.removeAttribute(e) : this.setAttribute(e, h), this._$Em = null;
        }
    }
    _$AK(t, s) {
        const i = this.constructor, e = i._$Eh.get(t);
        if (void 0 !== e && this._$Em !== e) {
            const t = i.getPropertyOptions(e), h = "function" == typeof t.converter ? {
                fromAttribute: t.converter
            } : void 0 !== t.converter?.fromAttribute ? t.converter : u;
            this._$Em = e;
            const r = h.fromAttribute(s, t.type);
            this[e] = r ?? this._$Ej?.get(e) ?? r, this._$Em = null;
        }
    }
    requestUpdate(t, s, i, e = !1, h) {
        if (void 0 !== t) {
            const r = this.constructor;
            if (!1 === e && (h = this[t]), i ??= r.getPropertyOptions(t), !((i.hasChanged ?? f)(h, s) || i.useDefault && i.reflect && h === this._$Ej?.get(t) && !this.hasAttribute(r._$Eu(t, i)))) return;
            this.C(t, s, i);
        }
        !1 === this.isUpdatePending && (this._$ES = this._$EP());
    }
    C(t, s, { useDefault: i, reflect: e, wrapped: h }, r) {
        i && !(this._$Ej ??= new Map).has(t) && (this._$Ej.set(t, r ?? s ?? this[t]), !0 !== h || void 0 !== r) || (this._$AL.has(t) || (this.hasUpdated || i || (s = void 0), this._$AL.set(t, s)), !0 === e && this._$Em !== t && (this._$Eq ??= new Set).add(t));
    }
    async _$EP() {
        this.isUpdatePending = !0;
        try {
            await this._$ES;
        } catch (t) {
            Promise.reject(t);
        }
        const t = this.scheduleUpdate();
        return null != t && await t, !this.isUpdatePending;
    }
    scheduleUpdate() {
        return this.performUpdate();
    }
    performUpdate() {
        if (!this.isUpdatePending) return;
        if (!this.hasUpdated) {
            if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
                for (const [t, s] of this._$Ep)this[t] = s;
                this._$Ep = void 0;
            }
            const t = this.constructor.elementProperties;
            if (t.size > 0) for (const [s, i] of t){
                const { wrapped: t } = i, e = this[s];
                !0 !== t || this._$AL.has(s) || void 0 === e || this.C(s, void 0, i, e);
            }
        }
        let t = !1;
        const s = this._$AL;
        try {
            t = this.shouldUpdate(s), t ? (this.willUpdate(s), this._$EO?.forEach((t)=>t.hostUpdate?.()), this.update(s)) : this._$EM();
        } catch (s) {
            throw t = !1, this._$EM(), s;
        }
        t && this._$AE(s);
    }
    willUpdate(t) {}
    _$AE(t) {
        this._$EO?.forEach((t)=>t.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
    }
    _$EM() {
        this._$AL = new Map, this.isUpdatePending = !1;
    }
    get updateComplete() {
        return this.getUpdateComplete();
    }
    getUpdateComplete() {
        return this._$ES;
    }
    shouldUpdate(t) {
        return !0;
    }
    update(t) {
        this._$Eq &&= this._$Eq.forEach((t)=>this._$ET(t, this[t])), this._$EM();
    }
    updated(t) {}
    firstUpdated(t) {}
}
y.elementStyles = [], y.shadowRootOptions = {
    mode: "open"
}, y[d("elementProperties")] = new Map, y[d("finalized")] = new Map, p?.({
    ReactiveElement: y
}), (a.reactiveElementVersions ??= []).push("2.1.2");

},{"./css-tag.js":"8ZIf7","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"8ZIf7":[function(require,module,exports,__globalThis) {
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */ var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "CSSResult", ()=>n);
parcelHelpers.export(exports, "adoptStyles", ()=>S);
parcelHelpers.export(exports, "css", ()=>i);
parcelHelpers.export(exports, "getCompatibleStyle", ()=>c);
parcelHelpers.export(exports, "supportsAdoptingStyleSheets", ()=>e);
parcelHelpers.export(exports, "unsafeCSS", ()=>r);
const t = globalThis, e = t.ShadowRoot && (void 0 === t.ShadyCSS || t.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, s = Symbol(), o = new WeakMap;
class n {
    constructor(t, e, o){
        if (this._$cssResult$ = !0, o !== s) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
        this.cssText = t, this.t = e;
    }
    get styleSheet() {
        let t = this.o;
        const s = this.t;
        if (e && void 0 === t) {
            const e = void 0 !== s && 1 === s.length;
            e && (t = o.get(s)), void 0 === t && ((this.o = t = new CSSStyleSheet).replaceSync(this.cssText), e && o.set(s, t));
        }
        return t;
    }
    toString() {
        return this.cssText;
    }
}
const r = (t)=>new n("string" == typeof t ? t : t + "", void 0, s), i = (t, ...e)=>{
    const o = 1 === t.length ? t[0] : e.reduce((e, s, o)=>e + ((t)=>{
            if (!0 === t._$cssResult$) return t.cssText;
            if ("number" == typeof t) return t;
            throw Error("Value passed to 'css' function must be a 'css' function result: " + t + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
        })(s) + t[o + 1], t[0]);
    return new n(o, t, s);
}, S = (s, o)=>{
    if (e) s.adoptedStyleSheets = o.map((t)=>t instanceof CSSStyleSheet ? t : t.styleSheet);
    else for (const e of o){
        const o = document.createElement("style"), n = t.litNonce;
        void 0 !== n && o.setAttribute("nonce", n), o.textContent = e.cssText, s.appendChild(o);
    }
}, c = e ? (t)=>t : (t)=>t instanceof CSSStyleSheet ? ((t)=>{
        let e = "";
        for (const s of t.cssRules)e += s.cssText;
        return r(e);
    })(t) : t;

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"jnFvT":[function(require,module,exports,__globalThis) {
exports.interopDefault = function(a) {
    return a && a.__esModule ? a : {
        default: a
    };
};
exports.defineInteropFlag = function(a) {
    Object.defineProperty(a, '__esModule', {
        value: true
    });
};
exports.exportAll = function(source, dest) {
    Object.keys(source).forEach(function(key) {
        if (key === 'default' || key === '__esModule' || Object.prototype.hasOwnProperty.call(dest, key)) return;
        Object.defineProperty(dest, key, {
            enumerable: true,
            get: function() {
                return source[key];
            }
        });
    });
    return dest;
};
exports.export = function(dest, destName, get) {
    Object.defineProperty(dest, destName, {
        enumerable: true,
        get: get
    });
};

},{}],"l15as":[function(require,module,exports,__globalThis) {
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */ var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "_$LH", ()=>j);
parcelHelpers.export(exports, "html", ()=>b);
parcelHelpers.export(exports, "mathml", ()=>T);
parcelHelpers.export(exports, "noChange", ()=>E);
parcelHelpers.export(exports, "nothing", ()=>A);
parcelHelpers.export(exports, "render", ()=>D);
parcelHelpers.export(exports, "svg", ()=>w);
const t = globalThis, i = (t)=>t, s = t.trustedTypes, e = s ? s.createPolicy("lit-html", {
    createHTML: (t)=>t
}) : void 0, h = "$lit$", o = `lit$${Math.random().toFixed(9).slice(2)}$`, n = "?" + o, r = `<${n}>`, l = document, c = ()=>l.createComment(""), a = (t)=>null === t || "object" != typeof t && "function" != typeof t, u = Array.isArray, d = (t)=>u(t) || "function" == typeof t?.[Symbol.iterator], f = "[ \t\n\f\r]", v = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, _ = /-->/g, m = />/g, p = RegExp(`>|${f}(?:([^\\s"'>=/]+)(${f}*=${f}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), g = /'/g, $ = /"/g, y = /^(?:script|style|textarea|title)$/i, x = (t)=>(i, ...s)=>({
            _$litType$: t,
            strings: i,
            values: s
        }), b = x(1), w = x(2), T = x(3), E = Symbol.for("lit-noChange"), A = Symbol.for("lit-nothing"), C = new WeakMap, P = l.createTreeWalker(l, 129);
function V(t, i) {
    if (!u(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
    return void 0 !== e ? e.createHTML(i) : i;
}
const N = (t, i)=>{
    const s = t.length - 1, e = [];
    let n, l = 2 === i ? "<svg>" : 3 === i ? "<math>" : "", c = v;
    for(let i = 0; i < s; i++){
        const s = t[i];
        let a, u, d = -1, f = 0;
        for(; f < s.length && (c.lastIndex = f, u = c.exec(s), null !== u);)f = c.lastIndex, c === v ? "!--" === u[1] ? c = _ : void 0 !== u[1] ? c = m : void 0 !== u[2] ? (y.test(u[2]) && (n = RegExp("</" + u[2], "g")), c = p) : void 0 !== u[3] && (c = p) : c === p ? ">" === u[0] ? (c = n ?? v, d = -1) : void 0 === u[1] ? d = -2 : (d = c.lastIndex - u[2].length, a = u[1], c = void 0 === u[3] ? p : '"' === u[3] ? $ : g) : c === $ || c === g ? c = p : c === _ || c === m ? c = v : (c = p, n = void 0);
        const x = c === p && t[i + 1].startsWith("/>") ? " " : "";
        l += c === v ? s + r : d >= 0 ? (e.push(a), s.slice(0, d) + h + s.slice(d) + o + x) : s + o + (-2 === d ? i : x);
    }
    return [
        V(t, l + (t[s] || "<?>") + (2 === i ? "</svg>" : 3 === i ? "</math>" : "")),
        e
    ];
};
class S {
    constructor({ strings: t, _$litType$: i }, e){
        let r;
        this.parts = [];
        let l = 0, a = 0;
        const u = t.length - 1, d = this.parts, [f, v] = N(t, i);
        if (this.el = S.createElement(f, e), P.currentNode = this.el.content, 2 === i || 3 === i) {
            const t = this.el.content.firstChild;
            t.replaceWith(...t.childNodes);
        }
        for(; null !== (r = P.nextNode()) && d.length < u;){
            if (1 === r.nodeType) {
                if (r.hasAttributes()) for (const t of r.getAttributeNames())if (t.endsWith(h)) {
                    const i = v[a++], s = r.getAttribute(t).split(o), e = /([.?@])?(.*)/.exec(i);
                    d.push({
                        type: 1,
                        index: l,
                        name: e[2],
                        strings: s,
                        ctor: "." === e[1] ? I : "?" === e[1] ? L : "@" === e[1] ? z : H
                    }), r.removeAttribute(t);
                } else t.startsWith(o) && (d.push({
                    type: 6,
                    index: l
                }), r.removeAttribute(t));
                if (y.test(r.tagName)) {
                    const t = r.textContent.split(o), i = t.length - 1;
                    if (i > 0) {
                        r.textContent = s ? s.emptyScript : "";
                        for(let s = 0; s < i; s++)r.append(t[s], c()), P.nextNode(), d.push({
                            type: 2,
                            index: ++l
                        });
                        r.append(t[i], c());
                    }
                }
            } else if (8 === r.nodeType) {
                if (r.data === n) d.push({
                    type: 2,
                    index: l
                });
                else {
                    let t = -1;
                    for(; -1 !== (t = r.data.indexOf(o, t + 1));)d.push({
                        type: 7,
                        index: l
                    }), t += o.length - 1;
                }
            }
            l++;
        }
    }
    static createElement(t, i) {
        const s = l.createElement("template");
        return s.innerHTML = t, s;
    }
}
function M(t, i, s = t, e) {
    if (i === E) return i;
    let h = void 0 !== e ? s._$Co?.[e] : s._$Cl;
    const o = a(i) ? void 0 : i._$litDirective$;
    return h?.constructor !== o && (h?._$AO?.(!1), void 0 === o ? h = void 0 : (h = new o(t), h._$AT(t, s, e)), void 0 !== e ? (s._$Co ??= [])[e] = h : s._$Cl = h), void 0 !== h && (i = M(t, h._$AS(t, i.values), h, e)), i;
}
class R {
    constructor(t, i){
        this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = i;
    }
    get parentNode() {
        return this._$AM.parentNode;
    }
    get _$AU() {
        return this._$AM._$AU;
    }
    u(t) {
        const { el: { content: i }, parts: s } = this._$AD, e = (t?.creationScope ?? l).importNode(i, !0);
        P.currentNode = e;
        let h = P.nextNode(), o = 0, n = 0, r = s[0];
        for(; void 0 !== r;){
            if (o === r.index) {
                let i;
                2 === r.type ? i = new k(h, h.nextSibling, this, t) : 1 === r.type ? i = new r.ctor(h, r.name, r.strings, this, t) : 6 === r.type && (i = new Z(h, this, t)), this._$AV.push(i), r = s[++n];
            }
            o !== r?.index && (h = P.nextNode(), o++);
        }
        return P.currentNode = l, e;
    }
    p(t) {
        let i = 0;
        for (const s of this._$AV)void 0 !== s && (void 0 !== s.strings ? (s._$AI(t, s, i), i += s.strings.length - 2) : s._$AI(t[i])), i++;
    }
}
class k {
    get _$AU() {
        return this._$AM?._$AU ?? this._$Cv;
    }
    constructor(t, i, s, e){
        this.type = 2, this._$AH = A, this._$AN = void 0, this._$AA = t, this._$AB = i, this._$AM = s, this.options = e, this._$Cv = e?.isConnected ?? !0;
    }
    get parentNode() {
        let t = this._$AA.parentNode;
        const i = this._$AM;
        return void 0 !== i && 11 === t?.nodeType && (t = i.parentNode), t;
    }
    get startNode() {
        return this._$AA;
    }
    get endNode() {
        return this._$AB;
    }
    _$AI(t, i = this) {
        t = M(this, t, i), a(t) ? t === A || null == t || "" === t ? (this._$AH !== A && this._$AR(), this._$AH = A) : t !== this._$AH && t !== E && this._(t) : void 0 !== t._$litType$ ? this.$(t) : void 0 !== t.nodeType ? this.T(t) : d(t) ? this.k(t) : this._(t);
    }
    O(t) {
        return this._$AA.parentNode.insertBefore(t, this._$AB);
    }
    T(t) {
        this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
    }
    _(t) {
        this._$AH !== A && a(this._$AH) ? this._$AA.nextSibling.data = t : this.T(l.createTextNode(t)), this._$AH = t;
    }
    $(t) {
        const { values: i, _$litType$: s } = t, e = "number" == typeof s ? this._$AC(t) : (void 0 === s.el && (s.el = S.createElement(V(s.h, s.h[0]), this.options)), s);
        if (this._$AH?._$AD === e) this._$AH.p(i);
        else {
            const t = new R(e, this), s = t.u(this.options);
            t.p(i), this.T(s), this._$AH = t;
        }
    }
    _$AC(t) {
        let i = C.get(t.strings);
        return void 0 === i && C.set(t.strings, i = new S(t)), i;
    }
    k(t) {
        u(this._$AH) || (this._$AH = [], this._$AR());
        const i = this._$AH;
        let s, e = 0;
        for (const h of t)e === i.length ? i.push(s = new k(this.O(c()), this.O(c()), this, this.options)) : s = i[e], s._$AI(h), e++;
        e < i.length && (this._$AR(s && s._$AB.nextSibling, e), i.length = e);
    }
    _$AR(t = this._$AA.nextSibling, s) {
        for(this._$AP?.(!1, !0, s); t !== this._$AB;){
            const s = i(t).nextSibling;
            i(t).remove(), t = s;
        }
    }
    setConnected(t) {
        void 0 === this._$AM && (this._$Cv = t, this._$AP?.(t));
    }
}
class H {
    get tagName() {
        return this.element.tagName;
    }
    get _$AU() {
        return this._$AM._$AU;
    }
    constructor(t, i, s, e, h){
        this.type = 1, this._$AH = A, this._$AN = void 0, this.element = t, this.name = i, this._$AM = e, this.options = h, s.length > 2 || "" !== s[0] || "" !== s[1] ? (this._$AH = Array(s.length - 1).fill(new String), this.strings = s) : this._$AH = A;
    }
    _$AI(t, i = this, s, e) {
        const h = this.strings;
        let o = !1;
        if (void 0 === h) t = M(this, t, i, 0), o = !a(t) || t !== this._$AH && t !== E, o && (this._$AH = t);
        else {
            const e = t;
            let n, r;
            for(t = h[0], n = 0; n < h.length - 1; n++)r = M(this, e[s + n], i, n), r === E && (r = this._$AH[n]), o ||= !a(r) || r !== this._$AH[n], r === A ? t = A : t !== A && (t += (r ?? "") + h[n + 1]), this._$AH[n] = r;
        }
        o && !e && this.j(t);
    }
    j(t) {
        t === A ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
    }
}
class I extends H {
    constructor(){
        super(...arguments), this.type = 3;
    }
    j(t) {
        this.element[this.name] = t === A ? void 0 : t;
    }
}
class L extends H {
    constructor(){
        super(...arguments), this.type = 4;
    }
    j(t) {
        this.element.toggleAttribute(this.name, !!t && t !== A);
    }
}
class z extends H {
    constructor(t, i, s, e, h){
        super(t, i, s, e, h), this.type = 5;
    }
    _$AI(t, i = this) {
        if ((t = M(this, t, i, 0) ?? A) === E) return;
        const s = this._$AH, e = t === A && s !== A || t.capture !== s.capture || t.once !== s.once || t.passive !== s.passive, h = t !== A && (s === A || e);
        e && this.element.removeEventListener(this.name, this, s), h && this.element.addEventListener(this.name, this, t), this._$AH = t;
    }
    handleEvent(t) {
        "function" == typeof this._$AH ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
    }
}
class Z {
    constructor(t, i, s){
        this.element = t, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = s;
    }
    get _$AU() {
        return this._$AM._$AU;
    }
    _$AI(t) {
        M(this, t);
    }
}
const j = {
    M: h,
    P: o,
    A: n,
    C: 1,
    L: N,
    R,
    D: d,
    V: M,
    I: k,
    H,
    N: L,
    U: z,
    B: I,
    F: Z
}, B = t.litHtmlPolyfillSupport;
B?.(S, k), (t.litHtmlVersions ??= []).push("3.3.3");
const D = (t, i, s)=>{
    const e = s?.renderBefore ?? i;
    let h = e._$litPart$;
    if (void 0 === h) {
        const t = s?.renderBefore ?? null;
        e._$litPart$ = h = new k(i.insertBefore(c(), t), t, void 0, s ?? {});
    }
    return h._$AI(t), h;
};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"aJ236":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "LitElement", ()=>i);
parcelHelpers.export(exports, "_$LE", ()=>n);
var _reactiveElement = require("@lit/reactive-element");
parcelHelpers.exportAll(_reactiveElement, exports);
var _litHtml = require("lit-html");
parcelHelpers.exportAll(_litHtml, exports);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */ const s = globalThis;
class i extends (0, _reactiveElement.ReactiveElement) {
    constructor(){
        super(...arguments), this.renderOptions = {
            host: this
        }, this._$Do = void 0;
    }
    createRenderRoot() {
        const t = super.createRenderRoot();
        return this.renderOptions.renderBefore ??= t.firstChild, t;
    }
    update(t) {
        const r = this.render();
        this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = (0, _litHtml.render)(r, this.renderRoot, this.renderOptions);
    }
    connectedCallback() {
        super.connectedCallback(), this._$Do?.setConnected(!0);
    }
    disconnectedCallback() {
        super.disconnectedCallback(), this._$Do?.setConnected(!1);
    }
    render() {
        return 0, _litHtml.noChange;
    }
}
i._$litElement$ = !0, i["finalized"] = !0, s.litElementHydrateSupport?.({
    LitElement: i
});
const o = s.litElementPolyfillSupport;
o?.({
    LitElement: i
});
const n = {
    _$AK: (t, e, r)=>{
        t._$AK(e, r);
    },
    _$AL: (t)=>t._$AL
};
(s.litElementVersions ??= []).push("4.2.2");

},{"@lit/reactive-element":"c9cs8","lit-html":"l15as","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"4BoSu":[function(require,module,exports,__globalThis) {
/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */ var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "isServer", ()=>o);
const o = !1;

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"9M9yP":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "HomePage", ()=>HomePage);
var _lit = require("lit");
var _playersJs = require("./services/players.js");
var _generateMatchJs = require("./utils/generate-match.js");
class HomePage extends (0, _lit.LitElement) {
    static properties = {
        courts: {
            type: Number
        },
        matches: {
            state: true
        },
        players: {
            state: true
        },
        newPlayerName: {
            state: true
        },
        newPlayerLevel: {
            type: Number
        },
        editingPlayerId: {
            state: true
        },
        editPlayerName: {
            state: true
        },
        editPlayerLevel: {
            type: Number
        },
        playerToDelete: {
            state: true
        }
    };
    constructor(){
        super();
        this.courts = 1;
        this.matches = [];
        this.players = (0, _playersJs.getPlayers)();
        this.newPlayerName = "";
        this.newPlayerLevel = 5;
        this.editingPlayerId = null;
        this.editPlayerName = "";
        this.editPlayerLevel = 5;
        this.playerToDelete = null;
    }
    createRenderRoot() {
        return this;
    }
    capitalize(str) {
        return str.toLowerCase().trim().split(" ").map((word)=>word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
    }
    addPlayer() {
        if (!this.newPlayerName.trim()) return;
        const newPlayer = {
            id: Date.now().toString(36) + Math.random().toString(36).slice(2),
            name: this.capitalize(this.newPlayerName),
            level: Math.max(1, Math.min(9, this.newPlayerLevel)),
            selected: true
        };
        this.players = [
            ...this.players,
            newPlayer
        ];
        (0, _playersJs.savePlayers)(this.players);
        this.newPlayerName = "";
        this.newPlayerLevel = 5;
    }
    togglePlayer(id) {
        this.players = this.players.map((player)=>player.id === id ? {
                ...player,
                selected: !player.selected
            } : player);
        (0, _playersJs.savePlayers)(this.players);
    }
    openEditModal(player) {
        this.editingPlayerId = player.id;
        this.editPlayerName = player.name;
        this.editPlayerLevel = player.level;
        this.querySelector("#edit-dialog").showModal();
    }
    closeEditModal() {
        this.editingPlayerId = null;
        this.querySelector("#edit-dialog").close();
    }
    saveEditedPlayer() {
        if (!this.editPlayerName.trim()) return;
        this.players = this.players.map((player)=>player.id === this.editingPlayerId ? {
                ...player,
                name: this.capitalize(this.editPlayerName),
                level: Math.max(1, Math.min(9, this.editPlayerLevel))
            } : player);
        (0, _playersJs.savePlayers)(this.players);
        this.closeEditModal();
    }
    confirmDeletePlayer(player) {
        this.playerToDelete = player;
        this.querySelector("#delete-dialog").showModal();
    }
    closeDeleteModal() {
        this.playerToDelete = null;
        this.querySelector("#delete-dialog").close();
    }
    executeDeletePlayer() {
        if (!this.playerToDelete) return;
        this.players = this.players.filter((p)=>p.id !== this.playerToDelete.id);
        (0, _playersJs.savePlayers)(this.players);
        if (this.editingPlayerId === this.playerToDelete.id) this.closeEditModal();
        this.closeDeleteModal();
    }
    generate() {
        const activePlayers = this.players.filter((player)=>player.selected);
        const newRound = (0, _generateMatchJs.generateNextRound)(activePlayers, this.courts, this.matches);
        if (newRound && newRound.length > 0) this.matches = [
            ...this.matches,
            newRound
        ];
        else alert("No hay suficientes jugadores seleccionados para llenar las canchas.");
    }
    clearMatches() {
        this.matches = [];
    }
    updateScore(roundIndex, matchIndex, team, value) {
        const updatedMatches = [
            ...this.matches
        ];
        updatedMatches[roundIndex][matchIndex][`score${team}`] = value;
        this.matches = updatedMatches;
    }
    toggleMatch(roundIndex, matchIndex) {
        const updatedMatches = [
            ...this.matches
        ];
        updatedMatches[roundIndex][matchIndex].completed = !updatedMatches[roundIndex][matchIndex].completed;
        this.matches = updatedMatches;
    }
    getLeaderboard() {
        const stats = {};
        this.players.forEach((p)=>{
            stats[p.id] = {
                name: p.name,
                wins: 0
            };
        });
        this.matches.forEach((round)=>{
            round.forEach((match)=>{
                const scoreA = Number(match.scoreA) || 0;
                const scoreB = Number(match.scoreB) || 0;
                if (scoreA > scoreB) match.teamA.forEach((p)=>{
                    if (stats[p.id]) stats[p.id].wins++;
                });
                else if (scoreB > scoreA) match.teamB.forEach((p)=>{
                    if (stats[p.id]) stats[p.id].wins++;
                });
            });
        });
        return Object.values(stats).sort((a, b)=>b.wins - a.wins);
    }
    openResultsModal() {
        this.requestUpdate();
        this.querySelector("#results-dialog").showModal();
    }
    closeResultsModal() {
        this.querySelector("#results-dialog").close();
    }
    render() {
        const activeCount = this.players.filter((p)=>p.selected).length;
        const leaderboard = this.getLeaderboard();
        return (0, _lit.html)`
      <div class="container py-4 max-w-md mx-auto">
        <!-- Modal de Edición Nativo -->
        <dialog
          id="edit-dialog"
          class="p-4 rounded border-0 shadow"
          style="max-width: 90vw; width: 350px;">
          <h3
            class="h5 mb-3 font-weight-bold"
            title="Modificar datos del jugador">
            Editar Jugador
          </h3>
          <div class="mb-3">
            <label class="form-label small fw-bold">Nombre</label>
            <input
              type="text"
              class="form-control"
              title="Nuevo nombre del jugador"
              .value=${this.editPlayerName}
              @input=${(e)=>this.editPlayerName = e.target.value} />
          </div>
          <div class="mb-4">
            <label class="form-label small fw-bold">Categoría</label>
            <input
              type="number"
              class="form-control"
              min="1"
              max="9"
              title="Nueva categoría (1 a 9)"
              .value=${this.editPlayerLevel}
              @input=${(e)=>this.editPlayerLevel = Number(e.target.value)} />
          </div>
          <div class="d-flex justify-content-between align-items-center">
            <button
              class="btn btn-outline-danger"
              title="Eliminar este jugador"
              @click=${()=>{
            const currentPlayer = this.players.find((p)=>p.id === this.editingPlayerId);
            if (currentPlayer) this.confirmDeletePlayer(currentPlayer);
        }}>
              <i class="bi bi-trash"></i>
            </button>
            <div class="d-flex gap-2">
              <button
                class="btn btn-light"
                @click=${this.closeEditModal}
                title="Cancelar edición">
                Cancelar
              </button>
              <button
                class="btn btn-primary"
                @click=${this.saveEditedPlayer}
                title="Guardar cambios">
                Guardar
              </button>
            </div>
          </div>
        </dialog>

        <!-- Modal de Confirmación de Borrado Nativo -->
        <dialog
          id="delete-dialog"
          class="p-4 rounded border-0 shadow"
          style="max-width: 90vw; width: 350px;">
          <h3 class="h5 mb-3 font-weight-bold text-danger">
            Confirmar borrado
          </h3>
          <p class="mb-4">
            ¿Eliminar a <strong>${this.playerToDelete?.name}</strong> de la
            lista?
          </p>
          <div class="d-flex justify-content-end gap-2">
            <button
              class="btn btn-light"
              @click=${this.closeDeleteModal}
              title="Cancelar borrado">
              No, cancelar
            </button>
            <button
              class="btn btn-danger"
              @click=${this.executeDeletePlayer}
              title="Confirmar borrado">
              Sí, borrar
            </button>
          </div>
        </dialog>

        <!-- Modal de Resultados -->
        <dialog
          id="results-dialog"
          class="p-4 rounded border-0 shadow"
          style="max-width: 90vw; width: 350px;">
          <h3 class="h5 mb-3 font-weight-bold text-center">
            Resultados Individuales
          </h3>
          <div
            class="d-flex flex-column gap-2 mb-4 overflow-auto"
            style="max-height: 300px;">
            ${leaderboard.map((player, index)=>(0, _lit.html)`
                <div
                  class="d-flex justify-content-between align-items-center p-2 rounded border bg-light">
                  <span class="font-weight-bold"
                    >${index + 1}. ${player.name}</span
                  >
             

                  <span
                    class="badge bg-warning bg-opacity-25 text-warning-emphasis border border-warning fs-9">
                    ${player.wins} <i class="bi bi-trophy-fill me-1"></i>
                  </span>
                </div>
              `)}
          </div>
          <div class="d-flex justify-content-end">
            <button
              class="btn btn-primary"
              @click=${this.closeResultsModal}>
              Cerrar
            </button>
          </div>
        </dialog>

        <!-- Sección de Jugadores -->
        <div class="mb-4">
          <div
            class="d-flex justify-content-between align-items-center pb-2 mb-3 border-bottom">
            <h2
              class="h4 m-0 font-weight-bold"
              title="Administra los jugadores disponibles">
              Jugadores
            </h2>
            <span
              class="badge bg-primary fs-6"
              title="Jugadores activos para la generación">
              <i class="bi bi-people-fill me-1"></i>
              ${activeCount}/${this.players.length} activos
            </span>
          </div>

          <div class="input-group mb-3">
            <input
              type="text"
              class="form-control"
              placeholder="Nombre"
              title="Nombre del jugador"
              .value=${this.newPlayerName}
              @input=${(e)=>this.newPlayerName = e.target.value} />
            <input
              type="number"
              class="form-control text-center"
              style="max-width: 80px;"
              min="1"
              max="9"
              title="Categoría: 1 (Profesional) a 9 (Inicial)"
              .value=${this.newPlayerLevel}
              @input=${(e)=>this.newPlayerLevel = Number(e.target.value)} />
            <button
              class="btn btn-primary font-weight-bold"
              type="button"
              title="Añadir jugador a la lista"
              @click=${this.addPlayer}>
              Añadir
            </button>
          </div>

          <div
            class="d-flex flex-column gap-2 overflow-auto"
            style="max-height: 200px;">
            ${this.players.map((player)=>(0, _lit.html)`
                <label
                  class="list-group-item d-flex justify-content-between align-items-center p-2 rounded border bg-light">
                  <div class="d-flex align-items-center gap-2">
                    <input
                      type="checkbox"
                      class="form-check-input m-0"
                      title="Incluir en el armado de partidos"
                      .checked=${player.selected}
                      @change=${()=>this.togglePlayer(player.id)} />
                    <span class="ms-2 font-weight-medium">
                      <i class="bi bi-person-fill text-secondary me-1"></i
                      >${player.name}
                    </span>
                  </div>
                  <div class="d-flex align-items-center gap-1">
                    <span
                      class="badge bg-secondary rounded-pill me-1"
                      title="Categoría del jugador">
                      <i class="bi bi-tag-fill me-1"></i>Cat. ${player.level}
                    </span>
                    <button
                      class="btn btn-sm btn-outline-secondary border-0 py-0 px-1"
                      title="Editar jugador"
                      @click=${(e)=>{
                e.preventDefault();
                this.openEditModal(player);
            }}>
                      <i class="bi bi-pencil-square"></i>
                    </button>
                    <button
                      class="btn btn-sm btn-outline-danger border-0 py-0 px-1"
                      title="Borrar jugador"
                      @click=${(e)=>{
                e.preventDefault();
                this.confirmDeletePlayer(player);
            }}>
                      <i class="bi bi-trash"></i>
                    </button>
                  </div>
                </label>
              `)}
          </div>
        </div>

        <!-- Sección de Configuración -->
        <div class="mb-4">
          <h2
            class="h4 pb-2 mb-3 border-bottom font-weight-bold"
            title="Opciones para generar los partidos">
            Canchas
          </h2>
          <div class="row g-2 align-items-center">
            <div class="col-auto">
              <label class="col-form-label fs-5">Cantidad 🟩:</label>
            </div>
            <div class="col-auto">
              <input
                type="number"
                class="form-control text-center fs-5"
                style="width: 80px;"
                min="1"
                title="Cantidad de canchas disponibles"
                .value=${this.courts}
                @input=${(e)=>this.courts = Number(e.target.value)} />
            </div>
            <div class="col d-flex gap-2">
              <button
                class="btn btn-success w-100 fw-bold fs-5"
                title="Generar distribución de partidos"
                @click=${this.generate}>
                Generar
              </button>
              <button
                class="btn btn-outline-danger w-100 fw-bold fs-5"
                title="Borrar todos los partidos y reiniciar"
                @click=${this.clearMatches}>
                Limpiar
              </button>
            </div>
          </div>
        </div>

        <!-- Vista de Partidos -->
        ${this.matches.length > 0 ? (0, _lit.html)`
              <div class="mt-4">
                <h2 class="h4 pb-2 mb-3 border-bottom font-weight-bold">
                  Partidos
                </h2>

                ${this.matches.map((round, roundIndex)=>(0, _lit.html)`
                    <div class="mb-4">
                      <h3 class="h6 text-uppercase text-muted fw-bold mb-3">
                        Ronda ${roundIndex + 1}
                      </h3>

                      ${round.map((match, matchIndex)=>(0, _lit.html)`
                          <div
                            class="card mb-3 shadow-sm ${match.completed ? "opacity-75 bg-light" : ""}">
                            <div
                              class="card-header d-flex justify-content-between align-items-center py-2 bg-white">
                              <span
                                class="fw-bold text-primary"
                                title="Cancha asignada">
                                Cancha ${match.court}
                              </span>
                              <div class="form-check m-0">
                                <input
                                  type="checkbox"
                                  class="form-check-input"
                                  id="completed-${roundIndex}-${matchIndex}"
                                  .checked=${match.completed}
                                  @change=${()=>this.toggleMatch(roundIndex, matchIndex)} />
                                <label
                                  class="form-check-label small fw-bold ms-1"
                                  for="completed-${roundIndex}-${matchIndex}"
                                  title="Marcar como completado">
                                  Finalizado
                                </label>
                              </div>
                            </div>

                            <div class="card-body p-3">
                              <div
                                class="row g-2 align-items-center text-center">
                                <!-- Equipo A -->
                                <div
                                  class="col bg-primary bg-opacity-10 p-2 rounded d-flex flex-column justify-content-center"
                                  title="Categoría combinada: ${match.strengthA}">
                                  <span class="fw-bold text-truncate"
                                    ><i class="bi bi-person-fill me-1"></i
                                    >${match.teamA[0].name}</span
                                  >
                                  <span class="fw-bold text-truncate"
                                    ><i class="bi bi-person-fill me-1"></i
                                    >${match.teamA[1].name}</span
                                  >
                                </div>

                                <!-- Resultados -->
                                <div
                                  class="col-auto d-flex flex-column align-items-center px-1">
                                  <input
                                    type="number"
                                    class="form-control text-center fw-bold px-1 bg-primary bg-opacity-10 border-primary text-primary"
                                    style="width: 45px; height: 38px;"
                                    placeholder="-"
                                    title="Puntaje Equipo 1"
                                    .value=${match.scoreA}
                                    @input=${(e)=>this.updateScore(roundIndex, matchIndex, "A", e.target.value)}
                                    ?disabled=${match.completed} />
                                  <span
                                    class="badge text-muted my-1"
                                    style="font-size: 0.65rem;"
                                    >VS</span
                                  >
                                  <input
                                    type="number"
                                    class="form-control text-center fw-bold px-1 bg-danger bg-opacity-10 border-danger text-danger"
                                    style="width: 45px; height: 38px;"
                                    placeholder="-"
                                    title="Puntaje Equipo 2"
                                    .value=${match.scoreB}
                                    @input=${(e)=>this.updateScore(roundIndex, matchIndex, "B", e.target.value)}
                                    ?disabled=${match.completed} />
                                </div>

                                <!-- Equipo B -->
                                <div
                                  class="col bg-danger bg-opacity-10 p-2 rounded d-flex flex-column justify-content-center"
                                  title="Categoría combinada: ${match.strengthB}">
                                  <span class="fw-bold text-truncate"
                                    ><i class="bi bi-person-fill me-1"></i
                                    >${match.teamB[0].name}</span
                                  >
                                  <span class="fw-bold text-truncate"
                                    ><i class="bi bi-person-fill me-1"></i
                                    >${match.teamB[1].name}</span
                                  >
                                </div>
                              </div>
                            </div>
                          </div>
                        `)}
                    </div>
                  `)}

                <!-- Botón Ver Resultados al final -->
                <div class="mt-4 text-center pb-4">
                  <button
                    class="btn btn-info fw-bold w-100 fs-5 text-white"
                    @click=${this.openResultsModal}>
                    Ver resultados
                  </button>
                </div>
              </div>
            ` : ""}
      </div>
    `;
    }
}
customElements.define("home-page", HomePage);

},{"lit":"hh14x","./services/players.js":"7Ur4E","./utils/generate-match.js":"7scWc","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"7Ur4E":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "getPlayers", ()=>getPlayers);
parcelHelpers.export(exports, "savePlayers", ()=>savePlayers);
const KEY = "players";
function getPlayers() {
    const players = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return players.map((p)=>({
            ...p,
            level: Math.max(1, Math.min(9, Number(p.level) || 9))
        }));
}
function savePlayers(players) {
    localStorage.setItem(KEY, JSON.stringify(players));
}

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"7scWc":[function(require,module,exports,__globalThis) {
// --- NEW ALGORITHM ---
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "generateNextRound", ()=>generateNextRound);
// --- OLD ALGORITHM BACKUP ---
parcelHelpers.export(exports, "generateNextRoundBackup", ()=>generateNextRoundBackup);
function generateNextRound(players, courts, pastMatches = []) {
    // Calculate how many courts we can actually fill
    const actualCourts = Math.min(courts, Math.floor(players.length / 4));
    if (actualCourts === 0) return [];
    // Build a stats profile for every active player based on past rounds
    const stats = getPlayerStats(players, pastMatches);
    let bestRound = null;
    let lowestPenalty = Infinity;
    // Generate 500 combinations to find the most balanced one
    for(let i = 0; i < 500; i++){
        const { matches, leftOut } = createRandomRoundV2(players, actualCourts, stats);
        const penalty = calculatePenaltyV2(matches, leftOut, stats);
        if (penalty < lowestPenalty) {
            lowestPenalty = penalty;
            bestRound = matches;
        }
    }
    return bestRound;
}
function getPlayerStats(players, pastMatches) {
    const stats = {};
    // Initialize stats
    players.forEach((p)=>{
        stats[p.id] = {
            played: 0,
            rested: 0,
            consecutiveRests: 0,
            partners: {},
            opponents: {}
        };
    });
    // Populate from history
    pastMatches.forEach((round)=>{
        const playedThisRound = new Set();
        round.forEach((match)=>{
            const teamA = match.teamA.map((p)=>p.id);
            const teamB = match.teamB.map((p)=>p.id);
            teamA.forEach((id)=>playedThisRound.add(id));
            teamB.forEach((id)=>playedThisRound.add(id));
            // Track partners
            if (stats[teamA[0]] && stats[teamA[1]]) {
                stats[teamA[0]].partners[teamA[1]] = (stats[teamA[0]].partners[teamA[1]] || 0) + 1;
                stats[teamA[1]].partners[teamA[0]] = (stats[teamA[1]].partners[teamA[0]] || 0) + 1;
            }
            if (stats[teamB[0]] && stats[teamB[1]]) {
                stats[teamB[0]].partners[teamB[1]] = (stats[teamB[0]].partners[teamB[1]] || 0) + 1;
                stats[teamB[1]].partners[teamB[0]] = (stats[teamB[1]].partners[teamB[0]] || 0) + 1;
            }
            // Track opponents
            teamA.forEach((a)=>{
                teamB.forEach((b)=>{
                    if (stats[a] && stats[b]) {
                        stats[a].opponents[b] = (stats[a].opponents[b] || 0) + 1;
                        stats[b].opponents[a] = (stats[b].opponents[a] || 0) + 1;
                    }
                });
            });
        });
        // Update consecutive rests and play counts
        players.forEach((p)=>{
            if (playedThisRound.has(p.id)) {
                stats[p.id].played++;
                stats[p.id].consecutiveRests = 0;
            } else {
                stats[p.id].rested++;
                stats[p.id].consecutiveRests++;
            }
        });
    });
    return stats;
}
function createRandomRoundV2(players, actualCourts, stats) {
    const playersNeeded = actualCourts * 4;
    // Prioritize players who have rested recently, add slight randomness
    const sorted = [
        ...players
    ].sort((a, b)=>{
        const scoreA = stats[a.id].consecutiveRests * 50 - stats[a.id].played * 10 + Math.random() * 20;
        const scoreB = stats[b.id].consecutiveRests * 50 - stats[b.id].played * 10 + Math.random() * 20;
        return scoreB - scoreA;
    });
    const selected = sorted.slice(0, playersNeeded);
    const leftOut = sorted.slice(playersNeeded);
    // Shuffle selected players to form matches
    const shuffled = selected.sort(()=>Math.random() - 0.5);
    const matches = [];
    for(let i = 0; i < actualCourts; i++){
        const p = shuffled.slice(i * 4, i * 4 + 4);
        matches.push({
            court: i + 1,
            teamA: [
                p[0],
                p[1]
            ],
            teamB: [
                p[2],
                p[3]
            ],
            strengthA: p[0].level + p[1].level,
            strengthB: p[2].level + p[3].level,
            completed: false,
            scoreA: "",
            scoreB: ""
        });
    }
    return {
        matches,
        leftOut
    };
}
function calculatePenaltyV2(matches, leftOut, stats) {
    let penalty = 0;
    // Massive penalty if a player rests twice in a row
    leftOut.forEach((p)=>{
        if (stats[p.id].consecutiveRests >= 1) penalty += 2000;
    });
    for (const match of matches){
        // Balance levels
        penalty += Math.abs(match.strengthA - match.strengthB) * 15;
        const pA1 = match.teamA[0].id, pA2 = match.teamA[1].id;
        const pB1 = match.teamB[0].id, pB2 = match.teamB[1].id;
        // Heavy penalty for repeating partners
        if (stats[pA1].partners[pA2]) penalty += stats[pA1].partners[pA2] * 200;
        if (stats[pB1].partners[pB2]) penalty += stats[pB1].partners[pB2] * 200;
        // Moderate penalty for repeating opponents
        const tAIds = [
            pA1,
            pA2
        ];
        const tBIds = [
            pB1,
            pB2
        ];
        tAIds.forEach((a)=>{
            tBIds.forEach((b)=>{
                if (stats[a].opponents[b]) penalty += stats[a].opponents[b] * 50;
            });
        });
    }
    return penalty;
}
function generateNextRoundBackup(players, courts, pastMatches = []) {
    if (players.length < 4) return [];
    let bestRound = null;
    let lowestPenalty = Infinity;
    for(let i = 0; i < 100; i++){
        const round = createRandomRoundBackup(players, courts);
        if (round.length === 0) break;
        const penalty = calculatePenaltyBackup(round, pastMatches);
        if (penalty < lowestPenalty) {
            lowestPenalty = penalty;
            bestRound = round;
        }
    }
    return bestRound;
}
function createRandomRoundBackup(players, courts) {
    const shuffled = [
        ...players
    ].sort(()=>Math.random() - 0.5);
    const matches = [];
    for(let i = 0; i < courts; i++){
        const p = shuffled.slice(i * 4, i * 4 + 4);
        if (p.length < 4) break;
        matches.push({
            court: i + 1,
            teamA: [
                p[0],
                p[1]
            ],
            teamB: [
                p[2],
                p[3]
            ],
            strengthA: p[0].level + p[1].level,
            strengthB: p[2].level + p[3].level,
            completed: false,
            scoreA: "",
            scoreB: ""
        });
    }
    return matches;
}
function calculatePenaltyBackup(round, pastMatches) {
    let penalty = 0;
    for (const match of round){
        penalty += Math.abs(match.strengthA - match.strengthB) * 10;
        const pA1 = match.teamA[0].id;
        const pA2 = match.teamA[1].id;
        const pB1 = match.teamB[0].id;
        const pB2 = match.teamB[1].id;
        for (const pastRound of pastMatches)for (const past of pastRound){
            if (playedTogetherBackup(pA1, pA2, past)) penalty += 100;
            if (playedTogetherBackup(pB1, pB2, past)) penalty += 100;
            penalty += playedAgainstBackup(pA1, pA2, pB1, pB2, past) * 20;
        }
    }
    return penalty;
}
function playedTogetherBackup(id1, id2, pastMatch) {
    const tA = [
        pastMatch.teamA[0].id,
        pastMatch.teamA[1].id
    ];
    const tB = [
        pastMatch.teamB[0].id,
        pastMatch.teamB[1].id
    ];
    return tA.includes(id1) && tA.includes(id2) || tB.includes(id1) && tB.includes(id2);
}
function playedAgainstBackup(a1, a2, b1, b2, pastMatch) {
    let penalty = 0;
    const pastA = [
        pastMatch.teamA[0].id,
        pastMatch.teamA[1].id
    ];
    const pastB = [
        pastMatch.teamB[0].id,
        pastMatch.teamB[1].id
    ];
    const currentA = [
        a1,
        a2
    ];
    const currentB = [
        b1,
        b2
    ];
    for (const ca of currentA){
        for (const cb of currentB)if (pastA.includes(ca) && pastB.includes(cb) || pastB.includes(ca) && pastA.includes(cb)) penalty += 1;
    }
    return penalty;
}

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}]},["aj62f","4ZGjQ"], "4ZGjQ", "parcelRequirecc47", {})

//# sourceMappingURL=padel_fixture.f72d0d54.js.map
