var __getOwnPropNames = Object.getOwnPropertyNames;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};

// node_modules/pngjs/lib/chunkstream.js
var require_chunkstream = __commonJS({
  "node_modules/pngjs/lib/chunkstream.js"(exports2, module2) {
    "use strict";
    var util = require("util");
    var Stream = require("stream");
    var ChunkStream = module2.exports = function() {
      Stream.call(this);
      this._buffers = [];
      this._buffered = 0;
      this._reads = [];
      this._paused = false;
      this._encoding = "utf8";
      this.writable = true;
    };
    util.inherits(ChunkStream, Stream);
    ChunkStream.prototype.read = function(length, callback) {
      this._reads.push({
        length: Math.abs(length),
        // if length < 0 then at most this length
        allowLess: length < 0,
        func: callback
      });
      process.nextTick(
        function() {
          this._process();
          if (this._paused && this._reads && this._reads.length > 0) {
            this._paused = false;
            this.emit("drain");
          }
        }.bind(this)
      );
    };
    ChunkStream.prototype.write = function(data, encoding) {
      if (!this.writable) {
        this.emit("error", new Error("Stream not writable"));
        return false;
      }
      let dataBuffer;
      if (Buffer.isBuffer(data)) {
        dataBuffer = data;
      } else {
        dataBuffer = Buffer.from(data, encoding || this._encoding);
      }
      this._buffers.push(dataBuffer);
      this._buffered += dataBuffer.length;
      this._process();
      if (this._reads && this._reads.length === 0) {
        this._paused = true;
      }
      return this.writable && !this._paused;
    };
    ChunkStream.prototype.end = function(data, encoding) {
      if (data) {
        this.write(data, encoding);
      }
      this.writable = false;
      if (!this._buffers) {
        return;
      }
      if (this._buffers.length === 0) {
        this._end();
      } else {
        this._buffers.push(null);
        this._process();
      }
    };
    ChunkStream.prototype.destroySoon = ChunkStream.prototype.end;
    ChunkStream.prototype._end = function() {
      if (this._reads.length > 0) {
        this.emit("error", new Error("Unexpected end of input"));
      }
      this.destroy();
    };
    ChunkStream.prototype.destroy = function() {
      if (!this._buffers) {
        return;
      }
      this.writable = false;
      this._reads = null;
      this._buffers = null;
      this.emit("close");
    };
    ChunkStream.prototype._processReadAllowingLess = function(read) {
      this._reads.shift();
      let smallerBuf = this._buffers[0];
      if (smallerBuf.length > read.length) {
        this._buffered -= read.length;
        this._buffers[0] = smallerBuf.slice(read.length);
        read.func.call(this, smallerBuf.slice(0, read.length));
      } else {
        this._buffered -= smallerBuf.length;
        this._buffers.shift();
        read.func.call(this, smallerBuf);
      }
    };
    ChunkStream.prototype._processRead = function(read) {
      this._reads.shift();
      let pos = 0;
      let count = 0;
      let data = Buffer.alloc(read.length);
      while (pos < read.length) {
        let buf = this._buffers[count++];
        let len = Math.min(buf.length, read.length - pos);
        buf.copy(data, pos, 0, len);
        pos += len;
        if (len !== buf.length) {
          this._buffers[--count] = buf.slice(len);
        }
      }
      if (count > 0) {
        this._buffers.splice(0, count);
      }
      this._buffered -= read.length;
      read.func.call(this, data);
    };
    ChunkStream.prototype._process = function() {
      try {
        while (this._buffered > 0 && this._reads && this._reads.length > 0) {
          let read = this._reads[0];
          if (read.allowLess) {
            this._processReadAllowingLess(read);
          } else if (this._buffered >= read.length) {
            this._processRead(read);
          } else {
            break;
          }
        }
        if (this._buffers && !this.writable) {
          this._end();
        }
      } catch (ex) {
        this.emit("error", ex);
      }
    };
  }
});

// node_modules/pngjs/lib/interlace.js
var require_interlace = __commonJS({
  "node_modules/pngjs/lib/interlace.js"(exports2) {
    "use strict";
    var imagePasses = [
      {
        // pass 1 - 1px
        x: [0],
        y: [0]
      },
      {
        // pass 2 - 1px
        x: [4],
        y: [0]
      },
      {
        // pass 3 - 2px
        x: [0, 4],
        y: [4]
      },
      {
        // pass 4 - 4px
        x: [2, 6],
        y: [0, 4]
      },
      {
        // pass 5 - 8px
        x: [0, 2, 4, 6],
        y: [2, 6]
      },
      {
        // pass 6 - 16px
        x: [1, 3, 5, 7],
        y: [0, 2, 4, 6]
      },
      {
        // pass 7 - 32px
        x: [0, 1, 2, 3, 4, 5, 6, 7],
        y: [1, 3, 5, 7]
      }
    ];
    exports2.getImagePasses = function(width, height) {
      let images = [];
      let xLeftOver = width % 8;
      let yLeftOver = height % 8;
      let xRepeats = (width - xLeftOver) / 8;
      let yRepeats = (height - yLeftOver) / 8;
      for (let i = 0; i < imagePasses.length; i++) {
        let pass = imagePasses[i];
        let passWidth = xRepeats * pass.x.length;
        let passHeight = yRepeats * pass.y.length;
        for (let j = 0; j < pass.x.length; j++) {
          if (pass.x[j] < xLeftOver) {
            passWidth++;
          } else {
            break;
          }
        }
        for (let j = 0; j < pass.y.length; j++) {
          if (pass.y[j] < yLeftOver) {
            passHeight++;
          } else {
            break;
          }
        }
        if (passWidth > 0 && passHeight > 0) {
          images.push({ width: passWidth, height: passHeight, index: i });
        }
      }
      return images;
    };
    exports2.getInterlaceIterator = function(width) {
      return function(x, y, pass) {
        let outerXLeftOver = x % imagePasses[pass].x.length;
        let outerX = (x - outerXLeftOver) / imagePasses[pass].x.length * 8 + imagePasses[pass].x[outerXLeftOver];
        let outerYLeftOver = y % imagePasses[pass].y.length;
        let outerY = (y - outerYLeftOver) / imagePasses[pass].y.length * 8 + imagePasses[pass].y[outerYLeftOver];
        return outerX * 4 + outerY * width * 4;
      };
    };
  }
});

// node_modules/pngjs/lib/paeth-predictor.js
var require_paeth_predictor = __commonJS({
  "node_modules/pngjs/lib/paeth-predictor.js"(exports2, module2) {
    "use strict";
    module2.exports = function paethPredictor(left, above, upLeft) {
      let paeth = left + above - upLeft;
      let pLeft = Math.abs(paeth - left);
      let pAbove = Math.abs(paeth - above);
      let pUpLeft = Math.abs(paeth - upLeft);
      if (pLeft <= pAbove && pLeft <= pUpLeft) {
        return left;
      }
      if (pAbove <= pUpLeft) {
        return above;
      }
      return upLeft;
    };
  }
});

// node_modules/pngjs/lib/filter-parse.js
var require_filter_parse = __commonJS({
  "node_modules/pngjs/lib/filter-parse.js"(exports2, module2) {
    "use strict";
    var interlaceUtils = require_interlace();
    var paethPredictor = require_paeth_predictor();
    function getByteWidth(width, bpp, depth) {
      let byteWidth = width * bpp;
      if (depth !== 8) {
        byteWidth = Math.ceil(byteWidth / (8 / depth));
      }
      return byteWidth;
    }
    var Filter = module2.exports = function(bitmapInfo, dependencies) {
      let width = bitmapInfo.width;
      let height = bitmapInfo.height;
      let interlace = bitmapInfo.interlace;
      let bpp = bitmapInfo.bpp;
      let depth = bitmapInfo.depth;
      this.read = dependencies.read;
      this.write = dependencies.write;
      this.complete = dependencies.complete;
      this._imageIndex = 0;
      this._images = [];
      if (interlace) {
        let passes = interlaceUtils.getImagePasses(width, height);
        for (let i = 0; i < passes.length; i++) {
          this._images.push({
            byteWidth: getByteWidth(passes[i].width, bpp, depth),
            height: passes[i].height,
            lineIndex: 0
          });
        }
      } else {
        this._images.push({
          byteWidth: getByteWidth(width, bpp, depth),
          height,
          lineIndex: 0
        });
      }
      if (depth === 8) {
        this._xComparison = bpp;
      } else if (depth === 16) {
        this._xComparison = bpp * 2;
      } else {
        this._xComparison = 1;
      }
    };
    Filter.prototype.start = function() {
      this.read(
        this._images[this._imageIndex].byteWidth + 1,
        this._reverseFilterLine.bind(this)
      );
    };
    Filter.prototype._unFilterType1 = function(rawData, unfilteredLine, byteWidth) {
      let xComparison = this._xComparison;
      let xBiggerThan = xComparison - 1;
      for (let x = 0; x < byteWidth; x++) {
        let rawByte = rawData[1 + x];
        let f1Left = x > xBiggerThan ? unfilteredLine[x - xComparison] : 0;
        unfilteredLine[x] = rawByte + f1Left;
      }
    };
    Filter.prototype._unFilterType2 = function(rawData, unfilteredLine, byteWidth) {
      let lastLine = this._lastLine;
      for (let x = 0; x < byteWidth; x++) {
        let rawByte = rawData[1 + x];
        let f2Up = lastLine ? lastLine[x] : 0;
        unfilteredLine[x] = rawByte + f2Up;
      }
    };
    Filter.prototype._unFilterType3 = function(rawData, unfilteredLine, byteWidth) {
      let xComparison = this._xComparison;
      let xBiggerThan = xComparison - 1;
      let lastLine = this._lastLine;
      for (let x = 0; x < byteWidth; x++) {
        let rawByte = rawData[1 + x];
        let f3Up = lastLine ? lastLine[x] : 0;
        let f3Left = x > xBiggerThan ? unfilteredLine[x - xComparison] : 0;
        let f3Add = Math.floor((f3Left + f3Up) / 2);
        unfilteredLine[x] = rawByte + f3Add;
      }
    };
    Filter.prototype._unFilterType4 = function(rawData, unfilteredLine, byteWidth) {
      let xComparison = this._xComparison;
      let xBiggerThan = xComparison - 1;
      let lastLine = this._lastLine;
      for (let x = 0; x < byteWidth; x++) {
        let rawByte = rawData[1 + x];
        let f4Up = lastLine ? lastLine[x] : 0;
        let f4Left = x > xBiggerThan ? unfilteredLine[x - xComparison] : 0;
        let f4UpLeft = x > xBiggerThan && lastLine ? lastLine[x - xComparison] : 0;
        let f4Add = paethPredictor(f4Left, f4Up, f4UpLeft);
        unfilteredLine[x] = rawByte + f4Add;
      }
    };
    Filter.prototype._reverseFilterLine = function(rawData) {
      let filter = rawData[0];
      let unfilteredLine;
      let currentImage = this._images[this._imageIndex];
      let byteWidth = currentImage.byteWidth;
      if (filter === 0) {
        unfilteredLine = rawData.slice(1, byteWidth + 1);
      } else {
        unfilteredLine = Buffer.alloc(byteWidth);
        switch (filter) {
          case 1:
            this._unFilterType1(rawData, unfilteredLine, byteWidth);
            break;
          case 2:
            this._unFilterType2(rawData, unfilteredLine, byteWidth);
            break;
          case 3:
            this._unFilterType3(rawData, unfilteredLine, byteWidth);
            break;
          case 4:
            this._unFilterType4(rawData, unfilteredLine, byteWidth);
            break;
          default:
            throw new Error("Unrecognised filter type - " + filter);
        }
      }
      this.write(unfilteredLine);
      currentImage.lineIndex++;
      if (currentImage.lineIndex >= currentImage.height) {
        this._lastLine = null;
        this._imageIndex++;
        currentImage = this._images[this._imageIndex];
      } else {
        this._lastLine = unfilteredLine;
      }
      if (currentImage) {
        this.read(currentImage.byteWidth + 1, this._reverseFilterLine.bind(this));
      } else {
        this._lastLine = null;
        this.complete();
      }
    };
  }
});

// node_modules/pngjs/lib/filter-parse-async.js
var require_filter_parse_async = __commonJS({
  "node_modules/pngjs/lib/filter-parse-async.js"(exports2, module2) {
    "use strict";
    var util = require("util");
    var ChunkStream = require_chunkstream();
    var Filter = require_filter_parse();
    var FilterAsync = module2.exports = function(bitmapInfo) {
      ChunkStream.call(this);
      let buffers = [];
      let that = this;
      this._filter = new Filter(bitmapInfo, {
        read: this.read.bind(this),
        write: function(buffer) {
          buffers.push(buffer);
        },
        complete: function() {
          that.emit("complete", Buffer.concat(buffers));
        }
      });
      this._filter.start();
    };
    util.inherits(FilterAsync, ChunkStream);
  }
});

// node_modules/pngjs/lib/constants.js
var require_constants = __commonJS({
  "node_modules/pngjs/lib/constants.js"(exports2, module2) {
    "use strict";
    module2.exports = {
      PNG_SIGNATURE: [137, 80, 78, 71, 13, 10, 26, 10],
      TYPE_IHDR: 1229472850,
      TYPE_IEND: 1229278788,
      TYPE_IDAT: 1229209940,
      TYPE_PLTE: 1347179589,
      TYPE_tRNS: 1951551059,
      // eslint-disable-line camelcase
      TYPE_gAMA: 1732332865,
      // eslint-disable-line camelcase
      // color-type bits
      COLORTYPE_GRAYSCALE: 0,
      COLORTYPE_PALETTE: 1,
      COLORTYPE_COLOR: 2,
      COLORTYPE_ALPHA: 4,
      // e.g. grayscale and alpha
      // color-type combinations
      COLORTYPE_PALETTE_COLOR: 3,
      COLORTYPE_COLOR_ALPHA: 6,
      COLORTYPE_TO_BPP_MAP: {
        0: 1,
        2: 3,
        3: 1,
        4: 2,
        6: 4
      },
      GAMMA_DIVISION: 1e5
    };
  }
});

// node_modules/pngjs/lib/crc.js
var require_crc = __commonJS({
  "node_modules/pngjs/lib/crc.js"(exports2, module2) {
    "use strict";
    var crcTable = [];
    (function() {
      for (let i = 0; i < 256; i++) {
        let currentCrc = i;
        for (let j = 0; j < 8; j++) {
          if (currentCrc & 1) {
            currentCrc = 3988292384 ^ currentCrc >>> 1;
          } else {
            currentCrc = currentCrc >>> 1;
          }
        }
        crcTable[i] = currentCrc;
      }
    })();
    var CrcCalculator = module2.exports = function() {
      this._crc = -1;
    };
    CrcCalculator.prototype.write = function(data) {
      for (let i = 0; i < data.length; i++) {
        this._crc = crcTable[(this._crc ^ data[i]) & 255] ^ this._crc >>> 8;
      }
      return true;
    };
    CrcCalculator.prototype.crc32 = function() {
      return this._crc ^ -1;
    };
    CrcCalculator.crc32 = function(buf) {
      let crc = -1;
      for (let i = 0; i < buf.length; i++) {
        crc = crcTable[(crc ^ buf[i]) & 255] ^ crc >>> 8;
      }
      return crc ^ -1;
    };
  }
});

// node_modules/pngjs/lib/parser.js
var require_parser = __commonJS({
  "node_modules/pngjs/lib/parser.js"(exports2, module2) {
    "use strict";
    var constants = require_constants();
    var CrcCalculator = require_crc();
    var Parser = module2.exports = function(options, dependencies) {
      this._options = options;
      options.checkCRC = options.checkCRC !== false;
      this._hasIHDR = false;
      this._hasIEND = false;
      this._emittedHeadersFinished = false;
      this._palette = [];
      this._colorType = 0;
      this._chunks = {};
      this._chunks[constants.TYPE_IHDR] = this._handleIHDR.bind(this);
      this._chunks[constants.TYPE_IEND] = this._handleIEND.bind(this);
      this._chunks[constants.TYPE_IDAT] = this._handleIDAT.bind(this);
      this._chunks[constants.TYPE_PLTE] = this._handlePLTE.bind(this);
      this._chunks[constants.TYPE_tRNS] = this._handleTRNS.bind(this);
      this._chunks[constants.TYPE_gAMA] = this._handleGAMA.bind(this);
      this.read = dependencies.read;
      this.error = dependencies.error;
      this.metadata = dependencies.metadata;
      this.gamma = dependencies.gamma;
      this.transColor = dependencies.transColor;
      this.palette = dependencies.palette;
      this.parsed = dependencies.parsed;
      this.inflateData = dependencies.inflateData;
      this.finished = dependencies.finished;
      this.simpleTransparency = dependencies.simpleTransparency;
      this.headersFinished = dependencies.headersFinished || function() {
      };
    };
    Parser.prototype.start = function() {
      this.read(constants.PNG_SIGNATURE.length, this._parseSignature.bind(this));
    };
    Parser.prototype._parseSignature = function(data) {
      let signature = constants.PNG_SIGNATURE;
      for (let i = 0; i < signature.length; i++) {
        if (data[i] !== signature[i]) {
          this.error(new Error("Invalid file signature"));
          return;
        }
      }
      this.read(8, this._parseChunkBegin.bind(this));
    };
    Parser.prototype._parseChunkBegin = function(data) {
      let length = data.readUInt32BE(0);
      let type = data.readUInt32BE(4);
      let name = "";
      for (let i = 4; i < 8; i++) {
        name += String.fromCharCode(data[i]);
      }
      let ancillary = Boolean(data[4] & 32);
      if (!this._hasIHDR && type !== constants.TYPE_IHDR) {
        this.error(new Error("Expected IHDR on beggining"));
        return;
      }
      this._crc = new CrcCalculator();
      this._crc.write(Buffer.from(name));
      if (this._chunks[type]) {
        return this._chunks[type](length);
      }
      if (!ancillary) {
        this.error(new Error("Unsupported critical chunk type " + name));
        return;
      }
      this.read(length + 4, this._skipChunk.bind(this));
    };
    Parser.prototype._skipChunk = function() {
      this.read(8, this._parseChunkBegin.bind(this));
    };
    Parser.prototype._handleChunkEnd = function() {
      this.read(4, this._parseChunkEnd.bind(this));
    };
    Parser.prototype._parseChunkEnd = function(data) {
      let fileCrc = data.readInt32BE(0);
      let calcCrc = this._crc.crc32();
      if (this._options.checkCRC && calcCrc !== fileCrc) {
        this.error(new Error("Crc error - " + fileCrc + " - " + calcCrc));
        return;
      }
      if (!this._hasIEND) {
        this.read(8, this._parseChunkBegin.bind(this));
      }
    };
    Parser.prototype._handleIHDR = function(length) {
      this.read(length, this._parseIHDR.bind(this));
    };
    Parser.prototype._parseIHDR = function(data) {
      this._crc.write(data);
      let width = data.readUInt32BE(0);
      let height = data.readUInt32BE(4);
      let depth = data[8];
      let colorType = data[9];
      let compr = data[10];
      let filter = data[11];
      let interlace = data[12];
      if (depth !== 8 && depth !== 4 && depth !== 2 && depth !== 1 && depth !== 16) {
        this.error(new Error("Unsupported bit depth " + depth));
        return;
      }
      if (!(colorType in constants.COLORTYPE_TO_BPP_MAP)) {
        this.error(new Error("Unsupported color type"));
        return;
      }
      if (compr !== 0) {
        this.error(new Error("Unsupported compression method"));
        return;
      }
      if (filter !== 0) {
        this.error(new Error("Unsupported filter method"));
        return;
      }
      if (interlace !== 0 && interlace !== 1) {
        this.error(new Error("Unsupported interlace method"));
        return;
      }
      this._colorType = colorType;
      let bpp = constants.COLORTYPE_TO_BPP_MAP[this._colorType];
      this._hasIHDR = true;
      this.metadata({
        width,
        height,
        depth,
        interlace: Boolean(interlace),
        palette: Boolean(colorType & constants.COLORTYPE_PALETTE),
        color: Boolean(colorType & constants.COLORTYPE_COLOR),
        alpha: Boolean(colorType & constants.COLORTYPE_ALPHA),
        bpp,
        colorType
      });
      this._handleChunkEnd();
    };
    Parser.prototype._handlePLTE = function(length) {
      this.read(length, this._parsePLTE.bind(this));
    };
    Parser.prototype._parsePLTE = function(data) {
      this._crc.write(data);
      let entries = Math.floor(data.length / 3);
      for (let i = 0; i < entries; i++) {
        this._palette.push([data[i * 3], data[i * 3 + 1], data[i * 3 + 2], 255]);
      }
      this.palette(this._palette);
      this._handleChunkEnd();
    };
    Parser.prototype._handleTRNS = function(length) {
      this.simpleTransparency();
      this.read(length, this._parseTRNS.bind(this));
    };
    Parser.prototype._parseTRNS = function(data) {
      this._crc.write(data);
      if (this._colorType === constants.COLORTYPE_PALETTE_COLOR) {
        if (this._palette.length === 0) {
          this.error(new Error("Transparency chunk must be after palette"));
          return;
        }
        if (data.length > this._palette.length) {
          this.error(new Error("More transparent colors than palette size"));
          return;
        }
        for (let i = 0; i < data.length; i++) {
          this._palette[i][3] = data[i];
        }
        this.palette(this._palette);
      }
      if (this._colorType === constants.COLORTYPE_GRAYSCALE) {
        this.transColor([data.readUInt16BE(0)]);
      }
      if (this._colorType === constants.COLORTYPE_COLOR) {
        this.transColor([
          data.readUInt16BE(0),
          data.readUInt16BE(2),
          data.readUInt16BE(4)
        ]);
      }
      this._handleChunkEnd();
    };
    Parser.prototype._handleGAMA = function(length) {
      this.read(length, this._parseGAMA.bind(this));
    };
    Parser.prototype._parseGAMA = function(data) {
      this._crc.write(data);
      this.gamma(data.readUInt32BE(0) / constants.GAMMA_DIVISION);
      this._handleChunkEnd();
    };
    Parser.prototype._handleIDAT = function(length) {
      if (!this._emittedHeadersFinished) {
        this._emittedHeadersFinished = true;
        this.headersFinished();
      }
      this.read(-length, this._parseIDAT.bind(this, length));
    };
    Parser.prototype._parseIDAT = function(length, data) {
      this._crc.write(data);
      if (this._colorType === constants.COLORTYPE_PALETTE_COLOR && this._palette.length === 0) {
        throw new Error("Expected palette not found");
      }
      this.inflateData(data);
      let leftOverLength = length - data.length;
      if (leftOverLength > 0) {
        this._handleIDAT(leftOverLength);
      } else {
        this._handleChunkEnd();
      }
    };
    Parser.prototype._handleIEND = function(length) {
      this.read(length, this._parseIEND.bind(this));
    };
    Parser.prototype._parseIEND = function(data) {
      this._crc.write(data);
      this._hasIEND = true;
      this._handleChunkEnd();
      if (this.finished) {
        this.finished();
      }
    };
  }
});

// node_modules/pngjs/lib/bitmapper.js
var require_bitmapper = __commonJS({
  "node_modules/pngjs/lib/bitmapper.js"(exports2) {
    "use strict";
    var interlaceUtils = require_interlace();
    var pixelBppMapper = [
      // 0 - dummy entry
      function() {
      },
      // 1 - L
      // 0: 0, 1: 0, 2: 0, 3: 0xff
      function(pxData, data, pxPos, rawPos) {
        if (rawPos === data.length) {
          throw new Error("Ran out of data");
        }
        let pixel = data[rawPos];
        pxData[pxPos] = pixel;
        pxData[pxPos + 1] = pixel;
        pxData[pxPos + 2] = pixel;
        pxData[pxPos + 3] = 255;
      },
      // 2 - LA
      // 0: 0, 1: 0, 2: 0, 3: 1
      function(pxData, data, pxPos, rawPos) {
        if (rawPos + 1 >= data.length) {
          throw new Error("Ran out of data");
        }
        let pixel = data[rawPos];
        pxData[pxPos] = pixel;
        pxData[pxPos + 1] = pixel;
        pxData[pxPos + 2] = pixel;
        pxData[pxPos + 3] = data[rawPos + 1];
      },
      // 3 - RGB
      // 0: 0, 1: 1, 2: 2, 3: 0xff
      function(pxData, data, pxPos, rawPos) {
        if (rawPos + 2 >= data.length) {
          throw new Error("Ran out of data");
        }
        pxData[pxPos] = data[rawPos];
        pxData[pxPos + 1] = data[rawPos + 1];
        pxData[pxPos + 2] = data[rawPos + 2];
        pxData[pxPos + 3] = 255;
      },
      // 4 - RGBA
      // 0: 0, 1: 1, 2: 2, 3: 3
      function(pxData, data, pxPos, rawPos) {
        if (rawPos + 3 >= data.length) {
          throw new Error("Ran out of data");
        }
        pxData[pxPos] = data[rawPos];
        pxData[pxPos + 1] = data[rawPos + 1];
        pxData[pxPos + 2] = data[rawPos + 2];
        pxData[pxPos + 3] = data[rawPos + 3];
      }
    ];
    var pixelBppCustomMapper = [
      // 0 - dummy entry
      function() {
      },
      // 1 - L
      // 0: 0, 1: 0, 2: 0, 3: 0xff
      function(pxData, pixelData, pxPos, maxBit) {
        let pixel = pixelData[0];
        pxData[pxPos] = pixel;
        pxData[pxPos + 1] = pixel;
        pxData[pxPos + 2] = pixel;
        pxData[pxPos + 3] = maxBit;
      },
      // 2 - LA
      // 0: 0, 1: 0, 2: 0, 3: 1
      function(pxData, pixelData, pxPos) {
        let pixel = pixelData[0];
        pxData[pxPos] = pixel;
        pxData[pxPos + 1] = pixel;
        pxData[pxPos + 2] = pixel;
        pxData[pxPos + 3] = pixelData[1];
      },
      // 3 - RGB
      // 0: 0, 1: 1, 2: 2, 3: 0xff
      function(pxData, pixelData, pxPos, maxBit) {
        pxData[pxPos] = pixelData[0];
        pxData[pxPos + 1] = pixelData[1];
        pxData[pxPos + 2] = pixelData[2];
        pxData[pxPos + 3] = maxBit;
      },
      // 4 - RGBA
      // 0: 0, 1: 1, 2: 2, 3: 3
      function(pxData, pixelData, pxPos) {
        pxData[pxPos] = pixelData[0];
        pxData[pxPos + 1] = pixelData[1];
        pxData[pxPos + 2] = pixelData[2];
        pxData[pxPos + 3] = pixelData[3];
      }
    ];
    function bitRetriever(data, depth) {
      let leftOver = [];
      let i = 0;
      function split() {
        if (i === data.length) {
          throw new Error("Ran out of data");
        }
        let byte = data[i];
        i++;
        let byte8, byte7, byte6, byte5, byte4, byte3, byte2, byte1;
        switch (depth) {
          default:
            throw new Error("unrecognised depth");
          case 16:
            byte2 = data[i];
            i++;
            leftOver.push((byte << 8) + byte2);
            break;
          case 4:
            byte2 = byte & 15;
            byte1 = byte >> 4;
            leftOver.push(byte1, byte2);
            break;
          case 2:
            byte4 = byte & 3;
            byte3 = byte >> 2 & 3;
            byte2 = byte >> 4 & 3;
            byte1 = byte >> 6 & 3;
            leftOver.push(byte1, byte2, byte3, byte4);
            break;
          case 1:
            byte8 = byte & 1;
            byte7 = byte >> 1 & 1;
            byte6 = byte >> 2 & 1;
            byte5 = byte >> 3 & 1;
            byte4 = byte >> 4 & 1;
            byte3 = byte >> 5 & 1;
            byte2 = byte >> 6 & 1;
            byte1 = byte >> 7 & 1;
            leftOver.push(byte1, byte2, byte3, byte4, byte5, byte6, byte7, byte8);
            break;
        }
      }
      return {
        get: function(count) {
          while (leftOver.length < count) {
            split();
          }
          let returner = leftOver.slice(0, count);
          leftOver = leftOver.slice(count);
          return returner;
        },
        resetAfterLine: function() {
          leftOver.length = 0;
        },
        end: function() {
          if (i !== data.length) {
            throw new Error("extra data found");
          }
        }
      };
    }
    function mapImage8Bit(image, pxData, getPxPos, bpp, data, rawPos) {
      let imageWidth = image.width;
      let imageHeight = image.height;
      let imagePass = image.index;
      for (let y = 0; y < imageHeight; y++) {
        for (let x = 0; x < imageWidth; x++) {
          let pxPos = getPxPos(x, y, imagePass);
          pixelBppMapper[bpp](pxData, data, pxPos, rawPos);
          rawPos += bpp;
        }
      }
      return rawPos;
    }
    function mapImageCustomBit(image, pxData, getPxPos, bpp, bits, maxBit) {
      let imageWidth = image.width;
      let imageHeight = image.height;
      let imagePass = image.index;
      for (let y = 0; y < imageHeight; y++) {
        for (let x = 0; x < imageWidth; x++) {
          let pixelData = bits.get(bpp);
          let pxPos = getPxPos(x, y, imagePass);
          pixelBppCustomMapper[bpp](pxData, pixelData, pxPos, maxBit);
        }
        bits.resetAfterLine();
      }
    }
    exports2.dataToBitMap = function(data, bitmapInfo) {
      let width = bitmapInfo.width;
      let height = bitmapInfo.height;
      let depth = bitmapInfo.depth;
      let bpp = bitmapInfo.bpp;
      let interlace = bitmapInfo.interlace;
      let bits;
      if (depth !== 8) {
        bits = bitRetriever(data, depth);
      }
      let pxData;
      if (depth <= 8) {
        pxData = Buffer.alloc(width * height * 4);
      } else {
        pxData = new Uint16Array(width * height * 4);
      }
      let maxBit = Math.pow(2, depth) - 1;
      let rawPos = 0;
      let images;
      let getPxPos;
      if (interlace) {
        images = interlaceUtils.getImagePasses(width, height);
        getPxPos = interlaceUtils.getInterlaceIterator(width, height);
      } else {
        let nonInterlacedPxPos = 0;
        getPxPos = function() {
          let returner = nonInterlacedPxPos;
          nonInterlacedPxPos += 4;
          return returner;
        };
        images = [{ width, height }];
      }
      for (let imageIndex = 0; imageIndex < images.length; imageIndex++) {
        if (depth === 8) {
          rawPos = mapImage8Bit(
            images[imageIndex],
            pxData,
            getPxPos,
            bpp,
            data,
            rawPos
          );
        } else {
          mapImageCustomBit(
            images[imageIndex],
            pxData,
            getPxPos,
            bpp,
            bits,
            maxBit
          );
        }
      }
      if (depth === 8) {
        if (rawPos !== data.length) {
          throw new Error("extra data found");
        }
      } else {
        bits.end();
      }
      return pxData;
    };
  }
});

// node_modules/pngjs/lib/format-normaliser.js
var require_format_normaliser = __commonJS({
  "node_modules/pngjs/lib/format-normaliser.js"(exports2, module2) {
    "use strict";
    function dePalette(indata, outdata, width, height, palette) {
      let pxPos = 0;
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          let color = palette[indata[pxPos]];
          if (!color) {
            throw new Error("index " + indata[pxPos] + " not in palette");
          }
          for (let i = 0; i < 4; i++) {
            outdata[pxPos + i] = color[i];
          }
          pxPos += 4;
        }
      }
    }
    function replaceTransparentColor(indata, outdata, width, height, transColor) {
      let pxPos = 0;
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          let makeTrans = false;
          if (transColor.length === 1) {
            if (transColor[0] === indata[pxPos]) {
              makeTrans = true;
            }
          } else if (transColor[0] === indata[pxPos] && transColor[1] === indata[pxPos + 1] && transColor[2] === indata[pxPos + 2]) {
            makeTrans = true;
          }
          if (makeTrans) {
            for (let i = 0; i < 4; i++) {
              outdata[pxPos + i] = 0;
            }
          }
          pxPos += 4;
        }
      }
    }
    function scaleDepth(indata, outdata, width, height, depth) {
      let maxOutSample = 255;
      let maxInSample = Math.pow(2, depth) - 1;
      let pxPos = 0;
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          for (let i = 0; i < 4; i++) {
            outdata[pxPos + i] = Math.floor(
              indata[pxPos + i] * maxOutSample / maxInSample + 0.5
            );
          }
          pxPos += 4;
        }
      }
    }
    module2.exports = function(indata, imageData, skipRescale = false) {
      let depth = imageData.depth;
      let width = imageData.width;
      let height = imageData.height;
      let colorType = imageData.colorType;
      let transColor = imageData.transColor;
      let palette = imageData.palette;
      let outdata = indata;
      if (colorType === 3) {
        dePalette(indata, outdata, width, height, palette);
      } else {
        if (transColor) {
          replaceTransparentColor(indata, outdata, width, height, transColor);
        }
        if (depth !== 8 && !skipRescale) {
          if (depth === 16) {
            outdata = Buffer.alloc(width * height * 4);
          }
          scaleDepth(indata, outdata, width, height, depth);
        }
      }
      return outdata;
    };
  }
});

// node_modules/pngjs/lib/parser-async.js
var require_parser_async = __commonJS({
  "node_modules/pngjs/lib/parser-async.js"(exports2, module2) {
    "use strict";
    var util = require("util");
    var zlib = require("zlib");
    var ChunkStream = require_chunkstream();
    var FilterAsync = require_filter_parse_async();
    var Parser = require_parser();
    var bitmapper = require_bitmapper();
    var formatNormaliser = require_format_normaliser();
    var ParserAsync = module2.exports = function(options) {
      ChunkStream.call(this);
      this._parser = new Parser(options, {
        read: this.read.bind(this),
        error: this._handleError.bind(this),
        metadata: this._handleMetaData.bind(this),
        gamma: this.emit.bind(this, "gamma"),
        palette: this._handlePalette.bind(this),
        transColor: this._handleTransColor.bind(this),
        finished: this._finished.bind(this),
        inflateData: this._inflateData.bind(this),
        simpleTransparency: this._simpleTransparency.bind(this),
        headersFinished: this._headersFinished.bind(this)
      });
      this._options = options;
      this.writable = true;
      this._parser.start();
    };
    util.inherits(ParserAsync, ChunkStream);
    ParserAsync.prototype._handleError = function(err) {
      this.emit("error", err);
      this.writable = false;
      this.destroy();
      if (this._inflate && this._inflate.destroy) {
        this._inflate.destroy();
      }
      if (this._filter) {
        this._filter.destroy();
        this._filter.on("error", function() {
        });
      }
      this.errord = true;
    };
    ParserAsync.prototype._inflateData = function(data) {
      if (!this._inflate) {
        if (this._bitmapInfo.interlace) {
          this._inflate = zlib.createInflate();
          this._inflate.on("error", this.emit.bind(this, "error"));
          this._filter.on("complete", this._complete.bind(this));
          this._inflate.pipe(this._filter);
        } else {
          let rowSize = (this._bitmapInfo.width * this._bitmapInfo.bpp * this._bitmapInfo.depth + 7 >> 3) + 1;
          let imageSize = rowSize * this._bitmapInfo.height;
          let chunkSize = Math.max(imageSize, zlib.Z_MIN_CHUNK);
          this._inflate = zlib.createInflate({ chunkSize });
          let leftToInflate = imageSize;
          let emitError = this.emit.bind(this, "error");
          this._inflate.on("error", function(err) {
            if (!leftToInflate) {
              return;
            }
            emitError(err);
          });
          this._filter.on("complete", this._complete.bind(this));
          let filterWrite = this._filter.write.bind(this._filter);
          this._inflate.on("data", function(chunk) {
            if (!leftToInflate) {
              return;
            }
            if (chunk.length > leftToInflate) {
              chunk = chunk.slice(0, leftToInflate);
            }
            leftToInflate -= chunk.length;
            filterWrite(chunk);
          });
          this._inflate.on("end", this._filter.end.bind(this._filter));
        }
      }
      this._inflate.write(data);
    };
    ParserAsync.prototype._handleMetaData = function(metaData) {
      this._metaData = metaData;
      this._bitmapInfo = Object.create(metaData);
      this._filter = new FilterAsync(this._bitmapInfo);
    };
    ParserAsync.prototype._handleTransColor = function(transColor) {
      this._bitmapInfo.transColor = transColor;
    };
    ParserAsync.prototype._handlePalette = function(palette) {
      this._bitmapInfo.palette = palette;
    };
    ParserAsync.prototype._simpleTransparency = function() {
      this._metaData.alpha = true;
    };
    ParserAsync.prototype._headersFinished = function() {
      this.emit("metadata", this._metaData);
    };
    ParserAsync.prototype._finished = function() {
      if (this.errord) {
        return;
      }
      if (!this._inflate) {
        this.emit("error", "No Inflate block");
      } else {
        this._inflate.end();
      }
    };
    ParserAsync.prototype._complete = function(filteredData) {
      if (this.errord) {
        return;
      }
      let normalisedBitmapData;
      try {
        let bitmapData = bitmapper.dataToBitMap(filteredData, this._bitmapInfo);
        normalisedBitmapData = formatNormaliser(
          bitmapData,
          this._bitmapInfo,
          this._options.skipRescale
        );
        bitmapData = null;
      } catch (ex) {
        this._handleError(ex);
        return;
      }
      this.emit("parsed", normalisedBitmapData);
    };
  }
});

// node_modules/pngjs/lib/bitpacker.js
var require_bitpacker = __commonJS({
  "node_modules/pngjs/lib/bitpacker.js"(exports2, module2) {
    "use strict";
    var constants = require_constants();
    module2.exports = function(dataIn, width, height, options) {
      let outHasAlpha = [constants.COLORTYPE_COLOR_ALPHA, constants.COLORTYPE_ALPHA].indexOf(
        options.colorType
      ) !== -1;
      if (options.colorType === options.inputColorType) {
        let bigEndian = (function() {
          let buffer = new ArrayBuffer(2);
          new DataView(buffer).setInt16(
            0,
            256,
            true
            /* littleEndian */
          );
          return new Int16Array(buffer)[0] !== 256;
        })();
        if (options.bitDepth === 8 || options.bitDepth === 16 && bigEndian) {
          return dataIn;
        }
      }
      let data = options.bitDepth !== 16 ? dataIn : new Uint16Array(dataIn.buffer);
      let maxValue = 255;
      let inBpp = constants.COLORTYPE_TO_BPP_MAP[options.inputColorType];
      if (inBpp === 4 && !options.inputHasAlpha) {
        inBpp = 3;
      }
      let outBpp = constants.COLORTYPE_TO_BPP_MAP[options.colorType];
      if (options.bitDepth === 16) {
        maxValue = 65535;
        outBpp *= 2;
      }
      let outData = Buffer.alloc(width * height * outBpp);
      let inIndex = 0;
      let outIndex = 0;
      let bgColor = options.bgColor || {};
      if (bgColor.red === void 0) {
        bgColor.red = maxValue;
      }
      if (bgColor.green === void 0) {
        bgColor.green = maxValue;
      }
      if (bgColor.blue === void 0) {
        bgColor.blue = maxValue;
      }
      function getRGBA() {
        let red;
        let green;
        let blue;
        let alpha = maxValue;
        switch (options.inputColorType) {
          case constants.COLORTYPE_COLOR_ALPHA:
            alpha = data[inIndex + 3];
            red = data[inIndex];
            green = data[inIndex + 1];
            blue = data[inIndex + 2];
            break;
          case constants.COLORTYPE_COLOR:
            red = data[inIndex];
            green = data[inIndex + 1];
            blue = data[inIndex + 2];
            break;
          case constants.COLORTYPE_ALPHA:
            alpha = data[inIndex + 1];
            red = data[inIndex];
            green = red;
            blue = red;
            break;
          case constants.COLORTYPE_GRAYSCALE:
            red = data[inIndex];
            green = red;
            blue = red;
            break;
          default:
            throw new Error(
              "input color type:" + options.inputColorType + " is not supported at present"
            );
        }
        if (options.inputHasAlpha) {
          if (!outHasAlpha) {
            alpha /= maxValue;
            red = Math.min(
              Math.max(Math.round((1 - alpha) * bgColor.red + alpha * red), 0),
              maxValue
            );
            green = Math.min(
              Math.max(Math.round((1 - alpha) * bgColor.green + alpha * green), 0),
              maxValue
            );
            blue = Math.min(
              Math.max(Math.round((1 - alpha) * bgColor.blue + alpha * blue), 0),
              maxValue
            );
          }
        }
        return { red, green, blue, alpha };
      }
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          let rgba = getRGBA(data, inIndex);
          switch (options.colorType) {
            case constants.COLORTYPE_COLOR_ALPHA:
            case constants.COLORTYPE_COLOR:
              if (options.bitDepth === 8) {
                outData[outIndex] = rgba.red;
                outData[outIndex + 1] = rgba.green;
                outData[outIndex + 2] = rgba.blue;
                if (outHasAlpha) {
                  outData[outIndex + 3] = rgba.alpha;
                }
              } else {
                outData.writeUInt16BE(rgba.red, outIndex);
                outData.writeUInt16BE(rgba.green, outIndex + 2);
                outData.writeUInt16BE(rgba.blue, outIndex + 4);
                if (outHasAlpha) {
                  outData.writeUInt16BE(rgba.alpha, outIndex + 6);
                }
              }
              break;
            case constants.COLORTYPE_ALPHA:
            case constants.COLORTYPE_GRAYSCALE: {
              let grayscale = (rgba.red + rgba.green + rgba.blue) / 3;
              if (options.bitDepth === 8) {
                outData[outIndex] = grayscale;
                if (outHasAlpha) {
                  outData[outIndex + 1] = rgba.alpha;
                }
              } else {
                outData.writeUInt16BE(grayscale, outIndex);
                if (outHasAlpha) {
                  outData.writeUInt16BE(rgba.alpha, outIndex + 2);
                }
              }
              break;
            }
            default:
              throw new Error("unrecognised color Type " + options.colorType);
          }
          inIndex += inBpp;
          outIndex += outBpp;
        }
      }
      return outData;
    };
  }
});

// node_modules/pngjs/lib/filter-pack.js
var require_filter_pack = __commonJS({
  "node_modules/pngjs/lib/filter-pack.js"(exports2, module2) {
    "use strict";
    var paethPredictor = require_paeth_predictor();
    function filterNone(pxData, pxPos, byteWidth, rawData, rawPos) {
      for (let x = 0; x < byteWidth; x++) {
        rawData[rawPos + x] = pxData[pxPos + x];
      }
    }
    function filterSumNone(pxData, pxPos, byteWidth) {
      let sum = 0;
      let length = pxPos + byteWidth;
      for (let i = pxPos; i < length; i++) {
        sum += Math.abs(pxData[i]);
      }
      return sum;
    }
    function filterSub(pxData, pxPos, byteWidth, rawData, rawPos, bpp) {
      for (let x = 0; x < byteWidth; x++) {
        let left = x >= bpp ? pxData[pxPos + x - bpp] : 0;
        let val = pxData[pxPos + x] - left;
        rawData[rawPos + x] = val;
      }
    }
    function filterSumSub(pxData, pxPos, byteWidth, bpp) {
      let sum = 0;
      for (let x = 0; x < byteWidth; x++) {
        let left = x >= bpp ? pxData[pxPos + x - bpp] : 0;
        let val = pxData[pxPos + x] - left;
        sum += Math.abs(val);
      }
      return sum;
    }
    function filterUp(pxData, pxPos, byteWidth, rawData, rawPos) {
      for (let x = 0; x < byteWidth; x++) {
        let up = pxPos > 0 ? pxData[pxPos + x - byteWidth] : 0;
        let val = pxData[pxPos + x] - up;
        rawData[rawPos + x] = val;
      }
    }
    function filterSumUp(pxData, pxPos, byteWidth) {
      let sum = 0;
      let length = pxPos + byteWidth;
      for (let x = pxPos; x < length; x++) {
        let up = pxPos > 0 ? pxData[x - byteWidth] : 0;
        let val = pxData[x] - up;
        sum += Math.abs(val);
      }
      return sum;
    }
    function filterAvg(pxData, pxPos, byteWidth, rawData, rawPos, bpp) {
      for (let x = 0; x < byteWidth; x++) {
        let left = x >= bpp ? pxData[pxPos + x - bpp] : 0;
        let up = pxPos > 0 ? pxData[pxPos + x - byteWidth] : 0;
        let val = pxData[pxPos + x] - (left + up >> 1);
        rawData[rawPos + x] = val;
      }
    }
    function filterSumAvg(pxData, pxPos, byteWidth, bpp) {
      let sum = 0;
      for (let x = 0; x < byteWidth; x++) {
        let left = x >= bpp ? pxData[pxPos + x - bpp] : 0;
        let up = pxPos > 0 ? pxData[pxPos + x - byteWidth] : 0;
        let val = pxData[pxPos + x] - (left + up >> 1);
        sum += Math.abs(val);
      }
      return sum;
    }
    function filterPaeth(pxData, pxPos, byteWidth, rawData, rawPos, bpp) {
      for (let x = 0; x < byteWidth; x++) {
        let left = x >= bpp ? pxData[pxPos + x - bpp] : 0;
        let up = pxPos > 0 ? pxData[pxPos + x - byteWidth] : 0;
        let upleft = pxPos > 0 && x >= bpp ? pxData[pxPos + x - (byteWidth + bpp)] : 0;
        let val = pxData[pxPos + x] - paethPredictor(left, up, upleft);
        rawData[rawPos + x] = val;
      }
    }
    function filterSumPaeth(pxData, pxPos, byteWidth, bpp) {
      let sum = 0;
      for (let x = 0; x < byteWidth; x++) {
        let left = x >= bpp ? pxData[pxPos + x - bpp] : 0;
        let up = pxPos > 0 ? pxData[pxPos + x - byteWidth] : 0;
        let upleft = pxPos > 0 && x >= bpp ? pxData[pxPos + x - (byteWidth + bpp)] : 0;
        let val = pxData[pxPos + x] - paethPredictor(left, up, upleft);
        sum += Math.abs(val);
      }
      return sum;
    }
    var filters = {
      0: filterNone,
      1: filterSub,
      2: filterUp,
      3: filterAvg,
      4: filterPaeth
    };
    var filterSums = {
      0: filterSumNone,
      1: filterSumSub,
      2: filterSumUp,
      3: filterSumAvg,
      4: filterSumPaeth
    };
    module2.exports = function(pxData, width, height, options, bpp) {
      let filterTypes;
      if (!("filterType" in options) || options.filterType === -1) {
        filterTypes = [0, 1, 2, 3, 4];
      } else if (typeof options.filterType === "number") {
        filterTypes = [options.filterType];
      } else {
        throw new Error("unrecognised filter types");
      }
      if (options.bitDepth === 16) {
        bpp *= 2;
      }
      let byteWidth = width * bpp;
      let rawPos = 0;
      let pxPos = 0;
      let rawData = Buffer.alloc((byteWidth + 1) * height);
      let sel = filterTypes[0];
      for (let y = 0; y < height; y++) {
        if (filterTypes.length > 1) {
          let min = Infinity;
          for (let i = 0; i < filterTypes.length; i++) {
            let sum = filterSums[filterTypes[i]](pxData, pxPos, byteWidth, bpp);
            if (sum < min) {
              sel = filterTypes[i];
              min = sum;
            }
          }
        }
        rawData[rawPos] = sel;
        rawPos++;
        filters[sel](pxData, pxPos, byteWidth, rawData, rawPos, bpp);
        rawPos += byteWidth;
        pxPos += byteWidth;
      }
      return rawData;
    };
  }
});

// node_modules/pngjs/lib/packer.js
var require_packer = __commonJS({
  "node_modules/pngjs/lib/packer.js"(exports2, module2) {
    "use strict";
    var constants = require_constants();
    var CrcStream = require_crc();
    var bitPacker = require_bitpacker();
    var filter = require_filter_pack();
    var zlib = require("zlib");
    var Packer = module2.exports = function(options) {
      this._options = options;
      options.deflateChunkSize = options.deflateChunkSize || 32 * 1024;
      options.deflateLevel = options.deflateLevel != null ? options.deflateLevel : 9;
      options.deflateStrategy = options.deflateStrategy != null ? options.deflateStrategy : 3;
      options.inputHasAlpha = options.inputHasAlpha != null ? options.inputHasAlpha : true;
      options.deflateFactory = options.deflateFactory || zlib.createDeflate;
      options.bitDepth = options.bitDepth || 8;
      options.colorType = typeof options.colorType === "number" ? options.colorType : constants.COLORTYPE_COLOR_ALPHA;
      options.inputColorType = typeof options.inputColorType === "number" ? options.inputColorType : constants.COLORTYPE_COLOR_ALPHA;
      if ([
        constants.COLORTYPE_GRAYSCALE,
        constants.COLORTYPE_COLOR,
        constants.COLORTYPE_COLOR_ALPHA,
        constants.COLORTYPE_ALPHA
      ].indexOf(options.colorType) === -1) {
        throw new Error(
          "option color type:" + options.colorType + " is not supported at present"
        );
      }
      if ([
        constants.COLORTYPE_GRAYSCALE,
        constants.COLORTYPE_COLOR,
        constants.COLORTYPE_COLOR_ALPHA,
        constants.COLORTYPE_ALPHA
      ].indexOf(options.inputColorType) === -1) {
        throw new Error(
          "option input color type:" + options.inputColorType + " is not supported at present"
        );
      }
      if (options.bitDepth !== 8 && options.bitDepth !== 16) {
        throw new Error(
          "option bit depth:" + options.bitDepth + " is not supported at present"
        );
      }
    };
    Packer.prototype.getDeflateOptions = function() {
      return {
        chunkSize: this._options.deflateChunkSize,
        level: this._options.deflateLevel,
        strategy: this._options.deflateStrategy
      };
    };
    Packer.prototype.createDeflate = function() {
      return this._options.deflateFactory(this.getDeflateOptions());
    };
    Packer.prototype.filterData = function(data, width, height) {
      let packedData = bitPacker(data, width, height, this._options);
      let bpp = constants.COLORTYPE_TO_BPP_MAP[this._options.colorType];
      let filteredData = filter(packedData, width, height, this._options, bpp);
      return filteredData;
    };
    Packer.prototype._packChunk = function(type, data) {
      let len = data ? data.length : 0;
      let buf = Buffer.alloc(len + 12);
      buf.writeUInt32BE(len, 0);
      buf.writeUInt32BE(type, 4);
      if (data) {
        data.copy(buf, 8);
      }
      buf.writeInt32BE(
        CrcStream.crc32(buf.slice(4, buf.length - 4)),
        buf.length - 4
      );
      return buf;
    };
    Packer.prototype.packGAMA = function(gamma) {
      let buf = Buffer.alloc(4);
      buf.writeUInt32BE(Math.floor(gamma * constants.GAMMA_DIVISION), 0);
      return this._packChunk(constants.TYPE_gAMA, buf);
    };
    Packer.prototype.packIHDR = function(width, height) {
      let buf = Buffer.alloc(13);
      buf.writeUInt32BE(width, 0);
      buf.writeUInt32BE(height, 4);
      buf[8] = this._options.bitDepth;
      buf[9] = this._options.colorType;
      buf[10] = 0;
      buf[11] = 0;
      buf[12] = 0;
      return this._packChunk(constants.TYPE_IHDR, buf);
    };
    Packer.prototype.packIDAT = function(data) {
      return this._packChunk(constants.TYPE_IDAT, data);
    };
    Packer.prototype.packIEND = function() {
      return this._packChunk(constants.TYPE_IEND, null);
    };
  }
});

// node_modules/pngjs/lib/packer-async.js
var require_packer_async = __commonJS({
  "node_modules/pngjs/lib/packer-async.js"(exports2, module2) {
    "use strict";
    var util = require("util");
    var Stream = require("stream");
    var constants = require_constants();
    var Packer = require_packer();
    var PackerAsync = module2.exports = function(opt) {
      Stream.call(this);
      let options = opt || {};
      this._packer = new Packer(options);
      this._deflate = this._packer.createDeflate();
      this.readable = true;
    };
    util.inherits(PackerAsync, Stream);
    PackerAsync.prototype.pack = function(data, width, height, gamma) {
      this.emit("data", Buffer.from(constants.PNG_SIGNATURE));
      this.emit("data", this._packer.packIHDR(width, height));
      if (gamma) {
        this.emit("data", this._packer.packGAMA(gamma));
      }
      let filteredData = this._packer.filterData(data, width, height);
      this._deflate.on("error", this.emit.bind(this, "error"));
      this._deflate.on(
        "data",
        function(compressedData) {
          this.emit("data", this._packer.packIDAT(compressedData));
        }.bind(this)
      );
      this._deflate.on(
        "end",
        function() {
          this.emit("data", this._packer.packIEND());
          this.emit("end");
        }.bind(this)
      );
      this._deflate.end(filteredData);
    };
  }
});

// node_modules/pngjs/lib/sync-inflate.js
var require_sync_inflate = __commonJS({
  "node_modules/pngjs/lib/sync-inflate.js"(exports2, module2) {
    "use strict";
    var assert = require("assert").ok;
    var zlib = require("zlib");
    var util = require("util");
    var kMaxLength = require("buffer").kMaxLength;
    function Inflate(opts) {
      if (!(this instanceof Inflate)) {
        return new Inflate(opts);
      }
      if (opts && opts.chunkSize < zlib.Z_MIN_CHUNK) {
        opts.chunkSize = zlib.Z_MIN_CHUNK;
      }
      zlib.Inflate.call(this, opts);
      this._offset = this._offset === void 0 ? this._outOffset : this._offset;
      this._buffer = this._buffer || this._outBuffer;
      if (opts && opts.maxLength != null) {
        this._maxLength = opts.maxLength;
      }
    }
    function createInflate(opts) {
      return new Inflate(opts);
    }
    function _close(engine, callback) {
      if (callback) {
        process.nextTick(callback);
      }
      if (!engine._handle) {
        return;
      }
      engine._handle.close();
      engine._handle = null;
    }
    Inflate.prototype._processChunk = function(chunk, flushFlag, asyncCb) {
      if (typeof asyncCb === "function") {
        return zlib.Inflate._processChunk.call(this, chunk, flushFlag, asyncCb);
      }
      let self = this;
      let availInBefore = chunk && chunk.length;
      let availOutBefore = this._chunkSize - this._offset;
      let leftToInflate = this._maxLength;
      let inOff = 0;
      let buffers = [];
      let nread = 0;
      let error;
      this.on("error", function(err) {
        error = err;
      });
      function handleChunk(availInAfter, availOutAfter) {
        if (self._hadError) {
          return;
        }
        let have = availOutBefore - availOutAfter;
        assert(have >= 0, "have should not go down");
        if (have > 0) {
          let out = self._buffer.slice(self._offset, self._offset + have);
          self._offset += have;
          if (out.length > leftToInflate) {
            out = out.slice(0, leftToInflate);
          }
          buffers.push(out);
          nread += out.length;
          leftToInflate -= out.length;
          if (leftToInflate === 0) {
            return false;
          }
        }
        if (availOutAfter === 0 || self._offset >= self._chunkSize) {
          availOutBefore = self._chunkSize;
          self._offset = 0;
          self._buffer = Buffer.allocUnsafe(self._chunkSize);
        }
        if (availOutAfter === 0) {
          inOff += availInBefore - availInAfter;
          availInBefore = availInAfter;
          return true;
        }
        return false;
      }
      assert(this._handle, "zlib binding closed");
      let res;
      do {
        res = this._handle.writeSync(
          flushFlag,
          chunk,
          // in
          inOff,
          // in_off
          availInBefore,
          // in_len
          this._buffer,
          // out
          this._offset,
          //out_off
          availOutBefore
        );
        res = res || this._writeState;
      } while (!this._hadError && handleChunk(res[0], res[1]));
      if (this._hadError) {
        throw error;
      }
      if (nread >= kMaxLength) {
        _close(this);
        throw new RangeError(
          "Cannot create final Buffer. It would be larger than 0x" + kMaxLength.toString(16) + " bytes"
        );
      }
      let buf = Buffer.concat(buffers, nread);
      _close(this);
      return buf;
    };
    util.inherits(Inflate, zlib.Inflate);
    function zlibBufferSync(engine, buffer) {
      if (typeof buffer === "string") {
        buffer = Buffer.from(buffer);
      }
      if (!(buffer instanceof Buffer)) {
        throw new TypeError("Not a string or buffer");
      }
      let flushFlag = engine._finishFlushFlag;
      if (flushFlag == null) {
        flushFlag = zlib.Z_FINISH;
      }
      return engine._processChunk(buffer, flushFlag);
    }
    function inflateSync(buffer, opts) {
      return zlibBufferSync(new Inflate(opts), buffer);
    }
    module2.exports = exports2 = inflateSync;
    exports2.Inflate = Inflate;
    exports2.createInflate = createInflate;
    exports2.inflateSync = inflateSync;
  }
});

// node_modules/pngjs/lib/sync-reader.js
var require_sync_reader = __commonJS({
  "node_modules/pngjs/lib/sync-reader.js"(exports2, module2) {
    "use strict";
    var SyncReader = module2.exports = function(buffer) {
      this._buffer = buffer;
      this._reads = [];
    };
    SyncReader.prototype.read = function(length, callback) {
      this._reads.push({
        length: Math.abs(length),
        // if length < 0 then at most this length
        allowLess: length < 0,
        func: callback
      });
    };
    SyncReader.prototype.process = function() {
      while (this._reads.length > 0 && this._buffer.length) {
        let read = this._reads[0];
        if (this._buffer.length && (this._buffer.length >= read.length || read.allowLess)) {
          this._reads.shift();
          let buf = this._buffer;
          this._buffer = buf.slice(read.length);
          read.func.call(this, buf.slice(0, read.length));
        } else {
          break;
        }
      }
      if (this._reads.length > 0) {
        throw new Error("There are some read requests waitng on finished stream");
      }
      if (this._buffer.length > 0) {
        throw new Error("unrecognised content at end of stream");
      }
    };
  }
});

// node_modules/pngjs/lib/filter-parse-sync.js
var require_filter_parse_sync = __commonJS({
  "node_modules/pngjs/lib/filter-parse-sync.js"(exports2) {
    "use strict";
    var SyncReader = require_sync_reader();
    var Filter = require_filter_parse();
    exports2.process = function(inBuffer, bitmapInfo) {
      let outBuffers = [];
      let reader = new SyncReader(inBuffer);
      let filter = new Filter(bitmapInfo, {
        read: reader.read.bind(reader),
        write: function(bufferPart) {
          outBuffers.push(bufferPart);
        },
        complete: function() {
        }
      });
      filter.start();
      reader.process();
      return Buffer.concat(outBuffers);
    };
  }
});

// node_modules/pngjs/lib/parser-sync.js
var require_parser_sync = __commonJS({
  "node_modules/pngjs/lib/parser-sync.js"(exports2, module2) {
    "use strict";
    var hasSyncZlib = true;
    var zlib = require("zlib");
    var inflateSync = require_sync_inflate();
    if (!zlib.deflateSync) {
      hasSyncZlib = false;
    }
    var SyncReader = require_sync_reader();
    var FilterSync = require_filter_parse_sync();
    var Parser = require_parser();
    var bitmapper = require_bitmapper();
    var formatNormaliser = require_format_normaliser();
    module2.exports = function(buffer, options) {
      if (!hasSyncZlib) {
        throw new Error(
          "To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0"
        );
      }
      let err;
      function handleError(_err_) {
        err = _err_;
      }
      let metaData;
      function handleMetaData(_metaData_) {
        metaData = _metaData_;
      }
      function handleTransColor(transColor) {
        metaData.transColor = transColor;
      }
      function handlePalette(palette) {
        metaData.palette = palette;
      }
      function handleSimpleTransparency() {
        metaData.alpha = true;
      }
      let gamma;
      function handleGamma(_gamma_) {
        gamma = _gamma_;
      }
      let inflateDataList = [];
      function handleInflateData(inflatedData2) {
        inflateDataList.push(inflatedData2);
      }
      let reader = new SyncReader(buffer);
      let parser = new Parser(options, {
        read: reader.read.bind(reader),
        error: handleError,
        metadata: handleMetaData,
        gamma: handleGamma,
        palette: handlePalette,
        transColor: handleTransColor,
        inflateData: handleInflateData,
        simpleTransparency: handleSimpleTransparency
      });
      parser.start();
      reader.process();
      if (err) {
        throw err;
      }
      let inflateData = Buffer.concat(inflateDataList);
      inflateDataList.length = 0;
      let inflatedData;
      if (metaData.interlace) {
        inflatedData = zlib.inflateSync(inflateData);
      } else {
        let rowSize = (metaData.width * metaData.bpp * metaData.depth + 7 >> 3) + 1;
        let imageSize = rowSize * metaData.height;
        inflatedData = inflateSync(inflateData, {
          chunkSize: imageSize,
          maxLength: imageSize
        });
      }
      inflateData = null;
      if (!inflatedData || !inflatedData.length) {
        throw new Error("bad png - invalid inflate data response");
      }
      let unfilteredData = FilterSync.process(inflatedData, metaData);
      inflateData = null;
      let bitmapData = bitmapper.dataToBitMap(unfilteredData, metaData);
      unfilteredData = null;
      let normalisedBitmapData = formatNormaliser(
        bitmapData,
        metaData,
        options.skipRescale
      );
      metaData.data = normalisedBitmapData;
      metaData.gamma = gamma || 0;
      return metaData;
    };
  }
});

// node_modules/pngjs/lib/packer-sync.js
var require_packer_sync = __commonJS({
  "node_modules/pngjs/lib/packer-sync.js"(exports2, module2) {
    "use strict";
    var hasSyncZlib = true;
    var zlib = require("zlib");
    if (!zlib.deflateSync) {
      hasSyncZlib = false;
    }
    var constants = require_constants();
    var Packer = require_packer();
    module2.exports = function(metaData, opt) {
      if (!hasSyncZlib) {
        throw new Error(
          "To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0"
        );
      }
      let options = opt || {};
      let packer = new Packer(options);
      let chunks = [];
      chunks.push(Buffer.from(constants.PNG_SIGNATURE));
      chunks.push(packer.packIHDR(metaData.width, metaData.height));
      if (metaData.gamma) {
        chunks.push(packer.packGAMA(metaData.gamma));
      }
      let filteredData = packer.filterData(
        metaData.data,
        metaData.width,
        metaData.height
      );
      let compressedData = zlib.deflateSync(
        filteredData,
        packer.getDeflateOptions()
      );
      filteredData = null;
      if (!compressedData || !compressedData.length) {
        throw new Error("bad png - invalid compressed data response");
      }
      chunks.push(packer.packIDAT(compressedData));
      chunks.push(packer.packIEND());
      return Buffer.concat(chunks);
    };
  }
});

// node_modules/pngjs/lib/png-sync.js
var require_png_sync = __commonJS({
  "node_modules/pngjs/lib/png-sync.js"(exports2) {
    "use strict";
    var parse = require_parser_sync();
    var pack = require_packer_sync();
    exports2.read = function(buffer, options) {
      return parse(buffer, options || {});
    };
    exports2.write = function(png, options) {
      return pack(png, options);
    };
  }
});

// node_modules/pngjs/lib/png.js
var require_png = __commonJS({
  "node_modules/pngjs/lib/png.js"(exports2) {
    "use strict";
    var util = require("util");
    var Stream = require("stream");
    var Parser = require_parser_async();
    var Packer = require_packer_async();
    var PNGSync = require_png_sync();
    var PNG = exports2.PNG = function(options) {
      Stream.call(this);
      options = options || {};
      this.width = options.width | 0;
      this.height = options.height | 0;
      this.data = this.width > 0 && this.height > 0 ? Buffer.alloc(4 * this.width * this.height) : null;
      if (options.fill && this.data) {
        this.data.fill(0);
      }
      this.gamma = 0;
      this.readable = this.writable = true;
      this._parser = new Parser(options);
      this._parser.on("error", this.emit.bind(this, "error"));
      this._parser.on("close", this._handleClose.bind(this));
      this._parser.on("metadata", this._metadata.bind(this));
      this._parser.on("gamma", this._gamma.bind(this));
      this._parser.on(
        "parsed",
        function(data) {
          this.data = data;
          this.emit("parsed", data);
        }.bind(this)
      );
      this._packer = new Packer(options);
      this._packer.on("data", this.emit.bind(this, "data"));
      this._packer.on("end", this.emit.bind(this, "end"));
      this._parser.on("close", this._handleClose.bind(this));
      this._packer.on("error", this.emit.bind(this, "error"));
    };
    util.inherits(PNG, Stream);
    PNG.sync = PNGSync;
    PNG.prototype.pack = function() {
      if (!this.data || !this.data.length) {
        this.emit("error", "No data provided");
        return this;
      }
      process.nextTick(
        function() {
          this._packer.pack(this.data, this.width, this.height, this.gamma);
        }.bind(this)
      );
      return this;
    };
    PNG.prototype.parse = function(data, callback) {
      if (callback) {
        let onParsed, onError;
        onParsed = function(parsedData) {
          this.removeListener("error", onError);
          this.data = parsedData;
          callback(null, this);
        }.bind(this);
        onError = function(err) {
          this.removeListener("parsed", onParsed);
          callback(err, null);
        }.bind(this);
        this.once("parsed", onParsed);
        this.once("error", onError);
      }
      this.end(data);
      return this;
    };
    PNG.prototype.write = function(data) {
      this._parser.write(data);
      return true;
    };
    PNG.prototype.end = function(data) {
      this._parser.end(data);
    };
    PNG.prototype._metadata = function(metadata) {
      this.width = metadata.width;
      this.height = metadata.height;
      this.emit("metadata", metadata);
    };
    PNG.prototype._gamma = function(gamma) {
      this.gamma = gamma;
    };
    PNG.prototype._handleClose = function() {
      if (!this._parser.writable && !this._packer.readable) {
        this.emit("close");
      }
    };
    PNG.bitblt = function(src, dst, srcX, srcY, width, height, deltaX, deltaY) {
      srcX |= 0;
      srcY |= 0;
      width |= 0;
      height |= 0;
      deltaX |= 0;
      deltaY |= 0;
      if (srcX > src.width || srcY > src.height || srcX + width > src.width || srcY + height > src.height) {
        throw new Error("bitblt reading outside image");
      }
      if (deltaX > dst.width || deltaY > dst.height || deltaX + width > dst.width || deltaY + height > dst.height) {
        throw new Error("bitblt writing outside image");
      }
      for (let y = 0; y < height; y++) {
        src.data.copy(
          dst.data,
          (deltaY + y) * dst.width + deltaX << 2,
          (srcY + y) * src.width + srcX << 2,
          (srcY + y) * src.width + srcX + width << 2
        );
      }
    };
    PNG.prototype.bitblt = function(dst, srcX, srcY, width, height, deltaX, deltaY) {
      PNG.bitblt(this, dst, srcX, srcY, width, height, deltaX, deltaY);
      return this;
    };
    PNG.adjustGamma = function(src) {
      if (src.gamma) {
        for (let y = 0; y < src.height; y++) {
          for (let x = 0; x < src.width; x++) {
            let idx = src.width * y + x << 2;
            for (let i = 0; i < 3; i++) {
              let sample = src.data[idx + i] / 255;
              sample = Math.pow(sample, 1 / 2.2 / src.gamma);
              src.data[idx + i] = Math.round(sample * 255);
            }
          }
        }
        src.gamma = 0;
      }
    };
    PNG.prototype.adjustGamma = function() {
      PNG.adjustGamma(this);
    };
  }
});

// node_modules/jpeg-js/lib/encoder.js
var require_encoder = __commonJS({
  "node_modules/jpeg-js/lib/encoder.js"(exports2, module2) {
    var btoa = btoa || function(buf) {
      return Buffer.from(buf).toString("base64");
    };
    function JPEGEncoder(quality) {
      var self = this;
      var fround = Math.round;
      var ffloor = Math.floor;
      var YTable = new Array(64);
      var UVTable = new Array(64);
      var fdtbl_Y = new Array(64);
      var fdtbl_UV = new Array(64);
      var YDC_HT;
      var UVDC_HT;
      var YAC_HT;
      var UVAC_HT;
      var bitcode = new Array(65535);
      var category = new Array(65535);
      var outputfDCTQuant = new Array(64);
      var DU = new Array(64);
      var byteout = [];
      var bytenew = 0;
      var bytepos = 7;
      var YDU = new Array(64);
      var UDU = new Array(64);
      var VDU = new Array(64);
      var clt = new Array(256);
      var RGB_YUV_TABLE = new Array(2048);
      var currentQuality;
      var ZigZag = [
        0,
        1,
        5,
        6,
        14,
        15,
        27,
        28,
        2,
        4,
        7,
        13,
        16,
        26,
        29,
        42,
        3,
        8,
        12,
        17,
        25,
        30,
        41,
        43,
        9,
        11,
        18,
        24,
        31,
        40,
        44,
        53,
        10,
        19,
        23,
        32,
        39,
        45,
        52,
        54,
        20,
        22,
        33,
        38,
        46,
        51,
        55,
        60,
        21,
        34,
        37,
        47,
        50,
        56,
        59,
        61,
        35,
        36,
        48,
        49,
        57,
        58,
        62,
        63
      ];
      var std_dc_luminance_nrcodes = [0, 0, 1, 5, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0];
      var std_dc_luminance_values = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
      var std_ac_luminance_nrcodes = [0, 0, 2, 1, 3, 3, 2, 4, 3, 5, 5, 4, 4, 0, 0, 1, 125];
      var std_ac_luminance_values = [
        1,
        2,
        3,
        0,
        4,
        17,
        5,
        18,
        33,
        49,
        65,
        6,
        19,
        81,
        97,
        7,
        34,
        113,
        20,
        50,
        129,
        145,
        161,
        8,
        35,
        66,
        177,
        193,
        21,
        82,
        209,
        240,
        36,
        51,
        98,
        114,
        130,
        9,
        10,
        22,
        23,
        24,
        25,
        26,
        37,
        38,
        39,
        40,
        41,
        42,
        52,
        53,
        54,
        55,
        56,
        57,
        58,
        67,
        68,
        69,
        70,
        71,
        72,
        73,
        74,
        83,
        84,
        85,
        86,
        87,
        88,
        89,
        90,
        99,
        100,
        101,
        102,
        103,
        104,
        105,
        106,
        115,
        116,
        117,
        118,
        119,
        120,
        121,
        122,
        131,
        132,
        133,
        134,
        135,
        136,
        137,
        138,
        146,
        147,
        148,
        149,
        150,
        151,
        152,
        153,
        154,
        162,
        163,
        164,
        165,
        166,
        167,
        168,
        169,
        170,
        178,
        179,
        180,
        181,
        182,
        183,
        184,
        185,
        186,
        194,
        195,
        196,
        197,
        198,
        199,
        200,
        201,
        202,
        210,
        211,
        212,
        213,
        214,
        215,
        216,
        217,
        218,
        225,
        226,
        227,
        228,
        229,
        230,
        231,
        232,
        233,
        234,
        241,
        242,
        243,
        244,
        245,
        246,
        247,
        248,
        249,
        250
      ];
      var std_dc_chrominance_nrcodes = [0, 0, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0];
      var std_dc_chrominance_values = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
      var std_ac_chrominance_nrcodes = [0, 0, 2, 1, 2, 4, 4, 3, 4, 7, 5, 4, 4, 0, 1, 2, 119];
      var std_ac_chrominance_values = [
        0,
        1,
        2,
        3,
        17,
        4,
        5,
        33,
        49,
        6,
        18,
        65,
        81,
        7,
        97,
        113,
        19,
        34,
        50,
        129,
        8,
        20,
        66,
        145,
        161,
        177,
        193,
        9,
        35,
        51,
        82,
        240,
        21,
        98,
        114,
        209,
        10,
        22,
        36,
        52,
        225,
        37,
        241,
        23,
        24,
        25,
        26,
        38,
        39,
        40,
        41,
        42,
        53,
        54,
        55,
        56,
        57,
        58,
        67,
        68,
        69,
        70,
        71,
        72,
        73,
        74,
        83,
        84,
        85,
        86,
        87,
        88,
        89,
        90,
        99,
        100,
        101,
        102,
        103,
        104,
        105,
        106,
        115,
        116,
        117,
        118,
        119,
        120,
        121,
        122,
        130,
        131,
        132,
        133,
        134,
        135,
        136,
        137,
        138,
        146,
        147,
        148,
        149,
        150,
        151,
        152,
        153,
        154,
        162,
        163,
        164,
        165,
        166,
        167,
        168,
        169,
        170,
        178,
        179,
        180,
        181,
        182,
        183,
        184,
        185,
        186,
        194,
        195,
        196,
        197,
        198,
        199,
        200,
        201,
        202,
        210,
        211,
        212,
        213,
        214,
        215,
        216,
        217,
        218,
        226,
        227,
        228,
        229,
        230,
        231,
        232,
        233,
        234,
        242,
        243,
        244,
        245,
        246,
        247,
        248,
        249,
        250
      ];
      function initQuantTables(sf) {
        var YQT = [
          16,
          11,
          10,
          16,
          24,
          40,
          51,
          61,
          12,
          12,
          14,
          19,
          26,
          58,
          60,
          55,
          14,
          13,
          16,
          24,
          40,
          57,
          69,
          56,
          14,
          17,
          22,
          29,
          51,
          87,
          80,
          62,
          18,
          22,
          37,
          56,
          68,
          109,
          103,
          77,
          24,
          35,
          55,
          64,
          81,
          104,
          113,
          92,
          49,
          64,
          78,
          87,
          103,
          121,
          120,
          101,
          72,
          92,
          95,
          98,
          112,
          100,
          103,
          99
        ];
        for (var i = 0; i < 64; i++) {
          var t = ffloor((YQT[i] * sf + 50) / 100);
          if (t < 1) {
            t = 1;
          } else if (t > 255) {
            t = 255;
          }
          YTable[ZigZag[i]] = t;
        }
        var UVQT = [
          17,
          18,
          24,
          47,
          99,
          99,
          99,
          99,
          18,
          21,
          26,
          66,
          99,
          99,
          99,
          99,
          24,
          26,
          56,
          99,
          99,
          99,
          99,
          99,
          47,
          66,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99
        ];
        for (var j = 0; j < 64; j++) {
          var u = ffloor((UVQT[j] * sf + 50) / 100);
          if (u < 1) {
            u = 1;
          } else if (u > 255) {
            u = 255;
          }
          UVTable[ZigZag[j]] = u;
        }
        var aasf = [
          1,
          1.387039845,
          1.306562965,
          1.175875602,
          1,
          0.785694958,
          0.5411961,
          0.275899379
        ];
        var k = 0;
        for (var row = 0; row < 8; row++) {
          for (var col = 0; col < 8; col++) {
            fdtbl_Y[k] = 1 / (YTable[ZigZag[k]] * aasf[row] * aasf[col] * 8);
            fdtbl_UV[k] = 1 / (UVTable[ZigZag[k]] * aasf[row] * aasf[col] * 8);
            k++;
          }
        }
      }
      function computeHuffmanTbl(nrcodes, std_table) {
        var codevalue = 0;
        var pos_in_table = 0;
        var HT = new Array();
        for (var k = 1; k <= 16; k++) {
          for (var j = 1; j <= nrcodes[k]; j++) {
            HT[std_table[pos_in_table]] = [];
            HT[std_table[pos_in_table]][0] = codevalue;
            HT[std_table[pos_in_table]][1] = k;
            pos_in_table++;
            codevalue++;
          }
          codevalue *= 2;
        }
        return HT;
      }
      function initHuffmanTbl() {
        YDC_HT = computeHuffmanTbl(std_dc_luminance_nrcodes, std_dc_luminance_values);
        UVDC_HT = computeHuffmanTbl(std_dc_chrominance_nrcodes, std_dc_chrominance_values);
        YAC_HT = computeHuffmanTbl(std_ac_luminance_nrcodes, std_ac_luminance_values);
        UVAC_HT = computeHuffmanTbl(std_ac_chrominance_nrcodes, std_ac_chrominance_values);
      }
      function initCategoryNumber() {
        var nrlower = 1;
        var nrupper = 2;
        for (var cat = 1; cat <= 15; cat++) {
          for (var nr = nrlower; nr < nrupper; nr++) {
            category[32767 + nr] = cat;
            bitcode[32767 + nr] = [];
            bitcode[32767 + nr][1] = cat;
            bitcode[32767 + nr][0] = nr;
          }
          for (var nrneg = -(nrupper - 1); nrneg <= -nrlower; nrneg++) {
            category[32767 + nrneg] = cat;
            bitcode[32767 + nrneg] = [];
            bitcode[32767 + nrneg][1] = cat;
            bitcode[32767 + nrneg][0] = nrupper - 1 + nrneg;
          }
          nrlower <<= 1;
          nrupper <<= 1;
        }
      }
      function initRGBYUVTable() {
        for (var i = 0; i < 256; i++) {
          RGB_YUV_TABLE[i] = 19595 * i;
          RGB_YUV_TABLE[i + 256 >> 0] = 38470 * i;
          RGB_YUV_TABLE[i + 512 >> 0] = 7471 * i + 32768;
          RGB_YUV_TABLE[i + 768 >> 0] = -11059 * i;
          RGB_YUV_TABLE[i + 1024 >> 0] = -21709 * i;
          RGB_YUV_TABLE[i + 1280 >> 0] = 32768 * i + 8421375;
          RGB_YUV_TABLE[i + 1536 >> 0] = -27439 * i;
          RGB_YUV_TABLE[i + 1792 >> 0] = -5329 * i;
        }
      }
      function writeBits(bs) {
        var value = bs[0];
        var posval = bs[1] - 1;
        while (posval >= 0) {
          if (value & 1 << posval) {
            bytenew |= 1 << bytepos;
          }
          posval--;
          bytepos--;
          if (bytepos < 0) {
            if (bytenew == 255) {
              writeByte(255);
              writeByte(0);
            } else {
              writeByte(bytenew);
            }
            bytepos = 7;
            bytenew = 0;
          }
        }
      }
      function writeByte(value) {
        byteout.push(value);
      }
      function writeWord(value) {
        writeByte(value >> 8 & 255);
        writeByte(value & 255);
      }
      function fDCTQuant(data, fdtbl) {
        var d0, d1, d2, d3, d4, d5, d6, d7;
        var dataOff = 0;
        var i;
        var I8 = 8;
        var I64 = 64;
        for (i = 0; i < I8; ++i) {
          d0 = data[dataOff];
          d1 = data[dataOff + 1];
          d2 = data[dataOff + 2];
          d3 = data[dataOff + 3];
          d4 = data[dataOff + 4];
          d5 = data[dataOff + 5];
          d6 = data[dataOff + 6];
          d7 = data[dataOff + 7];
          var tmp0 = d0 + d7;
          var tmp7 = d0 - d7;
          var tmp1 = d1 + d6;
          var tmp6 = d1 - d6;
          var tmp2 = d2 + d5;
          var tmp5 = d2 - d5;
          var tmp3 = d3 + d4;
          var tmp4 = d3 - d4;
          var tmp10 = tmp0 + tmp3;
          var tmp13 = tmp0 - tmp3;
          var tmp11 = tmp1 + tmp2;
          var tmp12 = tmp1 - tmp2;
          data[dataOff] = tmp10 + tmp11;
          data[dataOff + 4] = tmp10 - tmp11;
          var z1 = (tmp12 + tmp13) * 0.707106781;
          data[dataOff + 2] = tmp13 + z1;
          data[dataOff + 6] = tmp13 - z1;
          tmp10 = tmp4 + tmp5;
          tmp11 = tmp5 + tmp6;
          tmp12 = tmp6 + tmp7;
          var z5 = (tmp10 - tmp12) * 0.382683433;
          var z2 = 0.5411961 * tmp10 + z5;
          var z4 = 1.306562965 * tmp12 + z5;
          var z3 = tmp11 * 0.707106781;
          var z11 = tmp7 + z3;
          var z13 = tmp7 - z3;
          data[dataOff + 5] = z13 + z2;
          data[dataOff + 3] = z13 - z2;
          data[dataOff + 1] = z11 + z4;
          data[dataOff + 7] = z11 - z4;
          dataOff += 8;
        }
        dataOff = 0;
        for (i = 0; i < I8; ++i) {
          d0 = data[dataOff];
          d1 = data[dataOff + 8];
          d2 = data[dataOff + 16];
          d3 = data[dataOff + 24];
          d4 = data[dataOff + 32];
          d5 = data[dataOff + 40];
          d6 = data[dataOff + 48];
          d7 = data[dataOff + 56];
          var tmp0p2 = d0 + d7;
          var tmp7p2 = d0 - d7;
          var tmp1p2 = d1 + d6;
          var tmp6p2 = d1 - d6;
          var tmp2p2 = d2 + d5;
          var tmp5p2 = d2 - d5;
          var tmp3p2 = d3 + d4;
          var tmp4p2 = d3 - d4;
          var tmp10p2 = tmp0p2 + tmp3p2;
          var tmp13p2 = tmp0p2 - tmp3p2;
          var tmp11p2 = tmp1p2 + tmp2p2;
          var tmp12p2 = tmp1p2 - tmp2p2;
          data[dataOff] = tmp10p2 + tmp11p2;
          data[dataOff + 32] = tmp10p2 - tmp11p2;
          var z1p2 = (tmp12p2 + tmp13p2) * 0.707106781;
          data[dataOff + 16] = tmp13p2 + z1p2;
          data[dataOff + 48] = tmp13p2 - z1p2;
          tmp10p2 = tmp4p2 + tmp5p2;
          tmp11p2 = tmp5p2 + tmp6p2;
          tmp12p2 = tmp6p2 + tmp7p2;
          var z5p2 = (tmp10p2 - tmp12p2) * 0.382683433;
          var z2p2 = 0.5411961 * tmp10p2 + z5p2;
          var z4p2 = 1.306562965 * tmp12p2 + z5p2;
          var z3p2 = tmp11p2 * 0.707106781;
          var z11p2 = tmp7p2 + z3p2;
          var z13p2 = tmp7p2 - z3p2;
          data[dataOff + 40] = z13p2 + z2p2;
          data[dataOff + 24] = z13p2 - z2p2;
          data[dataOff + 8] = z11p2 + z4p2;
          data[dataOff + 56] = z11p2 - z4p2;
          dataOff++;
        }
        var fDCTQuant2;
        for (i = 0; i < I64; ++i) {
          fDCTQuant2 = data[i] * fdtbl[i];
          outputfDCTQuant[i] = fDCTQuant2 > 0 ? fDCTQuant2 + 0.5 | 0 : fDCTQuant2 - 0.5 | 0;
        }
        return outputfDCTQuant;
      }
      function writeAPP0() {
        writeWord(65504);
        writeWord(16);
        writeByte(74);
        writeByte(70);
        writeByte(73);
        writeByte(70);
        writeByte(0);
        writeByte(1);
        writeByte(1);
        writeByte(0);
        writeWord(1);
        writeWord(1);
        writeByte(0);
        writeByte(0);
      }
      function writeAPP1(exifBuffer) {
        if (!exifBuffer) return;
        writeWord(65505);
        if (exifBuffer[0] === 69 && exifBuffer[1] === 120 && exifBuffer[2] === 105 && exifBuffer[3] === 102) {
          writeWord(exifBuffer.length + 2);
        } else {
          writeWord(exifBuffer.length + 5 + 2);
          writeByte(69);
          writeByte(120);
          writeByte(105);
          writeByte(102);
          writeByte(0);
        }
        for (var i = 0; i < exifBuffer.length; i++) {
          writeByte(exifBuffer[i]);
        }
      }
      function writeSOF0(width, height) {
        writeWord(65472);
        writeWord(17);
        writeByte(8);
        writeWord(height);
        writeWord(width);
        writeByte(3);
        writeByte(1);
        writeByte(17);
        writeByte(0);
        writeByte(2);
        writeByte(17);
        writeByte(1);
        writeByte(3);
        writeByte(17);
        writeByte(1);
      }
      function writeDQT() {
        writeWord(65499);
        writeWord(132);
        writeByte(0);
        for (var i = 0; i < 64; i++) {
          writeByte(YTable[i]);
        }
        writeByte(1);
        for (var j = 0; j < 64; j++) {
          writeByte(UVTable[j]);
        }
      }
      function writeDHT() {
        writeWord(65476);
        writeWord(418);
        writeByte(0);
        for (var i = 0; i < 16; i++) {
          writeByte(std_dc_luminance_nrcodes[i + 1]);
        }
        for (var j = 0; j <= 11; j++) {
          writeByte(std_dc_luminance_values[j]);
        }
        writeByte(16);
        for (var k = 0; k < 16; k++) {
          writeByte(std_ac_luminance_nrcodes[k + 1]);
        }
        for (var l = 0; l <= 161; l++) {
          writeByte(std_ac_luminance_values[l]);
        }
        writeByte(1);
        for (var m = 0; m < 16; m++) {
          writeByte(std_dc_chrominance_nrcodes[m + 1]);
        }
        for (var n = 0; n <= 11; n++) {
          writeByte(std_dc_chrominance_values[n]);
        }
        writeByte(17);
        for (var o = 0; o < 16; o++) {
          writeByte(std_ac_chrominance_nrcodes[o + 1]);
        }
        for (var p = 0; p <= 161; p++) {
          writeByte(std_ac_chrominance_values[p]);
        }
      }
      function writeCOM(comments) {
        if (typeof comments === "undefined" || comments.constructor !== Array) return;
        comments.forEach((e) => {
          if (typeof e !== "string") return;
          writeWord(65534);
          var l = e.length;
          writeWord(l + 2);
          var i;
          for (i = 0; i < l; i++)
            writeByte(e.charCodeAt(i));
        });
      }
      function writeSOS() {
        writeWord(65498);
        writeWord(12);
        writeByte(3);
        writeByte(1);
        writeByte(0);
        writeByte(2);
        writeByte(17);
        writeByte(3);
        writeByte(17);
        writeByte(0);
        writeByte(63);
        writeByte(0);
      }
      function processDU(CDU, fdtbl, DC, HTDC, HTAC) {
        var EOB = HTAC[0];
        var M16zeroes = HTAC[240];
        var pos;
        var I16 = 16;
        var I63 = 63;
        var I64 = 64;
        var DU_DCT = fDCTQuant(CDU, fdtbl);
        for (var j = 0; j < I64; ++j) {
          DU[ZigZag[j]] = DU_DCT[j];
        }
        var Diff = DU[0] - DC;
        DC = DU[0];
        if (Diff == 0) {
          writeBits(HTDC[0]);
        } else {
          pos = 32767 + Diff;
          writeBits(HTDC[category[pos]]);
          writeBits(bitcode[pos]);
        }
        var end0pos = 63;
        for (; end0pos > 0 && DU[end0pos] == 0; end0pos--) {
        }
        ;
        if (end0pos == 0) {
          writeBits(EOB);
          return DC;
        }
        var i = 1;
        var lng;
        while (i <= end0pos) {
          var startpos = i;
          for (; DU[i] == 0 && i <= end0pos; ++i) {
          }
          var nrzeroes = i - startpos;
          if (nrzeroes >= I16) {
            lng = nrzeroes >> 4;
            for (var nrmarker = 1; nrmarker <= lng; ++nrmarker)
              writeBits(M16zeroes);
            nrzeroes = nrzeroes & 15;
          }
          pos = 32767 + DU[i];
          writeBits(HTAC[(nrzeroes << 4) + category[pos]]);
          writeBits(bitcode[pos]);
          i++;
        }
        if (end0pos != I63) {
          writeBits(EOB);
        }
        return DC;
      }
      function initCharLookupTable() {
        var sfcc = String.fromCharCode;
        for (var i = 0; i < 256; i++) {
          clt[i] = sfcc(i);
        }
      }
      this.encode = function(image, quality2) {
        var time_start = (/* @__PURE__ */ new Date()).getTime();
        if (quality2) setQuality(quality2);
        byteout = new Array();
        bytenew = 0;
        bytepos = 7;
        writeWord(65496);
        writeAPP0();
        writeCOM(image.comments);
        writeAPP1(image.exifBuffer);
        writeDQT();
        writeSOF0(image.width, image.height);
        writeDHT();
        writeSOS();
        var DCY = 0;
        var DCU = 0;
        var DCV = 0;
        bytenew = 0;
        bytepos = 7;
        this.encode.displayName = "_encode_";
        var imageData = image.data;
        var width = image.width;
        var height = image.height;
        var quadWidth = width * 4;
        var tripleWidth = width * 3;
        var x, y = 0;
        var r, g, b;
        var start, p, col, row, pos;
        while (y < height) {
          x = 0;
          while (x < quadWidth) {
            start = quadWidth * y + x;
            p = start;
            col = -1;
            row = 0;
            for (pos = 0; pos < 64; pos++) {
              row = pos >> 3;
              col = (pos & 7) * 4;
              p = start + row * quadWidth + col;
              if (y + row >= height) {
                p -= quadWidth * (y + 1 + row - height);
              }
              if (x + col >= quadWidth) {
                p -= x + col - quadWidth + 4;
              }
              r = imageData[p++];
              g = imageData[p++];
              b = imageData[p++];
              YDU[pos] = (RGB_YUV_TABLE[r] + RGB_YUV_TABLE[g + 256 >> 0] + RGB_YUV_TABLE[b + 512 >> 0] >> 16) - 128;
              UDU[pos] = (RGB_YUV_TABLE[r + 768 >> 0] + RGB_YUV_TABLE[g + 1024 >> 0] + RGB_YUV_TABLE[b + 1280 >> 0] >> 16) - 128;
              VDU[pos] = (RGB_YUV_TABLE[r + 1280 >> 0] + RGB_YUV_TABLE[g + 1536 >> 0] + RGB_YUV_TABLE[b + 1792 >> 0] >> 16) - 128;
            }
            DCY = processDU(YDU, fdtbl_Y, DCY, YDC_HT, YAC_HT);
            DCU = processDU(UDU, fdtbl_UV, DCU, UVDC_HT, UVAC_HT);
            DCV = processDU(VDU, fdtbl_UV, DCV, UVDC_HT, UVAC_HT);
            x += 32;
          }
          y += 8;
        }
        if (bytepos >= 0) {
          var fillbits = [];
          fillbits[1] = bytepos + 1;
          fillbits[0] = (1 << bytepos + 1) - 1;
          writeBits(fillbits);
        }
        writeWord(65497);
        if (typeof module2 === "undefined") return new Uint8Array(byteout);
        return Buffer.from(byteout);
        var jpegDataUri = "data:image/jpeg;base64," + btoa(byteout.join(""));
        byteout = [];
        var duration = (/* @__PURE__ */ new Date()).getTime() - time_start;
        return jpegDataUri;
      };
      function setQuality(quality2) {
        if (quality2 <= 0) {
          quality2 = 1;
        }
        if (quality2 > 100) {
          quality2 = 100;
        }
        if (currentQuality == quality2) return;
        var sf = 0;
        if (quality2 < 50) {
          sf = Math.floor(5e3 / quality2);
        } else {
          sf = Math.floor(200 - quality2 * 2);
        }
        initQuantTables(sf);
        currentQuality = quality2;
      }
      function init() {
        var time_start = (/* @__PURE__ */ new Date()).getTime();
        if (!quality) quality = 50;
        initCharLookupTable();
        initHuffmanTbl();
        initCategoryNumber();
        initRGBYUVTable();
        setQuality(quality);
        var duration = (/* @__PURE__ */ new Date()).getTime() - time_start;
      }
      init();
    }
    if (typeof module2 !== "undefined") {
      module2.exports = encode;
    } else if (typeof window !== "undefined") {
      window["jpeg-js"] = window["jpeg-js"] || {};
      window["jpeg-js"].encode = encode;
    }
    function encode(imgData, qu) {
      if (typeof qu === "undefined") qu = 50;
      var encoder = new JPEGEncoder(qu);
      var data = encoder.encode(imgData, qu);
      return {
        data,
        width: imgData.width,
        height: imgData.height
      };
    }
  }
});

// node_modules/jpeg-js/lib/decoder.js
var require_decoder = __commonJS({
  "node_modules/jpeg-js/lib/decoder.js"(exports2, module2) {
    var JpegImage = (function jpegImage() {
      "use strict";
      var dctZigZag = new Int32Array([
        0,
        1,
        8,
        16,
        9,
        2,
        3,
        10,
        17,
        24,
        32,
        25,
        18,
        11,
        4,
        5,
        12,
        19,
        26,
        33,
        40,
        48,
        41,
        34,
        27,
        20,
        13,
        6,
        7,
        14,
        21,
        28,
        35,
        42,
        49,
        56,
        57,
        50,
        43,
        36,
        29,
        22,
        15,
        23,
        30,
        37,
        44,
        51,
        58,
        59,
        52,
        45,
        38,
        31,
        39,
        46,
        53,
        60,
        61,
        54,
        47,
        55,
        62,
        63
      ]);
      var dctCos1 = 4017;
      var dctSin1 = 799;
      var dctCos3 = 3406;
      var dctSin3 = 2276;
      var dctCos6 = 1567;
      var dctSin6 = 3784;
      var dctSqrt2 = 5793;
      var dctSqrt1d2 = 2896;
      function constructor() {
      }
      function buildHuffmanTable(codeLengths, values) {
        var k = 0, code = [], i, j, length = 16;
        while (length > 0 && !codeLengths[length - 1])
          length--;
        code.push({ children: [], index: 0 });
        var p = code[0], q;
        for (i = 0; i < length; i++) {
          for (j = 0; j < codeLengths[i]; j++) {
            p = code.pop();
            p.children[p.index] = values[k];
            while (p.index > 0) {
              if (code.length === 0)
                throw new Error("Could not recreate Huffman Table");
              p = code.pop();
            }
            p.index++;
            code.push(p);
            while (code.length <= i) {
              code.push(q = { children: [], index: 0 });
              p.children[p.index] = q.children;
              p = q;
            }
            k++;
          }
          if (i + 1 < length) {
            code.push(q = { children: [], index: 0 });
            p.children[p.index] = q.children;
            p = q;
          }
        }
        return code[0].children;
      }
      function decodeScan(data, offset, frame, components, resetInterval, spectralStart, spectralEnd, successivePrev, successive, opts) {
        var precision = frame.precision;
        var samplesPerLine = frame.samplesPerLine;
        var scanLines = frame.scanLines;
        var mcusPerLine = frame.mcusPerLine;
        var progressive = frame.progressive;
        var maxH = frame.maxH, maxV = frame.maxV;
        var startOffset = offset, bitsData = 0, bitsCount = 0;
        function readBit() {
          if (bitsCount > 0) {
            bitsCount--;
            return bitsData >> bitsCount & 1;
          }
          bitsData = data[offset++];
          if (bitsData == 255) {
            var nextByte = data[offset++];
            if (nextByte) {
              throw new Error("unexpected marker: " + (bitsData << 8 | nextByte).toString(16));
            }
          }
          bitsCount = 7;
          return bitsData >>> 7;
        }
        function decodeHuffman(tree) {
          var node = tree, bit;
          while ((bit = readBit()) !== null) {
            node = node[bit];
            if (typeof node === "number")
              return node;
            if (typeof node !== "object")
              throw new Error("invalid huffman sequence");
          }
          return null;
        }
        function receive(length) {
          var n2 = 0;
          while (length > 0) {
            var bit = readBit();
            if (bit === null) return;
            n2 = n2 << 1 | bit;
            length--;
          }
          return n2;
        }
        function receiveAndExtend(length) {
          var n2 = receive(length);
          if (n2 >= 1 << length - 1)
            return n2;
          return n2 + (-1 << length) + 1;
        }
        function decodeBaseline(component2, zz) {
          var t = decodeHuffman(component2.huffmanTableDC);
          var diff = t === 0 ? 0 : receiveAndExtend(t);
          zz[0] = component2.pred += diff;
          var k2 = 1;
          while (k2 < 64) {
            var rs = decodeHuffman(component2.huffmanTableAC);
            var s = rs & 15, r = rs >> 4;
            if (s === 0) {
              if (r < 15)
                break;
              k2 += 16;
              continue;
            }
            k2 += r;
            var z = dctZigZag[k2];
            zz[z] = receiveAndExtend(s);
            k2++;
          }
        }
        function decodeDCFirst(component2, zz) {
          var t = decodeHuffman(component2.huffmanTableDC);
          var diff = t === 0 ? 0 : receiveAndExtend(t) << successive;
          zz[0] = component2.pred += diff;
        }
        function decodeDCSuccessive(component2, zz) {
          zz[0] |= readBit() << successive;
        }
        var eobrun = 0;
        function decodeACFirst(component2, zz) {
          if (eobrun > 0) {
            eobrun--;
            return;
          }
          var k2 = spectralStart, e = spectralEnd;
          while (k2 <= e) {
            var rs = decodeHuffman(component2.huffmanTableAC);
            var s = rs & 15, r = rs >> 4;
            if (s === 0) {
              if (r < 15) {
                eobrun = receive(r) + (1 << r) - 1;
                break;
              }
              k2 += 16;
              continue;
            }
            k2 += r;
            var z = dctZigZag[k2];
            zz[z] = receiveAndExtend(s) * (1 << successive);
            k2++;
          }
        }
        var successiveACState = 0, successiveACNextValue;
        function decodeACSuccessive(component2, zz) {
          var k2 = spectralStart, e = spectralEnd, r = 0;
          while (k2 <= e) {
            var z = dctZigZag[k2];
            var direction = zz[z] < 0 ? -1 : 1;
            switch (successiveACState) {
              case 0:
                var rs = decodeHuffman(component2.huffmanTableAC);
                var s = rs & 15, r = rs >> 4;
                if (s === 0) {
                  if (r < 15) {
                    eobrun = receive(r) + (1 << r);
                    successiveACState = 4;
                  } else {
                    r = 16;
                    successiveACState = 1;
                  }
                } else {
                  if (s !== 1)
                    throw new Error("invalid ACn encoding");
                  successiveACNextValue = receiveAndExtend(s);
                  successiveACState = r ? 2 : 3;
                }
                continue;
              case 1:
              // skipping r zero items
              case 2:
                if (zz[z])
                  zz[z] += (readBit() << successive) * direction;
                else {
                  r--;
                  if (r === 0)
                    successiveACState = successiveACState == 2 ? 3 : 0;
                }
                break;
              case 3:
                if (zz[z])
                  zz[z] += (readBit() << successive) * direction;
                else {
                  zz[z] = successiveACNextValue << successive;
                  successiveACState = 0;
                }
                break;
              case 4:
                if (zz[z])
                  zz[z] += (readBit() << successive) * direction;
                break;
            }
            k2++;
          }
          if (successiveACState === 4) {
            eobrun--;
            if (eobrun === 0)
              successiveACState = 0;
          }
        }
        function decodeMcu(component2, decode2, mcu2, row, col) {
          var mcuRow = mcu2 / mcusPerLine | 0;
          var mcuCol = mcu2 % mcusPerLine;
          var blockRow = mcuRow * component2.v + row;
          var blockCol = mcuCol * component2.h + col;
          if (component2.blocks[blockRow] === void 0 && opts.tolerantDecoding)
            return;
          decode2(component2, component2.blocks[blockRow][blockCol]);
        }
        function decodeBlock(component2, decode2, mcu2) {
          var blockRow = mcu2 / component2.blocksPerLine | 0;
          var blockCol = mcu2 % component2.blocksPerLine;
          if (component2.blocks[blockRow] === void 0 && opts.tolerantDecoding)
            return;
          decode2(component2, component2.blocks[blockRow][blockCol]);
        }
        var componentsLength = components.length;
        var component, i, j, k, n;
        var decodeFn;
        if (progressive) {
          if (spectralStart === 0)
            decodeFn = successivePrev === 0 ? decodeDCFirst : decodeDCSuccessive;
          else
            decodeFn = successivePrev === 0 ? decodeACFirst : decodeACSuccessive;
        } else {
          decodeFn = decodeBaseline;
        }
        var mcu = 0, marker;
        var mcuExpected;
        if (componentsLength == 1) {
          mcuExpected = components[0].blocksPerLine * components[0].blocksPerColumn;
        } else {
          mcuExpected = mcusPerLine * frame.mcusPerColumn;
        }
        if (!resetInterval) resetInterval = mcuExpected;
        var h, v;
        while (mcu < mcuExpected) {
          for (i = 0; i < componentsLength; i++)
            components[i].pred = 0;
          eobrun = 0;
          if (componentsLength == 1) {
            component = components[0];
            for (n = 0; n < resetInterval; n++) {
              decodeBlock(component, decodeFn, mcu);
              mcu++;
            }
          } else {
            for (n = 0; n < resetInterval; n++) {
              for (i = 0; i < componentsLength; i++) {
                component = components[i];
                h = component.h;
                v = component.v;
                for (j = 0; j < v; j++) {
                  for (k = 0; k < h; k++) {
                    decodeMcu(component, decodeFn, mcu, j, k);
                  }
                }
              }
              mcu++;
              if (mcu === mcuExpected) break;
            }
          }
          if (mcu === mcuExpected) {
            do {
              if (data[offset] === 255) {
                if (data[offset + 1] !== 0) {
                  break;
                }
              }
              offset += 1;
            } while (offset < data.length - 2);
          }
          bitsCount = 0;
          marker = data[offset] << 8 | data[offset + 1];
          if (marker < 65280) {
            throw new Error("marker was not found");
          }
          if (marker >= 65488 && marker <= 65495) {
            offset += 2;
          } else
            break;
        }
        return offset - startOffset;
      }
      function buildComponentData(frame, component) {
        var lines = [];
        var blocksPerLine = component.blocksPerLine;
        var blocksPerColumn = component.blocksPerColumn;
        var samplesPerLine = blocksPerLine << 3;
        var R = new Int32Array(64), r = new Uint8Array(64);
        function quantizeAndInverse(zz, dataOut, dataIn) {
          var qt = component.quantizationTable;
          var v0, v1, v2, v3, v4, v5, v6, v7, t;
          var p = dataIn;
          var i2;
          for (i2 = 0; i2 < 64; i2++)
            p[i2] = zz[i2] * qt[i2];
          for (i2 = 0; i2 < 8; ++i2) {
            var row = 8 * i2;
            if (p[1 + row] == 0 && p[2 + row] == 0 && p[3 + row] == 0 && p[4 + row] == 0 && p[5 + row] == 0 && p[6 + row] == 0 && p[7 + row] == 0) {
              t = dctSqrt2 * p[0 + row] + 512 >> 10;
              p[0 + row] = t;
              p[1 + row] = t;
              p[2 + row] = t;
              p[3 + row] = t;
              p[4 + row] = t;
              p[5 + row] = t;
              p[6 + row] = t;
              p[7 + row] = t;
              continue;
            }
            v0 = dctSqrt2 * p[0 + row] + 128 >> 8;
            v1 = dctSqrt2 * p[4 + row] + 128 >> 8;
            v2 = p[2 + row];
            v3 = p[6 + row];
            v4 = dctSqrt1d2 * (p[1 + row] - p[7 + row]) + 128 >> 8;
            v7 = dctSqrt1d2 * (p[1 + row] + p[7 + row]) + 128 >> 8;
            v5 = p[3 + row] << 4;
            v6 = p[5 + row] << 4;
            t = v0 - v1 + 1 >> 1;
            v0 = v0 + v1 + 1 >> 1;
            v1 = t;
            t = v2 * dctSin6 + v3 * dctCos6 + 128 >> 8;
            v2 = v2 * dctCos6 - v3 * dctSin6 + 128 >> 8;
            v3 = t;
            t = v4 - v6 + 1 >> 1;
            v4 = v4 + v6 + 1 >> 1;
            v6 = t;
            t = v7 + v5 + 1 >> 1;
            v5 = v7 - v5 + 1 >> 1;
            v7 = t;
            t = v0 - v3 + 1 >> 1;
            v0 = v0 + v3 + 1 >> 1;
            v3 = t;
            t = v1 - v2 + 1 >> 1;
            v1 = v1 + v2 + 1 >> 1;
            v2 = t;
            t = v4 * dctSin3 + v7 * dctCos3 + 2048 >> 12;
            v4 = v4 * dctCos3 - v7 * dctSin3 + 2048 >> 12;
            v7 = t;
            t = v5 * dctSin1 + v6 * dctCos1 + 2048 >> 12;
            v5 = v5 * dctCos1 - v6 * dctSin1 + 2048 >> 12;
            v6 = t;
            p[0 + row] = v0 + v7;
            p[7 + row] = v0 - v7;
            p[1 + row] = v1 + v6;
            p[6 + row] = v1 - v6;
            p[2 + row] = v2 + v5;
            p[5 + row] = v2 - v5;
            p[3 + row] = v3 + v4;
            p[4 + row] = v3 - v4;
          }
          for (i2 = 0; i2 < 8; ++i2) {
            var col = i2;
            if (p[1 * 8 + col] == 0 && p[2 * 8 + col] == 0 && p[3 * 8 + col] == 0 && p[4 * 8 + col] == 0 && p[5 * 8 + col] == 0 && p[6 * 8 + col] == 0 && p[7 * 8 + col] == 0) {
              t = dctSqrt2 * dataIn[i2 + 0] + 8192 >> 14;
              p[0 * 8 + col] = t;
              p[1 * 8 + col] = t;
              p[2 * 8 + col] = t;
              p[3 * 8 + col] = t;
              p[4 * 8 + col] = t;
              p[5 * 8 + col] = t;
              p[6 * 8 + col] = t;
              p[7 * 8 + col] = t;
              continue;
            }
            v0 = dctSqrt2 * p[0 * 8 + col] + 2048 >> 12;
            v1 = dctSqrt2 * p[4 * 8 + col] + 2048 >> 12;
            v2 = p[2 * 8 + col];
            v3 = p[6 * 8 + col];
            v4 = dctSqrt1d2 * (p[1 * 8 + col] - p[7 * 8 + col]) + 2048 >> 12;
            v7 = dctSqrt1d2 * (p[1 * 8 + col] + p[7 * 8 + col]) + 2048 >> 12;
            v5 = p[3 * 8 + col];
            v6 = p[5 * 8 + col];
            t = v0 - v1 + 1 >> 1;
            v0 = v0 + v1 + 1 >> 1;
            v1 = t;
            t = v2 * dctSin6 + v3 * dctCos6 + 2048 >> 12;
            v2 = v2 * dctCos6 - v3 * dctSin6 + 2048 >> 12;
            v3 = t;
            t = v4 - v6 + 1 >> 1;
            v4 = v4 + v6 + 1 >> 1;
            v6 = t;
            t = v7 + v5 + 1 >> 1;
            v5 = v7 - v5 + 1 >> 1;
            v7 = t;
            t = v0 - v3 + 1 >> 1;
            v0 = v0 + v3 + 1 >> 1;
            v3 = t;
            t = v1 - v2 + 1 >> 1;
            v1 = v1 + v2 + 1 >> 1;
            v2 = t;
            t = v4 * dctSin3 + v7 * dctCos3 + 2048 >> 12;
            v4 = v4 * dctCos3 - v7 * dctSin3 + 2048 >> 12;
            v7 = t;
            t = v5 * dctSin1 + v6 * dctCos1 + 2048 >> 12;
            v5 = v5 * dctCos1 - v6 * dctSin1 + 2048 >> 12;
            v6 = t;
            p[0 * 8 + col] = v0 + v7;
            p[7 * 8 + col] = v0 - v7;
            p[1 * 8 + col] = v1 + v6;
            p[6 * 8 + col] = v1 - v6;
            p[2 * 8 + col] = v2 + v5;
            p[5 * 8 + col] = v2 - v5;
            p[3 * 8 + col] = v3 + v4;
            p[4 * 8 + col] = v3 - v4;
          }
          for (i2 = 0; i2 < 64; ++i2) {
            var sample2 = 128 + (p[i2] + 8 >> 4);
            dataOut[i2] = sample2 < 0 ? 0 : sample2 > 255 ? 255 : sample2;
          }
        }
        requestMemoryAllocation(samplesPerLine * blocksPerColumn * 8);
        var i, j;
        for (var blockRow = 0; blockRow < blocksPerColumn; blockRow++) {
          var scanLine = blockRow << 3;
          for (i = 0; i < 8; i++)
            lines.push(new Uint8Array(samplesPerLine));
          for (var blockCol = 0; blockCol < blocksPerLine; blockCol++) {
            quantizeAndInverse(component.blocks[blockRow][blockCol], r, R);
            var offset = 0, sample = blockCol << 3;
            for (j = 0; j < 8; j++) {
              var line = lines[scanLine + j];
              for (i = 0; i < 8; i++)
                line[sample + i] = r[offset++];
            }
          }
        }
        return lines;
      }
      function clampTo8bit(a) {
        return a < 0 ? 0 : a > 255 ? 255 : a;
      }
      constructor.prototype = {
        load: function load(path) {
          var xhr = new XMLHttpRequest();
          xhr.open("GET", path, true);
          xhr.responseType = "arraybuffer";
          xhr.onload = (function() {
            var data = new Uint8Array(xhr.response || xhr.mozResponseArrayBuffer);
            this.parse(data);
            if (this.onload)
              this.onload();
          }).bind(this);
          xhr.send(null);
        },
        parse: function parse(data) {
          var maxResolutionInPixels = this.opts.maxResolutionInMP * 1e3 * 1e3;
          var offset = 0, length = data.length;
          function readUint16() {
            var value = data[offset] << 8 | data[offset + 1];
            offset += 2;
            return value;
          }
          function readDataBlock() {
            var length2 = readUint16();
            var array = data.subarray(offset, offset + length2 - 2);
            offset += array.length;
            return array;
          }
          function prepareComponents(frame2) {
            var maxH2 = 1, maxV2 = 1;
            var component2, componentId2;
            for (componentId2 in frame2.components) {
              if (frame2.components.hasOwnProperty(componentId2)) {
                component2 = frame2.components[componentId2];
                if (maxH2 < component2.h) maxH2 = component2.h;
                if (maxV2 < component2.v) maxV2 = component2.v;
              }
            }
            var mcusPerLine = Math.ceil(frame2.samplesPerLine / 8 / maxH2);
            var mcusPerColumn = Math.ceil(frame2.scanLines / 8 / maxV2);
            for (componentId2 in frame2.components) {
              if (frame2.components.hasOwnProperty(componentId2)) {
                component2 = frame2.components[componentId2];
                var blocksPerLine = Math.ceil(Math.ceil(frame2.samplesPerLine / 8) * component2.h / maxH2);
                var blocksPerColumn = Math.ceil(Math.ceil(frame2.scanLines / 8) * component2.v / maxV2);
                var blocksPerLineForMcu = mcusPerLine * component2.h;
                var blocksPerColumnForMcu = mcusPerColumn * component2.v;
                var blocksToAllocate = blocksPerColumnForMcu * blocksPerLineForMcu;
                var blocks = [];
                requestMemoryAllocation(blocksToAllocate * 256);
                for (var i2 = 0; i2 < blocksPerColumnForMcu; i2++) {
                  var row = [];
                  for (var j2 = 0; j2 < blocksPerLineForMcu; j2++)
                    row.push(new Int32Array(64));
                  blocks.push(row);
                }
                component2.blocksPerLine = blocksPerLine;
                component2.blocksPerColumn = blocksPerColumn;
                component2.blocks = blocks;
              }
            }
            frame2.maxH = maxH2;
            frame2.maxV = maxV2;
            frame2.mcusPerLine = mcusPerLine;
            frame2.mcusPerColumn = mcusPerColumn;
          }
          var jfif = null;
          var adobe = null;
          var pixels = null;
          var frame, resetInterval;
          var quantizationTables = [], frames = [];
          var huffmanTablesAC = [], huffmanTablesDC = [];
          var fileMarker = readUint16();
          var malformedDataOffset = -1;
          this.comments = [];
          if (fileMarker != 65496) {
            throw new Error("SOI not found");
          }
          fileMarker = readUint16();
          while (fileMarker != 65497) {
            var i, j, l;
            switch (fileMarker) {
              case 65280:
                break;
              case 65504:
              // APP0 (Application Specific)
              case 65505:
              // APP1
              case 65506:
              // APP2
              case 65507:
              // APP3
              case 65508:
              // APP4
              case 65509:
              // APP5
              case 65510:
              // APP6
              case 65511:
              // APP7
              case 65512:
              // APP8
              case 65513:
              // APP9
              case 65514:
              // APP10
              case 65515:
              // APP11
              case 65516:
              // APP12
              case 65517:
              // APP13
              case 65518:
              // APP14
              case 65519:
              // APP15
              case 65534:
                var appData = readDataBlock();
                if (fileMarker === 65534) {
                  var comment = String.fromCharCode.apply(null, appData);
                  this.comments.push(comment);
                }
                if (fileMarker === 65504) {
                  if (appData[0] === 74 && appData[1] === 70 && appData[2] === 73 && appData[3] === 70 && appData[4] === 0) {
                    jfif = {
                      version: { major: appData[5], minor: appData[6] },
                      densityUnits: appData[7],
                      xDensity: appData[8] << 8 | appData[9],
                      yDensity: appData[10] << 8 | appData[11],
                      thumbWidth: appData[12],
                      thumbHeight: appData[13],
                      thumbData: appData.subarray(14, 14 + 3 * appData[12] * appData[13])
                    };
                  }
                }
                if (fileMarker === 65505) {
                  if (appData[0] === 69 && appData[1] === 120 && appData[2] === 105 && appData[3] === 102 && appData[4] === 0) {
                    this.exifBuffer = appData.subarray(5, appData.length);
                  }
                }
                if (fileMarker === 65518) {
                  if (appData[0] === 65 && appData[1] === 100 && appData[2] === 111 && appData[3] === 98 && appData[4] === 101 && appData[5] === 0) {
                    adobe = {
                      version: appData[6],
                      flags0: appData[7] << 8 | appData[8],
                      flags1: appData[9] << 8 | appData[10],
                      transformCode: appData[11]
                    };
                  }
                }
                break;
              case 65499:
                var quantizationTablesLength = readUint16();
                var quantizationTablesEnd = quantizationTablesLength + offset - 2;
                while (offset < quantizationTablesEnd) {
                  var quantizationTableSpec = data[offset++];
                  requestMemoryAllocation(64 * 4);
                  var tableData = new Int32Array(64);
                  if (quantizationTableSpec >> 4 === 0) {
                    for (j = 0; j < 64; j++) {
                      var z = dctZigZag[j];
                      tableData[z] = data[offset++];
                    }
                  } else if (quantizationTableSpec >> 4 === 1) {
                    for (j = 0; j < 64; j++) {
                      var z = dctZigZag[j];
                      tableData[z] = readUint16();
                    }
                  } else
                    throw new Error("DQT: invalid table spec");
                  quantizationTables[quantizationTableSpec & 15] = tableData;
                }
                break;
              case 65472:
              // SOF0 (Start of Frame, Baseline DCT)
              case 65473:
              // SOF1 (Start of Frame, Extended DCT)
              case 65474:
                readUint16();
                frame = {};
                frame.extended = fileMarker === 65473;
                frame.progressive = fileMarker === 65474;
                frame.precision = data[offset++];
                frame.scanLines = readUint16();
                frame.samplesPerLine = readUint16();
                frame.components = {};
                frame.componentsOrder = [];
                var pixelsInFrame = frame.scanLines * frame.samplesPerLine;
                if (pixelsInFrame > maxResolutionInPixels) {
                  var exceededAmount = Math.ceil((pixelsInFrame - maxResolutionInPixels) / 1e6);
                  throw new Error(`maxResolutionInMP limit exceeded by ${exceededAmount}MP`);
                }
                var componentsCount = data[offset++], componentId;
                var maxH = 0, maxV = 0;
                for (i = 0; i < componentsCount; i++) {
                  componentId = data[offset];
                  var h = data[offset + 1] >> 4;
                  var v = data[offset + 1] & 15;
                  var qId = data[offset + 2];
                  if (h <= 0 || v <= 0) {
                    throw new Error("Invalid sampling factor, expected values above 0");
                  }
                  frame.componentsOrder.push(componentId);
                  frame.components[componentId] = {
                    h,
                    v,
                    quantizationIdx: qId
                  };
                  offset += 3;
                }
                prepareComponents(frame);
                frames.push(frame);
                break;
              case 65476:
                var huffmanLength = readUint16();
                for (i = 2; i < huffmanLength; ) {
                  var huffmanTableSpec = data[offset++];
                  var codeLengths = new Uint8Array(16);
                  var codeLengthSum = 0;
                  for (j = 0; j < 16; j++, offset++) {
                    codeLengthSum += codeLengths[j] = data[offset];
                  }
                  requestMemoryAllocation(16 + codeLengthSum);
                  var huffmanValues = new Uint8Array(codeLengthSum);
                  for (j = 0; j < codeLengthSum; j++, offset++)
                    huffmanValues[j] = data[offset];
                  i += 17 + codeLengthSum;
                  (huffmanTableSpec >> 4 === 0 ? huffmanTablesDC : huffmanTablesAC)[huffmanTableSpec & 15] = buildHuffmanTable(codeLengths, huffmanValues);
                }
                break;
              case 65501:
                readUint16();
                resetInterval = readUint16();
                break;
              case 65500:
                readUint16();
                readUint16();
                break;
              case 65498:
                var scanLength = readUint16();
                var selectorsCount = data[offset++];
                var components = [], component;
                for (i = 0; i < selectorsCount; i++) {
                  component = frame.components[data[offset++]];
                  var tableSpec = data[offset++];
                  component.huffmanTableDC = huffmanTablesDC[tableSpec >> 4];
                  component.huffmanTableAC = huffmanTablesAC[tableSpec & 15];
                  components.push(component);
                }
                var spectralStart = data[offset++];
                var spectralEnd = data[offset++];
                var successiveApproximation = data[offset++];
                var processed = decodeScan(
                  data,
                  offset,
                  frame,
                  components,
                  resetInterval,
                  spectralStart,
                  spectralEnd,
                  successiveApproximation >> 4,
                  successiveApproximation & 15,
                  this.opts
                );
                offset += processed;
                break;
              case 65535:
                if (data[offset] !== 255) {
                  offset--;
                }
                break;
              default:
                if (data[offset - 3] == 255 && data[offset - 2] >= 192 && data[offset - 2] <= 254) {
                  offset -= 3;
                  break;
                } else if (fileMarker === 224 || fileMarker == 225) {
                  if (malformedDataOffset !== -1) {
                    throw new Error(`first unknown JPEG marker at offset ${malformedDataOffset.toString(16)}, second unknown JPEG marker ${fileMarker.toString(16)} at offset ${(offset - 1).toString(16)}`);
                  }
                  malformedDataOffset = offset - 1;
                  const nextOffset = readUint16();
                  if (data[offset + nextOffset - 2] === 255) {
                    offset += nextOffset - 2;
                    break;
                  }
                }
                throw new Error("unknown JPEG marker " + fileMarker.toString(16));
            }
            fileMarker = readUint16();
          }
          if (frames.length != 1)
            throw new Error("only single frame JPEGs supported");
          for (var i = 0; i < frames.length; i++) {
            var cp = frames[i].components;
            for (var j in cp) {
              cp[j].quantizationTable = quantizationTables[cp[j].quantizationIdx];
              delete cp[j].quantizationIdx;
            }
          }
          this.width = frame.samplesPerLine;
          this.height = frame.scanLines;
          this.jfif = jfif;
          this.adobe = adobe;
          this.components = [];
          for (var i = 0; i < frame.componentsOrder.length; i++) {
            var component = frame.components[frame.componentsOrder[i]];
            this.components.push({
              lines: buildComponentData(frame, component),
              scaleX: component.h / frame.maxH,
              scaleY: component.v / frame.maxV
            });
          }
        },
        getData: function getData(width, height) {
          var scaleX = this.width / width, scaleY = this.height / height;
          var component1, component2, component3, component4;
          var component1Line, component2Line, component3Line, component4Line;
          var x, y;
          var offset = 0;
          var Y, Cb, Cr, K, C, M, Ye, R, G, B;
          var colorTransform;
          var dataLength = width * height * this.components.length;
          requestMemoryAllocation(dataLength);
          var data = new Uint8Array(dataLength);
          switch (this.components.length) {
            case 1:
              component1 = this.components[0];
              for (y = 0; y < height; y++) {
                component1Line = component1.lines[0 | y * component1.scaleY * scaleY];
                for (x = 0; x < width; x++) {
                  Y = component1Line[0 | x * component1.scaleX * scaleX];
                  data[offset++] = Y;
                }
              }
              break;
            case 2:
              component1 = this.components[0];
              component2 = this.components[1];
              for (y = 0; y < height; y++) {
                component1Line = component1.lines[0 | y * component1.scaleY * scaleY];
                component2Line = component2.lines[0 | y * component2.scaleY * scaleY];
                for (x = 0; x < width; x++) {
                  Y = component1Line[0 | x * component1.scaleX * scaleX];
                  data[offset++] = Y;
                  Y = component2Line[0 | x * component2.scaleX * scaleX];
                  data[offset++] = Y;
                }
              }
              break;
            case 3:
              colorTransform = true;
              if (this.adobe && this.adobe.transformCode)
                colorTransform = true;
              else if (typeof this.opts.colorTransform !== "undefined")
                colorTransform = !!this.opts.colorTransform;
              component1 = this.components[0];
              component2 = this.components[1];
              component3 = this.components[2];
              for (y = 0; y < height; y++) {
                component1Line = component1.lines[0 | y * component1.scaleY * scaleY];
                component2Line = component2.lines[0 | y * component2.scaleY * scaleY];
                component3Line = component3.lines[0 | y * component3.scaleY * scaleY];
                for (x = 0; x < width; x++) {
                  if (!colorTransform) {
                    R = component1Line[0 | x * component1.scaleX * scaleX];
                    G = component2Line[0 | x * component2.scaleX * scaleX];
                    B = component3Line[0 | x * component3.scaleX * scaleX];
                  } else {
                    Y = component1Line[0 | x * component1.scaleX * scaleX];
                    Cb = component2Line[0 | x * component2.scaleX * scaleX];
                    Cr = component3Line[0 | x * component3.scaleX * scaleX];
                    R = clampTo8bit(Y + 1.402 * (Cr - 128));
                    G = clampTo8bit(Y - 0.3441363 * (Cb - 128) - 0.71413636 * (Cr - 128));
                    B = clampTo8bit(Y + 1.772 * (Cb - 128));
                  }
                  data[offset++] = R;
                  data[offset++] = G;
                  data[offset++] = B;
                }
              }
              break;
            case 4:
              if (!this.adobe)
                throw new Error("Unsupported color mode (4 components)");
              colorTransform = false;
              if (this.adobe && this.adobe.transformCode)
                colorTransform = true;
              else if (typeof this.opts.colorTransform !== "undefined")
                colorTransform = !!this.opts.colorTransform;
              component1 = this.components[0];
              component2 = this.components[1];
              component3 = this.components[2];
              component4 = this.components[3];
              for (y = 0; y < height; y++) {
                component1Line = component1.lines[0 | y * component1.scaleY * scaleY];
                component2Line = component2.lines[0 | y * component2.scaleY * scaleY];
                component3Line = component3.lines[0 | y * component3.scaleY * scaleY];
                component4Line = component4.lines[0 | y * component4.scaleY * scaleY];
                for (x = 0; x < width; x++) {
                  if (!colorTransform) {
                    C = component1Line[0 | x * component1.scaleX * scaleX];
                    M = component2Line[0 | x * component2.scaleX * scaleX];
                    Ye = component3Line[0 | x * component3.scaleX * scaleX];
                    K = component4Line[0 | x * component4.scaleX * scaleX];
                  } else {
                    Y = component1Line[0 | x * component1.scaleX * scaleX];
                    Cb = component2Line[0 | x * component2.scaleX * scaleX];
                    Cr = component3Line[0 | x * component3.scaleX * scaleX];
                    K = component4Line[0 | x * component4.scaleX * scaleX];
                    C = 255 - clampTo8bit(Y + 1.402 * (Cr - 128));
                    M = 255 - clampTo8bit(Y - 0.3441363 * (Cb - 128) - 0.71413636 * (Cr - 128));
                    Ye = 255 - clampTo8bit(Y + 1.772 * (Cb - 128));
                  }
                  data[offset++] = 255 - C;
                  data[offset++] = 255 - M;
                  data[offset++] = 255 - Ye;
                  data[offset++] = 255 - K;
                }
              }
              break;
            default:
              throw new Error("Unsupported color mode");
          }
          return data;
        },
        copyToImageData: function copyToImageData(imageData, formatAsRGBA) {
          var width = imageData.width, height = imageData.height;
          var imageDataArray = imageData.data;
          var data = this.getData(width, height);
          var i = 0, j = 0, x, y;
          var Y, K, C, M, R, G, B;
          switch (this.components.length) {
            case 1:
              for (y = 0; y < height; y++) {
                for (x = 0; x < width; x++) {
                  Y = data[i++];
                  imageDataArray[j++] = Y;
                  imageDataArray[j++] = Y;
                  imageDataArray[j++] = Y;
                  if (formatAsRGBA) {
                    imageDataArray[j++] = 255;
                  }
                }
              }
              break;
            case 3:
              for (y = 0; y < height; y++) {
                for (x = 0; x < width; x++) {
                  R = data[i++];
                  G = data[i++];
                  B = data[i++];
                  imageDataArray[j++] = R;
                  imageDataArray[j++] = G;
                  imageDataArray[j++] = B;
                  if (formatAsRGBA) {
                    imageDataArray[j++] = 255;
                  }
                }
              }
              break;
            case 4:
              for (y = 0; y < height; y++) {
                for (x = 0; x < width; x++) {
                  C = data[i++];
                  M = data[i++];
                  Y = data[i++];
                  K = data[i++];
                  R = 255 - clampTo8bit(C * (1 - K / 255) + K);
                  G = 255 - clampTo8bit(M * (1 - K / 255) + K);
                  B = 255 - clampTo8bit(Y * (1 - K / 255) + K);
                  imageDataArray[j++] = R;
                  imageDataArray[j++] = G;
                  imageDataArray[j++] = B;
                  if (formatAsRGBA) {
                    imageDataArray[j++] = 255;
                  }
                }
              }
              break;
            default:
              throw new Error("Unsupported color mode");
          }
        }
      };
      var totalBytesAllocated = 0;
      var maxMemoryUsageBytes = 0;
      function requestMemoryAllocation(increaseAmount = 0) {
        var totalMemoryImpactBytes = totalBytesAllocated + increaseAmount;
        if (totalMemoryImpactBytes > maxMemoryUsageBytes) {
          var exceededAmount = Math.ceil((totalMemoryImpactBytes - maxMemoryUsageBytes) / 1024 / 1024);
          throw new Error(`maxMemoryUsageInMB limit exceeded by at least ${exceededAmount}MB`);
        }
        totalBytesAllocated = totalMemoryImpactBytes;
      }
      constructor.resetMaxMemoryUsage = function(maxMemoryUsageBytes_) {
        totalBytesAllocated = 0;
        maxMemoryUsageBytes = maxMemoryUsageBytes_;
      };
      constructor.getBytesAllocated = function() {
        return totalBytesAllocated;
      };
      constructor.requestMemoryAllocation = requestMemoryAllocation;
      return constructor;
    })();
    if (typeof module2 !== "undefined") {
      module2.exports = decode;
    } else if (typeof window !== "undefined") {
      window["jpeg-js"] = window["jpeg-js"] || {};
      window["jpeg-js"].decode = decode;
    }
    function decode(jpegData, userOpts = {}) {
      var defaultOpts = {
        // "undefined" means "Choose whether to transform colors based on the image’s color model."
        colorTransform: void 0,
        useTArray: false,
        formatAsRGBA: true,
        tolerantDecoding: true,
        maxResolutionInMP: 100,
        // Don't decode more than 100 megapixels
        maxMemoryUsageInMB: 512
        // Don't decode if memory footprint is more than 512MB
      };
      var opts = { ...defaultOpts, ...userOpts };
      var arr = new Uint8Array(jpegData);
      var decoder = new JpegImage();
      decoder.opts = opts;
      JpegImage.resetMaxMemoryUsage(opts.maxMemoryUsageInMB * 1024 * 1024);
      decoder.parse(arr);
      var channels = opts.formatAsRGBA ? 4 : 3;
      var bytesNeeded = decoder.width * decoder.height * channels;
      try {
        JpegImage.requestMemoryAllocation(bytesNeeded);
        var image = {
          width: decoder.width,
          height: decoder.height,
          exifBuffer: decoder.exifBuffer,
          data: opts.useTArray ? new Uint8Array(bytesNeeded) : Buffer.alloc(bytesNeeded)
        };
        if (decoder.comments.length > 0) {
          image["comments"] = decoder.comments;
        }
      } catch (err) {
        if (err instanceof RangeError) {
          throw new Error("Could not allocate enough memory for the image. Required: " + bytesNeeded);
        }
        if (err instanceof ReferenceError) {
          if (err.message === "Buffer is not defined") {
            throw new Error("Buffer is not globally defined in this environment. Consider setting useTArray to true");
          }
        }
        throw err;
      }
      decoder.copyToImageData(image, opts.formatAsRGBA);
      return image;
    }
  }
});

// node_modules/jpeg-js/index.js
var require_jpeg_js = __commonJS({
  "node_modules/jpeg-js/index.js"(exports2, module2) {
    var encode = require_encoder();
    var decode = require_decoder();
    module2.exports = {
      encode,
      decode
    };
  }
});

// src/pics.js
var require_pics = __commonJS({
  "src/pics.js"(exports2, module2) {
    var { fork } = require("child_process");
    var fs = require("fs");
    var path = require("path");
    var crypto = require("crypto");
    var zlib = require("zlib");
    var { PNG } = require_png();
    var jpeg = require_jpeg_js();
    function decode(buf) {
      let p = 8, w = 0, h = 0, ct = 0, ok = true;
      const z = [];
      while (p + 8 <= buf.length) {
        const n = buf.readUInt32BE(p), t = buf.toString("latin1", p + 4, p + 8), d = buf.subarray(p + 8, p + 8 + n);
        p += 12 + n;
        if (t === "IHDR") {
          w = d.readUInt32BE(0);
          h = d.readUInt32BE(4);
          ct = d[9];
          ok = d[8] === 8 && (ct === 2 || ct === 6) && !d[12];
          if (w * h > 3e7) throw new Error("图片太大");
        } else if (t === "tRNS") ok = false;
        else if (t === "IDAT") z.push(d);
        else if (t === "IEND") break;
      }
      if (!ok) {
        const g = PNG.sync.read(buf);
        return { data: g.data, width: g.width, height: g.height };
      }
      const c = ct === 6 ? 4 : 3, L = w * c, raw = zlib.inflateSync(z.length === 1 ? z[0] : Buffer.concat(z), { maxOutputLength: (L + 1) * h + 1024 });
      for (let y = 0; y < h; y++) {
        const f = raw[y * (L + 1)], o = y * (L + 1) + 1, u = o - L - 1;
        if (f === 1) for (let i = c; i < L; i++) raw[o + i] += raw[o + i - c];
        else if (f === 2) {
          if (y) for (let i = 0; i < L; i++) raw[o + i] += raw[u + i];
        } else if (f === 3) for (let i = 0; i < L; i++) raw[o + i] += (i >= c ? raw[o + i - c] : 0) + (y ? raw[u + i] : 0) >> 1;
        else if (f === 4) for (let i = 0; i < L; i++) {
          const a = i >= c ? raw[o + i - c] : 0, b = y ? raw[u + i] : 0, e = i >= c && y ? raw[u + i - c] : 0, q = a + b - e, pa = Math.abs(q - a), pb = Math.abs(q - b), pc = Math.abs(q - e);
          raw[o + i] += pa <= pb && pa <= pc ? a : pb <= pc ? b : e;
        }
      }
      if (c === 4) {
        for (let y = 0; y < h; y++) raw.copyWithin(y * L, y * (L + 1) + 1, (y + 1) * (L + 1));
        return { data: raw.subarray(0, L * h), width: w, height: h };
      }
      const out = Buffer.allocUnsafeSlow(w * h * 4);
      for (let y = 0, q = 0; y < h; y++) for (let i = y * (L + 1) + 1, e = i + L; i < e; i += 3) {
        out[q++] = raw[i];
        out[q++] = raw[i + 1];
        out[q++] = raw[i + 2];
        out[q++] = 255;
      }
      return { data: out, width: w, height: h };
    }
    function jpg(buf) {
      for (let p = 2; p + 9 < buf.length; ) {
        if (buf[p] !== 255) {
          p++;
          continue;
        }
        const m = buf[p + 1];
        if (m >= 192 && m <= 207 && m !== 196 && m !== 200 && m !== 204) {
          if (buf.readUInt16BE(p + 5) * buf.readUInt16BE(p + 7) > 6e6) throw new Error("图片太大");
          break;
        }
        if (m === 255) {
          p++;
          continue;
        }
        p += 2 + (m >= 208 && m <= 217 ? 0 : buf.readUInt16BE(p + 2));
      }
      const g = jpeg.decode(buf, { useTArray: true, formatAsRGBA: true, tolerantDecoding: true, maxResolutionInMP: 6, maxMemoryUsageInMB: 160 });
      return { data: Buffer.from(g.data.buffer, g.data.byteOffset, g.data.length), width: g.width, height: g.height };
    }
    function trace(d) {
      const P = [];
      let i = 0, x = 0, y = 0, sx = 0, sy = 0, cx = 0, cy = 0, cmd = "", last = "", cur = null;
      const ws = () => {
        while (i < d.length && /[\s,]/.test(d[i])) i++;
      }, num = () => {
        ws();
        const m = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/i.exec(d.slice(i, i + 32));
        if (!m) throw new Error("SVG 路径读不懂");
        i += m[0].length;
        return +m[0];
      }, flag = () => {
        ws();
        return +d[i++];
      };
      const to = (a, b) => {
        cur.push([a, b]);
        x = a;
        y = b;
      }, curve = (x1, y1, x2, y2, x3, y3) => {
        const x0 = x, y0 = y;
        for (let k = 1; k <= 16; k++) {
          const t = k / 16, u = 1 - t;
          to(u ** 3 * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t ** 3 * x3, u ** 3 * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t ** 3 * y3);
        }
      };
      const arc = (rx, ry, rot, big, sw, X, Y) => {
        if (!rx || !ry || X === x && Y === y) return to(X, Y);
        rx = Math.abs(rx);
        ry = Math.abs(ry);
        const f = rot * Math.PI / 180, c = Math.cos(f), s = Math.sin(f), dx = (x - X) / 2, dy = (y - Y) / 2, a = c * dx + s * dy, b = -s * dx + c * dy, L = a * a / rx / rx + b * b / ry / ry;
        if (L > 1) {
          rx *= Math.sqrt(L);
          ry *= Math.sqrt(L);
        }
        const q = (big === sw ? -1 : 1) * Math.sqrt(Math.max(0, (rx * rx * ry * ry - rx * rx * b * b - ry * ry * a * a) / (rx * rx * b * b + ry * ry * a * a))), p = q * rx * b / ry, o = -q * ry * a / rx, mx = c * p - s * o + (x + X) / 2, my = s * p + c * o + (y + Y) / 2;
        const t0 = Math.atan2((b - o) / ry, (a - p) / rx);
        let t = Math.atan2((-b - o) / ry, (-a - p) / rx) - t0;
        if (sw && t < 0) t += 2 * Math.PI;
        if (!sw && t > 0) t -= 2 * Math.PI;
        const n = Math.max(2, Math.ceil(Math.abs(t) / 0.14));
        for (let k = 1; k <= n; k++) {
          const v = t0 + t * k / n, e = rx * Math.cos(v), g = ry * Math.sin(v);
          k === n ? to(X, Y) : to(c * e - s * g + mx, s * e + c * g + my);
        }
      };
      for (ws(); i < d.length; ws()) {
        if (/[a-z]/i.test(d[i])) cmd = d[i++];
        else if (cmd === "M") cmd = "L";
        else if (cmd === "m") cmd = "l";
        const C = cmd.toUpperCase(), rel = cmd !== C, X = rel ? x : 0, Y = rel ? y : 0;
        if (C !== "Z" && C !== "M" && !cur) P.push(cur = [[x, y]]);
        if (C === "M") {
          x = num() + X;
          y = num() + Y;
          sx = x;
          sy = y;
          P.push(cur = [[x, y]]);
        } else if (C === "Z") {
          if (cur) cur.push([sx, sy]);
          x = sx;
          y = sy;
          cur = null;
        } else if (C === "L") to(num() + X, num() + Y);
        else if (C === "H") to(num() + X, y);
        else if (C === "V") to(x, num() + Y);
        else if (C === "C") {
          const a = num() + X, b = num() + Y, e = num() + X, f = num() + Y, g = num() + X, h = num() + Y;
          curve(a, b, e, f, g, h);
          cx = e;
          cy = f;
        } else if (C === "S") {
          const a = /[CS]/.test(last) ? 2 * x - cx : x, b = /[CS]/.test(last) ? 2 * y - cy : y, e = num() + X, f = num() + Y, g = num() + X, h = num() + Y;
          curve(a, b, e, f, g, h);
          cx = e;
          cy = f;
        } else if (C === "Q" || C === "T") {
          const a = C === "Q" ? num() + X : /[QT]/.test(last) ? 2 * x - cx : x, b = C === "Q" ? num() + Y : /[QT]/.test(last) ? 2 * y - cy : y, g = num() + X, h = num() + Y;
          curve(x + 2 / 3 * (a - x), y + 2 / 3 * (b - y), g + 2 / 3 * (a - g), h + 2 / 3 * (b - h), g, h);
          cx = a;
          cy = b;
        } else if (C === "A") {
          const a = num(), b = num(), e = num(), f = flag(), g = flag(), h = num() + X, j = num() + Y;
          arc(a, b, e, f, g, h, j);
        } else throw new Error("SVG 路径读不懂 " + cmd);
        last = C;
      }
      return P;
    }
    function raster(svg, hex, N2 = 720) {
      const box = /viewBox="([^"]+)"/.exec(svg)?.[1].split(/[\s,]+/).map(Number) || [0, 0, 24, 24], k = N2 / Math.max(box[2], box[3]), E = [];
      for (const m of svg.matchAll(/<path[^>]*\sd="([^"]+)"/g)) for (const L of trace(m[1])) for (let i = 0; i < L.length; i++) {
        const a = L[i], b = L[(i + 1) % L.length], y0 = (a[1] - box[1]) * k, y1 = (b[1] - box[1]) * k;
        if (y0 !== y1) E.push(y0 < y1 ? [y0, y1, (a[0] - box[0]) * k, (b[0] - box[0]) * k, 1] : [y1, y0, (b[0] - box[0]) * k, (a[0] - box[0]) * k, -1]);
      }
      if (!E.length) throw new Error("SVG 里没有图形");
      E.sort((a, b) => a[0] - b[0]);
      const Q = 4, d = Buffer.alloc(N2 * N2 * 4), cov = new Float32Array(N2), c = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
      let act = [], n = 0;
      for (let y = 0; y < N2; y++) {
        cov.fill(0);
        for (let q = 0; q < Q; q++) {
          const Y = y + (q + 0.5) / Q;
          while (n < E.length && E[n][0] <= Y) act.push(E[n++]);
          act = act.filter((e) => e[1] > Y);
          const X = act.map((e) => [e[2] + (e[3] - e[2]) * (Y - e[0]) / (e[1] - e[0]), e[4]]).sort((a, b) => a[0] - b[0]);
          let w = 0;
          for (let i = 0; i + 1 < X.length; i++) {
            w += X[i][1];
            if (!w) continue;
            const a = Math.max(0, X[i][0]), b = Math.min(N2, X[i + 1][0]);
            if (b <= a) continue;
            const s = a | 0, e = Math.min(N2 - 1, b | 0);
            if (s === e) cov[s] += b - a;
            else {
              cov[s] += s + 1 - a;
              for (let x = s + 1; x < e; x++) cov[x]++;
              cov[e] += b - e;
            }
          }
        }
        for (let x = 0; x < N2; x++) {
          const o = (y * N2 + x) * 4;
          d[o] = c[0];
          d[o + 1] = c[1];
          d[o + 2] = c[2];
          d[o + 3] = Math.min(255, Math.round(cov[x] / Q * 255));
        }
      }
      return { data: d, width: N2, height: N2 };
    }
    var TINT = { black: "000", white: "fff", red: "f00", blue: "00f", green: "008000", yellow: "ff0", navy: "000080", gray: "808080", grey: "808080", silver: "c0c0c0", gold: "ffd700", orange: "ffa500", currentcolor: "000" };
    function tint(v) {
      v = v.trim().toLowerCase();
      if (v === "none" || v === "transparent") return null;
      if (TINT[v]) v = "#" + TINT[v];
      let m = /^#([0-9a-f]{3,8})$/.exec(v);
      if (m) {
        const h = m[1].length < 6 ? [...m[1].slice(0, 3)].map((c) => c + c).join("") : m[1];
        return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
      }
      m = /^rgba?\(([^)]+)\)$/.exec(v);
      if (m) return m[1].split(/[\s,/]+/).slice(0, 3).map((x) => x.endsWith("%") ? parseFloat(x) * 2.55 : +x);
      throw new Error("SVG 颜色看不懂 " + v);
    }
    var mul = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
    var turn = (t) => {
      let m = [1, 0, 0, 1, 0, 0];
      for (const [, f, v] of t.matchAll(/(\w+)\s*\(([^)]*)\)/g)) {
        const n = v.trim().split(/[\s,]+/).map(Number), [a, b = 0] = n, c = Math.PI / 180;
        m = mul(m, f === "matrix" ? n : f === "translate" ? [1, 0, 0, 1, a, b] : f === "scale" ? [a, 0, 0, n.length > 1 ? b : a, 0, 0] : f === "rotate" ? mul(mul([1, 0, 0, 1, b, n[2] || 0], [Math.cos(a * c), Math.sin(a * c), -Math.sin(a * c), Math.cos(a * c), 0, 0]), [1, 0, 0, 1, -b, -(n[2] || 0)]) : f === "skewX" ? [1, 0, Math.tan(a * c), 1, 0, 0] : f === "skewY" ? [1, Math.tan(a * c), 0, 1, 0, 0] : [1, 0, 0, 1, 0, 0]);
      }
      return m;
    };
    function draw(svg, N2 = 1040) {
      svg = svg.replace(/<!--[\s\S]*?-->/g, "");
      const css = {};
      for (const [, t] of svg.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)) for (const [, k2, v] of t.matchAll(/([^{}]+)\{([^}]*)\}/g)) for (const q of k2.split(",")) {
        const c = /\.([\w-]+)\s*$/.exec(q.trim());
        if (c) css[c[1]] = (css[c[1]] || "") + ";" + v;
      }
      const top = /<svg[^>]*>/.exec(svg)?.[0] || "", vb = /viewBox\s*=\s*["']([^"']+)/.exec(top)?.[1].trim().split(/[\s,]+/).map(Number) || [0, 0, parseFloat(/\swidth="([\d.]+)/.exec(top)?.[1] || 100), parseFloat(/\sheight="([\d.]+)/.exec(top)?.[1] || 100)];
      const P = [], st = [{ m: [1, 0, 0, 1, 0, 0], fill: [0, 0, 0], even: false, op: 1, hide: false }];
      for (const [, end, tag, raw, self] of svg.matchAll(/<(\/?)([a-zA-Z][\w:.-]*)((?:\s+[\w:.-]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>/g)) {
        if (end) {
          if (st.length > 1) st.pop();
          continue;
        }
        const a = {};
        for (const [, k2, x, y] of raw.matchAll(/([\w:.-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) a[k2] = x ?? y;
        for (const t of [...(a.class || "").split(/\s+/).map((c) => css[c] || ""), a.style || ""]) for (const d2 of t.split(";")) {
          const i = d2.indexOf(":");
          if (i > 0) a[d2.slice(0, i).trim()] = d2.slice(i + 1).replace("!important", "").trim();
        }
        const o = { ...st.at(-1) };
        if (a.transform) o.m = mul(o.m, turn(a.transform));
        if (a.fill && a.fill !== "inherit") o.fill = tint(a.fill);
        if (a["fill-rule"]) o.even = a["fill-rule"] === "evenodd";
        for (const k2 of ["opacity", "fill-opacity"]) if (a[k2]) o.op *= +a[k2];
        if (/^(defs|clipPath|mask|symbol|style|title|desc|metadata|pattern|linearGradient|radialGradient|filter|text)$/.test(tag) || a.display === "none" || a.visibility === "hidden") o.hide = true;
        if (!self) st.push(o);
        if (o.hide || !o.fill || o.op < 0.02) continue;
        const n = (k2) => parseFloat(a[k2]) || 0;
        let L = null;
        if (tag === "path" && a.d) L = trace(a.d);
        else if (tag === "polygon" && a.points) {
          const v = a.points.trim().split(/[\s,]+/).map(Number);
          L = [v.flatMap((x, i) => i % 2 ? [] : [[x, v[i + 1]]])];
        } else if (tag === "rect") {
          const x = n("x"), y = n("y"), w = n("width"), h = n("height"), e2 = Math.min(w / 2, n("rx") || n("ry")), g = Math.min(h / 2, n("ry") || n("rx"));
          L = trace(e2 ? `M${x + e2} ${y}H${x + w - e2}A${e2} ${g} 0 0 1 ${x + w} ${y + g}V${y + h - g}A${e2} ${g} 0 0 1 ${x + w - e2} ${y + h}H${x + e2}A${e2} ${g} 0 0 1 ${x} ${y + h - g}V${y + g}A${e2} ${g} 0 0 1 ${x + e2} ${y}Z` : `M${x} ${y}H${x + w}V${y + h}H${x}Z`);
        } else if (tag === "circle" || tag === "ellipse") {
          const x = n("cx"), y = n("cy"), e2 = n("r") || n("rx"), g = n("r") || n("ry");
          L = trace(`M${x - e2} ${y}A${e2} ${g} 0 0 1 ${x + e2} ${y}A${e2} ${g} 0 0 1 ${x - e2} ${y}Z`);
        }
        if (!L) continue;
        L = L.filter((q) => q.length > 1).map((q) => q.map(([x, y]) => [o.m[0] * x + o.m[2] * y + o.m[4], o.m[1] * x + o.m[3] * y + o.m[5]]));
        if (!L.length) continue;
        let x0 = 1 / 0, y0 = 1 / 0, x1 = -1 / 0, y1 = -1 / 0;
        for (const q of L) for (const [x, y] of q) {
          if (x < x0) x0 = x;
          if (x > x1) x1 = x;
          if (y < y0) y0 = y;
          if (y > y1) y1 = y;
        }
        P.push({ L, c: o.fill, even: o.even, op: o.op, b: [x0, y0, x1, y1] });
      }
      const f = P[0], e = 0.02;
      let base = null;
      if (f && P.length > 1 && f.L.reduce((a, q) => a + q.length, 0) < 9 && f.b[0] <= vb[0] + vb[2] * e && f.b[1] <= vb[1] + vb[3] * e && f.b[2] >= vb[0] + vb[2] * (1 - e) && f.b[3] >= vb[1] + vb[3] * (1 - e) && Math.min(...f.c) > 235) {
        P.shift();
        base = [255, 255, 255, 0];
      }
      if (!P.length) throw new Error("SVG 里没有图形");
      let X0 = Math.max(vb[0], Math.min(...P.map((p) => p.b[0]))), Y0 = Math.max(vb[1], Math.min(...P.map((p) => p.b[1]))), X1 = Math.min(vb[0] + vb[2], Math.max(...P.map((p) => p.b[2]))), Y1 = Math.min(vb[1] + vb[3], Math.max(...P.map((p) => p.b[3])));
      if (!(X1 > X0 && Y1 > Y0)) throw new Error("SVG 里没有图形");
      const k = N2 / Math.max(X1 - X0, Y1 - Y0), W = Math.max(8, Math.ceil((X1 - X0) * k)), H = Math.max(8, Math.ceil((Y1 - Y0) * k)), d = Buffer.alloc(W * H * 4), cov = new Float32Array(W), Q = 4;
      for (const p of P) {
        const E = [];
        for (const L of p.L) for (let i = 0; i < L.length; i++) {
          const a = L[i], b = L[(i + 1) % L.length], y0 = (a[1] - Y0) * k, y1 = (b[1] - Y0) * k, xa = (a[0] - X0) * k, xb = (b[0] - X0) * k;
          if (y0 !== y1) E.push(y0 < y1 ? [y0, y1, xa, xb, 1] : [y1, y0, xb, xa, -1]);
        }
        E.sort((a, b) => a[0] - b[0]);
        let act = [], n = 0;
        for (let y = Math.max(0, Math.floor((p.b[1] - Y0) * k)), ye = Math.min(H, Math.ceil((p.b[3] - Y0) * k)); y < ye; y++) {
          cov.fill(0);
          for (let q = 0; q < Q; q++) {
            const Y = y + (q + 0.5) / Q;
            while (n < E.length && E[n][0] <= Y) act.push(E[n++]);
            act = act.filter((e2) => e2[1] > Y);
            const X = act.map((e2) => [e2[2] + (e2[3] - e2[2]) * (Y - e2[0]) / (e2[1] - e2[0]), e2[4]]).sort((a, b) => a[0] - b[0]);
            let w = 0;
            for (let i = 0; i + 1 < X.length; i++) {
              w += X[i][1];
              if (p.even ? i % 2 : !w) continue;
              const a = Math.max(0, X[i][0]), b = Math.min(W, X[i + 1][0]);
              if (b <= a) continue;
              const s = a | 0, e2 = Math.min(W - 1, b | 0);
              if (s === e2) cov[s] += b - a;
              else {
                cov[s] += s + 1 - a;
                for (let x = s + 1; x < e2; x++) cov[x]++;
                cov[e2] += b - e2;
              }
            }
          }
          for (let x = 0; x < W; x++) {
            if (!cov[x]) continue;
            const a = Math.min(1, cov[x] / Q) * p.op, o = (y * W + x) * 4, A = d[o + 3] / 255, R = a + A * (1 - a);
            for (let i = 0; i < 3; i++) d[o + i] = Math.round((p.c[i] * a + d[o + i] * A * (1 - a)) / R);
            d[o + 3] = Math.round(R * 255);
          }
        }
      }
      return { data: d, width: W, height: H, base };
    }
    var SORT = (b) => b.length > 12 && b.readUInt32BE(0) === 2303741511 ? "png" : b[0] === 255 && b[1] === 216 ? "jpg" : /^\s*(<\?xml[^>]*>\s*)?<svg[\s>]/.test(b.toString("latin1", 0, 300)) ? "svg" : "";
    var open = (b, hex) => {
      const t = SORT(b);
      return t === "png" ? decode(b) : t === "jpg" ? jpg(b) : t === "svg" ? hex ? raster(b.toString("utf8"), hex) : draw(b.toString("utf8")) : (() => {
        throw new Error("不是图片");
      })();
    };
    var pack = (m) => {
      const n = m.w * m.nh, d = Buffer.allocUnsafeSlow(n * 3);
      for (let i = 0, a = 0, b = 0; i < n; i++, a += 4) {
        d[b++] = m.data[a];
        d[b++] = m.data[a + 1];
        d[b++] = m.data[a + 2];
      }
      return { w: m.w, h: m.h, nh: m.nh, rgb: d };
    };
    var cut = (m, x, y, w, h) => {
      const o = Buffer.allocUnsafeSlow(w * h * 4);
      for (let r = 0, q = 0; r < h; r++) for (let i = ((y + r) * m.w + x) * 3, e = i + w * 3; i < e; i += 3) {
        o[q++] = m.rgb[i];
        o[q++] = m.rgb[i + 1];
        o[q++] = m.rgb[i + 2];
        o[q++] = 255;
      }
      return o;
    };
    function resize(src, sw, sh, w, h) {
      if (sw === w && sh === h) return src;
      const out = Buffer.allocUnsafeSlow(w * h * 4), kx = sw / w, ky = sh / h;
      for (let y = 0; y < h; y++) {
        const fy = Math.max(0, Math.min(sh - 1, (y + 0.5) * ky - 0.5)), y0 = fy | 0, y1 = Math.min(sh - 1, y0 + 1), ty = fy - y0;
        for (let x = 0; x < w; x++) {
          const fx = Math.max(0, Math.min(sw - 1, (x + 0.5) * kx - 0.5)), x0 = fx | 0, x1 = Math.min(sw - 1, x0 + 1), tx = fx - x0;
          const a = (y0 * sw + x0) * 4, b = (y0 * sw + x1) * 4, c = (y1 * sw + x0) * 4, d = (y1 * sw + x1) * 4, o = (y * w + x) * 4;
          for (let i = 0; i < 4; i++) out[o + i] = (src[a + i] * (1 - tx) + src[b + i] * tx) * (1 - ty) + (src[c + i] * (1 - tx) + src[d + i] * tx) * ty + 0.5;
        }
      }
      return out;
    }
    function crop(src, sw, x, y, w, h) {
      const out = Buffer.allocUnsafe(w * h * 4);
      for (let r = 0; r < h; r++) src.copy(out, r * w * 4, ((y + r) * sw + x) * 4, ((y + r) * sw + x + w) * 4);
      return out;
    }
    function master(png, kind) {
      let { data, width: w, height: h } = png;
      if (kind === "skin") return { data, w, h: Math.round(w * 9 / 16), nh: h };
      if (kind === "pic") {
        const k2 = Math.min(1, 1600 / Math.max(w, h)), W2 = Math.round(w * k2), H2 = Math.round(h * k2);
        return { data: resize(data, w, h, W2, H2), w: W2, h: H2, nh: H2 };
      }
      if (kind === "icon") return { data, w, h, nh: h };
      let x0 = w, y0 = h, x1 = 0, y1 = 0;
      for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) if (data[(y * w + x) * 4 + 3] > 90) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
      if (x1 <= x0 || y1 <= y0) {
        x0 = y0 = 0;
        x1 = w - 1;
        y1 = h - 1;
      }
      if (kind === "set" || kind === "logo") {
        const add = Math.min(w, Math.round((y1 - y0 + 1) * 0.62)) - (x1 - x0 + 1);
        if (add > 0) {
          x0 = Math.max(0, Math.min(x0 - (add >> 1), w - (x1 - x0 + 1) - add));
          x1 = Math.min(w - 1, x0 + Math.round((y1 - y0 + 1) * 0.62) - 1);
        }
      }
      const cw = x1 - x0 + 1, ch = y1 - y0 + 1, k = Math.min(1, 1800 / Math.max(cw, ch)), W = Math.round(cw * k), H = Math.round(ch * k);
      return { data: resize(crop(data, w, x0, y0, cw, ch), cw, ch, W, H), w: W, h: H, nh: H };
    }
    function card({ data, width: w, height: h, base }) {
      let x0 = w, y0 = h, x1 = 0, y1 = 0;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (data[(y * w + x) * 4 + 3] > 40) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
      if (x1 <= x0 || y1 <= y0) throw new Error("图是空的");
      let cw = x1 - x0 + 1, ch = y1 - y0 + 1, src = crop(data, w, x0, y0, cw, ch);
      const k = Math.min(1, 1040 / Math.max(cw, ch));
      if (k < 1) {
        const a = Math.round(cw * k), b = Math.round(ch * k);
        src = resize(src, cw, ch, a, b);
        cw = a;
        ch = b;
      }
      const p = Math.round(Math.max(cw, ch) * 0.06);
      let W = cw + p * 2, H = ch + p * 2;
      H = Math.max(H, Math.round(W / 2));
      W = Math.max(W, Math.round(H / 1.35));
      const d = Buffer.alloc(W * H * 4), X = W - cw >> 1, Y = H - ch >> 1;
      for (let y = 0; y < ch; y++) src.copy(d, ((Y + y) * W + X) * 4, y * cw * 4, (y + 1) * cw * 4);
      return { data: d, w: W, h: H, nh: H, base };
    }
    function flatten(m, kind) {
      const d = m.data, cover = new Uint8Array(m.w * m.nh);
      let base = [52, 74, 80, 30];
      if (kind === "logo") {
        let s = 0, n = 0;
        for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 128) {
          s += d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11;
          n++;
        }
        if (n && s / n < 105) base = [206, 216, 211, 24];
      }
      if (kind === "mark") {
        let s = 0, n = 0;
        for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 128) {
          s += d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11;
          n++;
        }
        base = m.base || (n && s / n > 185 ? [44, 56, 66, 0] : [255, 255, 255, 0]);
      }
      m.alpha = new Uint8Array(m.w * m.nh);
      for (let i = 0, p = 0; i < d.length; i += 4, p++) {
        const a = d[i + 3] / 255, y = (p / m.w | 0) / m.nh;
        cover[p] = a > 0.5 ? 1 : 0;
        m.alpha[p] = d[i + 3];
        if (a < 1) {
          d[i] = d[i] * a + (base[0] - (base[3] && 22) * y) * (1 - a);
          d[i + 1] = d[i + 1] * a + (base[1] - base[3] * y) * (1 - a);
          d[i + 2] = d[i + 2] * a + (base[2] - base[3] * y) * (1 - a);
          d[i + 3] = 255;
        }
      }
      m.cover = cover;
      return m;
    }
    var sizeOf = (W, H, f, f0) => {
      if (f >= 0.999) return [W, H];
      const t = Math.max(0, (f - f0) / (1 - f0)), A = 1 + (W / H - 1) * t, area = f * W * H;
      let w = Math.sqrt(area * A), h = Math.sqrt(area / A);
      if (w > W) {
        w = W;
        h = area / W;
      }
      if (h > H) {
        h = H;
        w = area / H;
      }
      return [Math.max(4, Math.round(w)), Math.max(4, Math.round(h))];
    };
    function look(m, x, y, w, h) {
      const N2 = 26, sy = m.nh / m.h;
      let s = 0, s2 = 0, e = 0, cov = 0, prev = 0;
      for (let j = 0; j < N2; j++) for (let i = 0; i < N2; i++) {
        const p = ((y + (j + 0.5) * h / N2) * sy | 0) * m.w + (x + (i + 0.5) * w / N2 | 0), q = p * 4;
        const l = m.data[q] * 0.3 + m.data[q + 1] * 0.59 + m.data[q + 2] * 0.11;
        s += l;
        s2 += l * l;
        if (i) e += Math.abs(l - prev);
        prev = l;
        cov += m.cover ? m.cover[p] : 1;
      }
      const n = N2 * N2, mean2 = s / n;
      return { mean: mean2, detail: Math.sqrt(Math.max(0, s2 / n - mean2 * mean2)) + e / n, cover: cov / n };
    }
    function nest(m, F, rnd = Math.random) {
      const f0 = F[0], [w, h] = sizeOf(m.w, m.h, f0, f0), all = [];
      for (let i = 0; i < 48; i++) {
        const x = Math.floor(rnd() * (m.w - w + 1)), y = Math.floor(rnd() * (m.h - h + 1)), v = look(m, x, y, w, h);
        all.push({ x, y, ...v, s: v.detail * (v.mean < 24 ? 0.35 : 1) * (v.cover < 0.55 ? v.cover * 0.6 : 1) });
      }
      all.sort((a, b) => b.s - a.s);
      const c = all[Math.floor(rnd() * 20)];
      const cx = c.x + w / 2, cy = c.y + h / 2;
      return F.map((f) => {
        const [W, H] = sizeOf(m.w, m.h, f, f0);
        return { f, w: W, h: H, x: Math.max(0, Math.min(m.w - W, Math.round(cx - W / 2))), y: Math.max(0, Math.min(m.h - H, Math.round(cy - H / 2))) };
      });
    }
    function pick(m, f0, step = 0.1, rnd = Math.random) {
      const F = [];
      for (let k = 0; ; k++) {
        const f = Math.min(1, f0 + step * k);
        F.push(f);
        if (f >= 0.999) break;
      }
      return nest(m, F, rnd);
    }
    var N = 6;
    var WAYS = {
      pixel: [28, 19, 14, 10, 8, 6],
      // 像素化：长边一开始有几格
      low: [30, 21, 15, 11, 8.5, 6.5],
      // 低分辨率：长边一开始有几个像素
      mosaic: [0.3, 0.16, 0.08, 0.05, 0.03, 0.02],
      // 马赛克：一开始有多少格是清楚的
      gray: [1, 0.16, 0.09, 0.055, 0.04, 0.02],
      // 黑白化：一开始露出多少
      invert: [1, 0.2, 0.12, 0.07, 0.05, 0.025],
      // 色彩反转：一开始露出多少
      spin: [1, 0.4, 0.2, 0.13, 0.09, 0.05],
      // 局部旋转：露出多少，切成小块各转各的
      shadow: [0, 0, 0, 0, 0, 0]
      // 剪影：只看轮廓，之后慢慢亮起来
    };
    var ROWS = [2, 3, 3, 4, 4, 5];
    var LIT = [0, 0, 0.07, 0.15, 0.26, 0.4];
    var SAT = [0, 0, 0.12, 0.3, 0.55, 1];
    var DENSE = { skin: 1.9, pic: 1.9, set: 1.4, art: 1.4 };
    function plan(m, way, d, kind, rnd = Math.random) {
      const v = WAYS[way][d], all = { f: 1, x: 0, y: 0, w: m.w, h: m.h }, K = Array.from({ length: N }, (_, k) => k);
      if (way === "pixel" || way === "low") return K.map((k) => ({ ...all, n: Math.min(Math.max(m.w, m.h), Math.round(v * (DENSE[kind] || 1) * 1.33 ** k)) }));
      if (way === "shadow") return K.map((k) => ({ ...all, lit: LIT[k] }));
      if (way === "mosaic") {
        const long = kind === "icon" ? 8 : kind === "skin" || kind === "pic" ? 16 : 12, cell = Math.max(m.w, m.h) / long, nx = Math.max(1, Math.round(m.w / cell)), ny = Math.max(1, Math.round(m.h / cell));
        const T = [];
        for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
          const c = look(m, i * m.w / nx, j * m.h / ny, m.w / nx, m.h / ny);
          T.push([j * nx + i, c.detail * (c.cover < 0.4 ? 0.2 : 1) * (0.15 + rnd())]);
        }
        const ord = T.sort((a, b) => b[1] - a[1]).map((t) => t[0]);
        return K.map((k) => ({ ...all, nx, ny, open: ord.slice(0, Math.max(1, Math.round(ord.length * (v + (0.72 - v) * (k / 5) ** 1.3)))) }));
      }
      if (way === "spin") {
        const r = nest(m, [v], rnd)[0], n = ROWS[d], t = Math.floor(Math.min(r.w, r.h) / n), nx = Math.floor(r.w / t), ny = Math.floor(r.h / t), R = { f: nx * ny * t * t / (m.w * m.h), x: r.x, y: r.y, w: nx * t, h: ny * t };
        const turn2 = Array.from({ length: nx * ny }, () => 1 + Math.floor(rnd() * 3)), ord = turn2.map((_, i) => [rnd(), i]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
        return K.map((k) => {
          const q = [...turn2];
          for (const i of ord.slice(0, Math.round(ord.length * k * 0.18))) q[i] = 0;
          return { ...R, nx, ny, turn: q };
        });
      }
      const top = Math.min(1, v * 3 + 0.22);
      return nest(m, K.map((k) => v + (top - v) * k / 5), rnd).map((r, k) => way === "gray" ? { ...r, sat: SAT[k] } : { ...r, inv: k < 5 });
    }
    var mean = (m, x0, y0, x1, y1) => {
      let a = 0, b = 0, c = 0, n = 0;
      x0 |= 0;
      y0 |= 0;
      x1 = Math.max(x0 + 1, Math.min(m.w, Math.round(x1)));
      y1 = Math.max(y0 + 1, Math.min(m.nh, Math.round(y1)));
      const st = Math.max(1, Math.floor((x1 - x0) / 24));
      for (let y = y0; y < y1; y += st) for (let x = x0; x < x1; x += st) {
        const i = (y * m.w + x) * 3;
        a += m.rgb[i];
        b += m.rgb[i + 1];
        c += m.rgb[i + 2];
        n++;
      }
      return [a / n, b / n, c / n];
    };
    function paint(m, way, L) {
      const sy = m.nh / m.h;
      if (way === "pixel" || way === "low") {
        const long = Math.max(m.w, m.h), nx = Math.max(2, Math.round(m.w / long * L.n)), ny = Math.max(2, Math.round(m.h / long * L.n)), g = Buffer.alloc(nx * ny * 4);
        for (let j = 0, q = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
          const c = mean(m, i * m.w / nx, j * m.nh / ny, (i + 1) * m.w / nx, (j + 1) * m.nh / ny);
          for (const v of c) g[q++] = way === "pixel" ? Math.round(v / 17) * 17 : v;
          g[q++] = 255;
        }
        if (way === "pixel") {
          const k2 = Math.max(1, Math.ceil(760 / Math.max(nx, ny))), W2 = nx * k2, H2 = ny * k2, o = Buffer.allocUnsafeSlow(W2 * H2 * 4);
          for (let y = 0, q = 0; y < H2; y++) for (let x = 0; x < W2; x++, q += 4) g.copy(o, q, ((y / k2 | 0) * nx + (x / k2 | 0)) * 4, ((y / k2 | 0) * nx + (x / k2 | 0)) * 4 + 4);
          return { d: o, w: W2, h: H2, png: true };
        }
        const k = Math.max(1, 560 / Math.max(nx, ny));
        return { ...spline(g, nx, ny, Math.round(nx * k), Math.round(ny * k)) };
      }
      const y0 = Math.round(L.y * sy), W = L.w, H0 = Math.max(4, Math.min(m.nh - y0, Math.round(L.h * sy)));
      let d = cut(m, L.x, y0, W, H0), H = H0;
      if (way === "gray") for (let i = 0; i < d.length; i += 4) {
        const g = d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11;
        for (let c = 0; c < 3; c++) d[i + c] = g + (d[i + c] - g) * L.sat;
      }
      else if (way === "invert") {
        if (L.inv) for (let i = 0; i < d.length; i += 4) for (let c = 0; c < 3; c++) d[i + c] = 255 - d[i + c];
      } else if (way === "shadow") for (let p = 0, i = 0; i < d.length; i += 4, p++) {
        const a = m.alpha[p] / 255, t = (p / W | 0) / H, bg = [150 - 50 * t, 178 - 52 * t, 170 - 50 * t];
        for (let c = 0; c < 3; c++) d[i + c] = bg[c] * (1 - a) + (12 + d[i + c] * L.lit) * a;
      }
      else if (way === "mosaic") {
        const open2 = new Set(L.open);
        for (let j = 0; j < L.ny; j++) for (let i = 0; i < L.nx; i++) if (!open2.has(j * L.nx + i)) {
          const a = Math.round(i * W / L.nx), b = Math.round((i + 1) * W / L.nx), t = Math.round(j * H / L.ny), u = Math.round((j + 1) * H / L.ny), c = mean(m, a, t, b, u);
          for (let y = t; y < u; y++) for (let x = a; x < b; x++) {
            const q = (y * W + x) * 4;
            d[q] = c[0];
            d[q + 1] = c[1];
            d[q + 2] = c[2];
          }
        }
      } else if (way === "spin") {
        if (Math.abs(sy - 1) > 0.01) {
          d = resize(d, W, H, W, L.h);
          H = L.h;
        }
        const t = W / L.nx, o = Buffer.allocUnsafeSlow(W * H * 4);
        for (let j = 0; j < L.ny; j++) for (let i = 0; i < L.nx; i++) {
          const r = L.turn[j * L.nx + i];
          for (let y = 0; y < t; y++) for (let x = 0; x < t; x++) {
            const [u, v] = r === 1 ? [y, t - 1 - x] : r === 2 ? [t - 1 - x, t - 1 - y] : r === 3 ? [t - 1 - y, x] : [x, y];
            const q = ((j * t + y) * W + i * t + x) * 4, f = ((j * t + v) * W + i * t + u) * 4;
            o.writeUInt32LE(d.readUInt32LE(f), q);
          }
        }
        d = o;
      }
      return { d, w: W, h: H };
    }
    function spline(src, w, h, W, H) {
      const tab = (n, M) => Array.from({ length: M }, (_, i) => {
        const c = (i + 0.5) * n / M - 0.5, b = Math.floor(c), t = c - b, k = [(1 - t) ** 3 / 6, (3 * t ** 3 - 6 * t * t + 4) / 6, (-3 * t ** 3 + 3 * t * t + 3 * t + 1) / 6, t ** 3 / 6];
        return k.map((v, j) => [Math.max(0, Math.min(n - 1, b - 1 + j)), v]);
      });
      const X = tab(w, W), Y = tab(h, H), tmp = new Float32Array(W * h * 3), d = Buffer.allocUnsafeSlow(W * H * 4);
      for (let y = 0; y < h; y++) for (let x = 0; x < W; x++) for (const [i, v] of X[x]) for (let c = 0; c < 3; c++) tmp[(y * W + x) * 3 + c] += src[(y * w + i) * 4 + c] * v;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const q = (y * W + x) * 4;
        for (let c = 0; c < 3; c++) {
          let s = 0;
          for (const [j, v] of Y[y]) s += tmp[(j * W + x) * 3 + c] * v;
          d[q + c] = s;
        }
        d[q + 3] = 255;
      }
      return { d, w: W, h: H };
    }
    var isPics2 = process.env.GZKD_PICS === "1" && !!process.send;
    if (isPics2) {
      process.on("disconnect", () => process.exit());
      for (const s of ["SIGINT", "SIGTERM"]) process.on(s, () => {
      });
      const dir = process.env.GZKD_CACHE, WS = process.env.GZKD_WS, keep = /* @__PURE__ */ new Map();
      const gc = global.gc || (() => {
      });
      const get = async (urls) => {
        let err;
        for (const u of urls) {
          if (/^@[0-9a-f]{40}$/.test(u)) return fs.readFileSync(path.join(WS, u.slice(1)));
          const file = dir && path.join(dir, crypto.createHash("sha1").update(u).digest("hex") + ".png");
          try {
            const b = fs.readFileSync(file);
            if (b.length > 100) return b;
          } catch {
          }
          try {
            const real = process.env.PIC_PROXY ? process.env.PIC_PROXY + encodeURIComponent(u) : u;
            const r = await fetch(real, { signal: AbortSignal.timeout(15e3), headers: { "user-agent": "kejianyiban/1.14 (picture guessing party game)" } });
            const b = Buffer.from(await r.arrayBuffer());
            if (!r.ok || !SORT(b)) throw new Error(`${r.status} 不是图片`);
            if (file) try {
              fs.writeFileSync(file + ".tmp", b);
              fs.renameSync(file + ".tmp", file);
            } catch {
            }
            return b;
          } catch (e) {
            err = new Error(`${u} ${e.message}`);
          }
        }
        throw err;
      };
      let count = 0;
      const jobs = {
        async load({ id, urls, kind, hex, f0, step, way = "crop", d = 2 }) {
          const raw = await get(urls), g = open(raw, hex);
          if (Math.max(g.width, g.height) < 60) throw new Error("图片太小，看不清");
          const m = flatten(kind === "mark" ? card(g) : master(g, kind), kind), levels = way === "crop" ? pick(m, f0, step) : plan(m, way, d, kind === "mark" ? "logo" : kind), k = pack(m);
          if (way === "shadow") k.alpha = m.alpha;
          if (SORT(raw) === "jpg" && !/^@/.test(urls[0]) && g.width === m.w && g.height === m.h && !k.alpha && raw.length < 4e5) k.raw = raw;
          keep.set(id, { m: k, levels, way });
          return { w: m.w, h: m.h, levels: levels.map(({ f, x, y, w, h }) => ({ f, x, y, w, h })) };
        },
        pic({ id, level }) {
          const k = keep.get(id);
          if (!k) throw new Error("没有这张图");
          let b;
          if (level === "full" && k.m.raw) return k.m.raw;
          {
            const { m, way } = k, full = level === "full";
            let d, w, h, png = false;
            if (full || way === "crop") {
              const r = full ? { x: 0, y: 0, w: m.w, h: m.h } : k.levels[level], sy = m.nh / m.h, y = Math.round(r.y * sy);
              w = r.w;
              h = Math.max(4, Math.min(m.nh - y, Math.round(r.h * sy)));
              d = cut(m, r.x, y, w, h);
            } else ({ d, w, h, png } = paint(m, way, k.levels[level]));
            if (png || m.w < 200 || !full && w * h < 4e4) {
              const p = new PNG({ width: w, height: h });
              d.copy(p.data);
              b = PNG.sync.write(p);
            } else {
              const s = (full || way === "crop" ? 1600 : 1280) / Math.max(w, h);
              if (s < 1) {
                const W = Math.round(w * s), H = Math.round(h * s);
                d = resize(d, w, h, W, H);
                w = W;
                h = H;
              }
              b = jpeg.encode({ data: d, width: w, height: h }, full ? 90 : 95).data;
            }
          }
          return b;
        },
        free({ id }) {
          keep.delete(id);
        }
      };
      process.on("message", async ({ n, op, a }) => {
        try {
          process.send({ n, r: await jobs[op](a) });
        } catch (e) {
          process.send({ n, e: String(e.message || e) });
        }
        if (op !== "pic" || a.level === "full" || ++count % 4 === 0) gc();
      });
    }
    var Pics2 = class {
      constructor(file, cache) {
        try {
          fs.mkdirSync(cache, { recursive: true });
        } catch {
          cache = null;
        }
        const ws = this.ws = path.join(cache || require("os").tmpdir(), "ws");
        try {
          fs.rmSync(ws, { recursive: true, force: true });
          fs.mkdirSync(ws, { recursive: true });
        } catch {
        }
        this.n = 0;
        this.wait = /* @__PURE__ */ new Map();
        this.hot = /* @__PURE__ */ new Map();
        this.boot = () => {
          const w = this.w = fork(file, [], {
            serialization: "advanced",
            execArgv: ["--expose-gc", "--max-old-space-size=110", "--max-semi-space-size=2"],
            env: { ...process.env, GZKD_PICS: "1", GZKD_CACHE: cache || "", GZKD_WS: ws, MALLOC_ARENA_MAX: "2", MALLOC_MMAP_THRESHOLD_: "262144", MALLOC_TRIM_THRESHOLD_: "262144" }
          });
          w.on("message", ({ n, r, e }) => {
            const p = this.wait.get(n);
            this.wait.delete(n);
            if (p) e ? p[1](new Error(e)) : p[0](r);
          });
          w.on("error", () => {
          });
          try {
            require("os").setPriority(w.pid, 10);
          } catch {
          }
          w.on("exit", () => {
            if (this.off) return;
            console.error("图片进程退出，正在重启");
            for (const p of this.wait.values()) p[1](new Error("图片进程重启"));
            this.wait.clear();
            setTimeout(this.boot, 300);
          });
        };
        this.boot();
      }
      stop() {
        this.off = true;
        try {
          this.w.kill("SIGKILL");
        } catch {
        }
      }
      call(op, a) {
        return new Promise((ok, no) => {
          const n = ++this.n;
          this.wait.set(n, [ok, no]);
          if (!this.w.connected) {
            this.wait.delete(n);
            return no(new Error("图片进程还没准备好"));
          }
          this.w.send({ n, op, a }, (e) => {
            if (e && this.wait.delete(n)) no(e);
          });
        });
      }
      load(a) {
        return this.call("load", a);
      }
      /** 压好的图留在主进程里：谁来要都马上给，不用排在下一题的后面等。每张图留完整图和最近 5 档 */
      pic(id, level) {
        let m = this.hot.get(id);
        if (!m) this.hot.set(id, m = /* @__PURE__ */ new Map());
        const old = m.get(level);
        if (old) return old.p;
        const e = { b: null, p: null };
        m.set(level, e);
        e.p = this.call("pic", { id, level }).then((r) => {
          e.b = Buffer.allocUnsafeSlow(r.byteLength);
          e.b.set(r);
          const L = [...m.keys()].filter((l) => l !== "full");
          if (L.length > 5) m.delete(L[0]);
          return e.b;
        }, (x) => {
          m.delete(level);
          throw x;
        });
        return e.p;
      }
      /** 已经压好的图，没有就是 null */
      has(id, level) {
        return this.hot.get(id)?.get(level)?.b || null;
      }
      free(id) {
        this.hot.delete(id);
        this.call("free", { id }).catch(() => {
        });
      }
    };
    module2.exports = { isPics: isPics2, decode, pack, cut, Pics: Pics2, resize, crop, master, flatten, pick, sizeOf, plan, paint, WAYS, open, raster, draw, card, jpg, sniff: SORT };
  }
});

// node_modules/ws/lib/constants.js
var require_constants2 = __commonJS({
  "node_modules/ws/lib/constants.js"(exports2, module2) {
    "use strict";
    var BINARY_TYPES = ["nodebuffer", "arraybuffer", "fragments"];
    var hasBlob = typeof Blob !== "undefined";
    if (hasBlob) BINARY_TYPES.push("blob");
    module2.exports = {
      BINARY_TYPES,
      CLOSE_TIMEOUT: 3e4,
      EMPTY_BUFFER: Buffer.alloc(0),
      GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
      hasBlob,
      kForOnEventAttribute: /* @__PURE__ */ Symbol("kIsForOnEventAttribute"),
      kListener: /* @__PURE__ */ Symbol("kListener"),
      kStatusCode: /* @__PURE__ */ Symbol("status-code"),
      kWebSocket: /* @__PURE__ */ Symbol("websocket"),
      NOOP: () => {
      }
    };
  }
});

// node_modules/ws/lib/buffer-util.js
var require_buffer_util = __commonJS({
  "node_modules/ws/lib/buffer-util.js"(exports2, module2) {
    "use strict";
    var { websocketMask, websocketUnmask } = require("http");
    var {
      types: { isAnyArrayBuffer }
    } = require("util");
    var { EMPTY_BUFFER } = require_constants2();
    var FastBuffer = Buffer[Symbol.species];
    function concat(list, totalLength) {
      if (list.length === 0) return EMPTY_BUFFER;
      if (list.length === 1) return list[0];
      const target = Buffer.allocUnsafe(totalLength);
      let offset = 0;
      for (let i = 0; i < list.length; i++) {
        const buf = list[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function concatSlow(list, totalLength) {
      if (list.length === 0) return EMPTY_BUFFER;
      if (list.length === 1) {
        const buf = list[0];
        if (buf.length === buf.buffer.byteLength) return buf;
        const target2 = Buffer.allocUnsafeSlow(buf.length);
        target2.set(buf);
        return target2;
      }
      const target = Buffer.allocUnsafeSlow(totalLength);
      let offset = 0;
      for (let i = 0; i < list.length; i++) {
        const buf = list[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function _mask(source, mask, output, offset, length) {
      for (let i = 0; i < length; i++) {
        output[offset + i] = source[i] ^ mask[i & 3];
      }
    }
    function _unmask(buffer, mask) {
      for (let i = 0; i < buffer.length; i++) {
        buffer[i] ^= mask[i & 3];
      }
    }
    function toArrayBuffer(buf) {
      if (buf.length === buf.buffer.byteLength) {
        return buf.buffer;
      }
      return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length);
    }
    function toBuffer(data) {
      toBuffer.readOnly = true;
      if (Buffer.isBuffer(data)) return data;
      let buf;
      if (isAnyArrayBuffer(data)) {
        buf = new FastBuffer(data);
      } else if (ArrayBuffer.isView(data)) {
        buf = new FastBuffer(data.buffer, data.byteOffset, data.byteLength);
      } else {
        buf = Buffer.from(data);
        toBuffer.readOnly = false;
      }
      return buf;
    }
    module2.exports = {
      concat,
      concatSlow,
      mask: _mask,
      toArrayBuffer,
      toBuffer,
      unmask: _unmask
    };
    if (websocketMask) {
      module2.exports.mask = function(source, mask, output, offset, length) {
        if (length < 24) _mask(source, mask, output, offset, length);
        else websocketMask(source, mask, output, offset, length);
      };
      module2.exports.unmask = function(buffer, mask) {
        if (buffer.length < 24) _unmask(buffer, mask);
        else websocketUnmask(buffer, mask);
      };
    } else if (!process.env.WS_NO_BUFFER_UTIL) {
      try {
        const bufferUtil = require("bufferutil");
        module2.exports.mask = function(source, mask, output, offset, length) {
          if (length < 48) _mask(source, mask, output, offset, length);
          else bufferUtil.mask(source, mask, output, offset, length);
        };
        module2.exports.unmask = function(buffer, mask) {
          if (buffer.length < 32) _unmask(buffer, mask);
          else bufferUtil.unmask(buffer, mask);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/ws/lib/limiter.js
var require_limiter = __commonJS({
  "node_modules/ws/lib/limiter.js"(exports2, module2) {
    "use strict";
    var kDone = /* @__PURE__ */ Symbol("kDone");
    var kRun = /* @__PURE__ */ Symbol("kRun");
    var Limiter = class {
      /**
       * Creates a new `Limiter`.
       *
       * @param {Number} [concurrency=Infinity] The maximum number of jobs allowed
       *     to run concurrently
       */
      constructor(concurrency) {
        this[kDone] = () => {
          this.pending--;
          this[kRun]();
        };
        this.concurrency = concurrency || Infinity;
        this.jobs = [];
        this.pending = 0;
      }
      /**
       * Adds a job to the queue.
       *
       * @param {Function} job The job to run
       * @public
       */
      add(job) {
        this.jobs.push(job);
        this[kRun]();
      }
      /**
       * Removes a job from the queue and runs it if possible.
       *
       * @private
       */
      [kRun]() {
        if (this.pending === this.concurrency) return;
        if (this.jobs.length) {
          const job = this.jobs.shift();
          this.pending++;
          job(this[kDone]);
        }
      }
    };
    module2.exports = Limiter;
  }
});

// node_modules/ws/lib/permessage-deflate.js
var require_permessage_deflate = __commonJS({
  "node_modules/ws/lib/permessage-deflate.js"(exports2, module2) {
    "use strict";
    var zlib = require("zlib");
    var bufferUtil = require_buffer_util();
    var Limiter = require_limiter();
    var { kStatusCode, NOOP } = require_constants2();
    var FastBuffer = Buffer[Symbol.species];
    var TRAILER = Buffer.from([0, 0, 255, 255]);
    var kPerMessageDeflate = /* @__PURE__ */ Symbol("permessage-deflate");
    var kTotalLength = /* @__PURE__ */ Symbol("total-length");
    var kCallback = /* @__PURE__ */ Symbol("callback");
    var kBuffers = /* @__PURE__ */ Symbol("buffers");
    var windowBitsRegex = /^(?:[89]|1[0-5])$/;
    var zlibLimiter;
    var PerMessageDeflate = class {
      /**
       * Creates a PerMessageDeflate instance.
       *
       * @param {Object} [options] Configuration options
       * @param {(Boolean|Number)} [options.clientMaxWindowBits] Advertise support
       *     for, or request, a custom client window size
       * @param {Boolean} [options.clientNoContextTakeover=false] Advertise/
       *     acknowledge disabling of client context takeover
       * @param {Number} [options.concurrencyLimit=10] The number of concurrent
       *     calls to zlib
       * @param {Boolean} [options.isServer=false] Create the instance in either
       *     server or client mode
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {(Boolean|Number)} [options.serverMaxWindowBits] Request/confirm the
       *     use of a custom server window size
       * @param {Boolean} [options.serverNoContextTakeover=false] Request/accept
       *     disabling of server context takeover
       * @param {Number} [options.threshold=1024] Size (in bytes) below which
       *     messages should not be compressed if context takeover is disabled
       * @param {Object} [options.zlibDeflateOptions] Options to pass to zlib on
       *     deflate
       * @param {Object} [options.zlibInflateOptions] Options to pass to zlib on
       *     inflate
       */
      constructor(options) {
        this._options = options || {};
        this._threshold = this._options.threshold !== void 0 ? this._options.threshold : 1024;
        this._maxPayload = this._options.maxPayload | 0;
        this._isServer = !!this._options.isServer;
        this._deflate = null;
        this._inflate = null;
        this.params = null;
        if (!zlibLimiter) {
          const concurrency = this._options.concurrencyLimit !== void 0 ? this._options.concurrencyLimit : 10;
          zlibLimiter = new Limiter(concurrency);
        }
      }
      /**
       * @type {String}
       */
      static get extensionName() {
        return "permessage-deflate";
      }
      /**
       * Create an extension negotiation offer.
       *
       * @return {Object} Extension parameters
       * @public
       */
      offer() {
        const params = {};
        if (this._options.serverNoContextTakeover) {
          params.server_no_context_takeover = true;
        }
        if (this._options.clientNoContextTakeover) {
          params.client_no_context_takeover = true;
        }
        if (this._options.serverMaxWindowBits) {
          params.server_max_window_bits = this._options.serverMaxWindowBits;
        }
        if (this._options.clientMaxWindowBits) {
          params.client_max_window_bits = this._options.clientMaxWindowBits;
        } else if (this._options.clientMaxWindowBits == null) {
          params.client_max_window_bits = true;
        }
        return params;
      }
      /**
       * Accept an extension negotiation offer/response.
       *
       * @param {Array} configurations The extension negotiation offers/response
       * @return {Object} Accepted configuration
       * @public
       */
      accept(configurations) {
        configurations = this.normalizeParams(configurations);
        this.params = this._isServer ? this.acceptAsServer(configurations) : this.acceptAsClient(configurations);
        return this.params;
      }
      /**
       * Releases all resources used by the extension.
       *
       * @public
       */
      cleanup() {
        if (this._inflate) {
          this._inflate.close();
          this._inflate = null;
        }
        if (this._deflate) {
          const callback = this._deflate[kCallback];
          this._deflate.close();
          this._deflate = null;
          if (callback) {
            callback(
              new Error(
                "The deflate stream was closed while data was being processed"
              )
            );
          }
        }
      }
      /**
       *  Accept an extension negotiation offer.
       *
       * @param {Array} offers The extension negotiation offers
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsServer(offers) {
        const opts = this._options;
        const accepted = offers.find((params) => {
          if (opts.serverNoContextTakeover === false && params.server_no_context_takeover || params.server_max_window_bits && (opts.serverMaxWindowBits === false || typeof opts.serverMaxWindowBits === "number" && opts.serverMaxWindowBits > params.server_max_window_bits) || typeof opts.clientMaxWindowBits === "number" && (typeof params.client_max_window_bits === "number" ? opts.clientMaxWindowBits > params.client_max_window_bits : !params.client_max_window_bits)) {
            return false;
          }
          return true;
        });
        if (!accepted) {
          throw new Error("None of the extension offers can be accepted");
        }
        if (opts.serverNoContextTakeover) {
          accepted.server_no_context_takeover = true;
        }
        if (opts.clientNoContextTakeover) {
          accepted.client_no_context_takeover = true;
        }
        if (typeof opts.serverMaxWindowBits === "number") {
          accepted.server_max_window_bits = opts.serverMaxWindowBits;
        }
        if (typeof opts.clientMaxWindowBits === "number") {
          accepted.client_max_window_bits = opts.clientMaxWindowBits;
        } else if (accepted.client_max_window_bits === true || opts.clientMaxWindowBits === false) {
          delete accepted.client_max_window_bits;
        }
        return accepted;
      }
      /**
       * Accept the extension negotiation response.
       *
       * @param {Array} response The extension negotiation response
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsClient(response) {
        if (response.length > 1) {
          throw new Error("Multiple extension negotiation responses");
        }
        const params = response[0];
        if (!params.client_no_context_takeover) {
          if (this._options.clientNoContextTakeover) {
            params.client_no_context_takeover = true;
          }
        } else if (this._options.clientNoContextTakeover === false) {
          throw new Error('Unexpected parameter "client_no_context_takeover"');
        }
        if (this._options.serverNoContextTakeover && !params.server_no_context_takeover) {
          throw new Error('Missing parameter "server_no_context_takeover"');
        }
        if (!params.client_max_window_bits) {
          if (typeof this._options.clientMaxWindowBits === "number") {
            params.client_max_window_bits = this._options.clientMaxWindowBits;
          }
        } else if (this._options.clientMaxWindowBits === false || typeof this._options.clientMaxWindowBits === "number" && params.client_max_window_bits > this._options.clientMaxWindowBits) {
          throw new Error(
            'Unexpected or invalid parameter "client_max_window_bits"'
          );
        }
        if (typeof this._options.serverMaxWindowBits === "number" && (!params.server_max_window_bits || params.server_max_window_bits > this._options.serverMaxWindowBits)) {
          throw new Error('Missing or invalid parameter "server_max_window_bits"');
        }
        return params;
      }
      /**
       * Normalize parameters.
       *
       * @param {Array} configurations The extension negotiation offers/response
       * @return {Array} The offers/response with normalized parameters
       * @private
       */
      normalizeParams(configurations) {
        configurations.forEach((params) => {
          Object.keys(params).forEach((key) => {
            let value = params[key];
            if (value.length > 1) {
              throw new Error(`Parameter "${key}" must have only a single value`);
            }
            value = value[0];
            if (key === "client_max_window_bits") {
              if (value !== true) {
                if (!windowBitsRegex.test(value)) {
                  throw new TypeError(
                    `Invalid value for parameter "${key}": ${value}`
                  );
                }
                value = +value;
              } else if (!this._isServer) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else if (key === "server_max_window_bits") {
              if (!windowBitsRegex.test(value)) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
              value = +value;
            } else if (key === "client_no_context_takeover" || key === "server_no_context_takeover") {
              if (value !== true) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else {
              throw new Error(`Unknown parameter "${key}"`);
            }
            params[key] = value;
          });
        });
        return configurations;
      }
      /**
       * Decompress data. Concurrency limited.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      decompress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._decompress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Compress data. Concurrency limited.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      compress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._compress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Decompress data.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _decompress(data, fin, callback) {
        const endpoint = this._isServer ? "client" : "server";
        if (!this._inflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._inflate = zlib.createInflateRaw({
            ...this._options.zlibInflateOptions,
            windowBits
          });
          this._inflate[kPerMessageDeflate] = this;
          this._inflate[kTotalLength] = 0;
          this._inflate[kBuffers] = [];
          this._inflate.on("error", inflateOnError);
          this._inflate.on("data", inflateOnData);
        }
        this._inflate[kCallback] = callback;
        this._inflate.write(data);
        if (fin) this._inflate.write(TRAILER);
        this._inflate.flush(() => {
          if (!this._inflate) {
            return;
          }
          const concat = fin ? bufferUtil.concat : bufferUtil.concatSlow;
          const data2 = concat(this._inflate[kBuffers], this._inflate[kTotalLength]);
          if (this._inflate._readableState.endEmitted) {
            this._inflate.close();
            this._inflate = null;
          } else {
            this._inflate[kTotalLength] = 0;
            this._inflate[kBuffers] = [];
            if (fin && this.params[`${endpoint}_no_context_takeover`]) {
              this._inflate.reset();
            }
          }
          callback(null, data2);
        });
      }
      /**
       * Compress data.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _compress(data, fin, callback) {
        const endpoint = this._isServer ? "server" : "client";
        if (!this._deflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._deflate = zlib.createDeflateRaw({
            ...this._options.zlibDeflateOptions,
            windowBits
          });
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          this._deflate.on("data", deflateOnData);
        }
        this._deflate[kCallback] = callback;
        this._deflate.write(data);
        this._deflate.flush(zlib.Z_SYNC_FLUSH, () => {
          if (!this._deflate) {
            return;
          }
          let data2 = bufferUtil.concat(
            this._deflate[kBuffers],
            this._deflate[kTotalLength]
          );
          if (fin) {
            data2 = new FastBuffer(data2.buffer, data2.byteOffset, data2.length - 4);
          }
          this._deflate[kCallback] = null;
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          if (fin && this.params[`${endpoint}_no_context_takeover`]) {
            this._deflate.reset();
          }
          callback(null, data2);
        });
      }
    };
    module2.exports = PerMessageDeflate;
    function deflateOnData(chunk) {
      this[kBuffers].push(chunk);
      this[kTotalLength] += chunk.length;
    }
    function inflateOnData(chunk) {
      this[kTotalLength] += chunk.length;
      if (this[kPerMessageDeflate]._maxPayload < 1 || this[kTotalLength] <= this[kPerMessageDeflate]._maxPayload) {
        this[kBuffers].push(chunk);
        return;
      }
      this.removeListener("data", inflateOnData);
      this.removeListener("error", inflateOnError);
      this.on("error", NOOP);
      this.close();
      this[kPerMessageDeflate]._inflate = null;
      const err = new RangeError("Max payload size exceeded");
      err.code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH";
      err[kStatusCode] = 1009;
      this[kCallback](err);
    }
    function inflateOnError(err) {
      this[kPerMessageDeflate]._inflate = null;
      err[kStatusCode] = 1007;
      this[kCallback](err);
    }
  }
});

// node_modules/ws/lib/validation.js
var require_validation = __commonJS({
  "node_modules/ws/lib/validation.js"(exports2, module2) {
    "use strict";
    var { isUtf8 } = require("buffer");
    var { hasBlob } = require_constants2();
    var tokenChars = [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 0 - 15
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 16 - 31
      0,
      1,
      0,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      1,
      1,
      0,
      1,
      1,
      0,
      // 32 - 47
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      // 48 - 63
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 64 - 79
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      1,
      1,
      // 80 - 95
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 96 - 111
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      1,
      0,
      1,
      0
      // 112 - 127
    ];
    function isValidStatusCode(code) {
      return code >= 1e3 && code <= 1014 && code !== 1004 && code !== 1005 && code !== 1006 || code >= 3e3 && code <= 4999;
    }
    function _isValidUTF8(buf) {
      const len = buf.length;
      let i = 0;
      while (i < len) {
        if ((buf[i] & 128) === 0) {
          i++;
        } else if ((buf[i] & 224) === 192) {
          if (i + 1 === len || (buf[i + 1] & 192) !== 128 || (buf[i] & 254) === 192) {
            return false;
          }
          i += 2;
        } else if ((buf[i] & 240) === 224) {
          if (i + 2 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || buf[i] === 224 && (buf[i + 1] & 224) === 128 || // Overlong
          buf[i] === 237 && (buf[i + 1] & 224) === 160) {
            return false;
          }
          i += 3;
        } else if ((buf[i] & 248) === 240) {
          if (i + 3 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || (buf[i + 3] & 192) !== 128 || buf[i] === 240 && (buf[i + 1] & 240) === 128 || // Overlong
          buf[i] === 244 && buf[i + 1] > 143 || buf[i] > 244) {
            return false;
          }
          i += 4;
        } else {
          return false;
        }
      }
      return true;
    }
    function isBlob(value) {
      return hasBlob && typeof value === "object" && typeof value.arrayBuffer === "function" && typeof value.type === "string" && typeof value.stream === "function" && (value[Symbol.toStringTag] === "Blob" || value[Symbol.toStringTag] === "File");
    }
    module2.exports = {
      isBlob,
      isValidStatusCode,
      isValidUTF8: _isValidUTF8,
      tokenChars
    };
    if (isUtf8) {
      module2.exports.isValidUTF8 = function(buf) {
        return buf.length < 24 ? _isValidUTF8(buf) : isUtf8(buf);
      };
    } else if (!process.env.WS_NO_UTF_8_VALIDATE) {
      try {
        const isValidUTF8 = require("utf-8-validate");
        module2.exports.isValidUTF8 = function(buf) {
          return buf.length < 32 ? _isValidUTF8(buf) : isValidUTF8(buf);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/ws/lib/receiver.js
var require_receiver = __commonJS({
  "node_modules/ws/lib/receiver.js"(exports2, module2) {
    "use strict";
    var { Writable } = require("stream");
    var PerMessageDeflate = require_permessage_deflate();
    var {
      BINARY_TYPES,
      EMPTY_BUFFER,
      kStatusCode,
      kWebSocket
    } = require_constants2();
    var { concat, toArrayBuffer, unmask } = require_buffer_util();
    var { isValidStatusCode, isValidUTF8 } = require_validation();
    var FastBuffer = Buffer[Symbol.species];
    var GET_INFO = 0;
    var GET_PAYLOAD_LENGTH_16 = 1;
    var GET_PAYLOAD_LENGTH_64 = 2;
    var GET_MASK = 3;
    var GET_DATA = 4;
    var INFLATING = 5;
    var DEFER_EVENT = 6;
    var Receiver = class extends Writable {
      /**
       * Creates a Receiver instance.
       *
       * @param {Object} [options] Options object
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {String} [options.binaryType=nodebuffer] The type for binary data
       * @param {Object} [options.extensions] An object containing the negotiated
       *     extensions
       * @param {Boolean} [options.isServer=false] Specifies whether to operate in
       *     client or server mode
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       */
      constructor(options = {}) {
        super();
        this._allowSynchronousEvents = options.allowSynchronousEvents !== void 0 ? options.allowSynchronousEvents : true;
        this._binaryType = options.binaryType || BINARY_TYPES[0];
        this._extensions = options.extensions || {};
        this._isServer = !!options.isServer;
        this._maxBufferedChunks = options.maxBufferedChunks | 0;
        this._maxFragments = options.maxFragments | 0;
        this._maxPayload = options.maxPayload | 0;
        this._skipUTF8Validation = !!options.skipUTF8Validation;
        this[kWebSocket] = void 0;
        this._bufferedBytes = 0;
        this._buffers = [];
        this._headIndex = 0;
        this._compressed = false;
        this._payloadLength = 0;
        this._mask = void 0;
        this._fragmented = 0;
        this._masked = false;
        this._fin = false;
        this._opcode = 0;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._numFragments = 0;
        this._fragments = [];
        this._errored = false;
        this._loop = false;
        this._state = GET_INFO;
      }
      /**
       * Implements `Writable.prototype._write()`.
       *
       * @param {Buffer} chunk The chunk of data to write
       * @param {String} encoding The character encoding of `chunk`
       * @param {Function} cb Callback
       * @private
       */
      _write(chunk, encoding, cb) {
        if (this._errored || this._opcode === 8 && this._state === GET_INFO) {
          cb();
          return;
        }
        if (this._maxBufferedChunks > 0 && this._buffers.length >= this._maxBufferedChunks) {
          cb(
            this.createError(
              RangeError,
              "Too many buffered chunks",
              false,
              1008,
              "WS_ERR_TOO_MANY_BUFFERED_PARTS"
            )
          );
          return;
        }
        this._bufferedBytes += chunk.length;
        this._buffers.push(chunk);
        this.startLoop(cb);
      }
      /**
       * Consumes `n` bytes from the buffered data.
       *
       * @param {Number} n The number of bytes to consume
       * @return {Buffer} The consumed bytes
       * @private
       */
      consume(n) {
        this._bufferedBytes -= n;
        const head = this._buffers[this._headIndex];
        if (n === head.length) {
          this._headIndex++;
          if (!this._fin && !this._compressed && this._state === GET_DATA && head.length !== head.buffer.byteLength) {
            const dst2 = Buffer.allocUnsafeSlow(n);
            dst2.set(head);
            return dst2;
          }
          return head;
        }
        if (n < head.length) {
          this._buffers[this._headIndex] = new FastBuffer(
            head.buffer,
            head.byteOffset + n,
            head.length - n
          );
          if (!this._fin && !this._compressed && this._state === GET_DATA) {
            const dst2 = Buffer.allocUnsafeSlow(n);
            dst2.set(new Uint8Array(head.buffer, head.byteOffset, n));
            return dst2;
          }
          return new FastBuffer(head.buffer, head.byteOffset, n);
        }
        let dst;
        if (!this._fin && !this._compressed && this._state === GET_DATA) {
          dst = Buffer.allocUnsafeSlow(n);
        } else {
          dst = Buffer.allocUnsafe(n);
        }
        do {
          const buf = this._buffers[this._headIndex];
          const offset = dst.length - n;
          if (n >= buf.length) {
            dst.set(buf, offset);
            this._headIndex++;
          } else {
            dst.set(new Uint8Array(buf.buffer, buf.byteOffset, n), offset);
            this._buffers[this._headIndex] = new FastBuffer(
              buf.buffer,
              buf.byteOffset + n,
              buf.length - n
            );
          }
          n -= buf.length;
        } while (n > 0);
        return dst;
      }
      /**
       * Flushes already consumed buffers.
       *
       * @private
       */
      flushConsumedBuffers() {
        if (this._headIndex === 0) return;
        this._buffers.splice(0, this._headIndex);
        this._headIndex = 0;
      }
      /**
       * Starts the parsing loop.
       *
       * @param {Function} cb Callback
       * @private
       */
      startLoop(cb) {
        this._loop = true;
        do {
          switch (this._state) {
            case GET_INFO:
              this.getInfo(cb);
              break;
            case GET_PAYLOAD_LENGTH_16:
              this.getPayloadLength16(cb);
              break;
            case GET_PAYLOAD_LENGTH_64:
              this.getPayloadLength64(cb);
              break;
            case GET_MASK:
              this.getMask();
              break;
            case GET_DATA:
              this.getData(cb);
              break;
            case INFLATING:
            case DEFER_EVENT:
              this.flushConsumedBuffers();
              this._loop = false;
              return;
          }
        } while (this._loop);
        this.flushConsumedBuffers();
        if (!this._errored) cb();
      }
      /**
       * Reads the first two bytes of a frame.
       *
       * @param {Function} cb Callback
       * @private
       */
      getInfo(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        let buf = this._buffers[this._headIndex];
        if (buf.length > 2) {
          this._bufferedBytes -= 2;
          this._buffers[this._headIndex] = new FastBuffer(
            buf.buffer,
            buf.byteOffset + 2,
            buf.length - 2
          );
        } else {
          buf = this.consume(2);
        }
        if ((buf[0] & 48) !== 0) {
          const error = this.createError(
            RangeError,
            "RSV2 and RSV3 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_2_3"
          );
          cb(error);
          return;
        }
        const compressed = (buf[0] & 64) === 64;
        if (compressed && !this._extensions[PerMessageDeflate.extensionName]) {
          const error = this.createError(
            RangeError,
            "RSV1 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_1"
          );
          cb(error);
          return;
        }
        this._fin = (buf[0] & 128) === 128;
        this._opcode = buf[0] & 15;
        this._payloadLength = buf[1] & 127;
        if (this._opcode === 0) {
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (!this._fragmented) {
            const error = this.createError(
              RangeError,
              "invalid opcode 0",
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._opcode = this._fragmented;
        } else if (this._opcode === 1 || this._opcode === 2) {
          if (this._fragmented) {
            const error = this.createError(
              RangeError,
              `invalid opcode ${this._opcode}`,
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._compressed = compressed;
        } else if (this._opcode > 7 && this._opcode < 11) {
          if (!this._fin) {
            const error = this.createError(
              RangeError,
              "FIN must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_FIN"
            );
            cb(error);
            return;
          }
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
            const error = this.createError(
              RangeError,
              `invalid payload length ${this._payloadLength}`,
              true,
              1002,
              "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH"
            );
            cb(error);
            return;
          }
        } else {
          const error = this.createError(
            RangeError,
            `invalid opcode ${this._opcode}`,
            true,
            1002,
            "WS_ERR_INVALID_OPCODE"
          );
          cb(error);
          return;
        }
        if (!this._fin && !this._fragmented) this._fragmented = this._opcode;
        this._masked = (buf[1] & 128) === 128;
        if (this._isServer) {
          if (!this._masked) {
            const error = this.createError(
              RangeError,
              "MASK must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_MASK"
            );
            cb(error);
            return;
          }
        } else if (this._masked) {
          const error = this.createError(
            RangeError,
            "MASK must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_MASK"
          );
          cb(error);
          return;
        }
        if (this._payloadLength === 126) this._state = GET_PAYLOAD_LENGTH_16;
        else if (this._payloadLength === 127) this._state = GET_PAYLOAD_LENGTH_64;
        else this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+16).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength16(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        this._payloadLength = this.consume(2).readUInt16BE(0);
        this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+64).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength64(cb) {
        if (this._bufferedBytes < 8) {
          this._loop = false;
          return;
        }
        const buf = this.consume(8);
        const num = buf.readUInt32BE(0);
        if (num > Math.pow(2, 53 - 32) - 1) {
          const error = this.createError(
            RangeError,
            "Unsupported WebSocket frame: payload length > 2^53 - 1",
            false,
            1009,
            "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH"
          );
          cb(error);
          return;
        }
        this._payloadLength = num * Math.pow(2, 32) + buf.readUInt32BE(4);
        this.haveLength(cb);
      }
      /**
       * Payload length has been read.
       *
       * @param {Function} cb Callback
       * @private
       */
      haveLength(cb) {
        if (this._payloadLength && this._opcode < 8) {
          this._totalPayloadLength += this._payloadLength;
          if (this._totalPayloadLength > this._maxPayload && this._maxPayload > 0) {
            const error = this.createError(
              RangeError,
              "Max payload size exceeded",
              false,
              1009,
              "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
            );
            cb(error);
            return;
          }
        }
        if (this._masked) this._state = GET_MASK;
        else this._state = GET_DATA;
      }
      /**
       * Reads mask bytes.
       *
       * @private
       */
      getMask() {
        if (this._bufferedBytes < 4) {
          this._loop = false;
          return;
        }
        this._mask = this.consume(4);
        this._state = GET_DATA;
      }
      /**
       * Reads data bytes.
       *
       * @param {Function} cb Callback
       * @private
       */
      getData(cb) {
        let data = EMPTY_BUFFER;
        if (this._payloadLength) {
          if (this._bufferedBytes < this._payloadLength) {
            this._loop = false;
            return;
          }
          data = this.consume(this._payloadLength);
          if (this._masked && (this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3]) !== 0) {
            unmask(data, this._mask);
          }
        }
        this._mask = void 0;
        if (this._opcode > 7) {
          this.controlMessage(data, cb);
          return;
        }
        if (this._maxFragments > 0 && ++this._numFragments > this._maxFragments) {
          const error = this.createError(
            RangeError,
            "Too many message fragments",
            false,
            1008,
            "WS_ERR_TOO_MANY_BUFFERED_PARTS"
          );
          cb(error);
          return;
        }
        if (this._compressed) {
          this._state = INFLATING;
          this.decompress(data, cb);
          return;
        }
        if (data.length) {
          this._messageLength = this._totalPayloadLength;
          this._fragments.push(data);
        }
        this.dataMessage(cb);
      }
      /**
       * Decompresses data.
       *
       * @param {Buffer} data Compressed data
       * @param {Function} cb Callback
       * @private
       */
      decompress(data, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate.extensionName];
        perMessageDeflate.decompress(data, this._fin, (err, buf) => {
          if (err) return cb(err);
          if (buf.length) {
            this._messageLength += buf.length;
            if (this._messageLength > this._maxPayload && this._maxPayload > 0) {
              const error = this.createError(
                RangeError,
                "Max payload size exceeded",
                false,
                1009,
                "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
              );
              cb(error);
              return;
            }
            this._fragments.push(buf);
          }
          this.dataMessage(cb);
          if (this._state === GET_INFO) this.startLoop(cb);
        });
      }
      /**
       * Handles a data message.
       *
       * @param {Function} cb Callback
       * @private
       */
      dataMessage(cb) {
        if (!this._fin) {
          this._state = GET_INFO;
          return;
        }
        const messageLength = this._messageLength;
        const fragments = this._fragments;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._fragmented = 0;
        this._numFragments = 0;
        this._fragments = [];
        if (this._opcode === 2) {
          let data;
          if (this._binaryType === "nodebuffer") {
            data = concat(fragments, messageLength);
          } else if (this._binaryType === "arraybuffer") {
            data = toArrayBuffer(concat(fragments, messageLength));
          } else if (this._binaryType === "blob") {
            data = new Blob(fragments);
          } else {
            data = fragments;
          }
          if (this._allowSynchronousEvents) {
            this.emit("message", data, true);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", data, true);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        } else {
          const buf = concat(fragments, messageLength);
          if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
            const error = this.createError(
              Error,
              "invalid UTF-8 sequence",
              true,
              1007,
              "WS_ERR_INVALID_UTF8"
            );
            cb(error);
            return;
          }
          if (this._state === INFLATING || this._allowSynchronousEvents) {
            this.emit("message", buf, false);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", buf, false);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        }
      }
      /**
       * Handles a control message.
       *
       * @param {Buffer} data Data to handle
       * @return {(Error|RangeError|undefined)} A possible error
       * @private
       */
      controlMessage(data, cb) {
        if (this._opcode === 8) {
          if (data.length === 0) {
            this._loop = false;
            this.emit("conclude", 1005, EMPTY_BUFFER);
            this.end();
          } else {
            const code = data.readUInt16BE(0);
            if (!isValidStatusCode(code)) {
              const error = this.createError(
                RangeError,
                `invalid status code ${code}`,
                true,
                1002,
                "WS_ERR_INVALID_CLOSE_CODE"
              );
              cb(error);
              return;
            }
            const buf = new FastBuffer(
              data.buffer,
              data.byteOffset + 2,
              data.length - 2
            );
            if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
              const error = this.createError(
                Error,
                "invalid UTF-8 sequence",
                true,
                1007,
                "WS_ERR_INVALID_UTF8"
              );
              cb(error);
              return;
            }
            this._loop = false;
            this.emit("conclude", code, buf);
            this.end();
          }
          this._state = GET_INFO;
          return;
        }
        if (this._allowSynchronousEvents) {
          this.emit(this._opcode === 9 ? "ping" : "pong", data);
          this._state = GET_INFO;
        } else {
          this._state = DEFER_EVENT;
          setImmediate(() => {
            this.emit(this._opcode === 9 ? "ping" : "pong", data);
            this._state = GET_INFO;
            this.startLoop(cb);
          });
        }
      }
      /**
       * Builds an error object.
       *
       * @param {function(new:Error|RangeError)} ErrorCtor The error constructor
       * @param {String} message The error message
       * @param {Boolean} prefix Specifies whether or not to add a default prefix to
       *     `message`
       * @param {Number} statusCode The status code
       * @param {String} errorCode The exposed error code
       * @return {(Error|RangeError)} The error
       * @private
       */
      createError(ErrorCtor, message, prefix, statusCode, errorCode) {
        this._loop = false;
        this._errored = true;
        const err = new ErrorCtor(
          prefix ? `Invalid WebSocket frame: ${message}` : message
        );
        Error.captureStackTrace(err, this.createError);
        err.code = errorCode;
        err[kStatusCode] = statusCode;
        return err;
      }
    };
    module2.exports = Receiver;
  }
});

// node_modules/ws/lib/sender.js
var require_sender = __commonJS({
  "node_modules/ws/lib/sender.js"(exports2, module2) {
    "use strict";
    var { Duplex } = require("stream");
    var { randomFillSync } = require("crypto");
    var {
      types: { isUint8Array }
    } = require("util");
    var PerMessageDeflate = require_permessage_deflate();
    var { EMPTY_BUFFER, kWebSocket, NOOP } = require_constants2();
    var { isBlob, isValidStatusCode } = require_validation();
    var { mask: applyMask, toBuffer } = require_buffer_util();
    var kByteLength = /* @__PURE__ */ Symbol("kByteLength");
    var maskBuffer = Buffer.alloc(4);
    var RANDOM_POOL_SIZE = 8 * 1024;
    var randomPool;
    var randomPoolPointer = RANDOM_POOL_SIZE;
    var DEFAULT = 0;
    var DEFLATING = 1;
    var GET_BLOB_DATA = 2;
    var Sender = class _Sender {
      /**
       * Creates a Sender instance.
       *
       * @param {Duplex} socket The connection socket
       * @param {Object} [extensions] An object containing the negotiated extensions
       * @param {Function} [generateMask] The function used to generate the masking
       *     key
       */
      constructor(socket, extensions, generateMask) {
        this._extensions = extensions || {};
        if (generateMask) {
          this._generateMask = generateMask;
          this._maskBuffer = Buffer.alloc(4);
        }
        this._socket = socket;
        this._firstFragment = true;
        this._compress = false;
        this._bufferedBytes = 0;
        this._queue = [];
        this._state = DEFAULT;
        this.onerror = NOOP;
        this[kWebSocket] = void 0;
      }
      /**
       * Frames a piece of data according to the HyBi WebSocket protocol.
       *
       * @param {(Buffer|String)} data The data to frame
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @return {(Buffer|String)[]} The framed data
       * @public
       */
      static frame(data, options) {
        let mask;
        let merge = false;
        let offset = 2;
        let skipMasking = false;
        if (options.mask) {
          mask = options.maskBuffer || maskBuffer;
          if (options.generateMask) {
            options.generateMask(mask);
          } else {
            if (randomPoolPointer === RANDOM_POOL_SIZE) {
              if (randomPool === void 0) {
                randomPool = Buffer.alloc(RANDOM_POOL_SIZE);
              }
              randomFillSync(randomPool, 0, RANDOM_POOL_SIZE);
              randomPoolPointer = 0;
            }
            mask[0] = randomPool[randomPoolPointer++];
            mask[1] = randomPool[randomPoolPointer++];
            mask[2] = randomPool[randomPoolPointer++];
            mask[3] = randomPool[randomPoolPointer++];
          }
          skipMasking = (mask[0] | mask[1] | mask[2] | mask[3]) === 0;
          offset = 6;
        }
        let dataLength;
        if (typeof data === "string") {
          if ((!options.mask || skipMasking) && options[kByteLength] !== void 0) {
            dataLength = options[kByteLength];
          } else {
            data = Buffer.from(data);
            dataLength = data.length;
          }
        } else {
          dataLength = data.length;
          merge = options.mask && options.readOnly && !skipMasking;
        }
        let payloadLength = dataLength;
        if (dataLength >= 65536) {
          offset += 8;
          payloadLength = 127;
        } else if (dataLength > 125) {
          offset += 2;
          payloadLength = 126;
        }
        const target = Buffer.allocUnsafe(merge ? dataLength + offset : offset);
        target[0] = options.fin ? options.opcode | 128 : options.opcode;
        if (options.rsv1) target[0] |= 64;
        target[1] = payloadLength;
        if (payloadLength === 126) {
          target.writeUInt16BE(dataLength, 2);
        } else if (payloadLength === 127) {
          target[2] = target[3] = 0;
          target.writeUIntBE(dataLength, 4, 6);
        }
        if (!options.mask) {
          return dataLength ? [target, data] : [target];
        }
        target[1] |= 128;
        target[offset - 4] = mask[0];
        target[offset - 3] = mask[1];
        target[offset - 2] = mask[2];
        target[offset - 1] = mask[3];
        if (!dataLength) return [target];
        if (skipMasking) return [target, data];
        if (merge) {
          applyMask(data, mask, target, offset, dataLength);
          return [target];
        }
        applyMask(data, mask, data, 0, dataLength);
        return [target, data];
      }
      /**
       * Sends a close message to the other peer.
       *
       * @param {Number} [code] The status code component of the body
       * @param {(String|Buffer)} [data] The message component of the body
       * @param {Boolean} [mask=false] Specifies whether or not to mask the message
       * @param {Function} [cb] Callback
       * @public
       */
      close(code, data, mask, cb) {
        let buf;
        if (code === void 0) {
          buf = EMPTY_BUFFER;
        } else if (typeof code !== "number" || !isValidStatusCode(code)) {
          throw new TypeError("First argument must be a valid error code number");
        } else if (data === void 0 || !data.length) {
          buf = Buffer.allocUnsafe(2);
          buf.writeUInt16BE(code, 0);
        } else {
          const length = Buffer.byteLength(data);
          if (length > 123) {
            throw new RangeError("The message must not be greater than 123 bytes");
          }
          buf = Buffer.allocUnsafe(2 + length);
          buf.writeUInt16BE(code, 0);
          if (typeof data === "string") {
            buf.write(data, 2);
          } else if (isUint8Array(data)) {
            buf.set(data, 2);
          } else {
            throw new TypeError("Second argument must be a string or a Uint8Array");
          }
        }
        const options = {
          [kByteLength]: buf.length,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 8,
          readOnly: false,
          rsv1: false
        };
        if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, buf, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(buf, options), cb);
        }
      }
      /**
       * Sends a ping message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      ping(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 9,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a pong message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      pong(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 10,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a data message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Object} options Options object
       * @param {Boolean} [options.binary=false] Specifies whether `data` is binary
       *     or text
       * @param {Boolean} [options.compress=false] Specifies whether or not to
       *     compress `data`
       * @param {Boolean} [options.fin=false] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Function} [cb] Callback
       * @public
       */
      send(data, options, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate.extensionName];
        let opcode = options.binary ? 2 : 1;
        let rsv1 = options.compress;
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (this._firstFragment) {
          this._firstFragment = false;
          if (rsv1 && perMessageDeflate && perMessageDeflate.params[perMessageDeflate._isServer ? "server_no_context_takeover" : "client_no_context_takeover"]) {
            rsv1 = byteLength >= perMessageDeflate._threshold;
          }
          this._compress = rsv1;
        } else {
          rsv1 = false;
          opcode = 0;
        }
        if (options.fin) this._firstFragment = true;
        const opts = {
          [kByteLength]: byteLength,
          fin: options.fin,
          generateMask: this._generateMask,
          mask: options.mask,
          maskBuffer: this._maskBuffer,
          opcode,
          readOnly,
          rsv1
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, this._compress, opts, cb]);
          } else {
            this.getBlobData(data, this._compress, opts, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, this._compress, opts, cb]);
        } else {
          this.dispatch(data, this._compress, opts, cb);
        }
      }
      /**
       * Gets the contents of a blob as binary data.
       *
       * @param {Blob} blob The blob
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     the data
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      getBlobData(blob, compress, options, cb) {
        this._bufferedBytes += options[kByteLength];
        this._state = GET_BLOB_DATA;
        blob.arrayBuffer().then((arrayBuffer) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while the blob was being read"
            );
            process.nextTick(callCallbacks, this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          const data = toBuffer(arrayBuffer);
          if (!compress) {
            this._state = DEFAULT;
            this.sendFrame(_Sender.frame(data, options), cb);
            this.dequeue();
          } else {
            this.dispatch(data, compress, options, cb);
          }
        }).catch((err) => {
          process.nextTick(onError, this, err, cb);
        });
      }
      /**
       * Dispatches a message.
       *
       * @param {(Buffer|String)} data The message to send
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     `data`
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      dispatch(data, compress, options, cb) {
        if (!compress) {
          this.sendFrame(_Sender.frame(data, options), cb);
          return;
        }
        const perMessageDeflate = this._extensions[PerMessageDeflate.extensionName];
        this._bufferedBytes += options[kByteLength];
        this._state = DEFLATING;
        perMessageDeflate.compress(data, options.fin, (_, buf) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while data was being compressed"
            );
            callCallbacks(this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          this._state = DEFAULT;
          options.readOnly = false;
          this.sendFrame(_Sender.frame(buf, options), cb);
          this.dequeue();
        });
      }
      /**
       * Executes queued send operations.
       *
       * @private
       */
      dequeue() {
        while (this._state === DEFAULT && this._queue.length) {
          const params = this._queue.shift();
          this._bufferedBytes -= params[3][kByteLength];
          Reflect.apply(params[0], this, params.slice(1));
        }
      }
      /**
       * Enqueues a send operation.
       *
       * @param {Array} params Send operation parameters.
       * @private
       */
      enqueue(params) {
        this._bufferedBytes += params[3][kByteLength];
        this._queue.push(params);
      }
      /**
       * Sends a frame.
       *
       * @param {(Buffer | String)[]} list The frame to send
       * @param {Function} [cb] Callback
       * @private
       */
      sendFrame(list, cb) {
        if (list.length === 2) {
          this._socket.cork();
          this._socket.write(list[0]);
          this._socket.write(list[1], cb);
          this._socket.uncork();
        } else {
          this._socket.write(list[0], cb);
        }
      }
    };
    module2.exports = Sender;
    function callCallbacks(sender, err, cb) {
      if (typeof cb === "function") cb(err);
      for (let i = 0; i < sender._queue.length; i++) {
        const params = sender._queue[i];
        const callback = params[params.length - 1];
        if (typeof callback === "function") callback(err);
      }
    }
    function onError(sender, err, cb) {
      callCallbacks(sender, err, cb);
      sender.onerror(err);
    }
  }
});

// node_modules/ws/lib/event-target.js
var require_event_target = __commonJS({
  "node_modules/ws/lib/event-target.js"(exports2, module2) {
    "use strict";
    var { kForOnEventAttribute, kListener } = require_constants2();
    var kCode = /* @__PURE__ */ Symbol("kCode");
    var kData = /* @__PURE__ */ Symbol("kData");
    var kError = /* @__PURE__ */ Symbol("kError");
    var kMessage = /* @__PURE__ */ Symbol("kMessage");
    var kReason = /* @__PURE__ */ Symbol("kReason");
    var kTarget = /* @__PURE__ */ Symbol("kTarget");
    var kType = /* @__PURE__ */ Symbol("kType");
    var kWasClean = /* @__PURE__ */ Symbol("kWasClean");
    var Event = class {
      /**
       * Create a new `Event`.
       *
       * @param {String} type The name of the event
       * @throws {TypeError} If the `type` argument is not specified
       */
      constructor(type) {
        this[kTarget] = null;
        this[kType] = type;
      }
      /**
       * @type {*}
       */
      get target() {
        return this[kTarget];
      }
      /**
       * @type {String}
       */
      get type() {
        return this[kType];
      }
    };
    Object.defineProperty(Event.prototype, "target", { enumerable: true });
    Object.defineProperty(Event.prototype, "type", { enumerable: true });
    var CloseEvent = class extends Event {
      /**
       * Create a new `CloseEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {Number} [options.code=0] The status code explaining why the
       *     connection was closed
       * @param {String} [options.reason=''] A human-readable string explaining why
       *     the connection was closed
       * @param {Boolean} [options.wasClean=false] Indicates whether or not the
       *     connection was cleanly closed
       */
      constructor(type, options = {}) {
        super(type);
        this[kCode] = options.code === void 0 ? 0 : options.code;
        this[kReason] = options.reason === void 0 ? "" : options.reason;
        this[kWasClean] = options.wasClean === void 0 ? false : options.wasClean;
      }
      /**
       * @type {Number}
       */
      get code() {
        return this[kCode];
      }
      /**
       * @type {String}
       */
      get reason() {
        return this[kReason];
      }
      /**
       * @type {Boolean}
       */
      get wasClean() {
        return this[kWasClean];
      }
    };
    Object.defineProperty(CloseEvent.prototype, "code", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "reason", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "wasClean", { enumerable: true });
    var ErrorEvent = class extends Event {
      /**
       * Create a new `ErrorEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.error=null] The error that generated this event
       * @param {String} [options.message=''] The error message
       */
      constructor(type, options = {}) {
        super(type);
        this[kError] = options.error === void 0 ? null : options.error;
        this[kMessage] = options.message === void 0 ? "" : options.message;
      }
      /**
       * @type {*}
       */
      get error() {
        return this[kError];
      }
      /**
       * @type {String}
       */
      get message() {
        return this[kMessage];
      }
    };
    Object.defineProperty(ErrorEvent.prototype, "error", { enumerable: true });
    Object.defineProperty(ErrorEvent.prototype, "message", { enumerable: true });
    var MessageEvent = class extends Event {
      /**
       * Create a new `MessageEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.data=null] The message content
       */
      constructor(type, options = {}) {
        super(type);
        this[kData] = options.data === void 0 ? null : options.data;
      }
      /**
       * @type {*}
       */
      get data() {
        return this[kData];
      }
    };
    Object.defineProperty(MessageEvent.prototype, "data", { enumerable: true });
    var EventTarget = {
      /**
       * Register an event listener.
       *
       * @param {String} type A string representing the event type to listen for
       * @param {(Function|Object)} handler The listener to add
       * @param {Object} [options] An options object specifies characteristics about
       *     the event listener
       * @param {Boolean} [options.once=false] A `Boolean` indicating that the
       *     listener should be invoked at most once after being added. If `true`,
       *     the listener would be automatically removed when invoked.
       * @public
       */
      addEventListener(type, handler, options = {}) {
        for (const listener of this.listeners(type)) {
          if (!options[kForOnEventAttribute] && listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            return;
          }
        }
        let wrapper;
        if (type === "message") {
          wrapper = function onMessage(data, isBinary) {
            const event = new MessageEvent("message", {
              data: isBinary ? data : data.toString()
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "close") {
          wrapper = function onClose(code, message) {
            const event = new CloseEvent("close", {
              code,
              reason: message.toString(),
              wasClean: this._closeFrameReceived && this._closeFrameSent
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "error") {
          wrapper = function onError(error) {
            const event = new ErrorEvent("error", {
              error,
              message: error.message
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "open") {
          wrapper = function onOpen() {
            const event = new Event("open");
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else {
          return;
        }
        wrapper[kForOnEventAttribute] = !!options[kForOnEventAttribute];
        wrapper[kListener] = handler;
        if (options.once) {
          this.once(type, wrapper);
        } else {
          this.on(type, wrapper);
        }
      },
      /**
       * Remove an event listener.
       *
       * @param {String} type A string representing the event type to remove
       * @param {(Function|Object)} handler The listener to remove
       * @public
       */
      removeEventListener(type, handler) {
        for (const listener of this.listeners(type)) {
          if (listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            this.removeListener(type, listener);
            break;
          }
        }
      }
    };
    module2.exports = {
      CloseEvent,
      ErrorEvent,
      Event,
      EventTarget,
      MessageEvent
    };
    function callListener(listener, thisArg, event) {
      if (typeof listener === "object" && listener.handleEvent) {
        listener.handleEvent.call(listener, event);
      } else {
        listener.call(thisArg, event);
      }
    }
  }
});

// node_modules/ws/lib/extension.js
var require_extension = __commonJS({
  "node_modules/ws/lib/extension.js"(exports2, module2) {
    "use strict";
    var { tokenChars } = require_validation();
    function push(dest, name, elem) {
      if (dest[name] === void 0) dest[name] = [elem];
      else dest[name].push(elem);
    }
    function parse(header) {
      const offers = /* @__PURE__ */ Object.create(null);
      let params = /* @__PURE__ */ Object.create(null);
      let mustUnescape = false;
      let isEscaping = false;
      let inQuotes = false;
      let extensionName;
      let paramName;
      let start = -1;
      let code = -1;
      let end = -1;
      let i = 0;
      for (; i < header.length; i++) {
        code = header.charCodeAt(i);
        if (extensionName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (i !== 0 && (code === 32 || code === 9)) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            const name = header.slice(start, end);
            if (code === 44) {
              push(offers, name, params);
              params = /* @__PURE__ */ Object.create(null);
            } else {
              extensionName = name;
            }
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else if (paramName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (code === 32 || code === 9) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            push(params, header.slice(start, end), true);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            start = end = -1;
          } else if (code === 61 && start !== -1 && end === -1) {
            paramName = header.slice(start, i);
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else {
          if (isEscaping) {
            if (tokenChars[code] !== 1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (start === -1) start = i;
            else if (!mustUnescape) mustUnescape = true;
            isEscaping = false;
          } else if (inQuotes) {
            if (tokenChars[code] === 1) {
              if (start === -1) start = i;
            } else if (code === 34 && start !== -1) {
              inQuotes = false;
              end = i;
            } else if (code === 92) {
              isEscaping = true;
            } else {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
          } else if (code === 34 && header.charCodeAt(i - 1) === 61) {
            inQuotes = true;
          } else if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (start !== -1 && (code === 32 || code === 9)) {
            if (end === -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            let value = header.slice(start, end);
            if (mustUnescape) {
              value = value.replace(/\\/g, "");
              mustUnescape = false;
            }
            push(params, paramName, value);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            paramName = void 0;
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        }
      }
      if (start === -1 || inQuotes || code === 32 || code === 9) {
        throw new SyntaxError("Unexpected end of input");
      }
      if (end === -1) end = i;
      const token = header.slice(start, end);
      if (extensionName === void 0) {
        push(offers, token, params);
      } else {
        if (paramName === void 0) {
          push(params, token, true);
        } else if (mustUnescape) {
          push(params, paramName, token.replace(/\\/g, ""));
        } else {
          push(params, paramName, token);
        }
        push(offers, extensionName, params);
      }
      return offers;
    }
    function format(extensions) {
      return Object.keys(extensions).map((extension) => {
        let configurations = extensions[extension];
        if (!Array.isArray(configurations)) configurations = [configurations];
        return configurations.map((params) => {
          return [extension].concat(
            Object.keys(params).map((k) => {
              let values = params[k];
              if (!Array.isArray(values)) values = [values];
              return values.map((v) => v === true ? k : `${k}=${v}`).join("; ");
            })
          ).join("; ");
        }).join(", ");
      }).join(", ");
    }
    module2.exports = { format, parse };
  }
});

// node_modules/ws/lib/websocket.js
var require_websocket = __commonJS({
  "node_modules/ws/lib/websocket.js"(exports2, module2) {
    "use strict";
    var EventEmitter = require("events");
    var https = require("https");
    var http = require("http");
    var net = require("net");
    var querystring = require("querystring");
    var tls = require("tls");
    var { randomBytes, createHash } = require("crypto");
    var { Duplex, Readable } = require("stream");
    var { URL: URL2 } = require("url");
    var PerMessageDeflate = require_permessage_deflate();
    var Receiver = require_receiver();
    var Sender = require_sender();
    var { isBlob } = require_validation();
    var {
      BINARY_TYPES,
      CLOSE_TIMEOUT,
      EMPTY_BUFFER,
      GUID,
      kForOnEventAttribute,
      kListener,
      kStatusCode,
      kWebSocket,
      NOOP
    } = require_constants2();
    var {
      EventTarget: { addEventListener, removeEventListener }
    } = require_event_target();
    var { format, parse } = require_extension();
    var { toBuffer } = require_buffer_util();
    var kAborted = /* @__PURE__ */ Symbol("kAborted");
    var protocolVersions = [8, 13];
    var readyStates = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"];
    var subprotocolRegex = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
    var WebSocket = class _WebSocket extends EventEmitter {
      /**
       * Create a new `WebSocket`.
       *
       * @param {(String|URL)} address The URL to which to connect
       * @param {(String|String[])} [protocols] The subprotocols
       * @param {Object} [options] Connection options
       */
      constructor(address, protocols, options) {
        super();
        this._binaryType = BINARY_TYPES[0];
        this._closeCode = 1006;
        this._closeFrameReceived = false;
        this._closeFrameSent = false;
        this._closeMessage = EMPTY_BUFFER;
        this._closeTimer = null;
        this._errorEmitted = false;
        this._extensions = {};
        this._paused = false;
        this._protocol = "";
        this._readyState = _WebSocket.CONNECTING;
        this._receiver = null;
        this._sender = null;
        this._socket = null;
        if (address !== null) {
          this._bufferedAmount = 0;
          this._isServer = false;
          this._redirects = 0;
          if (protocols === void 0) {
            if (!options || options.protocols === void 0) {
              protocols = [];
            } else if (Array.isArray(options.protocols)) {
              protocols = options.protocols;
            } else {
              protocols = [options.protocols];
            }
          } else if (!Array.isArray(protocols)) {
            if (typeof protocols === "object" && protocols !== null) {
              options = protocols;
              if (options.protocols === void 0) {
                protocols = [];
              } else if (Array.isArray(options.protocols)) {
                protocols = options.protocols;
              } else {
                protocols = [options.protocols];
              }
            } else {
              protocols = [protocols];
            }
          }
          options = initAsClient(this, address, protocols, options);
        } else {
          this._isServer = true;
        }
        if (options.autoPong) {
          this._autoPong = true;
          this._autoPongComplete = () => autoPongComplete(this);
          this._pendingAutoPongs = 0;
          this._maxPendingAutoPongs = options.maxPendingAutoPongs | 0;
        }
        this._closeTimeout = options.closeTimeout;
      }
      /**
       * For historical reasons, the custom "nodebuffer" type is used by the default
       * instead of "blob".
       *
       * @type {String}
       */
      get binaryType() {
        return this._binaryType;
      }
      set binaryType(type) {
        if (!BINARY_TYPES.includes(type)) return;
        this._binaryType = type;
        if (this._receiver) this._receiver._binaryType = type;
      }
      /**
       * @type {Number}
       */
      get bufferedAmount() {
        if (!this._socket) return this._bufferedAmount;
        return this._socket._writableState.length + this._sender._bufferedBytes;
      }
      /**
       * @type {String}
       */
      get extensions() {
        return Object.keys(this._extensions).join();
      }
      /**
       * @type {Boolean}
       */
      get isPaused() {
        return this._paused;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onclose() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onerror() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onopen() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onmessage() {
        return null;
      }
      /**
       * @type {String}
       */
      get protocol() {
        return this._protocol;
      }
      /**
       * @type {Number}
       */
      get readyState() {
        return this._readyState;
      }
      /**
       * @type {String}
       */
      get url() {
        return this._url;
      }
      /**
       * Set up the socket and the internal resources.
       *
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Object} options Options object
       * @param {Boolean} [options.allowSynchronousEvents=false] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message size
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @private
       */
      setSocket(socket, head, options) {
        const receiver = new Receiver({
          allowSynchronousEvents: options.allowSynchronousEvents,
          binaryType: this.binaryType,
          extensions: this._extensions,
          isServer: this._isServer,
          maxBufferedChunks: options.maxBufferedChunks,
          maxFragments: options.maxFragments,
          maxPayload: options.maxPayload,
          skipUTF8Validation: options.skipUTF8Validation
        });
        const sender = new Sender(socket, this._extensions, options.generateMask);
        this._receiver = receiver;
        this._sender = sender;
        this._socket = socket;
        receiver[kWebSocket] = this;
        sender[kWebSocket] = this;
        socket[kWebSocket] = this;
        receiver.on("conclude", receiverOnConclude);
        receiver.on("drain", receiverOnDrain);
        receiver.on("error", receiverOnError);
        receiver.on("message", receiverOnMessage);
        receiver.on("ping", receiverOnPing);
        receiver.on("pong", receiverOnPong);
        sender.onerror = senderOnError;
        if (socket.setTimeout) socket.setTimeout(0);
        if (socket.setNoDelay) socket.setNoDelay();
        if (head.length > 0) socket.unshift(head);
        socket.on("close", socketOnClose);
        socket.on("data", socketOnData);
        socket.on("end", socketOnEnd);
        socket.on("error", socketOnError);
        this._readyState = _WebSocket.OPEN;
        this.emit("open");
      }
      /**
       * Emit the `'close'` event.
       *
       * @private
       */
      emitClose() {
        if (!this._socket) {
          this._readyState = _WebSocket.CLOSED;
          this.emit("close", this._closeCode, this._closeMessage);
          return;
        }
        if (this._extensions[PerMessageDeflate.extensionName]) {
          this._extensions[PerMessageDeflate.extensionName].cleanup();
        }
        this._receiver.removeAllListeners();
        this._readyState = _WebSocket.CLOSED;
        this.emit("close", this._closeCode, this._closeMessage);
      }
      /**
       * Start a closing handshake.
       *
       *          +----------+   +-----------+   +----------+
       *     - - -|ws.close()|-->|close frame|-->|ws.close()|- - -
       *    |     +----------+   +-----------+   +----------+     |
       *          +----------+   +-----------+         |
       * CLOSING  |ws.close()|<--|close frame|<--+-----+       CLOSING
       *          +----------+   +-----------+   |
       *    |           |                        |   +---+        |
       *                +------------------------+-->|fin| - - - -
       *    |         +---+                      |   +---+
       *     - - - - -|fin|<---------------------+
       *              +---+
       *
       * @param {Number} [code] Status code explaining why the connection is closing
       * @param {(String|Buffer)} [data] The reason why the connection is
       *     closing
       * @public
       */
      close(code, data) {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this.readyState === _WebSocket.CLOSING) {
          if (this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted)) {
            this._socket.end();
          }
          return;
        }
        this._sender.close(code, data, !this._isServer, (err) => {
          if (err) return;
          this._closeFrameSent = true;
          if (this._closeFrameReceived || this._receiver._writableState.errorEmitted) {
            this._socket.end();
          }
        });
        this._readyState = _WebSocket.CLOSING;
        setCloseTimer(this);
      }
      /**
       * Pause the socket.
       *
       * @public
       */
      pause() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = true;
        this._socket.pause();
      }
      /**
       * Send a ping.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the ping is sent
       * @public
       */
      ping(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.ping(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Send a pong.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the pong is sent
       * @public
       */
      pong(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.pong(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Resume the socket.
       *
       * @public
       */
      resume() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = false;
        if (!this._receiver._writableState.needDrain) this._socket.resume();
      }
      /**
       * Send a data message.
       *
       * @param {*} data The message to send
       * @param {Object} [options] Options object
       * @param {Boolean} [options.binary] Specifies whether `data` is binary or
       *     text
       * @param {Boolean} [options.compress] Specifies whether or not to compress
       *     `data`
       * @param {Boolean} [options.fin=true] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when data is written out
       * @public
       */
      send(data, options, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof options === "function") {
          cb = options;
          options = {};
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        const opts = {
          binary: typeof data !== "string",
          mask: !this._isServer,
          compress: true,
          fin: true,
          ...options
        };
        if (!this._extensions[PerMessageDeflate.extensionName]) {
          opts.compress = false;
        }
        this._sender.send(data || EMPTY_BUFFER, opts, cb);
      }
      /**
       * Forcibly close the connection.
       *
       * @public
       */
      terminate() {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this._socket) {
          this._readyState = _WebSocket.CLOSING;
          this._socket.destroy();
        }
      }
    };
    Object.defineProperty(WebSocket, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket.prototype, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket.prototype, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket.prototype, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    Object.defineProperty(WebSocket.prototype, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    [
      "binaryType",
      "bufferedAmount",
      "extensions",
      "isPaused",
      "protocol",
      "readyState",
      "url"
    ].forEach((property) => {
      Object.defineProperty(WebSocket.prototype, property, { enumerable: true });
    });
    ["open", "error", "close", "message"].forEach((method) => {
      Object.defineProperty(WebSocket.prototype, `on${method}`, {
        enumerable: true,
        get() {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) return listener[kListener];
          }
          return null;
        },
        set(handler) {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) {
              this.removeListener(method, listener);
              break;
            }
          }
          if (typeof handler !== "function") return;
          this.addEventListener(method, handler, {
            [kForOnEventAttribute]: true
          });
        }
      });
    });
    WebSocket.prototype.addEventListener = addEventListener;
    WebSocket.prototype.removeEventListener = removeEventListener;
    module2.exports = WebSocket;
    function initAsClient(websocket, address, protocols, options) {
      const opts = {
        allowSynchronousEvents: true,
        autoPong: true,
        closeTimeout: CLOSE_TIMEOUT,
        protocolVersion: protocolVersions[1],
        maxBufferedChunks: 256 * 1024,
        maxFragments: 16 * 1024,
        maxPayload: 100 * 1024 * 1024,
        maxPendingAutoPongs: 60,
        skipUTF8Validation: false,
        perMessageDeflate: true,
        followRedirects: false,
        maxRedirects: 10,
        ...options,
        socketPath: void 0,
        hostname: void 0,
        protocol: void 0,
        protocols: void 0,
        timeout: void 0,
        method: "GET",
        host: void 0,
        path: void 0,
        port: void 0
      };
      if (!protocolVersions.includes(opts.protocolVersion)) {
        throw new RangeError(
          `Unsupported protocol version: ${opts.protocolVersion} (supported versions: ${protocolVersions.join(", ")})`
        );
      }
      let parsedUrl;
      if (address instanceof URL2) {
        parsedUrl = address;
      } else {
        try {
          parsedUrl = new URL2(address);
        } catch {
          throw new SyntaxError(`Invalid URL: ${address}`);
        }
      }
      if (parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:") {
        parsedUrl = new URL2(parsedUrl);
        parsedUrl.protocol = parsedUrl.protocol === "http:" ? "ws:" : "wss:";
      }
      websocket._url = parsedUrl.href;
      const isSecure = parsedUrl.protocol === "wss:";
      const isIpcUrl = parsedUrl.protocol === "ws+unix:";
      let invalidUrlMessage;
      if (parsedUrl.protocol !== "ws:" && !isSecure && !isIpcUrl) {
        invalidUrlMessage = `The URL's protocol must be one of "ws:", "wss:", "http:", "https:", or "ws+unix:"`;
      } else if (isIpcUrl && !parsedUrl.pathname) {
        invalidUrlMessage = "The URL's pathname is empty";
      } else if (parsedUrl.hash) {
        invalidUrlMessage = "The URL contains a fragment identifier";
      }
      if (invalidUrlMessage) {
        const err = new SyntaxError(invalidUrlMessage);
        if (websocket._redirects === 0) {
          throw err;
        } else {
          emitErrorAndClose(websocket, err);
          return;
        }
      }
      const defaultPort = isSecure ? 443 : 80;
      const key = randomBytes(16).toString("base64");
      const request = isSecure ? https.request : http.request;
      const protocolSet = /* @__PURE__ */ new Set();
      let perMessageDeflate;
      opts.createConnection = opts.createConnection || (isSecure ? tlsConnect : netConnect);
      opts.defaultPort = opts.defaultPort || defaultPort;
      opts.port = parsedUrl.port || defaultPort;
      opts.host = parsedUrl.hostname.startsWith("[") ? parsedUrl.hostname.slice(1, -1) : parsedUrl.hostname;
      opts.headers = {
        ...opts.headers,
        "Sec-WebSocket-Version": opts.protocolVersion,
        "Sec-WebSocket-Key": key,
        Connection: "Upgrade",
        Upgrade: "websocket"
      };
      opts.path = parsedUrl.pathname + parsedUrl.search;
      opts.timeout = opts.handshakeTimeout;
      if (opts.perMessageDeflate) {
        perMessageDeflate = new PerMessageDeflate({
          ...opts.perMessageDeflate,
          isServer: false,
          maxPayload: opts.maxPayload
        });
        opts.headers["Sec-WebSocket-Extensions"] = format({
          [PerMessageDeflate.extensionName]: perMessageDeflate.offer()
        });
      }
      if (protocols.length) {
        for (const protocol of protocols) {
          if (typeof protocol !== "string" || !subprotocolRegex.test(protocol) || protocolSet.has(protocol)) {
            throw new SyntaxError(
              "An invalid or duplicated subprotocol was specified"
            );
          }
          protocolSet.add(protocol);
        }
        opts.headers["Sec-WebSocket-Protocol"] = protocols.join(",");
      }
      if (opts.origin) {
        if (opts.protocolVersion < 13) {
          opts.headers["Sec-WebSocket-Origin"] = opts.origin;
        } else {
          opts.headers.Origin = opts.origin;
        }
      }
      if (parsedUrl.username || parsedUrl.password) {
        const username = querystring.unescape(parsedUrl.username);
        const password = querystring.unescape(parsedUrl.password);
        opts.auth = `${username}:${password}`;
      }
      if (isIpcUrl) {
        const i = opts.path.indexOf(":");
        if (i === -1) {
          opts.socketPath = opts.path;
          opts.path = "";
        } else {
          opts.socketPath = opts.path.slice(0, i);
          opts.path = opts.path.slice(i + 1);
        }
      }
      let req;
      if (opts.followRedirects) {
        if (websocket._redirects === 0) {
          websocket._originalIpc = isIpcUrl;
          websocket._originalSecure = isSecure;
          websocket._originalHostOrSocketPath = isIpcUrl ? opts.socketPath : parsedUrl.host;
          const headers = options && options.headers;
          options = { ...options, headers: {} };
          if (headers) {
            for (const [key2, value] of Object.entries(headers)) {
              options.headers[key2.toLowerCase()] = value;
            }
          }
        } else if (websocket.listenerCount("redirect") === 0) {
          const isSameHost = isIpcUrl ? websocket._originalIpc ? opts.socketPath === websocket._originalHostOrSocketPath : false : websocket._originalIpc ? false : parsedUrl.host === websocket._originalHostOrSocketPath;
          if (!isSameHost || websocket._originalSecure && !isSecure) {
            delete opts.headers.authorization;
            delete opts.headers.cookie;
            if (!isSameHost) delete opts.headers.host;
            opts.auth = void 0;
          }
        }
        if (opts.auth && !options.headers.authorization) {
          options.headers.authorization = "Basic " + Buffer.from(opts.auth).toString("base64");
        }
        try {
          req = websocket._req = request(opts);
        } catch (err) {
          if (websocket._redirects === 0) throw err;
          emitErrorAndClose(websocket, err);
          return;
        }
        if (websocket._redirects) {
          websocket.emit("redirect", websocket.url, req);
        }
      } else {
        req = websocket._req = request(opts);
      }
      if (opts.timeout) {
        req.on("timeout", () => {
          abortHandshake(websocket, req, "Opening handshake has timed out");
        });
      }
      req.on("error", (err) => {
        if (req === null || req[kAborted]) return;
        req = websocket._req = null;
        emitErrorAndClose(websocket, err);
      });
      req.on("information", (info) => {
        if (req[kAborted]) return;
        abortHandshake(
          websocket,
          req,
          `Unexpected server response: ${info.statusCode}`
        );
      });
      req.on("response", (res) => {
        if (req[kAborted]) return;
        const location = res.headers.location;
        const statusCode = res.statusCode;
        if (location && opts.followRedirects && statusCode >= 300 && statusCode < 400) {
          if (++websocket._redirects > opts.maxRedirects) {
            abortHandshake(websocket, req, "Maximum redirects exceeded");
            return;
          }
          req.abort();
          let addr;
          try {
            addr = new URL2(location, address);
          } catch (e) {
            const err = new SyntaxError(`Invalid URL: ${location}`);
            emitErrorAndClose(websocket, err);
            return;
          }
          initAsClient(websocket, addr, protocols, options);
        } else if (!websocket.emit("unexpected-response", req, res)) {
          abortHandshake(
            websocket,
            req,
            `Unexpected server response: ${res.statusCode}`
          );
        }
      });
      req.on("upgrade", (res, socket, head) => {
        if (req[kAborted]) return;
        websocket.emit("upgrade", res);
        if (websocket.readyState !== WebSocket.CONNECTING) return;
        req = websocket._req = null;
        const upgrade = res.headers.upgrade;
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          abortHandshake(websocket, socket, "Invalid Upgrade header");
          return;
        }
        const digest = createHash("sha1").update(key + GUID).digest("base64");
        if (res.headers["sec-websocket-accept"] !== digest) {
          abortHandshake(websocket, socket, "Invalid Sec-WebSocket-Accept header");
          return;
        }
        const serverProt = res.headers["sec-websocket-protocol"];
        let protError;
        if (serverProt !== void 0) {
          if (!protocolSet.size) {
            protError = "Server sent a subprotocol but none was requested";
          } else if (!protocolSet.has(serverProt)) {
            protError = "Server sent an invalid subprotocol";
          }
        } else if (protocolSet.size) {
          protError = "Server sent no subprotocol";
        }
        if (protError) {
          abortHandshake(websocket, socket, protError);
          return;
        }
        if (serverProt) websocket._protocol = serverProt;
        const secWebSocketExtensions = res.headers["sec-websocket-extensions"];
        if (secWebSocketExtensions !== void 0) {
          if (!perMessageDeflate) {
            const message = "Server sent a Sec-WebSocket-Extensions header but no extension was requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          let extensions;
          try {
            extensions = parse(secWebSocketExtensions);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          const extensionNames = Object.keys(extensions);
          if (extensionNames.length !== 1 || extensionNames[0] !== PerMessageDeflate.extensionName) {
            const message = "Server indicated an extension that was not requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          try {
            perMessageDeflate.accept(extensions[PerMessageDeflate.extensionName]);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          websocket._extensions[PerMessageDeflate.extensionName] = perMessageDeflate;
        }
        websocket.setSocket(socket, head, {
          allowSynchronousEvents: opts.allowSynchronousEvents,
          generateMask: opts.generateMask,
          maxBufferedChunks: opts.maxBufferedChunks,
          maxFragments: opts.maxFragments,
          maxPayload: opts.maxPayload,
          skipUTF8Validation: opts.skipUTF8Validation
        });
      });
      if (opts.finishRequest) {
        opts.finishRequest(req, websocket);
      } else {
        req.end();
      }
      return opts;
    }
    function emitErrorAndClose(websocket, err) {
      websocket._readyState = WebSocket.CLOSING;
      websocket._errorEmitted = true;
      websocket.emit("error", err);
      websocket.emitClose();
    }
    function netConnect(options) {
      options.path = options.socketPath;
      return net.connect(options);
    }
    function tlsConnect(options) {
      options.path = void 0;
      if (!options.servername && options.servername !== "") {
        options.servername = net.isIP(options.host) ? "" : options.host;
      }
      return tls.connect(options);
    }
    function abortHandshake(websocket, stream, message) {
      websocket._readyState = WebSocket.CLOSING;
      const err = new Error(message);
      Error.captureStackTrace(err, abortHandshake);
      if (stream.setHeader) {
        stream[kAborted] = true;
        stream.abort();
        if (stream.socket && !stream.socket.destroyed) {
          stream.socket.destroy();
        }
        process.nextTick(emitErrorAndClose, websocket, err);
      } else {
        stream.destroy(err);
        stream.once("error", websocket.emit.bind(websocket, "error"));
        stream.once("close", websocket.emitClose.bind(websocket));
      }
    }
    function sendAfterClose(websocket, data, cb) {
      if (data) {
        const length = isBlob(data) ? data.size : toBuffer(data).length;
        if (websocket._socket) websocket._sender._bufferedBytes += length;
        else websocket._bufferedAmount += length;
      }
      if (cb) {
        const err = new Error(
          `WebSocket is not open: readyState ${websocket.readyState} (${readyStates[websocket.readyState]})`
        );
        process.nextTick(cb, err);
      }
    }
    function receiverOnConclude(code, reason) {
      const websocket = this[kWebSocket];
      websocket._closeFrameReceived = true;
      websocket._closeCode = code;
      if (reason.length === 0) {
        websocket._closeMessage = EMPTY_BUFFER;
      } else {
        websocket._closeMessage = Buffer.allocUnsafeSlow(reason.length);
        websocket._closeMessage.set(reason);
      }
      if (websocket._socket[kWebSocket] === void 0) return;
      websocket._socket.removeListener("data", socketOnData);
      process.nextTick(resume, websocket._socket);
      if (code === 1005) websocket.close();
      else websocket.close(code, reason);
    }
    function receiverOnDrain() {
      const websocket = this[kWebSocket];
      if (!websocket.isPaused) websocket._socket.resume();
    }
    function receiverOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket._socket[kWebSocket] !== void 0) {
        websocket._socket.removeListener("data", socketOnData);
        process.nextTick(resume, websocket._socket);
        websocket.close(err[kStatusCode]);
      }
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function receiverOnFinish() {
      this[kWebSocket].emitClose();
    }
    function receiverOnMessage(data, isBinary) {
      this[kWebSocket].emit("message", data, isBinary);
    }
    function receiverOnPing(data) {
      const websocket = this[kWebSocket];
      if (websocket._autoPong && websocket.readyState === WebSocket.OPEN) {
        if (websocket._maxPendingAutoPongs > 0 && websocket._pendingAutoPongs >= websocket._maxPendingAutoPongs) {
          websocket.terminate();
        } else {
          websocket._pendingAutoPongs++;
          websocket.pong(data, !this._isServer, websocket._autoPongComplete);
        }
      }
      websocket.emit("ping", data);
    }
    function autoPongComplete(websocket) {
      websocket._pendingAutoPongs--;
    }
    function receiverOnPong(data) {
      this[kWebSocket].emit("pong", data);
    }
    function resume(stream) {
      stream.resume();
    }
    function senderOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket.readyState === WebSocket.CLOSED) return;
      if (websocket.readyState === WebSocket.OPEN) {
        websocket._readyState = WebSocket.CLOSING;
        setCloseTimer(websocket);
      }
      this._socket.end();
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function setCloseTimer(websocket) {
      websocket._closeTimer = setTimeout(
        websocket._socket.destroy.bind(websocket._socket),
        websocket._closeTimeout
      );
    }
    function socketOnClose() {
      const websocket = this[kWebSocket];
      this.removeListener("close", socketOnClose);
      this.removeListener("data", socketOnData);
      this.removeListener("end", socketOnEnd);
      websocket._readyState = WebSocket.CLOSING;
      if (!this._readableState.endEmitted && !websocket._closeFrameReceived && !websocket._receiver._writableState.errorEmitted && this._readableState.length !== 0) {
        const chunk = this.read(this._readableState.length);
        websocket._receiver.write(chunk);
      }
      websocket._receiver.end();
      this[kWebSocket] = void 0;
      clearTimeout(websocket._closeTimer);
      if (websocket._receiver._writableState.finished || websocket._receiver._writableState.errorEmitted) {
        websocket.emitClose();
      } else {
        websocket._receiver.on("error", receiverOnFinish);
        websocket._receiver.on("finish", receiverOnFinish);
      }
    }
    function socketOnData(chunk) {
      if (!this[kWebSocket]._receiver.write(chunk)) {
        this.pause();
      }
    }
    function socketOnEnd() {
      const websocket = this[kWebSocket];
      websocket._readyState = WebSocket.CLOSING;
      websocket._receiver.end();
      this.end();
    }
    function socketOnError() {
      const websocket = this[kWebSocket];
      this.removeListener("error", socketOnError);
      this.on("error", NOOP);
      if (websocket) {
        websocket._readyState = WebSocket.CLOSING;
        this.destroy();
      }
    }
  }
});

// node_modules/ws/lib/stream.js
var require_stream = __commonJS({
  "node_modules/ws/lib/stream.js"(exports2, module2) {
    "use strict";
    var WebSocket = require_websocket();
    var { Duplex } = require("stream");
    function emitClose(stream) {
      stream.emit("close");
    }
    function duplexOnEnd() {
      if (!this.destroyed && this._writableState.finished) {
        this.destroy();
      }
    }
    function duplexOnError(err) {
      this.removeListener("error", duplexOnError);
      this.destroy();
      if (this.listenerCount("error") === 0) {
        this.emit("error", err);
      }
    }
    function createWebSocketStream(ws, options) {
      let terminateOnDestroy = true;
      const duplex = new Duplex({
        ...options,
        autoDestroy: false,
        emitClose: false,
        objectMode: false,
        writableObjectMode: false
      });
      ws.on("message", function message(msg, isBinary) {
        const data = !isBinary && duplex._readableState.objectMode ? msg.toString() : msg;
        if (!duplex.push(data)) ws.pause();
      });
      ws.once("error", function error(err) {
        if (duplex.destroyed) return;
        terminateOnDestroy = false;
        duplex.destroy(err);
      });
      ws.once("close", function close() {
        if (duplex.destroyed) return;
        duplex.push(null);
      });
      duplex._destroy = function(err, callback) {
        if (ws.readyState === ws.CLOSED) {
          callback(err);
          process.nextTick(emitClose, duplex);
          return;
        }
        let called = false;
        ws.once("error", function error(err2) {
          called = true;
          callback(err2);
        });
        ws.once("close", function close() {
          if (!called) callback(err);
          process.nextTick(emitClose, duplex);
        });
        if (terminateOnDestroy) ws.terminate();
      };
      duplex._final = function(callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open() {
            duplex._final(callback);
          });
          return;
        }
        if (ws._socket === null) return;
        if (ws._socket._writableState.finished) {
          callback();
          if (duplex._readableState.endEmitted) duplex.destroy();
        } else {
          ws._socket.once("finish", function finish() {
            callback();
          });
          ws.close();
        }
      };
      duplex._read = function() {
        if (ws.isPaused) ws.resume();
      };
      duplex._write = function(chunk, encoding, callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open() {
            duplex._write(chunk, encoding, callback);
          });
          return;
        }
        ws.send(chunk, callback);
      };
      duplex.on("end", duplexOnEnd);
      duplex.on("error", duplexOnError);
      return duplex;
    }
    module2.exports = createWebSocketStream;
  }
});

// node_modules/ws/lib/subprotocol.js
var require_subprotocol = __commonJS({
  "node_modules/ws/lib/subprotocol.js"(exports2, module2) {
    "use strict";
    var { tokenChars } = require_validation();
    function parse(header) {
      const protocols = /* @__PURE__ */ new Set();
      let start = -1;
      let end = -1;
      let i = 0;
      for (i; i < header.length; i++) {
        const code = header.charCodeAt(i);
        if (end === -1 && tokenChars[code] === 1) {
          if (start === -1) start = i;
        } else if (i !== 0 && (code === 32 || code === 9)) {
          if (end === -1 && start !== -1) end = i;
        } else if (code === 44) {
          if (start === -1) {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
          if (end === -1) end = i;
          const protocol2 = header.slice(start, end);
          if (protocols.has(protocol2)) {
            throw new SyntaxError(`The "${protocol2}" subprotocol is duplicated`);
          }
          protocols.add(protocol2);
          start = end = -1;
        } else {
          throw new SyntaxError(`Unexpected character at index ${i}`);
        }
      }
      if (start === -1 || end !== -1) {
        throw new SyntaxError("Unexpected end of input");
      }
      const protocol = header.slice(start, i);
      if (protocols.has(protocol)) {
        throw new SyntaxError(`The "${protocol}" subprotocol is duplicated`);
      }
      protocols.add(protocol);
      return protocols;
    }
    module2.exports = { parse };
  }
});

// node_modules/ws/lib/websocket-server.js
var require_websocket_server = __commonJS({
  "node_modules/ws/lib/websocket-server.js"(exports2, module2) {
    "use strict";
    var EventEmitter = require("events");
    var http = require("http");
    var { Duplex } = require("stream");
    var { createHash } = require("crypto");
    var extension = require_extension();
    var PerMessageDeflate = require_permessage_deflate();
    var subprotocol = require_subprotocol();
    var WebSocket = require_websocket();
    var { CLOSE_TIMEOUT, GUID, kWebSocket } = require_constants2();
    var keyRegex = /^[+/0-9A-Za-z]{22}==$/;
    var RUNNING = 0;
    var CLOSING = 1;
    var CLOSED = 2;
    var WebSocketServer = class extends EventEmitter {
      /**
       * Create a `WebSocketServer` instance.
       *
       * @param {Object} options Configuration options
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Boolean} [options.autoPong=true] Specifies whether or not to
       *     automatically send a pong in response to a ping
       * @param {Number} [options.backlog=511] The maximum length of the queue of
       *     pending connections
       * @param {Boolean} [options.clientTracking=true] Specifies whether or not to
       *     track clients
       * @param {Number} [options.closeTimeout=30000] Duration in milliseconds to
       *     wait for the closing handshake to finish after `websocket.close()` is
       *     called
       * @param {Function} [options.handleProtocols] A hook to handle protocols
       * @param {String} [options.host] The hostname where to bind the server
       * @param {Number} [options.maxBufferedChunks=262144] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=16384] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=104857600] The maximum allowed message
       *     size
       * @param {Number} [options.maxPendingAutoPongs=60] The maximum number of
       *     pending automatic pongs
       * @param {Boolean} [options.noServer=false] Enable no server mode
       * @param {String} [options.path] Accept only connections matching this path
       * @param {(Boolean|Object)} [options.perMessageDeflate=false] Enable/disable
       *     permessage-deflate
       * @param {Number} [options.port] The port where to bind the server
       * @param {(http.Server|https.Server)} [options.server] A pre-created HTTP/S
       *     server to use
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @param {Function} [options.verifyClient] A hook to reject connections
       * @param {Function} [options.WebSocket=WebSocket] Specifies the `WebSocket`
       *     class to use. It must be the `WebSocket` class or class that extends it
       * @param {Function} [callback] A listener for the `listening` event
       */
      constructor(options, callback) {
        super();
        options = {
          allowSynchronousEvents: true,
          autoPong: true,
          maxBufferedChunks: 256 * 1024,
          maxFragments: 16 * 1024,
          maxPayload: 100 * 1024 * 1024,
          maxPendingAutoPongs: 60,
          skipUTF8Validation: false,
          perMessageDeflate: false,
          handleProtocols: null,
          clientTracking: true,
          closeTimeout: CLOSE_TIMEOUT,
          verifyClient: null,
          noServer: false,
          backlog: null,
          // use default (511 as implemented in net.js)
          server: null,
          host: null,
          path: null,
          port: null,
          WebSocket,
          ...options
        };
        if (options.port == null && !options.server && !options.noServer || options.port != null && (options.server || options.noServer) || options.server && options.noServer) {
          throw new TypeError(
            'One and only one of the "port", "server", or "noServer" options must be specified'
          );
        }
        if (options.port != null) {
          this._server = http.createServer((req, res) => {
            const body = http.STATUS_CODES[426];
            res.writeHead(426, {
              Connection: "Upgrade",
              "Content-Length": body.length,
              "Content-Type": "text/plain",
              Upgrade: "websocket"
            });
            res.end(body);
          });
          this._server.listen(
            options.port,
            options.host,
            options.backlog,
            callback
          );
        } else if (options.server) {
          this._server = options.server;
        }
        if (this._server) {
          const emitConnection = this.emit.bind(this, "connection");
          this._removeListeners = addListeners(this._server, {
            listening: this.emit.bind(this, "listening"),
            error: this.emit.bind(this, "error"),
            upgrade: (req, socket, head) => {
              this.handleUpgrade(req, socket, head, emitConnection);
            }
          });
        }
        if (options.perMessageDeflate === true) options.perMessageDeflate = {};
        if (options.clientTracking) {
          this.clients = /* @__PURE__ */ new Set();
          this._shouldEmitClose = false;
        }
        this.options = options;
        this._state = RUNNING;
      }
      /**
       * Returns the bound address, the address family name, and port of the server
       * as reported by the operating system if listening on an IP socket.
       * If the server is listening on a pipe or UNIX domain socket, the name is
       * returned as a string.
       *
       * @return {(Object|String|null)} The address of the server
       * @public
       */
      address() {
        if (this.options.noServer) {
          throw new Error('The server is operating in "noServer" mode');
        }
        if (!this._server) return null;
        return this._server.address();
      }
      /**
       * Stop the server from accepting new connections and emit the `'close'` event
       * when all existing connections are closed.
       *
       * @param {Function} [cb] A one-time listener for the `'close'` event
       * @public
       */
      close(cb) {
        if (this._state === CLOSED) {
          if (cb) {
            this.once("close", () => {
              cb(new Error("The server is not running"));
            });
          }
          process.nextTick(emitClose, this);
          return;
        }
        if (cb) this.once("close", cb);
        if (this._state === CLOSING) return;
        this._state = CLOSING;
        if (this.options.noServer || this.options.server) {
          if (this._server) {
            this._removeListeners();
            this._removeListeners = this._server = null;
          }
          if (this.clients) {
            if (!this.clients.size) {
              process.nextTick(emitClose, this);
            } else {
              this._shouldEmitClose = true;
            }
          } else {
            process.nextTick(emitClose, this);
          }
        } else {
          const server = this._server;
          this._removeListeners();
          this._removeListeners = this._server = null;
          server.close(() => {
            emitClose(this);
          });
        }
      }
      /**
       * See if a given request should be handled by this server instance.
       *
       * @param {http.IncomingMessage} req Request object to inspect
       * @return {Boolean} `true` if the request is valid, else `false`
       * @public
       */
      shouldHandle(req) {
        if (this.options.path) {
          const index = req.url.indexOf("?");
          const pathname = index !== -1 ? req.url.slice(0, index) : req.url;
          if (pathname !== this.options.path) return false;
        }
        return true;
      }
      /**
       * Handle a HTTP Upgrade request.
       *
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @public
       */
      handleUpgrade(req, socket, head, cb) {
        socket.on("error", socketOnError);
        const key = req.headers["sec-websocket-key"];
        const upgrade = req.headers.upgrade;
        const version = req.headers["sec-websocket-version"];
        if (req.method !== "GET") {
          const message = "Invalid HTTP method";
          abortHandshakeOrEmitwsClientError(this, req, socket, 405, message, {
            Allow: "GET"
          });
          return;
        }
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          const message = "Invalid Upgrade header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (key === void 0 || !keyRegex.test(key)) {
          const message = "Missing or invalid Sec-WebSocket-Key header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (version !== "13" && version !== "8") {
          const message = "Missing or invalid Sec-WebSocket-Version header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message, {
            "Sec-WebSocket-Version": "13, 8"
          });
          return;
        }
        if (!this.shouldHandle(req)) {
          abortHandshake(socket, 400);
          return;
        }
        const secWebSocketProtocol = req.headers["sec-websocket-protocol"];
        let protocols = /* @__PURE__ */ new Set();
        if (secWebSocketProtocol !== void 0) {
          try {
            protocols = subprotocol.parse(secWebSocketProtocol);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Protocol header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        const secWebSocketExtensions = req.headers["sec-websocket-extensions"];
        const extensions = {};
        if (this.options.perMessageDeflate && secWebSocketExtensions !== void 0) {
          const perMessageDeflate = new PerMessageDeflate({
            ...this.options.perMessageDeflate,
            isServer: true,
            maxPayload: this.options.maxPayload
          });
          try {
            const offers = extension.parse(secWebSocketExtensions);
            if (offers[PerMessageDeflate.extensionName]) {
              perMessageDeflate.accept(offers[PerMessageDeflate.extensionName]);
              extensions[PerMessageDeflate.extensionName] = perMessageDeflate;
            }
          } catch (err) {
            const message = "Invalid or unacceptable Sec-WebSocket-Extensions header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        if (this.options.verifyClient) {
          const info = {
            origin: req.headers[`${version === "8" ? "sec-websocket-origin" : "origin"}`],
            secure: !!(req.socket.authorized || req.socket.encrypted),
            req
          };
          if (this.options.verifyClient.length === 2) {
            this.options.verifyClient(info, (verified, code, message, headers) => {
              if (!verified) {
                return abortHandshake(socket, code || 401, message, headers);
              }
              this.completeUpgrade(
                extensions,
                key,
                protocols,
                req,
                socket,
                head,
                cb
              );
            });
            return;
          }
          if (!this.options.verifyClient(info)) return abortHandshake(socket, 401);
        }
        this.completeUpgrade(extensions, key, protocols, req, socket, head, cb);
      }
      /**
       * Upgrade the connection to WebSocket.
       *
       * @param {Object} extensions The accepted extensions
       * @param {String} key The value of the `Sec-WebSocket-Key` header
       * @param {Set} protocols The subprotocols
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @throws {Error} If called more than once with the same socket
       * @private
       */
      completeUpgrade(extensions, key, protocols, req, socket, head, cb) {
        if (!socket.readable || !socket.writable) return socket.destroy();
        if (socket[kWebSocket]) {
          throw new Error(
            "server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration"
          );
        }
        if (this._state > RUNNING) return abortHandshake(socket, 503);
        const digest = createHash("sha1").update(key + GUID).digest("base64");
        const headers = [
          "HTTP/1.1 101 Switching Protocols",
          "Upgrade: websocket",
          "Connection: Upgrade",
          `Sec-WebSocket-Accept: ${digest}`
        ];
        const ws = new this.options.WebSocket(null, void 0, this.options);
        if (protocols.size) {
          const protocol = this.options.handleProtocols ? this.options.handleProtocols(protocols, req) : protocols.values().next().value;
          if (protocol) {
            headers.push(`Sec-WebSocket-Protocol: ${protocol}`);
            ws._protocol = protocol;
          }
        }
        if (extensions[PerMessageDeflate.extensionName]) {
          const params = extensions[PerMessageDeflate.extensionName].params;
          const value = extension.format({
            [PerMessageDeflate.extensionName]: [params]
          });
          headers.push(`Sec-WebSocket-Extensions: ${value}`);
          ws._extensions = extensions;
        }
        this.emit("headers", headers, req);
        socket.write(headers.concat("\r\n").join("\r\n"));
        socket.removeListener("error", socketOnError);
        ws.setSocket(socket, head, {
          allowSynchronousEvents: this.options.allowSynchronousEvents,
          maxBufferedChunks: this.options.maxBufferedChunks,
          maxFragments: this.options.maxFragments,
          maxPayload: this.options.maxPayload,
          skipUTF8Validation: this.options.skipUTF8Validation
        });
        if (this.clients) {
          this.clients.add(ws);
          ws.on("close", () => {
            this.clients.delete(ws);
            if (this._shouldEmitClose && !this.clients.size) {
              process.nextTick(emitClose, this);
            }
          });
        }
        cb(ws, req);
      }
    };
    module2.exports = WebSocketServer;
    function addListeners(server, map) {
      for (const event of Object.keys(map)) server.on(event, map[event]);
      return function removeListeners() {
        for (const event of Object.keys(map)) {
          server.removeListener(event, map[event]);
        }
      };
    }
    function emitClose(server) {
      server._state = CLOSED;
      server.emit("close");
    }
    function socketOnError() {
      this.destroy();
    }
    function abortHandshake(socket, code, message, headers) {
      message = message || http.STATUS_CODES[code];
      headers = {
        Connection: "close",
        "Content-Type": "text/html",
        "Content-Length": Buffer.byteLength(message),
        ...headers
      };
      socket.once("finish", socket.destroy);
      socket.end(
        `HTTP/1.1 ${code} ${http.STATUS_CODES[code]}\r
` + Object.keys(headers).map((h) => `${h}: ${headers[h]}`).join("\r\n") + "\r\n\r\n" + message
      );
    }
    function abortHandshakeOrEmitwsClientError(server, req, socket, code, message, headers) {
      if (server.listenerCount("wsClientError")) {
        const err = new Error(message);
        Error.captureStackTrace(err, abortHandshakeOrEmitwsClientError);
        server.emit("wsClientError", err, socket, req);
      } else {
        abortHandshake(socket, code, message, headers);
      }
    }
  }
});

// node_modules/ws/index.js
var require_ws = __commonJS({
  "node_modules/ws/index.js"(exports2, module2) {
    "use strict";
    var createWebSocketStream = require_stream();
    var extension = require_extension();
    var PerMessageDeflate = require_permessage_deflate();
    var Receiver = require_receiver();
    var Sender = require_sender();
    var subprotocol = require_subprotocol();
    var WebSocket = require_websocket();
    var WebSocketServer = require_websocket_server();
    WebSocket.createWebSocketStream = createWebSocketStream;
    WebSocket.extension = extension;
    WebSocket.PerMessageDeflate = PerMessageDeflate;
    WebSocket.Receiver = Receiver;
    WebSocket.Sender = Sender;
    WebSocket.Server = WebSocketServer;
    WebSocket.subprotocol = subprotocol;
    WebSocket.WebSocket = WebSocket;
    WebSocket.WebSocketServer = WebSocketServer;
    module2.exports = WebSocket;
  }
});

// src/vows.js
var require_vows = __commonJS({
  "src/vows.js"(exports2, module2) {
    module2.exports = ["就这？我还没认真呢", "建议各位先去测个视力", "5% 的图我都嫌多", "你们是来猜图的，还是来看图的？", "承让承让，下次我闭一只眼", "这局我是单手打的字", "别难过，第二名也是名", "图还没加载完我就知道了", "回去把英雄图鉴抄三遍", "我随便蒙的，你们呢？", "谢谢大家陪我练手", "再来一局，结果也一样", "刚才谁说要赢我的？出来", "键盘借我擦擦，全是你们的眼泪", "高手寂寞，散了吧", "友谊第一，我也第一"];
  }
});

// src/room.js
var require_room = __commonJS({
  "src/room.js"(exports2, module2) {
    var crypto = require("crypto");
    var VOWS = require_vows();
    var id = (n) => crypto.randomBytes(n).toString("hex");
    var BANKS = { hero: 4, shop: 2, ability: 2.5, neutral: 1, old: 1.5, pro: 1.5 };
    var LOOKS = { set: 2.4, skin: 2, art: 0.8 };
    var WAYS = { crop: 2, pixel: 1, gray: 1, invert: 1, mosaic: 1, spin: 1, low: 1 };
    var LEVELS = { rookie: 1, easy: 0.07, normal: 0.05, hard: 0.03, hell: 0.03, insane: 0.01 };
    var RANK = Object.keys(LEVELS);
    var STAGE = 0.15;
    var PLAIN = { rookie: 1, easy: 0.2, normal: 0.15, hard: 0.1, hell: 0.1, insane: 0.05 };
    var SRC = {
      l: (k) => [`https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${k}.jpg`],
      m: (k) => [`https://raw.githubusercontent.com/MurkyYT/cs2-map-icons/c262fb35079d8f567ab2105392985d465efdd1fd/images/thumbs/${k}`, `https://cdn.jsdelivr.net/gh/MurkyYT/cs2-map-icons@c262fb35079d8f567ab2105392985d465efdd1fd/images/thumbs/${k}`],
      e: (k) => [`https://community.akamai.steamstatic.com/economy/image/${k}`, `https://community.steamstatic.com/economy/image/${k}`],
      c: (k) => [`https://cdn.jsdelivr.net/gh/filippofilip95/car-logos-dataset@v2.9.0/logos/optimized/${k}.png`, `https://raw.githubusercontent.com/filippofilip95/car-logos-dataset/v2.9.0/logos/optimized/${k}.png`],
      g: (k) => [2, 1, 3].map((i) => `https://t${i}.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&size=256&url=https://${k}`),
      d: (k) => [`https://raw.githubusercontent.com/detain/svg-logos/b02ee1ac30c7ff4757278337c95588b01ed0954b/svg/${k[0]}/${k}.svg`],
      s: (k) => [`https://cdn.jsdelivr.net/npm/simple-icons@16.42.0/icons/${k}.svg`, `https://unpkg.com/simple-icons@16.42.0/icons/${k}.svg`],
      w: (k) => [`https://flagcdn.com/w1280/${k}.png`, `https://flagcdn.com/w640/${k}.png`],
      "@": (k) => ["@" + k]
      // 题包里的图，在服务器本地
    };
    var MAX = 12;
    var WHAT = { hero: "英雄", item: "物品", ability: "技能", team: "战队" };
    var HOST = "https://cdn.cloudflare.steamstatic.com/apps/dota2/";
    var ALT = "https://cdn.akamai.steamstatic.com/apps/dota2/";
    var VPK = "https://dotabase.dillerm.io/dota-vpk/panorama/images/";
    var urls = {
      skin: (p) => [`${VPK}loadingscreens/${p}.png`],
      set: (p) => [`${VPK}econ/sets/v2/${p}_png.png`],
      // 商店里的整身图，448×678 起，透明底
      art: (k) => [`${HOST}videos/dota_react/heroes/renders/${k}.png`, `${ALT}videos/dota_react/heroes/renders/${k}.png`],
      face: (k) => [`${HOST}images/dota_react/heroes/${k}.png`, `${ALT}images/dota_react/heroes/${k}.png`],
      item: (k) => [`${HOST}images/dota_react/items/${k}.png`, `${VPK}items/${k}_png.png`],
      ability: (k) => [`${HOST}images/dota_react/abilities/${k}.png`, `${VPK}spellicons/${k}_png.png`],
      logo: (p) => [`${VPK}${p}.png`]
    };
    var STEP = 5;
    var REVEAL = 9e3;
    var LATE = 3e4;
    var HP = 200;
    var TEAM = 1e3;
    var HIT = 50;
    var CRIT = 100;
    var FAST = 5;
    var CLAW = 20;
    var BEAT = 15e3;
    var AWARDS = [["fast", (p) => p.first], ["right", (p) => p.right], ["solo", (p) => p.solo]];
    var EACH = 10;
    var FACES = 16;
    var VOW = 30;
    var tidy = (v) => [...String(v ?? "").normalize("NFC").replace(/[\p{C}\p{Zl}\p{Zp}]/gu, (c) => /\s/.test(c) ? " " : "").replace(new RegExp("\\p{M}{3,}", "gu"), "").replace(/\s+/g, " ").trim()].slice(0, VOW).join("").trim();
    var fresh = () => ({ seen: 0, run: 0, best: 0, quick: 0, miss: 0, fastest: null, buzzer: null, only: [], low: false, lead: false, slow: null, stuck: null, hasty: null, late: null, typo: 0, cold: 0, chill: 0, mute: 0, words: 0 });
    var nick = (v) => String(v || "").replace(/\s+/g, " ").trim().slice(0, 12) || "玩家";
    var same = (v) => nick(v).normalize("NFKC").toLowerCase().replace(/[\s\p{C}]/gu, "");
    var any = (a) => a[Math.random() * a.length | 0];
    var Room = class {
      constructor(code, { pack, names, pics, onEmpty, wait = 1, shelf = /* @__PURE__ */ new Map() }) {
        Object.assign(this, { code, pack, names, pics, onEmpty, wait, shelf });
        this.more = new Map((pack.more || []).map((b) => [b.id, b]));
        this.packs = /* @__PURE__ */ new Map();
        this.players = [];
        this.host = null;
        this.phase = "lobby";
        this.round = 0;
        this.used = /* @__PURE__ */ new Set();
        this.q = null;
        this.next = null;
        this.gen = 0;
        this.cer = null;
        this.done = 0;
        this.crown = null;
        this.paused = null;
        this.rosh = null;
        this.rep = null;
        this.set = { mode: "rank", banks: ["hero", "shop", "ability"], looks: Object.keys(LOOKS), ways: Object.keys(WAYS), level: "normal", rounds: 5, time: 60, tries: 0, grow: "five", hint: true, boss: 0, team: TEAM };
        this.beat = BEAT;
        this.show = REVEAL;
        this.due = 0;
        this.salt = crypto.randomBytes(32);
        this.soon = null;
        this.mark = "";
        this.heat = null;
      }
      /* ---- 进出 ---- */
      add(name, send, { av, vow } = {}) {
        const nm = nick(name);
        const c = Array.from({ length: MAX }, (_, i) => i).find((c2) => !this.players.some((p2) => p2.c === c2)) ?? 0;
        const p = { id: id(4), token: id(12), name: nm, c, send, on: true, score: 0, time: 0, wrong: 0, guessed: /* @__PURE__ */ new Set(), rank: 0, sec: 0, out: false, gain: 0, first: 0, right: 0, solo: 0, dmg: 0, claw: 0, ready: false, here: true, ...fresh(), aw: [], stamps: [], av: this.face(av), vow: tidy(vow), line: "" };
        p.line = p.vow || any(VOWS);
        this.players.push(p);
        this.host ??= p.id;
        clearTimeout(this.dead);
        this.sys(`${nm} 进来了`);
        this.push();
        return p;
      }
      /** 房间里同名的人 */
      twin(name) {
        const k = same(name);
        return this.players.find((p) => same(p.name) === k);
      }
      /** 开新一局或回房间时，把已经掉线的人清掉，不占位置和名字 */
      purge() {
        for (const p of this.players.filter((p2) => !p2.on)) this.remove(p, "掉线太久，离开了");
      }
      /** 头像不重复：想要的被占了，就随机给一个没人用的 */
      face(i, self) {
        const used = new Set(this.players.filter((p) => p !== self).map((p) => p.av));
        return Number.isInteger(i) && i >= 0 && i < FACES && !used.has(i) ? i : any(Array.from({ length: FACES }, (_, i2) => i2).filter((i2) => !used.has(i2)));
      }
      back(p, send) {
        p.send = send;
        p.on = true;
        clearTimeout(this.dead);
        if (!this.p(this.host)?.on) this.host = p.id;
        this.push();
        this.greet(p);
      }
      /** 刚进来的人，把已经备好的第一题也发给他 */
      greet(p) {
        const q = this.soon;
        if (q && this.pics.has(q.id, 0)) p.send({ t: "pre", pic: `pic/${q.id}/0.jpg`, url: `seal/${q.id}/0` });
      }
      off(p) {
        p.on = false;
        p.send = () => {
        };
        this.push();
        setTimeout(() => {
          if (p.on || !this.players.includes(p)) return;
          if (this.inside(p)) return this.remove(p);
          this.heir();
          this.check();
          this.push();
          this.gather();
        }, 8e3 * this.wait).unref?.();
        this.idle();
      }
      remove(p, why = "离开了") {
        if (!this.players.includes(p)) return;
        this.players = this.players.filter((x) => x !== p);
        this.heir();
        this.sys(`${p.name} ${why}`);
        this.check();
        this.push();
        if (this.due) this.gather();
        this.idle();
      }
      heir() {
        if (!this.p(this.host)?.on) this.host = (this.players.find((p) => p.on) || this.players[0])?.id ?? null;
      }
      /* ---- 题包 ---- */
      /** 除 Dota 以外的题库：内置的、工坊上架的、有人带进来的 */
      extra(id2) {
        return this.more.get(id2) || this.packs.get(id2) || this.shelf.get(id2);
      }
      bring(p, k) {
        for (const [id2, x] of this.packs) if (x.by === k.by && x.n === k.n) this.toss(id2);
        if (this.packs.size >= 6) return "一个房间最多放 6 个题包，先移除一个";
        k.owner = p.id;
        this.packs.set(k.id, k);
        this.set.banks = [...this.set.banks.filter((b) => b !== k.id), k.id];
        this.sys(`${p.name} 带来了题包「${k.n}」，${k.items.length} 个答案`);
        this.push();
        return "";
      }
      toss(id2) {
        const k = this.packs.get(id2);
        if (!k) return;
        if (this.q?.cat === id2 && this.phase !== "lobby") return;
        this.packs.delete(id2);
        this.set.banks = this.set.banks.filter((b) => b !== id2);
        if (!this.set.banks.length) this.set.banks = ["hero"];
        k.free?.();
      }
      idle() {
        clearTimeout(this.dead);
        if (!this.players.some((p) => p.on)) {
          this.dead = setTimeout(() => this.destroy(), this.players.length ? 18e4 : 1e3);
          this.dead.unref?.();
        }
      }
      destroy() {
        clearTimeout(this.timer);
        clearTimeout(this.bite);
        clearTimeout(this.heat);
        this.gen++;
        this.drop(this.q);
        this.shelve();
        for (const id2 of [...this.packs.keys()]) this.toss(id2);
        this.onEmpty?.();
      }
      p(i) {
        return this.players.find((p) => p.id === i);
      }
      /* ---- 广播 ---- */
      view(p) {
        const home = this.phase === "over" && p.here, q = this.q, live = this.phase === "guess", show = this.phase === "reveal", z = this.paused;
        return {
          t: "state",
          me: p.id,
          host: this.host,
          code: this.code,
          phase: home ? "lobby" : this.phase,
          set: this.set,
          round: this.round,
          players: this.players.map((x) => ({ id: x.id, name: x.name, c: x.c, on: x.on, score: x.score, time: x.time, wrong: x.wrong, rank: x.rank, sec: x.sec, out: x.out, gain: x.gain, first: x.first, right: x.right, solo: x.solo, dmg: x.dmg, claw: x.claw, aw: x.aw, av: x.av, vow: !!x.vow, ready: x.ready, here: x.here })),
          vow: p.vow,
          crown: this.phase === "over" && !home ? this.crown : null,
          rep: this.phase === "over" || this.phase === "lobby" ? this.rep : null,
          rosh: this.rosh && !home && { hp: this.rosh.hp, max: this.rosh.max, team: this.rosh.team, tmax: this.rosh.tmax, last: this.rosh.last, hit: CLAW, next: Math.max(0, this.rosh.at ? this.rosh.at - this.now() : this.rosh.left) },
          // 别人的宣言不下发，只有结算时第一名的那句会发给全场
          packs: [...this.packs.values()].map((k) => ({ id: k.id, n: k.n, by: k.by, d: k.d, count: k.items.length, owner: k.owner })),
          cer: this.cer && !home && (this.phase === "award" || this.phase === "over") ? { ...this.cer.now, left: Math.max(0, this.cer.until - Date.now()) } : null,
          due: this.due ? Math.max(1, this.due - Date.now()) : 0,
          // 还有多久把没回房间的人算作离开
          paused: z ? { back: z.back ? Math.max(0, z.back - Date.now()) : 0 } : null,
          q: q && (live || show) ? {
            id: q.id,
            bank: q.bank,
            cat: q.cat,
            kind: q.kind,
            way: q.way,
            n: q.levels.length,
            up: q.way !== "crop" && live && this.level < q.levels.length - 1 ? Math.max(0, this.riseAt(this.step() + 1) - this.now()) : 0,
            // 还有多久变清晰一档
            level: this.level,
            prev: this.prev,
            pic: z && live ? null : `pic/${q.id}/${show ? "full" : this.level}.jpg`,
            key: z && live ? "" : this.key(q.id, show ? "full" : this.level).toString("base64"),
            r: this.rel(show),
            f: q.levels[this.level].f,
            W: q.w,
            H: q.h,
            left: Math.max(0, this.until - this.now()),
            total: live ? this.set.time * 1e3 : this.show,
            ans: show ? { cn: q.a.cn, en: q.a.en === q.a.cn ? "" : q.a.en, skin: q.skin || "", of: q.of || "" } : null
          } : null
        };
      }
      rel(show) {
        const L = this.q.levels, a = L[show ? this.level : this.prev], b = show ? { x: 0, y: 0, w: this.q.w, h: this.q.h } : L[this.level];
        return { a: b.w / b.h, x: (a.x - b.x) / b.w, y: (a.y - b.y) / b.h, w: a.w / b.w, h: a.h / b.h };
      }
      push() {
        for (const p of this.players) if (p.on) p.send(this.view(p));
        if (this.phase === "lobby") this.warm();
      }
      /* ---- 提前送图 ----
         图片压好就先加密发给大家，轮到它出场时再给钥匙。所有人同时看到，不用等下载，也没法提前偷看 */
      key(qid, level) {
        return crypto.createHmac("sha256", this.salt).update(qid + "/" + level).digest();
      }
      tell(q, level) {
        return this.pics.pic(q.id, level).then(() => {
          if (this.q === q || this.soon === q) this.all({ t: "pre", pic: `pic/${q.id}/${level}.jpg`, url: `seal/${q.id}/${level}` });
        }).catch(() => {
        });
      }
      /** 加密后的图。还没轮到的也能下载，但是没有钥匙打不开 */
      seal(qid, level) {
        if (![this.q, this.soon].some((q) => q?.id === qid)) return null;
        const b = this.pics.has(qid, level);
        if (!b) return null;
        const c = crypto.createCipheriv("aes-256-ctr", this.key(qid, level), Buffer.alloc(16));
        return Buffer.concat([c.update(b), c.final()]);
      }
      /** 准备下一题。备好以后先把第一张图发出去 */
      ahead() {
        const n = this.next = this.prep();
        n.then((q) => {
          if (this.next === n) {
            this.soon = q;
            this.tell(q, 0);
          }
        }, () => {
        });
        return n;
      }
      recipe() {
        const s = this.set;
        return JSON.stringify([s.banks, s.looks, s.ways, s.level, s.grow]);
      }
      shelve() {
        const n = this.next;
        this.next = this.soon = null;
        this.mark = "";
        n?.then((q) => {
          if (q.tag) this.used.delete(q.tag);
          this.drop(q);
        }, () => {
        });
      }
      /** 大家都准备好了，就在房间里先把第一题备好，点开始不用等 */
      warm() {
        if (this.next && this.mark === this.recipe()) return;
        clearTimeout(this.heat);
        this.heat = setTimeout(() => {
          if (this.phase !== "lobby" || this.waiting().length || !this.players.some((p) => p.on) || this.next && this.mark === this.recipe()) return;
          this.shelve();
          this.mark = this.recipe();
          const n = this.ahead();
          n.catch(() => {
            if (this.next === n) {
              this.next = null;
              this.mark = "";
            }
          });
        }, 1200 * this.wait);
        this.heat.unref?.();
      }
      all(m, f = () => true) {
        for (const p of this.players) if (p.on && f(p)) p.send(m);
      }
      sys(text, k = "sys") {
        this.all({ t: "chat", k, text });
      }
      note(p, text) {
        p.send({ t: "chat", k: "note", text });
      }
      /* ---- 指令 ---- */
      handle(p, m) {
        const host = p.id === this.host;
        if (m.t === "say") return this.say(p, m.text);
        if (m.t === "leave") return this.remove(p);
        if (m.t === "me") {
          if (!this.inside(p)) return;
          if ("vow" in m) p.vow = tidy(m.vow);
          if ("av" in m) {
            if (this.face(m.av, p) === m.av) p.av = m.av;
            else this.note(p, "这个头像刚被别人选走了");
          }
          return this.push();
        }
        if (m.t === "again") return this.again(p);
        if (m.t === "ready") {
          if (this.inside(p)) {
            p.ready = !!m.v;
            this.push();
          }
          return;
        }
        if (m.t === "toss") {
          const k = this.packs.get(m.id);
          if (k && this.inside(p) && (host || k.owner === p.id)) {
            this.toss(m.id);
            this.sys(`题包「${k.n}」移除了`);
            this.push();
          }
          return;
        }
        if (!host) return;
        if (m.t === "set" && this.inside(p)) {
          this.config(m.k, m.v);
          this.push();
        } else if (m.t === "start" && this.inside(p)) {
          const n = this.players.filter((x) => x.on && !x.here).length, w = this.waiting().length;
          if (this.phase === "over") return this.note(p, `还有 ${n} 个人没回房间`);
          if (w) return this.note(p, `还有 ${w} 个人没准备`);
          this.start();
        } else if (m.t === "pause") this.pause();
        else if (m.t === "resume") this.resume();
        else if (m.t === "next" && this.phase === "reveal") this.advance();
        else if (m.t === "skip" && this.phase === "guess") {
          this.sys("房主跳过了这一题");
          this.end();
        } else if (m.t === "skipaward" && this.phase === "award") this.award(true);
        else if (m.t === "stop" && ["guess", "reveal", "loading"].includes(this.phase)) {
          this.sys("房主提前结束了这一局");
          this.finish();
        } else if (m.t === "kick") {
          const x = this.p(m.id);
          if (x && x !== p) {
            x.send({ t: "kicked" });
            this.remove(x, "被请出了房间");
          }
        }
      }
      /** 结算后每个人自己回房间。p.here：已经回来了。回来的人看到的是房间，没回来的还在看结算 */
      inside(p) {
        return this.phase === "lobby" || this.phase === "over" && p.here;
      }
      /** 点「再来一局」：回房间，算作已准备。从第一个人点开始，30 秒内没点的算离开房间 */
      again(p) {
        if (this.phase !== "over" || p.here) return;
        p.here = p.ready = true;
        if (!this.due) {
          clearTimeout(this.timer);
          this.due = Date.now() + LATE * this.wait;
          this.timer = setTimeout(() => this.sweep(), LATE * this.wait);
        }
        this.gather();
      }
      sweep() {
        for (const p of this.players.filter((p2) => !p2.here)) {
          p.send({ t: "kicked", msg: "30 秒没点「再来一局」，你已经离开房间" });
          this.remove(p, "没点再来一局，离开了");
        }
        this.gather();
      }
      /** 在线的人都回来了，就正式回到房间 */
      gather() {
        if (this.phase !== "over") return;
        if (!this.players.some((p) => p.here)) {
          clearTimeout(this.timer);
          this.due = 0;
          return this.push();
        }
        if (!this.players.every((p) => p.here || !p.on)) return this.push();
        clearTimeout(this.timer);
        this.due = 0;
        this.phase = "lobby";
        this.rosh = null;
        this.purge();
        this.push();
      }
      /** 还没准备好的人。房主不用准备 */
      waiting() {
        return this.players.filter((p) => p.on && !p.ready && p.id !== this.host);
      }
      config(k, v) {
        const s = this.set, int = (v2, a, b) => Number.isInteger(v2) && v2 >= a && v2 <= b;
        if (k === "mode" && ["rank", "award", "rosh"].includes(v)) s.mode = v;
        if (k === "boss" && (v === 0 || int(v, 50, 2e4))) s.boss = v;
        if (k === "team" && int(v, 20, 2e4)) s.team = v;
        for (const [n, all] of [["banks", [...Object.keys(BANKS), ...this.more.keys(), ...this.shelf.keys(), ...this.packs.keys()]], ["looks", Object.keys(LOOKS)], ["ways", Object.keys(WAYS)]]) if (k === n && Array.isArray(v)) {
          const t = all.filter((x) => v.includes(x));
          if (t.length) s[n] = t;
        }
        if (k === "rounds" && int(v, 1, 50)) s.rounds = v;
        if (k === "time" && int(v, 5, 600)) s.time = v;
        if (k === "tries" && int(v, 0, 999)) s.tries = v;
        if (k === "level" && Object.hasOwn(LEVELS, v)) s.level = v;
        if (k === "grow" && ["five", "each"].includes(v)) s.grow = v;
        if (k === "hint") s.hint = !!v;
      }
      /* ---- 出题 ---- */
      /** 按比重从几样里抽一样 */
      draw(keys, W) {
        let r = Math.random() * keys.reduce((a, k) => a + W[k], 0);
        for (const k of keys) if ((r -= W[k]) < 0) return k;
        return keys.at(-1);
      }
      choose() {
        const s = this.set, pk = this.pack, on = s.banks.filter((b) => BANKS[b] || this.extra(b)), use = on.length ? on : ["hero"], bank = this.draw(use, Object.fromEntries(use.map((b) => [b, BANKS[b] || Math.max(1, Math.min(3, Math.sqrt(this.extra(b).items.length) / 5))]))), d = RANK.indexOf(s.level), mo = BANKS[bank] ? null : this.extra(bank);
        const pool = mo ? mo.items : bank === "hero" ? pk.heroes : bank === "pro" ? pk.teams : bank === "ability" ? pk.abilities.filter((x) => x.g !== "old") : bank === "old" ? [...pk.items, ...pk.abilities].filter((x) => x.g === "old") : pk.items.filter((x) => x.g === bank);
        const tag = (x) => bank + ":" + (x.h ? "a:" : "") + x.k;
        let free = pool.filter((x) => !this.used.has(tag(x)));
        if (!free.length) {
          pool.forEach((x) => this.used.delete(tag(x)));
          free = pool;
        }
        const a = any(free);
        this.used.add(tag(a));
        const q = { a, d, tag: tag(a), way: "crop", f0: LEVELS[s.level], skin: "", of: "", bank: mo ? bank : "dota" };
        if (mo) {
          const [u, t = "", hex = ""] = any(a.p), c = u[0];
          Object.assign(q, { cat: bank, kind: c === "@" ? t : mo.kind, urls: SRC[c](u.slice(1)), hex, skin: bank === "lol" ? t : "", of: bank === "csskin" ? t : "" });
        } else if (bank === "hero") this.look(q, this.draw(s.looks, LOOKS));
        else if (bank === "pro") {
          const [t, p, n] = any(a.pics);
          Object.assign(q, { cat: "team", kind: t === "ls" ? "skin" : "logo", of: n, urls: t === "ls" ? urls.skin(p) : urls.logo(p) });
        } else if (a.h) Object.assign(q, { cat: "ability", kind: "icon", of: [...a.h, ...bank === "old" ? ["已移除"] : []].join("，"), urls: urls.ability(any(a.icons)) });
        else Object.assign(q, { cat: "item", kind: "icon", of: bank === "old" ? "已移除" : "", urls: urls.item(any(a.icons)) });
        const body = q.kind === "set" || q.kind === "art", W = { ...WAYS, shadow: 1.5, ...d === 4 ? { low: 1.5 } : {} };
        const ways = new Set(s.ways);
        if (d === 4) for (const w of ["crop", "low"]) ways.add(w);
        if (d === 5) ways.add("crop");
        if (d >= 4 && body) ways.add("shadow");
        q.way = this.draw([...ways], W);
        if (q.way === "crop") {
          if (!d && bank === "hero") Object.assign(q, { kind: "icon", skin: "", urls: urls.face(a.k) });
          if (q.kind === "icon") q.f0 = Math.max(q.f0, q.cat === "item" ? 0.03 : 0.02);
          else if (q.kind === "logo" && mo) q.f0 = Math.max(q.f0, 0.02);
          if (q.kind === "mark" || bank === "flag") q.f0 = PLAIN[s.level];
        }
        return q;
      }
      look(q, type) {
        const a = q.a;
        q.cat = "hero";
        if (type === "skin" && a.skins.length) {
          const [p, n] = any(a.skins);
          return Object.assign(q, { kind: "skin", skin: n, urls: urls.skin(p) });
        }
        if (type === "set" && a.sets.length) {
          const [p, n, st] = any(a.sets), v = any([0, ...st]);
          return Object.assign(q, { kind: "set", skin: v ? `${n}（款式 ${v + 1}）` : n, urls: urls.set(v ? `${p}_style_${v}` : p) });
        }
        Object.assign(q, { kind: "art", urls: urls.art(a.k) });
      }
      async prep() {
        let err;
        for (let i = 0; i < 6; i++) {
          const q = this.choose();
          q.id = id(10);
          try {
            Object.assign(q, await this.pics.load({ id: q.id, urls: q.urls, kind: q.kind, hex: q.hex, way: q.way, d: q.d, f0: q.f0, step: this.set.grow === "each" ? 0.01 : 0.1 }));
            await this.pics.pic(q.id, 0);
            return q;
          } catch (e) {
            err = e;
            console.error("图片没取到，换一题：", e.message);
            if (/进程/.test(e.message)) await new Promise((k) => setTimeout(k, 800));
          }
        }
        throw err;
      }
      drop(q) {
        if (q) {
          this.pics.free(q.id);
          if (this.q === q) this.q = null;
        }
      }
      start() {
        clearTimeout(this.timer);
        this.due = 0;
        if (!this.players.some((p) => p.on)) return;
        clearTimeout(this.heat);
        if (this.mark !== this.recipe()) this.shelve();
        this.mark = this.recipe();
        this.phase = "loading";
        this.purge();
        this.gen++;
        this.round = 0;
        this.crown = null;
        for (const p of this.players) p.line = p.vow || any(VOWS);
        this.done = 0;
        this.cer = null;
        this.game = (this.game || 0) + 1;
        for (const p of this.players) {
          p.score = p.time = p.first = p.right = p.solo = p.dmg = p.claw = 0;
          p.aw = [];
          Object.assign(p, fresh());
        }
        const n = Math.max(1, this.players.filter((p) => p.on).length), boss = this.set.boss || HP * n;
        this.rosh = this.set.mode === "rosh" ? { hp: boss, max: boss, team: this.set.team, tmax: this.set.team, last: null, left: this.beat, at: 0 } : null;
        this.none = [];
        this.rep = null;
        this.sys("新的一局开始了", "sep");
        this.advance();
      }
      async advance() {
        clearTimeout(this.timer);
        this.paused = null;
        if (this.rosh ? this.fell() : this.round >= this.set.rounds) return this.finish();
        const gen = this.gen, old = this.q;
        this.phase = "loading";
        this.round++;
        this.q = null;
        for (const p of this.players) {
          p.wrong = p.rank = p.sec = p.gain = 0;
          p.out = false;
          p.guessed.clear();
        }
        this.push();
        if (old) setTimeout(() => this.pics.free(old.id), 4e3).unref?.();
        let q;
        try {
          q = await (this.next || this.prep());
          this.next = this.soon = null;
        } catch {
          this.next = this.soon = null;
          if (gen !== this.gen) return;
          this.phase = "lobby";
          this.round = 0;
          this.rosh = null;
          this.sys("题目图片下载失败。请检查运行游戏的这台电脑能否上网，再点开始。", "err");
          return this.push();
        }
        if (gen !== this.gen) return this.pics.free(q.id);
        this.q = q;
        this.level = this.prev = 0;
        this.miss = 0;
        this.phase = "guess";
        this.t0 = Date.now();
        this.until = this.t0 + this.set.time * 1e3;
        this.solved = 0;
        this.okAt = 0;
        this.field = this.players.filter((p) => p.on).length;
        if (this.rosh) {
          this.rosh.at = this.t0 + Math.max(3e3, this.rosh.left);
          this.prowl();
        }
        this.sched();
        this.sys(`第 ${this.round} 题：猜${WHAT[q.cat] || this.extra(q.cat)?.what || "图"}`, "sep");
        this.push();
        this.tell(q, "full");
        if (q.levels[1] && (q.way !== "crop" || this.set.grow === "five")) this.tell(q, 1);
        if (this.rosh || this.round < this.set.rounds) this.ahead().catch(() => {
        });
      }
      /* ---- 计时 ---- */
      now() {
        return this.paused ? this.paused.at : Date.now();
      }
      // 暂停时时间停住
      riseAt(k) {
        return this.t0 + this.set.time * 1e3 * STAGE * k;
      }
      // 图片第 k 档在什么时候出现
      step() {
        let k = 0;
        while (k < 50 && this.now() >= this.riseAt(k + 1) - 20) k++;
        return k;
      }
      /** 安排下一件事：图片变清晰一档，或者时间到 */
      sched() {
        clearTimeout(this.timer);
        if (this.phase !== "guess" || this.paused) return;
        const q = this.q, more = q.way !== "crop" && this.level < q.levels.length - 1, at = more ? Math.min(this.until, this.riseAt(this.step() + 1)) : this.until;
        this.timer = setTimeout(() => {
          if (Date.now() >= this.until - 20) {
            this.sys("时间到");
            return this.end();
          }
          this.rise();
          this.push();
          this.sched();
        }, Math.max(0, at - Date.now()));
      }
      /** 图片处理题现在该到第几档：时间到了就升；还在猜的人都错满 5 次，也升一档 */
      rise() {
        const q = this.q, live = this.players.filter((p) => p.on && !p.rank && !p.out), extra = live.length ? Math.floor(Math.min(...live.map((p) => p.wrong)) / STEP) : 0;
        const lv = Math.min(q.levels.length - 1, this.step() + extra);
        if (lv <= this.level) return false;
        this.prev = this.level;
        this.level = lv;
        if (q.levels[lv + 1]) this.tell(q, lv + 1);
        return true;
      }
      /** 暂停：计时停住，图片遮住，不能作答。公布答案时也能暂停，这时不遮图 */
      pause() {
        if (this.paused) {
          if (this.paused.back) {
            clearTimeout(this.timer);
            this.paused.back = 0;
            this.push();
          }
          return;
        }
        if (this.phase !== "guess" && this.phase !== "reveal") return;
        clearTimeout(this.timer);
        clearTimeout(this.bite);
        this.paused = { at: Date.now(), back: 0 };
        this.sys("房主暂停了");
        this.push();
      }
      /** 继续：作答阶段先倒数 3 秒再把图片放出来 */
      resume() {
        const z = this.paused;
        if (!z || z.back) return;
        if (this.phase !== "guess") return this.go();
        z.back = Date.now() + 3e3 * this.wait;
        this.timer = setTimeout(() => this.go(), 3e3 * this.wait);
        this.push();
      }
      go() {
        const d = Date.now() - this.paused.at;
        clearTimeout(this.timer);
        this.paused = null;
        this.t0 += d;
        this.until += d;
        if (this.okAt) this.okAt += d;
        if (this.phase === "guess") {
          if (this.rosh) {
            this.rosh.at += d;
            this.prowl();
          }
          this.sys("继续");
          this.sched();
        } else if (this.phase === "reveal") this.timer = setTimeout(() => this.advance(), Math.max(0, this.until - Date.now()));
        this.push();
      }
      /* ---- 肉山 ---- */
      fell() {
        return this.rosh.hp === 0 || this.rosh.team === 0;
      }
      /** 每过 15 秒攻击一次。只算作答的时间，公布答案和暂停时不走 */
      prowl() {
        clearTimeout(this.bite);
        const r = this.rosh;
        if (!r || this.phase !== "guess" || this.paused || this.fell()) return;
        this.bite = setTimeout(() => {
          r.at += this.beat;
          this.maul();
          if (r.team === 0) this.end();
          else {
            this.push();
            this.prowl();
          }
        }, Math.max(0, r.at - Date.now()));
      }
      /** 肉山打全队一次。p 是答错的人，到点攻击时没有 */
      maul(p) {
        const r = this.rosh;
        r.team = Math.max(0, r.team - CLAW);
        if (p) p.claw++;
        this.all({ t: "claw", id: p?.id ?? null, dmg: CLAW, team: r.team, tmax: r.tmax });
      }
      /* ---- 聊天即作答 ---- */
      say(p, raw) {
        const text = String(raw ?? "").replace(/\s+/g, " ").trim().slice(0, 60), now = Date.now();
        if (!text) return;
        p.stamps = p.stamps.filter((t) => now - t < 5e3);
        if (p.stamps.length >= 12) return this.note(p, "说得太快了，歇一下");
        p.stamps.push(now);
        const msg = { t: "chat", k: "say", id: p.id, name: p.name, c: p.c, text };
        if (this.phase !== "guess") {
          if (this.phase === "reveal") p.words++;
          return this.all(msg);
        }
        if (p.rank) return this.all({ ...msg, k: "in" }, (x) => x.rank);
        const N = this.book(), { keys, vague, skin } = N.read(text, this.q.a.k), no = "这条没有发出去，也不扣次数", tech = this.q.cat === "ability" && !keys.size && this.names.hero.read(text).keys.size;
        if (this.paused && (keys.size || vague || skin || tech || N.near(text))) return this.note(p, `暂停的时候不能作答。${no}`);
        if (!keys.size) {
          const x = vague || skin || tech || N.near(text);
          if (!x) {
            p.words++;
            return this.all(msg);
          }
          if (!vague && !skin && !tech) p.typo++;
          return this.note(p, p.out ? "你的次数用完了，这条没有发出去" : skin ? `「${text}」里有皮肤名，答案要写英雄名。${no}` : tech ? `这题猜技能，要写技能名。打英雄名会列出他的技能，可以直接点。${no}` : vague ? `「${text}」对应不上唯一的名字，请打全名。${no}` : `没有「${text}」，是不是想打「${x.cn}」？${no}`);
        }
        if (p.out) return this.note(p, "你的次数用完了，带名字的消息不会发出去");
        if (keys.size > 1) return this.note(p, `一次只能猜一个。${no}`);
        this.guess(p, [...keys][0], msg);
      }
      book() {
        const x = this.extra(this.q.cat);
        if (x) return x.book || this.names[x.id];
        return this.names[this.q.cat + (this.set.banks.includes("old") && /item|ability/.test(this.q.cat) ? "Old" : "")];
      }
      // 勾了历史版本，才认已经移除的名字
      guess(p, k, msg) {
        if (k === this.q.a.k) {
          p.rank = ++this.solved;
          p.sec = Math.round((Date.now() - this.t0) / 100) / 10;
          p.gain = this.rosh ? 0 : this.set.mode === "award" ? EACH : Math.max(1, Math.max(this.field, this.players.length) - p.rank + 1);
          p.right++;
          if (p.rank === 1) p.first++;
          p.score += p.gain;
          p.time += p.sec;
          p.send({ ...msg, k: "right" });
          const left = Math.max(0, this.until - Date.now()) / 1e3, o = this.q.a.cn;
          if (p.sec <= FAST) p.quick++;
          if (!p.fastest || p.sec < p.fastest[0]) p.fastest = [p.sec, o];
          if (left <= 1 && (!p.buzzer || left < p.buzzer[0])) p.buzzer = [Math.round(left * 10) / 10, o];
          if (!p.slow || p.sec > p.slow[0]) p.slow = [p.sec, o];
          const gap = (Date.now() - this.okAt) / 1e3;
          if (this.okAt && (!p.late || gap < p.late[0])) p.late = [Math.max(0.1, Math.round(gap * 10) / 10), o];
          this.okAt = Date.now();
          if (this.rosh) this.strike(p);
          else this.all({ t: "chat", k: "ok", id: p.id, name: p.name, rank: p.rank, sec: p.sec, gain: p.gain });
        } else {
          if (p.guessed.has(k)) return this.note(p, `${this.book().by.get(k).cn} 你已经猜过了，不扣次数`);
          p.guessed.add(k);
          p.wrong++;
          this.miss++;
          p.send({ ...msg, k: "bad", n: p.wrong });
          this.all({ t: "chat", k: "miss", id: p.id, name: p.name, c: p.c, n: p.wrong }, (x) => x !== p);
          p.miss++;
          const at = Math.round((Date.now() - this.t0) / 100) / 10;
          if (!p.hasty || at < p.hasty[0]) p.hasty = [at, this.q.a.cn];
          if (this.rosh) this.maul(p);
          if (this.set.tries && p.wrong >= this.set.tries) {
            p.out = true;
            this.sys(`${p.name} 的 ${this.set.tries} 次机会用完了`);
          }
        }
        this.check();
        this.push();
      }
      /** 打中肉山 */
      strike(p) {
        const r = this.rosh, fast = p.sec <= FAST, dmg = fast ? CRIT : HIT;
        p.dmg += dmg;
        r.hp = Math.max(0, r.hp - dmg);
        const kill = r.hp === 0;
        if (kill) r.last = p.id;
        this.all({ t: "chat", k: "ok", id: p.id, name: p.name, rank: p.rank, sec: p.sec, gain: 0, dmg, fast, kill });
        this.all({ t: "hit", id: p.id, name: p.name, dmg, fast, hp: r.hp, max: r.max, kill });
      }
      check() {
        if (this.phase !== "guess") return;
        if (this.rosh && (this.solved || this.fell())) return this.end();
        const live = this.players.filter((p) => p.on && !p.rank && !p.out);
        if (!live.length) {
          if (this.players.some((p) => p.on)) this.end();
          return;
        }
        if (this.q.way !== "crop") {
          if (this.rise()) {
            this.sys("还在猜的人都错满 5 次，图片变清晰一档", "zoom");
            this.sched();
          }
          return;
        }
        if (this.set.grow === "each") return void this.creep();
        const lv = Math.min(this.q.levels.length - 1, Math.floor(Math.min(...live.map((p) => p.wrong)) / STEP));
        if (lv > this.level) {
          this.prev = this.level;
          this.level = lv;
          this.sys(`还在猜的人都错满 ${lv * STEP} 次，画面多显示一点`, "zoom");
          if (this.q.levels[lv + 1]) this.tell(this.q, lv + 1);
        }
      }
      async creep() {
        if (this.creeping) return;
        this.creeping = true;
        try {
          for (let q; (q = this.q) && this.phase === "guess"; ) {
            const lv = Math.min(q.levels.length - 1, this.miss);
            if (lv <= this.level) break;
            await this.pics.pic(q.id, lv);
            if (this.q !== q || this.phase !== "guess") continue;
            this.prev = this.level;
            this.level = lv;
            this.push();
          }
        } catch (e) {
          console.error("放大失败：", e.message);
        } finally {
          this.creeping = false;
        }
      }
      end() {
        if (this.phase !== "guess") return;
        clearTimeout(this.timer);
        this.paused = null;
        this.phase = "reveal";
        clearTimeout(this.bite);
        const r = this.rosh;
        if (r) {
          r.left = Math.max(0, r.at - Date.now());
          r.at = 0;
        }
        this.show = r ? this.fell() ? 7e3 : 5e3 : REVEAL;
        this.until = Date.now() + this.show * this.wait;
        this.tally();
        for (const p of this.players) if (!p.rank) p.time += this.set.time;
        this.sys(`答案是 ${this.q.a.cn}${this.q.a.en === this.q.a.cn ? "" : `（${this.q.a.en}）`}`, "ans");
        this.push();
        this.timer = setTimeout(() => this.advance(), this.show * this.wait);
      }
      tally() {
        this.done++;
        const ok = this.players.filter((p) => p.rank), o = this.q.a.cn;
        for (const p of this.players) {
          if (p.wrong && (!p.stuck || p.wrong > p.stuck[0])) p.stuck = [p.wrong, o];
          if (this.rosh && ok.length) continue;
          if (!p.rank && !p.wrong && p.on) p.mute++;
          p.chill = p.rank ? 0 : p.chill + 1;
          p.cold = Math.max(p.cold, p.chill);
        }
        if (!this.rosh && ok.length === 1 && Math.max(this.field, this.players.length) > 1) {
          ok[0].solo++;
          ok[0].only.push(this.q.a.cn);
        }
        if (!ok.length) this.none.push(this.q.a.cn);
        for (const p of this.players) {
          p.seen++;
          p.run = p.rank ? p.run + 1 : 0;
          p.best = Math.max(p.best, p.run);
        }
        if (!this.rosh && this.done * 2 >= this.set.rounds && this.done < this.set.rounds && this.players.length > 1) {
          const S = this.players.map((p) => p.score), hi = Math.max(...S);
          if (S.filter((x) => x === hi).length === 1) this.players[S.indexOf(hi)].lead = true;
        }
        if (!this.rosh && this.done >= 2 && this.done < this.set.rounds && this.players.length > 2) {
          const S = this.players.map((p) => p.score), lo = Math.min(...S);
          if (S.filter((x) => x === lo).length === 1) this.players[S.indexOf(lo)].low = true;
        }
      }
      finish() {
        clearTimeout(this.timer);
        clearTimeout(this.bite);
        this.paused = null;
        if (this.phase === "guess" && this.solved) this.tally();
        for (const p of this.players) p.ready = p.here = false;
        if (this.rosh) this.rosh.at = 0;
        this.gen++;
        this.next?.then((q) => this.drop(q), () => {
        });
        this.next = null;
        this.drop(this.q);
        if (this.set.mode !== "award" || !this.done) {
          this.phase = "over";
          this.boast();
          return this.push();
        }
        this.phase = "award";
        this.bonus = EACH * Math.max(1, Math.round(this.done / 5));
        this.cer = { at: -1 };
        this.award();
      }
      /** 第一名的胜利宣言。抢答赛同分比用时，颁奖赛同分算并列。没人得分就没有 */
      boast() {
        const L = [...this.players].sort((a, b) => b.score - a.score || a.time - b.time), t = L[0];
        this.crown = t?.score > 0 ? L.filter((p) => p.score === t.score && (this.set.mode === "award" || p.time === t.time)).map(({ id: id2, name, c, av, line }) => ({ id: id2, name, c, av, line })) : null;
        if (this.rosh) this.crown = this.rosh.hp ? null : [...this.players].sort((a, b) => b.dmg - a.dmg).map(({ id: id2, name, c, av, line }) => ({ id: id2, name, c, av, line: id2 === this.rosh.last ? line : "" }));
        this.report();
      }
      /** 战报：个人数据、精彩瞬间、犯畜瞬间。只用这一局的数据，不长期保存 */
      report() {
        if (!this.done) {
          this.rep = null;
          return;
        }
        const R = this.rosh, P = [...this.players].sort(R ? (a, b2) => b2.dmg - a.dmg || b2.right - a.right || a.miss - b2.miss : (a, b2) => b2.score - a.score || a.time - b2.time), many = P.length > 1, H = [], B = [];
        const top = (f2) => {
          const m2 = Math.max(...P.map(f2));
          return [m2, P.filter((p) => f2(p) === m2).map((p) => p.id)];
        }, one = (f2, dir) => P.filter(f2).sort((a, b2) => dir * (f2(a)[0] - f2(b2)[0]))[0], put = (L) => (k, ids, v, q2) => L.push({ k, ids, v, q: q2 }), add = put(H), bad = put(B);
        const crown = new Set((this.crown || []).map((w2) => w2.id));
        if (R) {
          if (R.last && this.p(R.last)) add("last", [R.last]);
          if (!R.hp && R.team === R.tmax) add("clean", []);
          else if (!R.hp && R.team <= R.tmax * 0.2) add("clutch", [], R.team);
          const [d, di] = top((p) => p.dmg);
          if (d && many) add("carry", di, d);
        }
        const back = P.filter((p) => p.low && crown.has(p.id));
        if (back.length && !R) add("back", back.map((p) => p.id));
        const f = one((p) => p.fastest, 1);
        if (f) add("fast", [f.id], ...f.fastest);
        const [b, bi] = top((p) => p.best);
        if (b >= 2) add("run", bi, b);
        const all = P.filter((p) => p.seen >= 3 && p.right >= p.seen);
        if (all.length && !R) add("all", all.map((p) => p.id), Math.max(...all.map((p) => p.seen)));
        const [s, si] = top((p) => p.solo);
        if (s && many) add("solo", si, s, si.length === 1 ? P.find((p) => p.id === si[0]).only.at(-1) : "");
        const z = one((p) => p.buzzer, 1);
        if (z) add("buzz", [z.id], ...z.buzzer);
        const [q, qi] = top((p) => p.quick);
        if (q) add("quick", qi, q);
        if (R && !R.team && R.hp <= CRIT) bad("close", [], R.hp);
        const [w, wi] = top((p) => p.miss);
        if (w >= 2) bad(R ? "feed" : "miss", wi, w, R ? w * CLAW : "");
        const sl = one((p) => p.slow, -1);
        if (sl && sl.slow[0] >= 10 && sl.slow[1] !== f.fastest[1]) bad("slow", [sl.id], ...sl.slow);
        const st = one((p) => p.stuck, -1);
        if (st && st.stuck[0] >= 3) bad("stuck", [st.id], ...st.stuck);
        const dr = P.filter((p) => p.lead && !crown.has(p.id));
        if (dr.length && !R && crown.size) bad("drop", dr.map((p) => p.id));
        const no = P.filter((p) => !p.right && p.seen >= 3).map((p) => p.id);
        if (no.length && no.length < Math.max(2, P.length)) bad(R ? "idle" : "zero", no, Math.max(...P.map((p) => p.seen)));
        const [c, ci] = top((p) => no.includes(p.id) ? 0 : p.cold);
        if (c >= 3 && !R) bad("cold", ci, c);
        if (this.none.length) bad("none", [], this.none.length, this.none.at(-1));
        const la = one((p) => p.late, 1);
        if (la && la.late[0] <= 1) bad("late", [la.id], ...la.late);
        const ha = one((p) => p.hasty, 1);
        if (ha && ha.hasty[0] <= 4) bad("hasty", [ha.id], ...ha.hasty);
        const [t, ti] = top((p) => p.typo);
        if (t >= 2) bad("typo", ti, t);
        const [m, mi] = top((p) => p.mute);
        if (m >= 2) bad("mute", mi, m);
        const [x, xi] = top((p) => p.words);
        if (x >= 6 && many) bad("chat", xi, x);
        this.rep = { at: Date.now(), done: this.done, mode: this.set.mode, level: this.set.level, crown: this.crown, rosh: R && { hp: R.hp, max: R.max, team: R.team, tmax: R.tmax, last: R.last }, hl: H, bl: B.slice(0, 8), rows: P.map((p) => ({ id: p.id, name: p.name, c: p.c, av: p.av, score: p.score, right: p.right, seen: p.seen, best: p.fastest?.[0] ?? null, dmg: p.dmg, miss: p.miss, lost: p.claw * CLAW, quick: p.quick })) };
      }
      /** 颁奖。第 0 步公布答题得分，之后每步颁一个奖并重新排名，最后进入结算 */
      award(skip) {
        clearTimeout(this.timer);
        const c = this.cer;
        do {
          c.at++;
          const was = Object.fromEntries(this.players.map((p) => [p.id, p.score])), a = AWARDS[c.at - 1];
          if (c.at > AWARDS.length) {
            this.phase = "over";
            this.boast();
            c.now = { key: this.game + "-end", at: c.at, kind: "end", was, bonus: this.bonus };
            c.until = 0;
            return this.push();
          }
          let ids = [], n = 0;
          if (a) {
            n = Math.max(0, ...this.players.map(a[1]));
            if (n > 0) {
              for (const p of this.players) if (a[1](p) === n) {
                ids.push(p.id);
                p.score += this.bonus;
                p.aw.push(a[0]);
              }
            }
          }
          c.now = { key: this.game + "-" + c.at, at: c.at, kind: a ? a[0] : "base", was, ids, n, bonus: this.bonus };
        } while (skip);
        const ms = (c.now.kind === "base" ? 5e3 : c.now.ids.length ? 6800 : 3600) * this.wait;
        c.now.total = ms;
        c.until = Date.now() + ms;
        this.push();
        this.timer = setTimeout(() => this.award(), ms);
      }
      allow(qid, level) {
        const q = this.q;
        if (!q || q.id !== qid) return false;
        if (level === "full") return this.phase === "reveal";
        return level <= this.level && !this.paused;
      }
    };
    module2.exports = { Room, BANKS, LOOKS, WAYS, LEVELS, urls, VOWS, FACES, tidy, HP, TEAM, FAST, CLAW, MAX, SRC, PLAIN };
  }
});

// src/names.js
var require_names = __commonJS({
  "src/names.js"(exports2, module2) {
    var SIMP = /* @__PURE__ */ new Map();
    var SOUND = /* @__PURE__ */ new Map();
    var teach = (z) => {
      const a = [...z.from], b = [...z.to];
      a.forEach((c, i) => SIMP.set(c, b[i]));
      for (const k in z.py) for (const c of z.py[k]) (SOUND.get(c) || SOUND.set(c, []).get(c)).push(k);
    };
    var simp = (s) => {
      let o = "";
      for (const c of s) o += SIMP.get(c) || c;
      return o;
    };
    var same = (a, b) => a === b || !!SOUND.get(a)?.some((x) => SOUND.get(b)?.includes(x));
    var norm = (s) => simp(String(s).normalize("NFKC")).toLowerCase().replace(/[\s'’`"“”·•\-_.,!?，。！？、~～:：;；()（）&]/g, "");
    var cjk = (s) => /[\u3400-\u9fff]/.test(s);
    var dist = (a, b) => {
      if (Math.abs(a.length - b.length) > 2) return 9;
      let p = Array.from({ length: b.length + 1 }, (_, i) => i);
      for (let i = 1; i <= a.length; i++) {
        const q = [i];
        for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1]));
        p = q;
      }
      return p[b.length];
    };
    var CHAT = /^(g+|h+|e+m*|a+|o+|w+|z{3,}|6+|233+|ok+|lol|omg|wtf|xs|cs|nb|wc|tm|md|sb|tql|yyds|xswl|(ha)+h?|(he)+h?|gg\w{0,3})$/;
    var bare = (n) => n.replace(/^(是不是|会不会是|不会是|我觉得是|我觉得|觉得是|应该是|可能是|我猜是|我猜|感觉是|难道是|就是|像是|好像是|猜|是|像)/, "").replace(/(吧|吗|嘛|啊|呀|呢|么|了)$/, "");
    var Names = class {
      constructor(list, strict) {
        this.strict = strict;
        this.by = new Map(list.map((x) => [x.k, x]));
        this.exact = /* @__PURE__ */ new Map();
        this.inside = [];
        this.word = /* @__PURE__ */ new Map();
        this.py = /* @__PURE__ */ new Map();
        const put = (m, s, k) => {
          if (s && !m.has(s)) m.set(s, k);
        };
        for (const x of list) {
          put(this.exact, norm(x.cn), x.k);
          put(this.exact, norm(x.en), x.k);
        }
        for (const x of list) x.al.forEach((a) => put(this.exact, norm(a), x.k));
        for (const x of list) for (const a of new Set(x.py)) this.py.set(a, (this.py.get(a) || /* @__PURE__ */ new Set()).add(x.k));
        for (const [a, s] of this.py) if (a.length >= 5 && s.size === 1) {
          const k = [...s][0];
          put(this.exact, a, k);
          put(this.word, a, k);
        }
        for (const x of list) for (const s of new Set([x.cn, x.en, ...x.al].map(norm))) {
          if (cjk(s) ? s.length >= 2 : s.length >= 5) this.inside.push([s, x.k]);
          if (!cjk(s) && s.length >= 2) put(this.word, s, x.k);
        }
        this.inside.sort((a, b) => b[0].length - a[0].length);
        this.one = list.flatMap((x) => [x.cn, ...x.al].map(norm).filter((s) => cjk(s) && s.length === 1).map((s) => [s, x.k, s === norm(x.cn)]));
        const sk = new Set(list.flatMap((x) => [...x.skins || [], ...x.sets || []].map((s) => norm(s[1]))));
        this.skin = sk;
        this.skins = [...sk].join("|");
        this.long = [...sk].filter((s) => s.length >= (cjk(s) ? 3 : 8));
        this.all = list.map((x) => [x.k, [x.cn, x.en, ...x.al].map(norm), x.py.filter((s) => s.length >= 6)]);
      }
      /** keys：提到的答案；vague：拼音缩写对应不上唯一的名字 */
      read(text, answer) {
        let n = norm(text);
        const whole = n, keys = /* @__PURE__ */ new Set(), e = this.exact.get(n) || this.exact.get(bare(n));
        let vague = false;
        if (e) return { keys: keys.add(e) };
        if (this.skin.has(whole)) return { keys, skin: true };
        for (const [s, k] of this.inside) if (n.includes(s)) {
          if (this.strict && cjk(s) && s.length === 2 && bare(whole).length > 4) {
            vague = true;
            continue;
          }
          keys.add(k);
          n = n.split(s).join(" ");
        }
        for (const [s, k, main2] of this.one) if (n.includes(s) && (main2 || whole.length <= 4)) {
          keys.add(k);
          n = n.split(s).join(" ");
        }
        const words = String(text).normalize("NFKC").toLowerCase().match(/[a-z0-9]+/g) || [];
        for (const w of words) {
          const k = this.word.get(w);
          if (k && (w.length > 2 || words.length === 1)) keys.add(k);
          else if (w.length >= 5 && this.py.has(w)) this.py.get(w).has(answer) ? keys.add(answer) : vague = true;
        }
        for (const w of whole.match(/[a-z0-9]{3,}/g) || []) {
          const k = this.word.get(w);
          if (k && !CHAT.test(w)) keys.add(k);
        }
        if (!keys.size && /^[a-z0-9]{2,}$/.test(whole) && !CHAT.test(whole)) {
          const s = this.py.get(whole);
          if (s) {
            if (whole.length < 3) return { keys, vague: true };
            if (s.has(answer)) keys.add(answer);
            else if (s.size === 1) keys.add([...s][0]);
            else return { keys, vague: true };
          }
        }
        return { keys, vague, skin: !keys.size && this.wear(whole) };
      }
      /** 提到皮肤名，或者「伏魔套」这样的简称 */
      wear(n) {
        const b = bare(n), c = b.replace(/(的?(这|那)?(套|个|款)?(套装|皮肤|至宝|身心|套))$/, "");
        return this.skin.has(b) || this.skin.has(c) || c !== b && c.length >= 2 && this.skins.includes(c) || this.long.some((s) => n.includes(s));
      }
      /** 像是打错了某个名字，返回那个名字。对错都一样提示，不会透露答案 */
      near(text) {
        const n = norm(text);
        let best = null, d0 = 9;
        const hit = (k, d) => {
          if (d < d0) {
            d0 = d;
            best = k;
          }
        };
        if (CHAT.test(n)) return null;
        for (const t of /* @__PURE__ */ new Set([n, bare(n)])) if (t.length >= 2 && cjk(t)) {
          for (const [k, L] of this.all) for (const s of L) if (s.length === t.length && cjk(s) && [...s].every((c, i) => same(c, t[i]))) hit(k, 0.2);
        }
        if (n.length < 3) return best && this.by.get(best);
        for (const [k, L, py] of this.all) {
          for (const s of L) if (cjk(s)) {
            if (s.length >= 3) {
              const d = dist(n, s);
              if (d <= 1) hit(k, d);
            }
            if (s.length >= 4) for (let i = 0; i + s.length <= n.length; i++) {
              let d = 0;
              for (let j = 0; j < s.length && d < 2; j++) d += n[i + j] !== s[j];
              if (d <= 1) hit(k, d + 0.5);
            }
          } else if (s.length >= 5) {
            const d = dist(n, s);
            if (d <= (s.length >= 9 ? 2 : 1)) hit(k, d);
          }
          for (const s of py) {
            const d = dist(n, s);
            if (d <= 1) hit(k, d + 0.5);
          }
        }
        return best && this.by.get(best);
      }
    };
    module2.exports = { Names, norm, teach };
  }
});

// src/packs.js
var require_packs = __commonJS({
  "src/packs.js"(exports2, module2) {
    var fs = require("fs");
    var path = require("path");
    var crypto = require("crypto");
    var { Names, norm } = require_names();
    var LIM = { items: 80, img: 7e5, body: 24e6, disk: 4e8 };
    var text = (v, n) => [...String(v ?? "").normalize("NFC").replace(/[\p{C}\p{Zl}\p{Zp}]/gu, " ").replace(new RegExp("\\p{M}{3,}", "gu"), "").replace(/\s+/g, " ").trim()].slice(0, n).join("").trim();
    function size(b) {
      if (b.length > 24 && b.readUInt32BE(0) === 2303741511) return { w: b.readUInt32BE(16), h: b.readUInt32BE(20), alpha: b[25] === 6 || b[25] === 4 || b.includes("tRNS") };
      if (b[0] !== 255 || b[1] !== 216) return null;
      for (let p = 2; p + 9 < b.length; ) {
        if (b[p] !== 255) {
          p++;
          continue;
        }
        const m = b[p + 1];
        if (m === 255) {
          p++;
          continue;
        }
        if (m >= 192 && m <= 207 && m !== 196 && m !== 200 && m !== 204) return { h: b.readUInt16BE(p + 5), w: b.readUInt16BE(p + 7), alpha: false };
        p += 2 + (m >= 208 && m <= 217 ? 0 : b.readUInt16BE(p + 2));
      }
      return null;
    }
    var Store = class {
      constructor(dir) {
        this.dir = dir;
        this.ref = /* @__PURE__ */ new Map();
        this.used = 0;
      }
      put(b) {
        const k = crypto.createHash("sha1").update(b).digest("hex"), r = this.ref.get(k);
        if (r) {
          r.n++;
          return k;
        }
        if (this.used + b.length > LIM.disk) throw new Error("服务器放不下更多题包了，等别的房间散了再试");
        fs.writeFileSync(path.join(this.dir, k), b);
        this.ref.set(k, { n: 1, s: b.length });
        this.used += b.length;
        return k;
      }
      drop(k) {
        const r = this.ref.get(k);
        if (!r || --r.n) return;
        this.ref.delete(k);
        this.used -= r.s;
        fs.rm(path.join(this.dir, k), { force: true }, () => {
        });
      }
      /** 读入一个题包。有问题就抛出能直接给玩家看的话 */
      read(j, id = "ws_" + crypto.randomBytes(5).toString("hex")) {
        if (!j || typeof j !== "object" || !Array.isArray(j.items)) throw new Error("这不是题包文件");
        const n = text(j.n, 20), by = text(j.by, 12) || "佚名";
        if (!n) throw new Error("题包还没起名字");
        if (j.items.length > LIM.items) throw new Error(`一个题包最多 ${LIM.items} 张图`);
        const M = /* @__PURE__ */ new Map(), got = [];
        let skip = 0;
        try {
          for (const x of j.items) {
            const cn = text(x?.a, 20), key = norm(cn);
            if (!key) {
              skip++;
              continue;
            }
            const m = /^data:image\/(?:png|jpeg);base64,([A-Za-z0-9+/=]+)$/.exec(String(x.img || "")), b = m && Buffer.from(m[1], "base64"), z = b && b.length <= LIM.img && size(b);
            if (!z || Math.min(z.w, z.h) < 32 || Math.max(z.w, z.h) > 1600) {
              skip++;
              continue;
            }
            const k = this.put(b);
            got.push(k);
            const e = M.get(key) || { k: id + "_" + M.size, cn, en: cn, al: [], py: [], p: [] };
            M.set(key, e);
            e.p.push(["@" + k, z.alpha ? "logo" : "pic"]);
            for (const a of (Array.isArray(x.al) ? x.al : []).slice(0, 6)) {
              const t = text(a, 20);
              if (norm(t) && !e.al.includes(t) && norm(t) !== key) e.al.push(t);
            }
          }
          if (M.size < 2) throw new Error("题包里至少要有 2 个不同的答案，并且每张图都写了答案");
        } catch (e) {
          got.forEach((k) => this.drop(k));
          throw e;
        }
        const items = [...M.values()], own = /* @__PURE__ */ new Map();
        for (const e of items) own.set(norm(e.cn), e.k);
        for (const e of items) e.al = e.al.filter((a) => {
          const k = norm(a);
          if (own.has(k) && own.get(k) !== e.k) return false;
          own.set(k, e.k);
          return true;
        });
        return { id, n, by, d: text(j.d, 40), what: n, kind: "pic", items, pics: got.length, skip, book: new Names(items), free: () => got.forEach((k) => this.drop(k)) };
      }
    };
    module2.exports = { Store, LIM, size };
  }
});

// src/net.js
var require_net = __commonJS({
  "src/net.js"(exports2, module2) {
    var fs = require("fs");
    var path = require("path");
    var os = require("os");
    var { spawn, execFileSync } = require("child_process");
    var REL = "https://github.com/cloudflare/cloudflared/releases/latest/download/";
    var arm = process.arch === "arm64";
    var FILE = { win32: "cloudflared-windows-amd64.exe", darwin: `cloudflared-darwin-${arm ? "arm64" : "amd64"}.tgz`, linux: `cloudflared-linux-${arm ? "arm64" : "amd64"}` }[process.platform];
    var Net = class {
      constructor(dir, port) {
        this.dir = dir;
        this.port = port;
        this.s = { state: "off" };
      }
      get status() {
        return { ...this.s, lan: Object.values(os.networkInterfaces()).flat().filter((a) => a.family === "IPv4" && !a.internal && /^(192\.168|10\.|172\.(1[6-9]|2\d|3[01]))/.test(a.address)).map((a) => `http://${a.address}:${this.port}/`).slice(0, 2) };
      }
      async open() {
        if (!["off", "err"].includes(this.s.state)) return;
        try {
          await this.run(process.env.CLOUDFLARED || await this.tool());
        } catch (e) {
          console.error("联机链接没有生成：", e.message);
          this.kill();
          this.s = { state: "err", err: e.message };
        }
      }
      async tool() {
        if (!FILE) throw new Error("这个系统没有对应的联机工具");
        const bin = path.join(this.dir, process.platform === "win32" ? "cloudflared.exe" : "cloudflared");
        if (fs.existsSync(bin)) return bin;
        this.s = { state: "download", pct: 0 };
        fs.mkdirSync(this.dir, { recursive: true });
        const r = await fetch(REL + FILE).catch(() => null);
        if (!r?.ok) throw new Error("联机工具下载失败，确认能打开 github.com 后再试");
        const total = +r.headers.get("content-length") || 0, tmp = path.join(this.dir, "tool.part"), out = fs.createWriteStream(tmp);
        let got = 0;
        for await (const b of r.body) {
          got += b.length;
          if (!out.write(b)) await new Promise((k) => out.once("drain", k));
          if (total) this.s = { state: "download", pct: Math.min(99, got / total * 100 | 0) };
        }
        await new Promise((ok, no) => out.end((e) => e ? no(e) : ok()));
        if (total && got !== total) throw new Error("联机工具没有下载完整，再点一次重试");
        if (FILE.endsWith(".tgz")) {
          execFileSync("tar", ["-xzf", tmp, "-C", this.dir]);
          fs.unlinkSync(tmp);
        } else fs.renameSync(tmp, bin);
        if (process.platform !== "win32") fs.chmodSync(bin, 493);
        return bin;
      }
      run(bin) {
        this.s = { state: "start" };
        return new Promise((ok, no) => {
          const p = this.proc = spawn(bin, ["tunnel", "--no-autoupdate", "--url", `http://127.0.0.1:${this.port}`], { windowsHide: true, stdio: ["ignore", "pipe", "pipe"] });
          const late = setTimeout(() => no(new Error("连接 Cloudflare 超时，再点一次重试")), 45e3);
          let url = "", buf = "";
          const read = (d) => {
            buf = (buf + d).slice(-6e3);
            const m = !url && buf.match(/https:\/\/(?!api\.)[a-z0-9-]+\.trycloudflare\.com/);
            if (m) {
              url = m[0];
              clearTimeout(late);
              this.s = { state: "wait" };
              this.probe(url).then(() => {
                if (this.proc === p) {
                  this.s = { state: "up", url };
                  console.log(`
  联机链接：${url}
`);
                }
                ok();
              });
            }
          };
          p.stdout.on("data", read);
          p.stderr.on("data", read);
          p.on("error", () => {
            clearTimeout(late);
            no(new Error("联机工具无法运行，可能被杀毒软件拦下了"));
          });
          p.on("exit", () => {
            clearTimeout(late);
            if (this.proc !== p) return;
            this.proc = null;
            if (!url) no(new Error("连不上 Cloudflare，检查网络后再试"));
            else this.s = { state: "err", err: "联机链接断开了，再点一次重新生成" };
          });
        });
      }
      async probe(url) {
        await new Promise((k) => setTimeout(k, process.env.CLOUDFLARED ? 100 : 5e3));
        for (let i = 0; i < 12; i++) {
          try {
            if ((await fetch(url + "/health", { signal: AbortSignal.timeout(4e3) })).ok) return;
          } catch {
          }
          await new Promise((k) => setTimeout(k, process.env.CLOUDFLARED ? 50 : 2500));
        }
      }
      kill() {
        const p = this.proc;
        this.proc = null;
        try {
          p?.kill();
        } catch {
        }
      }
    };
    module2.exports = { Net };
  }
});

// src/server.js
var { Pics, isPics } = require_pics();
if (!isPics) main();
function main() {
  if (+process.versions.node.split(".")[0] < 18) {
    console.error("Node.js 版本太旧，请到 nodejs.org 安装最新版。");
    process.exit(1);
  }
  const http = require("http"), fs = require("fs"), path = require("path"), crypto = require("crypto"), { spawn } = require("child_process"), { WebSocketServer } = require_ws();
  const { Room, VOWS, MAX } = require_room(), { Store, LIM } = require_packs(), { Names, teach } = require_names(), { Net } = require_net();
  const DIR = __dirname, hosted = !!process.env.PORT, pack = JSON.parse(fs.readFileSync(path.join(DIR, "pack.json")));
  if (pack.zh) teach(pack.zh);
  if (!pack.abilities) {
    console.error("pack.json 是旧版，请和 server.cjs 一起更新");
    process.exit(1);
  }
  const live = (L) => L.filter((x) => x.g !== "old"), names = { hero: new Names(pack.heroes), item: new Names(live(pack.items)), itemOld: new Names(pack.items), ability: new Names(live(pack.abilities), true), abilityOld: new Names(pack.abilities, true), team: new Names(pack.teams) };
  for (const b of pack.more || []) names[b.id] = new Names(b.id === "lol" ? b.items.map((x) => ({ ...x, skins: x.p.filter((p) => p[1]).map((p) => [p[0], p[1]]) })) : b.items);
  const slim = (L) => L.map(({ k, cn, en, al, py, h, g }) => ({ k, cn, en, al, py, ...h ? { h } : {}, ...g === "old" ? { old: 1 } : {} }));
  const list = JSON.stringify({ ver: pack.ver, vows: VOWS, hero: slim(pack.heroes), item: slim(pack.items), ability: slim(pack.abilities), team: slim(pack.teams), more: (pack.more || []).map(({ id, g, n, d, ask, tag, ph, items }) => ({ id, g, n, d, ask, tag, ph, count: items.length, pics: items.reduce((a, x) => a + x.p.length, 0), list: slim(items) })) });
  const pics = new Pics(__filename, path.join(DIR, "cache")), rooms = /* @__PURE__ */ new Map(), store = new Store(pics.ws), shelf = /* @__PURE__ */ new Map();
  for (const d of [DIR, path.join(DIR, "workshop")]) {
    let L = [];
    try {
      L = fs.readdirSync(d).filter((f) => f.endsWith(".tibao.json")).sort();
    } catch {
    }
    for (const f of L) try {
      const id = "st_" + crypto.createHash("sha1").update(f).digest("hex").slice(0, 10), k = store.read(JSON.parse(fs.readFileSync(path.join(d, f), "utf8")), id);
      shelf.set(id, k);
      console.log(`题包「${k.n}」已上架，${k.items.length} 个答案${k.skip ? `，${k.skip} 张图有问题没收` : ""}`);
    } catch (e) {
      console.error(`题包 ${f} 没有上架：${e.message}`);
    }
  }
  const brief = (k) => ({ id: k.id, n: k.n, by: k.by, d: k.d, count: k.items.length, pics: k.pics });
  let net = null, gate = Promise.resolve();
  const sweep = (() => {
    try {
      require("v8").setFlagsFromString("--expose-gc");
      return require("vm").runInNewContext("gc");
    } catch {
      return () => {
      };
    }
  })();
  const local = (q) => ["127.0.0.1", "::1", "::ffff:127.0.0.1"].includes(q.socket.remoteAddress) && !q.headers["cf-connecting-ip"] && !q.headers["x-forwarded-for"] && /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(q.headers.host || "");
  const send = (r, code2, type, body, h = {}) => {
    r.writeHead(code2, { "content-type": type, "x-content-type-options": "nosniff", ...h });
    r.end(body);
  };
  const zlib = require("zlib"), asset = (type, body, cc) => {
    body = Buffer.from(body);
    const e = { type, body, cc, tag: '"' + crypto.createHash("sha1").update(body).digest("hex").slice(0, 16) + '"' };
    if (/text|json/.test(type) && body.length > 1400) zlib.gzip(body, { level: 8 }, (x, b) => {
      if (!x) e.gzip = b;
    });
    return e;
  }, give = (q, r, e) => {
    const h = { "cache-control": e.cc, etag: e.tag, vary: "accept-encoding" };
    if (String(q.headers["if-none-match"] || "").includes(e.tag.slice(1, -1))) {
      r.writeHead(304, h);
      return r.end();
    }
    const a = String(q.headers["accept-encoding"] || ""), z = e.gzip && /\bgzip\b/.test(a);
    if (z) h["content-encoding"] = "gzip";
    send(r, 200, e.type, z ? e.gzip : e.body, h);
  }, disk = {}, file = (n, type, cc) => {
    const f = path.join(DIR, n), t = fs.statSync(f).mtimeMs;
    if (disk[n]?.t !== t) disk[n] = { t, e: asset(type, fs.readFileSync(f), cc) };
    return disk[n].e;
  };
  const KEEP = "public, max-age=31536000, immutable", page = () => file("index.html", "text/html; charset=utf-8", "no-cache"), book = asset("application/json; charset=utf-8", list, "no-cache");
  try {
    page();
  } catch {
  }
  const srv = http.createServer(async (q, r) => {
    const u = new URL(q.url, "http://x").pathname;
    let m;
    try {
      if (u === "/health") return send(r, 200, "application/json", JSON.stringify({ app: "guanzhongkuidao", net: net && local(q) ? net.status : null }), { "cache-control": "no-store" });
      if (u === "/tunnel" && q.method === "POST") {
        if (!net || !local(q) || q.headers["x-gzkd"] !== "1") return send(r, 403, "text/plain", "no");
        net.open();
        return send(r, 200, "text/plain", "ok");
      }
      if (u === "/pack" && q.method === "POST") {
        const room = rooms.get(String(q.headers["x-room"] || "")), p = room?.players.find((x) => x.token === q.headers["x-token"]), no = (c, t) => send(r, c, "application/json", JSON.stringify({ err: t }), { connection: "close" });
        if (!p || !room.inside(p)) {
          q.resume();
          return no(403, "只有在房间里、开局之前才能带题包");
        }
        if (p.busy) {
          q.resume();
          return no(429, "上一个题包还在传，等一下");
        }
        p.busy = true;
        try {
          const tmp = path.join(pics.ws, "up_" + crypto.randomBytes(6).toString("hex")), f = await fs.promises.open(tmp, "w");
          let k;
          try {
            let n = 0;
            try {
              for await (const c of q) {
                n += c.length;
                if (n > LIM.body) {
                  q.destroy();
                  throw new Error("题包太大了，最多 24 MB");
                }
                await f.write(c);
              }
            } finally {
              await f.close();
            }
            k = await (gate = gate.catch(() => {
            }).then(() => new Promise((ok) => setTimeout(ok, 60))).then(() => {
              let j;
              try {
                j = JSON.parse(fs.readFileSync(tmp, "utf8"));
              } catch {
                throw new Error("题包文件坏了，打不开");
              }
              try {
                return store.read(j);
              } finally {
                j = null;
                setTimeout(sweep, 20);
              }
            }));
          } finally {
            fs.rm(tmp, { force: true }, () => {
            });
          }
          if (!room.players.includes(p) || !room.inside(p)) {
            k.free();
            return no(403, "已经开局了，这局用不上");
          }
          const e = room.bring(p, k);
          if (e) {
            k.free();
            return no(400, e);
          }
          return send(r, 200, "application/json", JSON.stringify({ ok: brief(k), skip: k.skip }));
        } catch (e) {
          return no(400, e.message);
        } finally {
          p.busy = false;
        }
      }
      if (q.method !== "GET" && q.method !== "HEAD") return send(r, 405, "text/plain", "no");
      if (u === "/" || u === "/index.html") return give(q, r, page());
      if (u === "/hero.webp") return give(q, r, file("hero.webp", "image/webp", KEEP));
      if (/^\/bgm-[a-z]+\.mp3$/.test(u)) {
        const f = path.join(DIR, u.slice(1));
        let n;
        try {
          n = fs.statSync(f).size;
        } catch {
          return send(r, 404, "text/plain", "no");
        }
        r.writeHead(200, { "content-type": "audio/mpeg", "content-length": n, "cache-control": KEEP });
        if (q.method === "HEAD") return r.end();
        const s = fs.createReadStream(f);
        s.on("error", () => r.destroy());
        r.on("close", () => s.destroy());
        return s.pipe(r);
      }
      if (u === "/font.woff2") return give(q, r, file("font.woff2", "font/woff2", KEEP));
      if (u === "/names.json") return give(q, r, book);
      if (u === "/workshop.json") return send(r, 200, "application/json; charset=utf-8", JSON.stringify([...shelf.values()].map(brief)), { "cache-control": "no-cache" });
      if (m = u.match(/^\/book\/([A-Z0-9]{4})\/((?:ws|st)_[0-9a-f]{10})\.json$/)) {
        const k = rooms.get(m[1])?.packs.get(m[2]) || shelf.get(m[2]);
        return k ? send(r, 200, "application/json; charset=utf-8", JSON.stringify(slim(k.items)), { "cache-control": "private, max-age=3600" }) : send(r, 404, "text/plain", "no");
      }
      if (m = u.match(/^\/seal\/([0-9a-f]{20})\/(full|\d{1,2})$/)) {
        for (const room of rooms.values()) {
          const b = room.seal(m[1], m[2] === "full" ? "full" : +m[2]);
          if (b) return send(r, 200, "application/octet-stream", b, { "cache-control": "private, max-age=900" });
        }
        return send(r, 404, "text/plain", "no");
      }
      if (m = u.match(/^\/pic\/([0-9a-f]{20})\/(full|\d{1,2})\.jpg$/)) {
        const lv = m[2] === "full" ? "full" : +m[2];
        for (const room of rooms.values()) if (room.allow(m[1], lv)) {
          const b = await pics.pic(m[1], lv);
          return send(r, 200, b[0] === 137 ? "image/png" : "image/jpeg", b, { "cache-control": "private, max-age=900" });
        }
        return send(r, 404, "text/plain", "no");
      }
      send(r, 404, "text/plain", "404");
    } catch (e) {
      console.error(e.message);
      if (!r.headersSent) send(r, 500, "text/plain", "error");
    }
  });
  const AB = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", code = () => {
    let c;
    do
      c = Array.from({ length: 4 }, () => AB[crypto.randomInt(AB.length)]).join("");
    while (rooms.has(c));
    return c;
  };
  const wss = new WebSocketServer({ server: srv, path: "/ws", maxPayload: 4096 });
  wss.on("error", () => {
  });
  wss.on("connection", (ws) => {
    let room = null, me = null;
    ws.alive = true;
    ws.on("pong", () => ws.alive = true);
    ws.on("error", () => {
    });
    const out = (m) => {
      if (ws.readyState === 1) ws.send(JSON.stringify(m));
    };
    const sit = (rm, p) => {
      room = rm;
      me = p;
      p.ws = ws;
      out({ t: "joined", code: rm.code, id: p.id, token: p.token });
    };
    ws.on("message", (d) => {
      let m;
      try {
        m = JSON.parse(d);
      } catch {
        return;
      }
      if (!m || typeof m !== "object") return;
      if (room) {
        if (!room.players.includes(me) || me.ws !== ws) return;
        room.handle(me, m);
        if (m.t === "leave") room = me = null;
        return;
      }
      if (m.t === "create") {
        if (rooms.size >= 20) return out({ t: "err", msg: "房间太多了，稍后再试" });
        const c = code(), rm = new Room(c, { pack, names, pics, shelf, onEmpty: () => rooms.delete(c), wait: +process.env.GZKD_WAIT || 1 });
        rooms.set(c, rm);
        const p = rm.add(m.name, () => {
        }, m);
        sit(rm, p);
        p.send = out;
        rm.push();
      } else if (m.t === "join") {
        const rm = rooms.get(String(m.code || "").toUpperCase());
        if (!rm) return out({ t: "err", code: "noroom", msg: "这个房间不存在，或者已经散了" });
        const old = m.token && rm.players.find((p2) => p2.token === m.token);
        if (old) {
          const w = old.ws;
          sit(rm, old);
          if (w && w !== ws) w.close(4001);
          return rm.back(old, out);
        }
        const twin = rm.twin(m.name);
        if (twin && !twin.on) {
          sit(rm, twin);
          return rm.back(twin, out);
        }
        if (rm.players.length >= MAX) return out({ t: "err", code: "full", msg: `房间满了，最多 ${MAX} 个人` });
        if (twin) return out({ t: "err", code: "name", msg: `「${twin.name}」这个名字房间里有人用了，换一个名字再进` });
        const p = rm.add(m.name, () => {
        }, m);
        sit(rm, p);
        p.send = out;
        rm.push();
        rm.greet(p);
      }
    });
    ws.on("close", () => {
      if (room && me?.ws === ws && room.players.includes(me)) room.off(me);
    });
  });
  setInterval(() => {
    for (const w of wss.clients) {
      if (!w.alive) {
        w.terminate();
        continue;
      }
      w.alive = false;
      w.ping();
    }
  }, 25e3).unref();
  let port = +process.env.PORT || 7420;
  srv.on("error", (e) => {
    if (e.code === "EADDRINUSE" && !hosted && port < 7440) srv.listen(++port);
    else {
      console.error("启动失败：", e.message);
      process.exit(1);
    }
  });
  srv.on("listening", () => {
    const url = `http://localhost:${port}/`;
    if (hosted) return console.log("可见一斑已启动，端口", port);
    net = new Net(path.join(DIR, "tools"), port);
    console.log(`
  可见一斑已经在这台电脑上运行：${url}
  浏览器没有自动打开的话，把上面的网址粘贴进去。
  玩的时候不要关这个窗口。
`);
    if (!process.env.GZKD_QUIET) {
      const [c, a] = process.platform === "win32" ? ["cmd", ["/c", "start", "", url]] : [process.platform === "darwin" ? "open" : "xdg-open", [url]];
      spawn(c, a, { stdio: "ignore", detached: true }).on("error", () => {
      }).unref();
    }
  });
  srv.listen(port);
  const bye = () => {
    net?.kill();
    pics.stop();
    process.exit(0);
  };
  process.on("SIGINT", bye);
  process.on("SIGTERM", bye);
  process.on("SIGHUP", bye);
  process.on("exit", () => net?.kill());
}
