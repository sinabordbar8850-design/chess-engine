/* Stockfish.js 19 lite single-threaded WebAssembly worker */
var Module = {
  locateFile: function(path) {
    return "https://cdn.jsdelivr.net/npm/stockfish@19.0.1/bin/" + path;
  }
};
importScripts("https://cdn.jsdelivr.net/npm/stockfish@19.0.1/bin/stockfish-19-lite-single.js");
