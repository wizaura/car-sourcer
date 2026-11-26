"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
exports.id = "vendor-chunks/groq";
exports.ids = ["vendor-chunks/groq"];
exports.modules = {

/***/ "(rsc)/./node_modules/groq/groq.js":
/*!***********************************!*\
  !*** ./node_modules/groq/groq.js ***!
  \***********************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ groq),\n/* harmony export */   defineQuery: () => (/* binding */ defineQuery)\n/* harmony export */ });\n/**\n * Define a GROQ query. This is a no-op, but it helps editor integrations\n * understand that a string represents a GROQ query in order to provide syntax highlighting\n * and other features.\n *\n * Ideally the `groq` template tag would be used, but we cannot infer types from it until\n * microsoft/TypeScript#33304 is resolved. Otherwise, there is no difference between this\n * and the `groq` template tag.\n *\n * @param query - The GROQ query\n * @returns The same string as the input\n * @public\n */\nfunction defineQuery(query) {\n  return query\n}\n\n/**\n * Pass-through groq template tag. This is a no-op, but it helps editor integrations\n * understand that a string represents a GROQ query in order to provide syntax highlighting\n * and other features.\n *\n * @param strings - Template string parts\n * @param keys - Template string keys\n * @returns The same string as the input\n * @public\n */\nfunction groq(strings, ...keys) {\n  const lastIndex = strings.length - 1\n  return (\n    strings.slice(0, lastIndex).reduce((acc, str, i) => acc + str + keys[i], '') +\n    strings[lastIndex]\n  )\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9ub2RlX21vZHVsZXMvZ3JvcS9ncm9xLmpzIiwibWFwcGluZ3MiOiI7Ozs7O0FBQUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDTztBQUNQO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDZTtBQUNmO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSIsInNvdXJjZXMiOlsiQzpcXFVzZXJzXFxNZWxiaW4gTWF0aGV3XFxDb2RpbmdfSXRlbXNcXGNhci1zb3VyY2VyXFxub2RlX21vZHVsZXNcXGdyb3FcXGdyb3EuanMiXSwic291cmNlc0NvbnRlbnQiOlsiLyoqXG4gKiBEZWZpbmUgYSBHUk9RIHF1ZXJ5LiBUaGlzIGlzIGEgbm8tb3AsIGJ1dCBpdCBoZWxwcyBlZGl0b3IgaW50ZWdyYXRpb25zXG4gKiB1bmRlcnN0YW5kIHRoYXQgYSBzdHJpbmcgcmVwcmVzZW50cyBhIEdST1EgcXVlcnkgaW4gb3JkZXIgdG8gcHJvdmlkZSBzeW50YXggaGlnaGxpZ2h0aW5nXG4gKiBhbmQgb3RoZXIgZmVhdHVyZXMuXG4gKlxuICogSWRlYWxseSB0aGUgYGdyb3FgIHRlbXBsYXRlIHRhZyB3b3VsZCBiZSB1c2VkLCBidXQgd2UgY2Fubm90IGluZmVyIHR5cGVzIGZyb20gaXQgdW50aWxcbiAqIG1pY3Jvc29mdC9UeXBlU2NyaXB0IzMzMzA0IGlzIHJlc29sdmVkLiBPdGhlcndpc2UsIHRoZXJlIGlzIG5vIGRpZmZlcmVuY2UgYmV0d2VlbiB0aGlzXG4gKiBhbmQgdGhlIGBncm9xYCB0ZW1wbGF0ZSB0YWcuXG4gKlxuICogQHBhcmFtIHF1ZXJ5IC0gVGhlIEdST1EgcXVlcnlcbiAqIEByZXR1cm5zIFRoZSBzYW1lIHN0cmluZyBhcyB0aGUgaW5wdXRcbiAqIEBwdWJsaWNcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGRlZmluZVF1ZXJ5KHF1ZXJ5KSB7XG4gIHJldHVybiBxdWVyeVxufVxuXG4vKipcbiAqIFBhc3MtdGhyb3VnaCBncm9xIHRlbXBsYXRlIHRhZy4gVGhpcyBpcyBhIG5vLW9wLCBidXQgaXQgaGVscHMgZWRpdG9yIGludGVncmF0aW9uc1xuICogdW5kZXJzdGFuZCB0aGF0IGEgc3RyaW5nIHJlcHJlc2VudHMgYSBHUk9RIHF1ZXJ5IGluIG9yZGVyIHRvIHByb3ZpZGUgc3ludGF4IGhpZ2hsaWdodGluZ1xuICogYW5kIG90aGVyIGZlYXR1cmVzLlxuICpcbiAqIEBwYXJhbSBzdHJpbmdzIC0gVGVtcGxhdGUgc3RyaW5nIHBhcnRzXG4gKiBAcGFyYW0ga2V5cyAtIFRlbXBsYXRlIHN0cmluZyBrZXlzXG4gKiBAcmV0dXJucyBUaGUgc2FtZSBzdHJpbmcgYXMgdGhlIGlucHV0XG4gKiBAcHVibGljXG4gKi9cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIGdyb3Eoc3RyaW5ncywgLi4ua2V5cykge1xuICBjb25zdCBsYXN0SW5kZXggPSBzdHJpbmdzLmxlbmd0aCAtIDFcbiAgcmV0dXJuIChcbiAgICBzdHJpbmdzLnNsaWNlKDAsIGxhc3RJbmRleCkucmVkdWNlKChhY2MsIHN0ciwgaSkgPT4gYWNjICsgc3RyICsga2V5c1tpXSwgJycpICtcbiAgICBzdHJpbmdzW2xhc3RJbmRleF1cbiAgKVxufVxuIl0sIm5hbWVzIjpbXSwiaWdub3JlTGlzdCI6WzBdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./node_modules/groq/groq.js\n");

/***/ })

};
;