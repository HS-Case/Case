(() => {
  var __defProp = Object.defineProperty;
  var __typeError = (msg) => {
    throw TypeError(msg);
  };
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
  var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
  var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
  var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
  var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
  var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);

  // node_modules/@nsnanocat/util/lib/app.mjs
  var $app = (function $app2() {
    const has = (key) => key in globalThis;
    switch (true) {
      case has("$task"):
        return "Quantumult X";
      case has("$loon"):
        return "Loon";
      case has("$rocket"):
        return "Shadowrocket";
      case has("Egern"):
        return "Egern";
      case Boolean(globalThis.$environment?.["surge-version"]):
        return "Surge";
      case Boolean(globalThis.$environment?.["stash-version"]):
        return "Stash";
      case has("Cloudflare"):
        return "Worker";
      case Boolean(globalThis.process?.versions?.node):
        return "Node.js";
      default:
        return void 0;
    }
  })();

  // node_modules/@nsnanocat/util/polyfill/Console.mjs
  var _counts, _groups, _times, _level;
  var _Console = class _Console {
    /**
     * 输出错误日志。
     * Print error logs.
     *
     * @param {...any} msg 日志内容 / Log messages.
     * @returns {void}
     */
    static error(...msg) {
      if (__privateGet(_Console, _level) < 1) return;
      switch ($app) {
        case "Surge":
        case "Loon":
        case "Stash":
        case "Egern":
        case "Shadowrocket":
        case "Quantumult X":
        default:
          msg = msg.map((m) => `\u274C ${m}`);
          break;
        case "Worker":
        case "Node.js":
          msg = msg.map((m) => `\u274C ${m?.stack ?? m}`);
          break;
      }
      _Console.log(...msg);
    }
    /**
     * 输出信息日志。
     * Print info logs.
     *
     * @param {...any} msg 日志内容 / Log messages.
     * @returns {void}
     */
    static info(...msg) {
      if (__privateGet(_Console, _level) < 3) return;
      msg = msg.map((m) => `\u2139\uFE0F ${m}`);
      _Console.log(...msg);
    }
    /**
     * 获取日志级别文本。
     * Get current log level text.
     *
     * @returns {"OFF"|"ERROR"|"WARN"|"INFO"|"DEBUG"|"ALL"}
     */
    static get logLevel() {
      switch (__privateGet(_Console, _level)) {
        case 0:
          return "OFF";
        case 1:
          return "ERROR";
        case 2:
          return "WARN";
        case 3:
        default:
          return "INFO";
        case 4:
          return "DEBUG";
        case 5:
          return "ALL";
      }
    }
    /**
     * 设置日志级别。
     * Set current log level.
     *
     * @param {number|string} level 级别值 / Level value.
     */
    static set logLevel(level) {
      switch (typeof level) {
        case "string":
          level = level.toLowerCase();
          break;
        case "number":
          break;
        case "undefined":
        default:
          level = "warn";
          break;
      }
      switch (level) {
        case 0:
        case "off":
          __privateSet(_Console, _level, 0);
          break;
        case 1:
        case "error":
          __privateSet(_Console, _level, 1);
          break;
        case 2:
        case "warn":
        case "warning":
        default:
          __privateSet(_Console, _level, 2);
          break;
        case 3:
        case "info":
          __privateSet(_Console, _level, 3);
          break;
        case 4:
        case "debug":
          __privateSet(_Console, _level, 4);
          break;
        case 5:
        case "all":
          __privateSet(_Console, _level, 5);
          break;
      }
    }
    /**
     * 输出警告日志。
     * Print warning logs.
     *
     * @param {...any} msg 日志内容 / Log messages.
     * @returns {void}
     */
    static warn(...msg) {
      if (__privateGet(_Console, _level) < 2) return;
      msg = msg.map((m) => `\u26A0\uFE0F ${m}`);
      _Console.log(...msg);
    }
  };
  _counts = new WeakMap();
  _groups = new WeakMap();
  _times = new WeakMap();
  _level = new WeakMap();
  __privateAdd(_Console, _counts, /* @__PURE__ */ new Map([]));
  __privateAdd(_Console, _groups, []);
  __privateAdd(_Console, _times, /* @__PURE__ */ new Map([]));
  /**
   * 清空控制台（当前为空实现）。
   * Clear console (currently a no-op).
   *
   * @returns {void}
   */
  __publicField(_Console, "clear", () => {
  });
  /**
   * 增加计数器并打印当前值。
   * Increment counter and print the current value.
   *
   * @param {string} [label="default"] 计数器名称 / Counter label.
   * @returns {void}
   */
  __publicField(_Console, "count", (label = "default") => {
    switch (__privateGet(_Console, _counts).has(label)) {
      case true:
        __privateGet(_Console, _counts).set(label, __privateGet(_Console, _counts).get(label) + 1);
        break;
      case false:
        __privateGet(_Console, _counts).set(label, 0);
        break;
    }
    _Console.log(`${label}: ${__privateGet(_Console, _counts).get(label)}`);
  });
  /**
   * 重置计数器。
   * Reset a counter.
   *
   * @param {string} [label="default"] 计数器名称 / Counter label.
   * @returns {void}
   */
  __publicField(_Console, "countReset", (label = "default") => {
    switch (__privateGet(_Console, _counts).has(label)) {
      case true:
        __privateGet(_Console, _counts).set(label, 0);
        _Console.log(`${label}: ${__privateGet(_Console, _counts).get(label)}`);
        break;
      case false:
        _Console.warn(`Counter "${label}" doesn\u2019t exist`);
        break;
    }
  });
  /**
   * 输出调试日志。
   * Print debug logs.
   *
   * @param {...any} msg 日志内容 / Log messages.
   * @returns {void}
   */
  __publicField(_Console, "debug", (...msg) => {
    if (__privateGet(_Console, _level) < 4) return;
    msg = msg.map((m) => `\u{1F171}\uFE0F ${m}`);
    _Console.log(...msg);
  });
  /**
   * `error` 的别名。
   * Alias of `error`.
   *
   * @param {...any} msg 日志内容 / Log messages.
   * @returns {void}
   */
  __publicField(_Console, "exception", (...msg) => _Console.error(...msg));
  /**
   * 进入日志分组。
   * Enter a log group.
   *
   * @param {string} label 分组名 / Group label.
   * @returns {number}
   */
  __publicField(_Console, "group", (label) => __privateGet(_Console, _groups).unshift(label));
  /**
   * 退出日志分组。
   * Exit the latest log group.
   *
   * @returns {*}
   */
  __publicField(_Console, "groupEnd", () => __privateGet(_Console, _groups).shift());
  __privateAdd(_Console, _level, 3);
  /**
   * 输出通用日志。
   * Print generic logs.
   *
   * 说明:
   * Notes:
   * - 多行字符串参数会按换行拆分为多个独立日志项。
   * - Multi-line string arguments are split into multiple log entries by line breaks.
   *
   * @param {...any} msg 日志内容 / Log messages.
   * @returns {void}
   */
  __publicField(_Console, "log", (...msg) => {
    if (__privateGet(_Console, _level) === 0) return;
    msg = msg.flatMap((log) => {
      switch (typeof log) {
        case "object":
          return [JSON.stringify(log)];
        case "bigint":
        case "number":
        case "boolean":
          return [log.toString()];
        case "string":
          return log.split(/\r?\n/u);
        case "undefined":
        default:
          return [log];
      }
    });
    __privateGet(_Console, _groups).forEach((group) => {
      msg = msg.map((log) => `  ${log}`);
      msg.unshift(`\u25BC ${group}:`);
    });
    msg = ["", ...msg];
    console.log(msg.join("\n"));
  });
  /**
   * 开始计时。
   * Start timer.
   *
   * @param {string} [label="default"] 计时器名称 / Timer label.
   * @returns {Map<string, number>}
   */
  __publicField(_Console, "time", (label = "default") => __privateGet(_Console, _times).set(label, Date.now()));
  /**
   * 结束计时并移除计时器。
   * End timer and remove it.
   *
   * @param {string} [label="default"] 计时器名称 / Timer label.
   * @returns {boolean}
   */
  __publicField(_Console, "timeEnd", (label = "default") => __privateGet(_Console, _times).delete(label));
  /**
   * 输出当前计时器耗时。
   * Print elapsed time for a timer.
   *
   * @param {string} [label="default"] 计时器名称 / Timer label.
   * @returns {void}
   */
  __publicField(_Console, "timeLog", (label = "default") => {
    const time = __privateGet(_Console, _times).get(label);
    if (time) _Console.log(`${label}: ${Date.now() - time}ms`);
    else _Console.warn(`Timer "${label}" doesn\u2019t exist`);
  });
  var Console = _Console;

  // node_modules/@nsnanocat/util/polyfill/Lodash.mjs
  var _Lodash_static, isPlainObject_fn;
  var _Lodash = class _Lodash {
    /**
     * HTML 特殊字符转义。
     * Escape HTML special characters.
     *
     * @param {string} string 输入文本 / Input text.
     * @returns {string}
     * @see {@link https://lodash.com/docs/#escape lodash.escape}
     * @see {@link https://www.lodashjs.com/docs/lodash.escape lodash.escape (中文)}
     */
    static escape(string) {
      const map = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      };
      return string.replace(/[&<>"']/g, (m) => map[m]);
    }
    /**
     * 按路径读取对象值。
     * Get object value by path.
     *
     * @param {object} [object={}] 目标对象 / Target object.
     * @param {string|string[]} [path=""] 路径 / Path.
     * @param {*} [defaultValue=undefined] 默认值 / Default value.
     * @returns {*}
     * @see {@link https://lodash.com/docs/#get lodash.get}
     * @see {@link https://www.lodashjs.com/docs/lodash.get lodash.get (中文)}
     */
    static get(object = {}, path = "", defaultValue = void 0) {
      if (!Array.isArray(path)) path = _Lodash.toPath(path);
      const result = path.reduce((previousValue, currentValue) => {
        return Object(previousValue)[currentValue];
      }, object);
      return result === void 0 ? defaultValue : result;
    }
    /**
     * 递归合并源对象的自身可枚举属性到目标对象
     * Recursively merge source enumerable properties into target object.
     * @description 简化版 lodash.merge，用于合并配置对象
     * @description A simplified lodash.merge for config merging.
     *
     * 适用情况:
     * - 合并嵌套的配置/设置对象
     * - 需要深度合并而非浅层覆盖的场景
     * - 多个源对象依次合并到目标对象
     *
     * 限制:
     * - 仅处理普通对象 (Plain Object)，不处理 Date/RegExp 等特殊对象
     * - Map/Set 仅支持同类型合并，不递归内部值
     * - 数组会被直接覆盖，不会合并数组元素，包括空数组
     * - Arrays directly replace the target without merging elements, including empty arrays
     * - 不处理循环引用，可能导致栈溢出
     * - 不复制 Symbol 属性和不可枚举属性
     * - 不保留原型链，仅处理自身属性
     * - 会修改原始目标对象 (mutates target)
     *
     * @param {object} object - 目标对象
     * @param {object} object - Target object.
     * @param {...object} sources - 源对象(可多个)
     * @param {...object} sources - Source objects.
     * @returns {object} 返回合并后的目标对象
     * @returns {object} Merged target object.
     * @see {@link https://lodash.com/docs/#merge lodash.merge}
     * @see {@link https://www.lodashjs.com/docs/lodash.merge lodash.merge (中文)}
     * @example
     * const target = { a: { b: 1 }, c: 2 };
     * const source = { a: { d: 3 }, e: 4 };
     * Lodash.merge(target, source);
     * // => { a: { b: 1, d: 3 }, c: 2, e: 4 }
     */
    static merge(object, ...sources) {
      var _a, _b;
      if (object === null || object === void 0) return object;
      for (const source of sources) {
        if (source === null || source === void 0) continue;
        for (const key of Object.keys(source)) {
          const sourceValue = source[key];
          const targetValue = object[key];
          switch (true) {
            case (__privateMethod(_a = _Lodash, _Lodash_static, isPlainObject_fn).call(_a, sourceValue) && __privateMethod(_b = _Lodash, _Lodash_static, isPlainObject_fn).call(_b, targetValue)):
              object[key] = _Lodash.merge(targetValue, sourceValue);
              break;
            case (sourceValue instanceof Map && targetValue instanceof Map):
              if (sourceValue.size > 0) {
                for (const [k, v] of sourceValue) {
                  targetValue.set(k, v);
                }
              }
              break;
            case (sourceValue instanceof Set && targetValue instanceof Set):
              if (sourceValue.size > 0) {
                for (const v of sourceValue) {
                  targetValue.add(v);
                }
              }
              break;
            case (sourceValue instanceof Map && sourceValue.size === 0 && targetValue !== void 0):
            case (sourceValue instanceof Set && sourceValue.size === 0 && targetValue !== void 0):
              break;
            case sourceValue !== void 0:
              object[key] = sourceValue;
              break;
          }
        }
      }
      return object;
    }
    /**
     * 删除对象指定路径并返回对象。
     * Omit paths from object and return the same object.
     *
     * @param {object} [object={}] 目标对象 / Target object.
     * @param {string|string[]} [paths=[]] 要删除的路径 / Paths to remove.
     * @returns {object}
     * @see {@link https://lodash.com/docs/#omit lodash.omit}
     * @see {@link https://www.lodashjs.com/docs/lodash.omit lodash.omit (中文)}
     */
    static omit(object = {}, paths = []) {
      if (!Array.isArray(paths)) paths = [paths.toString()];
      paths.forEach((path) => _Lodash.unset(object, path));
      return object;
    }
    /**
     * 仅保留对象指定键（第一层）。
     * Pick selected keys from object (top level only).
     *
     * @param {object} [object={}] 目标对象 / Target object.
     * @param {string|string[]} [paths=[]] 需要保留的键 / Keys to keep.
     * @returns {object}
     * @see {@link https://lodash.com/docs/#pick lodash.pick}
     * @see {@link https://www.lodashjs.com/docs/lodash.pick lodash.pick (中文)}
     */
    static pick(object = {}, paths = []) {
      if (!Array.isArray(paths)) paths = [paths.toString()];
      const filteredEntries = Object.entries(object).filter(([key, value]) => paths.includes(key));
      return Object.fromEntries(filteredEntries);
    }
    /**
     * 按路径写入对象值。
     * Set object value by path.
     *
     * @param {object} object 目标对象 / Target object.
     * @param {string|string[]} path 路径 / Path.
     * @param {*} value 写入值 / Value.
     * @returns {object}
     * @see {@link https://lodash.com/docs/#set lodash.set}
     * @see {@link https://www.lodashjs.com/docs/lodash.set lodash.set (中文)}
     */
    static set(object, path, value) {
      if (!Array.isArray(path)) path = _Lodash.toPath(path);
      path.slice(0, -1).reduce((previousValue, currentValue, currentIndex) => Object(previousValue[currentValue]) === previousValue[currentValue] ? previousValue[currentValue] : previousValue[currentValue] = /^\d+$/.test(path[currentIndex + 1]) ? [] : {}, object)[path[path.length - 1]] = value;
      return object;
    }
    /**
     * 将点路径或数组下标路径转换为数组。
     * Convert dot/array-index path string into path segments.
     *
     * @param {string} value 路径字符串 / Path string.
     * @returns {string[]}
     * @see {@link https://lodash.com/docs/#toPath lodash.toPath}
     * @see {@link https://www.lodashjs.com/docs/lodash.toPath lodash.toPath (中文)}
     */
    static toPath(value) {
      return value.replace(/\[(\d+)\]/g, ".$1").split(".").filter(Boolean);
    }
    /**
     * HTML 实体反转义。
     * Unescape HTML entities.
     *
     * @param {string} string 输入文本 / Input text.
     * @returns {string}
     * @see {@link https://lodash.com/docs/#unescape lodash.unescape}
     * @see {@link https://www.lodashjs.com/docs/lodash.unescape lodash.unescape (中文)}
     */
    static unescape(string) {
      const map = {
        "&amp;": "&",
        "&lt;": "<",
        "&gt;": ">",
        "&quot;": '"',
        "&#39;": "'"
      };
      return string.replace(/&amp;|&lt;|&gt;|&quot;|&#39;/g, (m) => map[m]);
    }
    /**
     * 按路径读取当前值，并将更新函数的返回值写回同一路径。
     * Read the current value by path and set the updater's returned value back to the same path.
     *
     * 直接修改并返回原对象；更新函数同步调用一次，当前值不存在时接收 undefined。
     * Mutates and returns the original object; the updater is called synchronously once and receives undefined for missing values.
     * `set("items.0", value)` 会覆盖首项；数组是否插入元素取决于更新函数返回的数组内容。
     * `set("items.0", value)` replaces the first item; array insertion depends on the array returned by the updater.
     *
     * @param {object} object 目标对象 / Target object.
     * @param {string|string[]} path 路径 / Path.
     * @param {function(*): *} updater 接收当前值并返回新值的函数 / Function receiving the current value and returning the new value.
     * @returns {object}
     * @see {@link https://lodash.com/docs/#update lodash.update}
     * @see {@link https://www.lodashjs.com/docs/lodash.update lodash.update (中文)}
     * @example
     * const shelf = { items: [{ id: "old" }] };
     * Lodash.update(shelf, "items", items => [{ id: "new" }, ...(items ?? [])]);
     */
    static update(object, path, updater) {
      return _Lodash.set(object, path, updater(_Lodash.get(object, path)));
    }
    /**
     * 删除对象路径对应的值。
     * Remove value by object path.
     *
     * @param {object} [object={}] 目标对象 / Target object.
     * @param {string|string[]} [path=""] 路径 / Path.
     * @returns {boolean}
     * @see {@link https://lodash.com/docs/#unset lodash.unset}
     * @see {@link https://www.lodashjs.com/docs/lodash.unset lodash.unset (中文)}
     */
    static unset(object = {}, path = "") {
      if (!Array.isArray(path)) path = _Lodash.toPath(path);
      const result = path.reduce((previousValue, currentValue, currentIndex) => {
        if (currentIndex === path.length - 1) {
          delete previousValue[currentValue];
          return true;
        }
        return Object(previousValue)[currentValue];
      }, object);
      return result;
    }
  };
  _Lodash_static = new WeakSet();
  isPlainObject_fn = function(value) {
    if (value === null || typeof value !== "object") return false;
    const proto = Object.getPrototypeOf(value);
    return proto === null || proto === Object.prototype;
  };
  __privateAdd(_Lodash, _Lodash_static);
  var Lodash = _Lodash;

  // node_modules/@nsnanocat/util/polyfill/qs.mjs
  var _qs_static, collect_fn, formatPath_fn, isPlainObject_fn2, encode_fn, decode_fn;
  var _qs = class _qs {
    /**
     * 将查询字符串解析为对象。
     * Parse a query string into an object.
     *
     * @param {string | Record<string, unknown> | null | undefined} [query=""] 查询字符串或对象 / Query string or object.
     * @returns {Record<string, unknown>}
     */
    static parse(query) {
      let result = {};
      switch (typeof query) {
        case "string": {
          const source = query.replace(/^\?/, "");
          if (!source) break;
          const obj = Object.fromEntries(
            source.split("&").filter(Boolean).map((item) => {
              var _a, _b;
              const [rawKey = "", rawValue = ""] = item.split("=", 2);
              const key = __privateMethod(_a = _qs, _qs_static, decode_fn).call(_a, rawKey).replace(/\[([^\[\]]+)\]/g, ".$1");
              return [key, __privateMethod(_b = _qs, _qs_static, decode_fn).call(_b, rawValue).replace(/\"/g, "")];
            })
          );
          Object.keys(obj).forEach((key) => Lodash.set(result, key, obj[key]));
          break;
        }
        case "object": {
          switch (query) {
            case null:
              break;
            default: {
              const obj = {};
              Object.keys(query).forEach((key) => Lodash.set(obj, key, query[key]));
              result = obj;
              break;
            }
          }
          break;
        }
        case "undefined":
          result = {};
          break;
      }
      return result;
    }
    /**
     * 将对象序列化为查询字符串。
     * Serialize an object into a query string.
     *
     * @param {Record<string, unknown>} [object={}] 输入对象 / Input object.
     * @returns {string}
     */
    static stringify(object = {}) {
      if (!object || typeof object !== "object") return "";
      const entries = [];
      Object.keys(object).forEach((key) => {
        var _a;
        return __privateMethod(_a = _qs, _qs_static, collect_fn).call(_a, object, key, entries);
      });
      if (entries.length === 0) return "";
      return entries.map(([key, value]) => {
        var _a, _b, _c;
        return `${__privateMethod(_b = _qs, _qs_static, encode_fn).call(_b, __privateMethod(_a = _qs, _qs_static, formatPath_fn).call(_a, key))}=${__privateMethod(_c = _qs, _qs_static, encode_fn).call(_c, value)}`;
      }).join("&");
    }
  };
  _qs_static = new WeakSet();
  collect_fn = function(object, path, entries) {
    var _a;
    const value = Lodash.get(object, path);
    if (value === void 0) return;
    if (value === null) {
      entries.push([path, ""]);
      return;
    }
    if (Array.isArray(value)) {
      value.forEach((item, index) => {
        var _a2;
        if (item === void 0) return;
        __privateMethod(_a2 = _qs, _qs_static, collect_fn).call(_a2, object, `${path}[${index}]`, entries);
      });
      return;
    }
    if (__privateMethod(_a = _qs, _qs_static, isPlainObject_fn2).call(_a, value)) {
      Object.keys(value).forEach((key) => {
        var _a2;
        return __privateMethod(_a2 = _qs, _qs_static, collect_fn).call(_a2, object, `${path}.${key}`, entries);
      });
      return;
    }
    entries.push([path, String(value)]);
  };
  formatPath_fn = function(path) {
    const [head, ...tail] = Lodash.toPath(path);
    return tail.reduce((result, segment) => /^\d+$/.test(segment) ? `${result}[${segment}]` : `${result}.${segment}`, head);
  };
  isPlainObject_fn2 = function(value) {
    if (value === null || typeof value !== "object" || Array.isArray(value)) return false;
    const proto = Object.getPrototypeOf(value);
    return proto === null || proto === Object.prototype;
  };
  encode_fn = function(value) {
    return encodeURIComponent(value);
  };
  decode_fn = function(value) {
    return decodeURIComponent(value.replace(/\+/g, " "));
  };
  __privateAdd(_qs, _qs_static);
  var qs = _qs;

  // node_modules/@nsnanocat/util/lib/argument.mjs
  (() => {
    Console.debug("\u2611\uFE0F $argument");
    globalThis.$argument = qs.parse(globalThis.$argument);
    if (globalThis.$argument.LogLevel) Console.logLevel = globalThis.$argument.LogLevel;
    Console.debug("\u2705 $argument", `$argument: ${JSON.stringify(globalThis.$argument)}`);
  })();

  // node_modules/@nsnanocat/util/polyfill/StatusTexts.mjs
  var StatusTexts = {
    100: "Continue",
    101: "Switching Protocols",
    102: "Processing",
    103: "Early Hints",
    200: "OK",
    201: "Created",
    202: "Accepted",
    203: "Non-Authoritative Information",
    204: "No Content",
    205: "Reset Content",
    206: "Partial Content",
    207: "Multi-Status",
    208: "Already Reported",
    226: "IM Used",
    300: "Multiple Choices",
    301: "Moved Permanently",
    302: "Found",
    304: "Not Modified",
    307: "Temporary Redirect",
    308: "Permanent Redirect",
    400: "Bad Request",
    401: "Unauthorized",
    402: "Payment Required",
    403: "Forbidden",
    404: "Not Found",
    405: "Method Not Allowed",
    406: "Not Acceptable",
    407: "Proxy Authentication Required",
    408: "Request Timeout",
    409: "Conflict",
    410: "Gone",
    411: "Length Required",
    412: "Precondition Failed",
    413: "Content Too Large",
    414: "URI Too Long",
    415: "Unsupported Media Type",
    416: "Range Not Satisfiable",
    417: "Expectation Failed",
    418: "I'm a teapot",
    421: "Misdirected Request",
    422: "Unprocessable Entity",
    423: "Locked",
    424: "Failed Dependency",
    425: "Too Early",
    426: "Upgrade Required",
    428: "Precondition Required",
    429: "Too Many Requests",
    431: "Request Header Fields Too Large",
    451: "Unavailable For Legal Reasons",
    500: "Internal Server Error",
    501: "Not Implemented",
    502: "Bad Gateway",
    503: "Service Unavailable",
    504: "Gateway Timeout",
    505: "HTTP Version Not Supported",
    506: "Variant Also Negotiates",
    507: "Insufficient Storage",
    508: "Loop Detected",
    510: "Not Extended",
    511: "Network Authentication Required"
  };

  // node_modules/@nsnanocat/util/lib/done.mjs
  function done(object = {}) {
    switch ($app) {
      case "Surge":
        if (object.policy) Lodash.set(object, "headers.X-Surge-Policy", object.policy);
        Console.log("\u{1F6A9} \u6267\u884C\u7ED3\u675F!", `\u{1F55B} ${(/* @__PURE__ */ new Date()).getTime() / 1e3 - $script.startTime} \u79D2`);
        $done(object);
        break;
      case "Loon":
        if (object.policy) object.node = object.policy;
        Console.log("\u{1F6A9} \u6267\u884C\u7ED3\u675F!", `\u{1F55B} ${(/* @__PURE__ */ new Date() - $script.startTime) / 1e3} \u79D2`);
        $done(object);
        break;
      case "Stash":
        if (object.policy) Lodash.set(object, "headers.X-Stash-Selected-Proxy", encodeURI(object.policy));
        Console.log("\u{1F6A9} \u6267\u884C\u7ED3\u675F!", `\u{1F55B} ${(/* @__PURE__ */ new Date() - $script.startTime) / 1e3} \u79D2`);
        $done(object);
        break;
      case "Egern":
        Console.log("\u{1F6A9} \u6267\u884C\u7ED3\u675F!");
        $done(object);
        break;
      case "Shadowrocket":
        Console.log("\u{1F6A9} \u6267\u884C\u7ED3\u675F!");
        $done(object);
        break;
      case "Quantumult X":
        if (object.policy) Lodash.set(object, "opts.policy", object.policy);
        object = Lodash.pick(object, ["status", "url", "headers", "body", "bodyBytes"]);
        switch (typeof object.status) {
          case "number":
            object.status = `HTTP/1.1 ${object.status} ${StatusTexts[object.status]}`;
            break;
          case "string":
          case "undefined":
            break;
          default:
            throw new TypeError(`${Function.name}: \u53C2\u6570\u7C7B\u578B\u9519\u8BEF, status \u5FC5\u987B\u4E3A\u6570\u5B57\u6216\u5B57\u7B26\u4E32`);
        }
        if (object.body instanceof ArrayBuffer) {
          object.bodyBytes = object.body;
          object.body = void 0;
        } else if (ArrayBuffer.isView(object.body)) {
          object.bodyBytes = object.body.buffer.slice(object.body.byteOffset, object.body.byteLength + object.body.byteOffset);
          object.body = void 0;
        } else if (object.body) object.bodyBytes = void 0;
        Console.log("\u{1F6A9} \u6267\u884C\u7ED3\u675F!");
        $done(object);
        break;
      case "Worker":
        Console.log("\u{1F6A9} \u6267\u884C\u7ED3\u675F!");
        break;
      case "Node.js":
        Console.log("\u{1F6A9} \u6267\u884C\u7ED3\u675F!");
        process.exit(1);
        break;
      default:
        Console.log("\u{1F6A9} \u6267\u884C\u7ED3\u675F!");
        break;
    }
  }

  // node_modules/@nsnanocat/util/lib/notification.mjs
  function notification(title = `\u2139\uFE0F ${$app} \u901A\u77E5`, subtitle = "", body = "", content = {}) {
    const mutableContent = MutableContent(content);
    switch ($app) {
      case "Surge":
      case "Loon":
      case "Stash":
      case "Egern":
      case "Shadowrocket":
      default:
        $notification.post(title, subtitle, body, mutableContent);
        break;
      case "Quantumult X":
        $notify(title, subtitle, body, mutableContent);
        break;
      case "Worker":
      case "Node.js":
        break;
    }
    Console.group("\u{1F4E3} \u7CFB\u7EDF\u901A\u77E5");
    Console.log(title, subtitle, body, JSON.stringify(mutableContent, null, 2));
    Console.groupEnd();
  }
  var MutableContent = (content) => {
    const mutableContent = {};
    switch (typeof content) {
      case void 0:
        break;
      case "string":
      case "number":
      case "boolean":
        switch ($app) {
          case "Surge":
          case "Stash":
          case "Egern":
          default:
            mutableContent.url = content;
            break;
          case "Loon":
          case "Shadowrocket":
            mutableContent.openUrl = content;
            break;
          case "Quantumult X":
            mutableContent["open-url"] = content;
            break;
          case "Worker":
          case "Node.js":
            break;
        }
        break;
      case "object": {
        const openUrl = content.open || content["open-url"] || content.url || content.openUrl;
        const copyUrl = content.copy || content["update-pasteboard"] || content.updatePasteboard;
        const mediaUrl = content.media || content["media-url"] || content.mediaUrl;
        switch ($app) {
          case "Surge":
          case "Stash":
          case "Egern":
          case "Shadowrocket":
          default: {
            if (openUrl) {
              mutableContent.action = "open-url";
              mutableContent.url = openUrl;
            }
            if (copyUrl) {
              mutableContent.action = "clipboard";
              mutableContent.text = copyUrl;
            }
            if (mediaUrl) {
              switch (true) {
                case mediaUrl.startsWith("http"):
                  mutableContent["media-url"] = mediaUrl;
                  break;
                case mediaUrl.startsWith("data:"): {
                  const base64RegExp = /^data:(?<MIME>\w+\/\w+);base64,(?<Base64>.+)/;
                  const { MIME, Base64 } = mediaUrl.match(base64RegExp).groups;
                  mutableContent["media-base64"] = Base64;
                  mutableContent["media-base64-mime"] = content.mime || MIME;
                  break;
                }
                default: {
                  mutableContent["media-base64"] = mediaUrl;
                  switch (true) {
                    case mediaUrl.startsWith("CiVQREYt"):
                    case mediaUrl.startsWith("JVBERi0"):
                      mutableContent["media-base64-mime"] = "application/pdf";
                      break;
                    case mediaUrl.startsWith("R0lGODdh"):
                    case mediaUrl.startsWith("R0lGODlh"):
                      mutableContent["media-base64-mime"] = "image/gif";
                      break;
                    case mediaUrl.startsWith("iVBORw0KGgo"):
                      mutableContent["media-base64-mime"] = "image/png";
                      break;
                    case mediaUrl.startsWith("/9j/"):
                      mutableContent["media-base64-mime"] = "image/jpg";
                      break;
                    case mediaUrl.startsWith("Qk02U"):
                      mutableContent["media-base64-mime"] = "image/bmp";
                      break;
                  }
                  break;
                }
              }
            }
            if (content["auto-dismiss"]) mutableContent["auto-dismiss"] = content["auto-dismiss"];
            if (content.sound) mutableContent.sound = content.sound;
            break;
          }
          case "Loon": {
            if (openUrl) mutableContent.openUrl = openUrl;
            if (mediaUrl?.startsWith("http")) mutableContent.mediaUrl = mediaUrl;
            break;
          }
          case "Quantumult X": {
            if (openUrl) mutableContent["open-url"] = openUrl;
            if (mediaUrl?.startsWith("http")) mutableContent["media-url"] = mediaUrl;
            if (copyUrl) mutableContent["update-pasteboard"] = copyUrl;
            break;
          }
          case "Worker":
          case "Node.js":
            break;
        }
        break;
      }
      default:
        Console.error(`\u4E0D\u652F\u6301\u7684\u901A\u77E5\u53C2\u6570\u7C7B\u578B: ${typeof content}`, "");
        break;
    }
    return mutableContent;
  };

  // node_modules/@nsnanocat/util/lib/wait.mjs
  function wait(delay = 1e3) {
    return new Promise((resolve) => setTimeout(resolve, delay));
  }

  // node_modules/@nsnanocat/util/polyfill/fetch.mjs
  async function fetch(resource, options = {}) {
    switch (typeof resource) {
      case "object":
        resource = { ...options, ...resource };
        break;
      case "string":
        resource = { ...options, url: resource };
        break;
      case "undefined":
      default:
        throw new TypeError(`${Function.name}: \u53C2\u6570\u7C7B\u578B\u9519\u8BEF, resource \u5FC5\u987B\u4E3A\u5BF9\u8C61\u6216\u5B57\u7B26\u4E32`);
    }
    if (!resource.method) {
      resource.method = "GET";
      if (resource.body ?? resource.bodyBytes) resource.method = "POST";
    }
    delete resource.headers?.Host;
    delete resource.headers?.[":authority"];
    delete resource.headers?.["Content-Length"];
    delete resource.headers?.["content-length"];
    const method = resource.method.toLocaleLowerCase();
    if (!resource.timeout) resource.timeout = 5;
    if (resource.timeout) {
      resource.timeout = Number.parseInt(resource.timeout, 10);
      if (resource.timeout > 500) resource.timeout = Math.round(resource.timeout / 1e3);
    }
    if (resource.timeout) {
      switch ($app) {
        case "Loon":
        case "Quantumult X":
        case "Worker":
        case "Node.js":
          resource.timeout = resource.timeout * 1e3;
          break;
        case "Shadowrocket":
        case "Stash":
        case "Egern":
        case "Surge":
        default:
          break;
      }
    }
    switch ($app) {
      case "Loon":
      case "Surge":
      case "Stash":
      case "Egern":
      case "Shadowrocket":
        if (resource.policy) {
          switch ($app) {
            case "Loon":
              resource.node = resource.policy;
              break;
            case "Stash":
              Lodash.set(resource, "headers.X-Stash-Selected-Proxy", encodeURI(resource.policy));
              break;
            case "Shadowrocket":
              Lodash.set(resource, "headers.X-Surge-Proxy", resource.policy);
              break;
          }
        }
        if (typeof resource.redirection === "boolean") resource["auto-redirect"] = resource.redirection;
        if (resource.bodyBytes && !resource.body) {
          resource.body = resource.bodyBytes;
          resource.bodyBytes = void 0;
        }
        switch ((resource.headers?.Accept || resource.headers?.accept)?.split(";")?.[0]) {
          case "application/protobuf":
          case "application/x-protobuf":
          case "application/vnd.google.protobuf":
          case "application/vnd.apple.flatbuffer":
          case "application/grpc":
          case "application/grpc-web":
          case "application/grpc+proto":
          case "application/octet-stream":
            resource["binary-mode"] = true;
            break;
        }
        return new Promise((resolve, reject) => {
          globalThis.$httpClient[method](resource, (error, response, body) => {
            if (error) reject(error);
            else {
              response.ok = /^2\d\d$/.test(response.status);
              response.statusCode = response.status;
              response.statusText = StatusTexts[response.status];
              if (body) {
                response.body = body;
                if (resource["binary-mode"] == true) response.bodyBytes = body;
              }
              resolve(response);
            }
          });
        });
      case "Quantumult X":
        if (resource.policy) Lodash.set(resource, "opts.policy", resource.policy);
        if (typeof resource["auto-redirect"] === "boolean") Lodash.set(resource, "opts.redirection", resource["auto-redirect"]);
        if (resource.body instanceof ArrayBuffer) {
          resource.bodyBytes = resource.body;
          resource.body = void 0;
        } else if (ArrayBuffer.isView(resource.body)) {
          resource.bodyBytes = resource.body.buffer.slice(resource.body.byteOffset, resource.body.byteLength + resource.body.byteOffset);
          resource.body = void 0;
        } else if (resource.body) resource.bodyBytes = void 0;
        return Promise.race([
          globalThis.$task.fetch(resource).then(
            (response) => {
              response.ok = /^2\d\d$/.test(response.statusCode);
              response.status = response.statusCode;
              response.statusText = StatusTexts[response.status];
              switch ((response.headers?.["Content-Type"] ?? response.headers?.["content-type"])?.split(";")?.[0]) {
                case "application/protobuf":
                case "application/x-protobuf":
                case "application/vnd.google.protobuf":
                case "application/vnd.apple.flatbuffer":
                case "application/grpc":
                case "application/grpc-web":
                case "application/grpc+proto":
                case "application/octet-stream":
                  response.body = response.bodyBytes;
                  break;
                case void 0:
                default:
                  break;
              }
              response.bodyBytes = void 0;
              return response;
            },
            (reason) => Promise.reject(reason.error)
          ),
          new Promise((resolve, reject) => {
            setTimeout(() => {
              reject(new Error(`${Function.name}: \u8BF7\u6C42\u8D85\u65F6, \u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5`));
            }, resource.timeout);
          })
        ]);
      case "Worker":
      case "Node.js":
      default: {
        let request;
        let timeout;
        let shouldWrapError = false;
        switch ($app) {
          case "Worker":
          case "Node.js":
            switch (typeof globalThis.fetch) {
              case "function":
                break;
              default:
                throw new Error(`${Function.name}: \u5F53\u524D\u8FD0\u884C\u73AF\u5883\u4E0D\u652F\u6301 Fetch API`);
            }
            resource.redirect = resource.redirection ? "follow" : "manual";
            request = resource;
            timeout = resource.timeout;
            shouldWrapError = true;
            break;
          default: {
            if (typeof globalThis.fetch !== "function" || typeof globalThis.Headers !== "function" || typeof globalThis.Request !== "function" || typeof globalThis.Response !== "function") {
              throw new Error(`${Function.name}: \u5F53\u524D\u8FD0\u884C\u73AF\u5883\u4E0D\u652F\u6301 Fetch API`);
            }
            const { url: url2, bodyBytes, redirection, timeout: _timeout, policy: _policy, "auto-redirect": _autoRedirect, "auto-cookie": _autoCookie, opts: _opts, ...fetchOptions } = resource;
            if (bodyBytes !== void 0 && fetchOptions.body === void 0) fetchOptions.body = bodyBytes;
            fetchOptions.redirect = redirection ? "follow" : "manual";
            request = { url: url2, ...fetchOptions };
            timeout = resource.timeout * 1e3;
            break;
          }
        }
        const { url, ...options2 } = request;
        const responsePromise = globalThis.fetch(url, options2).then(async (response) => {
          const bodyBytes = await response.arrayBuffer();
          let headers;
          try {
            headers = response.headers.raw();
          } catch {
            headers = Array.from(response.headers.entries()).reduce((acc, [key, value]) => {
              acc[key] = acc[key] ? [...acc[key], value] : [value];
              return acc;
            }, {});
          }
          return {
            ok: response.ok ?? /^2\d\d$/.test(response.status),
            status: response.status,
            statusCode: response.status,
            statusText: response.statusText,
            body: new TextDecoder("utf-8").decode(bodyBytes),
            bodyBytes,
            headers: Object.fromEntries(Object.entries(headers).map(([key, value]) => [key, key.toLowerCase() !== "set-cookie" ? value.toString() : value]))
          };
        });
        return Promise.race([
          shouldWrapError ? responsePromise.catch((error) => Promise.reject(error.message)) : responsePromise,
          new Promise((_resolve, reject) => {
            setTimeout(() => {
              reject(new Error(`${Function.name}: \u8BF7\u6C42\u8D85\u65F6, \u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5`));
            }, timeout);
          })
        ]);
      }
    }
  }

  // node_modules/@nsnanocat/util/polyfill/Storage.mjs
  var _nameRegex;
  var _Storage = class _Storage {
    /**
     * 读取存储值。
     * Read value from persistent storage.
     *
     * @param {string} keyName 键名或路径键 / Key or path key.
     * @param {*} [defaultValue=null] 默认值 / Default value when key is missing.
     * @returns {*}
     */
    static getItem(keyName, defaultValue = null) {
      let keyValue = defaultValue;
      switch (keyName.startsWith("@")) {
        case true: {
          const { key, path } = keyName.match(__privateGet(_Storage, _nameRegex))?.groups;
          keyName = key;
          let value = _Storage.getItem(keyName, {});
          if (typeof value !== "object") value = {};
          keyValue = Lodash.get(value, path);
          try {
            keyValue = JSON.parse(keyValue);
          } catch {
          }
          break;
        }
        default:
          switch ($app) {
            case "Surge":
            case "Loon":
            case "Stash":
            case "Egern":
            case "Shadowrocket":
              keyValue = $persistentStore.read(keyName);
              break;
            case "Quantumult X":
              keyValue = $prefs.valueForKey(keyName);
              break;
            case "Worker":
              _Storage.data = _Storage.data ?? {};
              keyValue = _Storage.data[keyName];
              break;
            case "Node.js":
              _Storage.data = _Storage.nodeBackend.load(_Storage.dataFile);
              keyValue = _Storage.data?.[keyName];
              break;
            default:
              keyValue = _Storage.data?.[keyName] || null;
              break;
          }
          try {
            keyValue = JSON.parse(keyValue);
          } catch {
          }
          break;
      }
      return keyValue ?? defaultValue;
    }
    /**
     * 写入存储值。
     * Write value into persistent storage.
     *
     * @param {string} keyName 键名或路径键 / Key or path key.
     * @param {*} keyValue 写入值 / Value to store.
     * @returns {boolean}
     */
    static setItem(keyName = new String(), keyValue = new String()) {
      let result = false;
      switch (typeof keyValue) {
        case "object":
          keyValue = JSON.stringify(keyValue);
          break;
        default:
          keyValue = String(keyValue);
          break;
      }
      switch (keyName.startsWith("@")) {
        case true: {
          const { key, path } = keyName.match(__privateGet(_Storage, _nameRegex))?.groups;
          keyName = key;
          let value = _Storage.getItem(keyName, {});
          if (typeof value !== "object") value = {};
          Lodash.set(value, path, keyValue);
          result = _Storage.setItem(keyName, value);
          break;
        }
        default:
          switch ($app) {
            case "Surge":
            case "Loon":
            case "Stash":
            case "Egern":
            case "Shadowrocket":
              result = $persistentStore.write(keyValue, keyName);
              break;
            case "Quantumult X":
              result = $prefs.setValueForKey(keyValue, keyName);
              break;
            case "Worker":
              _Storage.data = _Storage.data ?? {};
              _Storage.data[keyName] = keyValue;
              result = true;
              break;
            case "Node.js":
              _Storage.data = _Storage.nodeBackend.load(_Storage.dataFile);
              _Storage.data[keyName] = keyValue;
              _Storage.nodeBackend.write(_Storage.dataFile, _Storage.data);
              result = true;
              break;
            default:
              result = _Storage.data?.[keyName] || null;
              break;
          }
          break;
      }
      return result;
    }
    /**
     * 删除存储值。
     * Remove value from persistent storage.
     *
     * 平台说明:
     * Platform notes:
     * - Quantumult X: `$prefs.removeValueForKey`
     * - Surge: 通过 `$persistentStore.write(null, keyName)` 删除
     * - 其余平台当前返回 `false`
     *
     * @param {string} keyName 键名或路径键 / Key or path key.
     * @returns {boolean}
     */
    static removeItem(keyName) {
      let result = false;
      switch (keyName.startsWith("@")) {
        case true: {
          const { key, path } = keyName.match(__privateGet(_Storage, _nameRegex))?.groups;
          keyName = key;
          let value = _Storage.getItem(keyName);
          if (typeof value !== "object") value = {};
          Lodash.unset(value, path);
          result = _Storage.setItem(keyName, value);
          break;
        }
        default:
          switch ($app) {
            case "Surge":
              result = $persistentStore.write(null, keyName);
              break;
            case "Loon":
            case "Stash":
            case "Egern":
            case "Shadowrocket":
              result = false;
              break;
            case "Quantumult X":
              result = $prefs.removeValueForKey(keyName);
              break;
            case "Worker":
              _Storage.data = _Storage.data ?? {};
              delete _Storage.data[keyName];
              result = true;
              break;
            case "Node.js":
              _Storage.data = _Storage.nodeBackend.load(_Storage.dataFile);
              delete _Storage.data[keyName];
              _Storage.nodeBackend.write(_Storage.dataFile, _Storage.data);
              result = true;
              break;
            default:
              result = false;
              break;
          }
          break;
      }
      return result;
    }
    /**
     * 清空存储。
     * Clear storage.
     *
     * @returns {boolean}
     */
    static clear() {
      let result = false;
      switch ($app) {
        case "Surge":
        case "Loon":
        case "Stash":
        case "Egern":
        case "Shadowrocket":
          result = false;
          break;
        case "Quantumult X":
          result = $prefs.removeAllValues();
          break;
        case "Worker":
          _Storage.data = {};
          result = true;
          break;
        case "Node.js":
          _Storage.data = _Storage.nodeBackend.load(_Storage.dataFile);
          _Storage.data = {};
          _Storage.nodeBackend.write(_Storage.dataFile, _Storage.data);
          result = true;
          break;
        default:
          result = false;
          break;
      }
      return result;
    }
  };
  _nameRegex = new WeakMap();
  /**
   * Worker / Node.js 环境下的内存数据缓存。
   * In-memory data cache for Worker / Node.js runtime.
   *
   * @type {Record<string, any>|null}
   */
  __publicField(_Storage, "data", null);
  /**
   * Node.js 持久化文件名。
   * Data file name used in Node.js.
   *
   * @type {string}
   */
  __publicField(_Storage, "dataFile", "box.dat");
  /**
   * Node.js ESM 入口注入的存储后端。
   * Storage backend injected by the Node.js ESM entry.
   *
   * @type {{load: (dataFile: string) => Record<string, any>, write: (dataFile: string, data: Record<string, any>) => void}|null}
   */
  __publicField(_Storage, "nodeBackend", null);
  /**
   * `@key.path` 解析正则。
   * Regex for `@key.path` parsing.
   *
   * @type {RegExp}
   */
  __privateAdd(_Storage, _nameRegex, /^@(?<key>[^.]+)(?:\.(?<path>.*))?$/);
  var Storage = _Storage;

  // node_modules/@nsnanocat/util/index.mjs
  var $argument = globalThis.$argument ?? {};

  // src.mjs
  Console.logLevel = "OFF";
  var PDD_NAME = "\u62FC\u591A\u591A\u6253\u5361";
  var PDD_STATE_KEY = "pdd_qx_state_v1";
  var PDD_API_BASE = "https://m.pinduoduo.net/proxy/api/api";
  var PDD_DEFAULT_UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 27_2_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Model/iPhone15,3 phh_ios_version/8.35.0 phh_ios_build/202612071710 pversion/0";
  var PDD_PAGE_URL = "https://m.pinduoduo.net/tandy_vase.html?__rp_name=xbrand_points_landing&_pdd_fs=1&_pdd_tc=ffffff&_pdd_sbs=1&access_from=home&anchor_module=point_sign_module";
  function pddHeader(headers, name) {
    const keys = Object.keys(headers || {});
    const target = String(name).toLowerCase();
    for (let i = 0; i < keys.length; i++) {
      if (keys[i].toLowerCase() === target) return String(headers[keys[i]] || "");
    }
    return "";
  }
  function pddLoad() {
    const obj = Storage.getItem(PDD_STATE_KEY, {});
    return obj && typeof obj === "object" ? obj : {};
  }
  function pddSave(state) {
    Storage.setItem(PDD_STATE_KEY, state);
  }
  function pddNotify(title, body) {
    notification(PDD_NAME, title, body || "");
  }
  function pddLog(text) {
    console.log("[\u62FC\u591A\u591A\u6253\u5361] " + text);
  }
  function pddError(err) {
    return err && (err.message || err.error) || String(err || "\u672A\u77E5\u9519\u8BEF");
  }
  function pddSleep(ms) {
    return wait(ms);
  }
  function pddParseCookie(str) {
    const map = {};
    String(str || "").split(";").forEach((part) => {
      const idx = part.indexOf("=");
      if (idx <= 0) return;
      const key = part.slice(0, idx).trim();
      const val = part.slice(idx + 1).trim();
      if (key) map[key] = val;
    });
    return map;
  }
  function pddCookieLine(map) {
    return Object.keys(map || {}).filter((k) => map[k] !== void 0 && map[k] !== "").map((k) => k + "=" + map[k]).join("; ");
  }
  function pddMergeCookies(dst, src) {
    let changed = false;
    Object.keys(src || {}).forEach((key) => {
      const val = String(src[key] === void 0 ? "" : src[key]);
      if (!val) return;
      if (String(dst[key] === void 0 ? "" : dst[key]) !== val) {
        dst[key] = val;
        changed = true;
      }
    });
    return changed;
  }
  function pddNum(val, fallback) {
    const n = Number(val);
    return isFinite(n) ? n : fallback;
  }
  function pddCaptureRequest(req) {
    const url = String(req && req.url || "");
    const headers = req && req.headers || {};
    const st = pddLoad();
    const isApiHost = /^https?:\/\/api\.pinduoduo\.com\//i.test(url);
    const bucketName = isApiHost ? "apiCookies" : "cookies";
    if (!st[bucketName] || typeof st[bucketName] !== "object") st[bucketName] = {};
    let dirty = false;
    const oldToken = st.token || "";
    const cookieMap = pddParseCookie(pddHeader(headers, "cookie"));
    if (Object.keys(cookieMap).length && pddMergeCookies(st[bucketName], cookieMap)) dirty = true;
    const hdrToken = pddHeader(headers, "accesstoken").trim();
    const web = st.cookies || {};
    if (hdrToken) {
      if (hdrToken !== oldToken) {
        st.token = hdrToken;
        st.cookies = st.cookies || {};
        st.cookies.PDDAccessToken = hdrToken;
        dirty = true;
      }
    } else if (!oldToken && web.PDDAccessToken) {
      st.token = web.PDDAccessToken;
      dirty = true;
    }
    const uidMatch = url.match(/[?&]pdduid=(\d+)/);
    const uidCandidate = (uidMatch && uidMatch[1] !== "0" ? uidMatch[1] : "") || (web.pdd_user_id && web.pdd_user_id !== "0" ? web.pdd_user_id : "");
    if (uidCandidate && uidCandidate !== "0" && uidCandidate !== st.uid) {
      st.uid = uidCandidate;
      dirty = true;
    }
    if (web.pdd_user_uin && web.pdd_user_uin !== st.uin) {
      st.uin = web.pdd_user_uin;
      dirty = true;
    }
    const anti = pddHeader(headers, "anti-token").trim();
    if (anti && anti.length >= 20 && anti !== st.antiToken) {
      st.antiToken = anti;
      dirty = true;
    }
    const ua = pddHeader(headers, "user-agent").trim();
    if (ua && !isApiHost && /iPhone|iPad|Android/i.test(ua) && ua !== st.ua) {
      st.ua = ua;
      dirty = true;
    }
    const referer = pddHeader(headers, "referer").trim();
    if (referer && /xbrand_points_landing|tandy_vase/i.test(referer) && referer !== st.pageUrl) {
      st.pageUrl = referer;
      dirty = true;
    }
    const tokenChanged = !!(st.token && st.token !== oldToken);
    if (dirty) {
      pddSave(st);
      if (tokenChanged) {
        pddLog("\u767B\u5F55\u51ED\u8BC1\u5DF2" + (oldToken ? "\u66F4\u65B0" : "\u83B7\u53D6"));
        if (!oldToken) {
          pddNotify("CK \u83B7\u53D6\u6210\u529F", "\u767B\u5F55\u51ED\u8BC1\u5DF2\u81EA\u52A8\u4FDD\u5B58\uFF0C\u6BCF\u65E5\u81EA\u52A8\u6253\u5361");
        } else {
          pddNotify("CK \u5DF2\u66F4\u65B0", "\u5DF2\u6355\u83B7\u65B0\u7684\u767B\u5F55\u51ED\u8BC1");
        }
      }
    }
  }
  function pddBuildCookie(st) {
    const map = Object.assign({}, st.cookies || {});
    if (st.token) map.PDDAccessToken = st.token;
    if (st.uid) map.pdd_user_id = st.uid;
    if (st.uin) map.pdd_user_uin = st.uin;
    return pddCookieLine(map);
  }
  function pddPost(st, path, payload) {
    const url = PDD_API_BASE + path + (path.indexOf("?") >= 0 ? "&" : "?") + "pdduid=" + encodeURIComponent(st.uid || "0");
    const headers = {
      "Accept": "application/json, text/plain, */*",
      "Accept-Language": "zh-CN,zh-Hans;q=0.9",
      "Content-Type": "application/json;charset=UTF-8",
      "Origin": "https://m.pinduoduo.net",
      "Referer": st.pageUrl || PDD_PAGE_URL,
      "User-Agent": st.ua || PDD_DEFAULT_UA,
      "Cookie": pddBuildCookie(st),
      "p-mode": "1"
    };
    if (st.antiToken) headers["anti-token"] = st.antiToken;
    return fetch({
      url,
      method: "POST",
      headers,
      body: JSON.stringify(payload || {}),
      timeout: 20
    }).then((res) => {
      let json = null;
      try {
        json = JSON.parse(res && res.body || "");
      } catch (e) {
        json = null;
      }
      return { status: res && res.status, json, body: res && res.body || "" };
    });
  }
  function pddRespCode(json) {
    if (!json || typeof json !== "object") return null;
    if (json.error_code !== void 0 && json.error_code !== null) return pddNum(json.error_code, null);
    if (json.errorCode !== void 0 && json.errorCode !== null) return pddNum(json.errorCode, null);
    return null;
  }
  function pddRespMsg(json) {
    if (!json || typeof json !== "object") return "";
    return String(json.error_msg || json.errorMsg || json.message || json.toast || "");
  }
  function pddIsAuthFail(json) {
    const code = pddRespCode(json);
    return code === 40001 || code === 40003 || code === 43058;
  }
  function pddIsRisk(json) {
    const code = pddRespCode(json);
    const msg = pddRespMsg(json);
    return code === 54001 || code === 54002 || code === 54003 || code === 43042 || code === 10018 || /风控|验证|拦截|频繁|异常|anti/i.test(msg);
  }
  function pddAnalyzeIndex(json) {
    const root = json && (json.result || json.data) || {};
    const signIn = root.signIn || root.sign_in || {};
    const rawList = signIn.sevenSignItemList || signIn.seven_sign_item_list || [];
    const list = Array.isArray(rawList) ? rawList : [];
    const btn = signIn.signBtnStatus !== void 0 ? pddNum(signIn.signBtnStatus, -1) : pddNum(signIn.sign_btn_status, -1);
    let today = null;
    for (let i = 0; i < list.length; i++) {
      const it = list[i];
      if (it && (it.todayItem === true || it.today_item === true)) {
        today = it;
        break;
      }
    }
    if (!today) {
      for (let i = 0; i < list.length; i++) {
        const it = list[i];
        if (it && (pddNum(it.status, -1) === 0 || pddNum(it.status, -1) === 3)) {
          today = it;
          break;
        }
      }
    }
    const status = today ? pddNum(today.status, -1) : -1;
    const isDraw = !!(today && (today.isDraw === true || today.is_draw === true));
    let state = "unknown";
    if (isDraw) state = "draw";
    else if (today && status === 0) state = "can";
    else if (today && (status === 1 || status === 3)) state = "signed";
    else if (!today && btn === 0) state = "can";
    else if (!today && btn > 0) state = "signed";
    else if (status === 4) state = "notSign";
    const daysRaw = signIn.signInStatus !== void 0 ? signIn.signInStatus : signIn.sign_in_status;
    const days = daysRaw !== void 0 && daysRaw !== null && daysRaw !== "" && isFinite(Number(daysRaw)) ? Number(daysRaw) : null;
    const pointRaw = root.point !== void 0 ? root.point : root.userPoint;
    const point = pointRaw !== void 0 && pointRaw !== null && pointRaw !== "" && isFinite(Number(pointRaw)) ? Number(pointRaw) : null;
    return {
      state,
      status,
      btn,
      isDraw,
      days,
      point,
      hasSignModule: !!(root.signIn || root.sign_in)
    };
  }
  function pddSummary(info) {
    const parts = [];
    if (info && info.point !== null && info.point !== void 0) parts.push("\u79EF\u5206\uFF1A" + info.point);
    if (info && info.days !== null && info.days !== void 0) parts.push("\u8FDE\u7EED\u6253\u5361\uFF1A" + info.days + " \u5929");
    return parts.join("\n");
  }
  async function pddCron() {
    const st = pddLoad();
    if (!st.token && !st.uid) {
      pddNotify("\u672A\u83B7\u53D6\u5230 CK", "\u8BF7\u5148\u6253\u5F00\u62FC\u591A\u591A \u2192 \u767E\u4EBF\u8865\u8D34\u4F1A\u5458\u9875\uFF08\u6253\u5361\u9875\uFF09\u4E00\u6B21\uFF0C\u81EA\u52A8\u83B7\u53D6\u767B\u5F55\u51ED\u8BC1");
      return;
    }
    if (!st.token || !st.uid) {
      pddNotify("CK \u4E0D\u5B8C\u6574", "\u7F3A\u5C11 " + (!st.token ? "PDDAccessToken" : "pdd_user_id") + "\uFF0C\u8BF7\u6253\u5F00\u62FC\u591A\u591A\u767E\u4EBF\u8865\u8D34\u4F1A\u5458\u9875\u4E00\u6B21");
      return;
    }
    let indexRes;
    try {
      indexRes = await pddPost(st, "/brand-burberry/bybt_point/index", { access_from: "home", isPostRisk: true });
    } catch (e) {
      pddNotify("\u6253\u5361\u5931\u8D25", "\u7F51\u7EDC\u8BF7\u6C42\u5931\u8D25\uFF1A" + pddError(e));
      return;
    }
    if (pddIsAuthFail(indexRes.json)) {
      pddNotify("\u62FC\u591A\u591A CK \u5DF2\u5931\u6548", "\u8BF7\u6253\u5F00\u62FC\u591A\u591A App \u6216\u767E\u4EBF\u8865\u8D34\u4F1A\u5458\u6253\u5361\u9875\u4E00\u6B21\uFF0C\u81EA\u52A8\u6355\u83B7\u65B0\u7684 CK");
      return;
    }
    if (!indexRes.json || indexRes.json.success === false) {
      const msg = pddRespMsg(indexRes.json) || "HTTP " + indexRes.status;
      const code = pddRespCode(indexRes.json);
      pddNotify(pddIsRisk(indexRes.json) ? "\u6253\u5361\u88AB\u98CE\u63A7" : "\u6253\u5361\u5931\u8D25", (code !== null ? "\u9519\u8BEF\u7801\uFF1A" + code + "\n" : "") + msg);
      return;
    }
    const before = pddAnalyzeIndex(indexRes.json);
    if (before.state === "signed") {
      pddNotify("\u4ECA\u65E5\u5DF2\u6253\u5361", pddSummary(before) || "\u660E\u65E5\u53EF\u7EE7\u7EED\u6253\u5361");
      return;
    }
    if (before.state === "draw") {
      pddNotify("\u4ECA\u65E5\u4E3A\u6253\u5361\u62BD\u5956\u65E5", "\u5DF2\u8DF3\u8FC7\uFF0C\u4E0D\u81EA\u52A8\u62BD\u5956" + (pddSummary(before) ? "\n" + pddSummary(before) : ""));
      return;
    }
    if (before.state !== "can") {
      pddNotify("\u4ECA\u65E5\u6682\u4E0D\u53EF\u6253\u5361", (before.hasSignModule ? "\u672A\u627E\u5230\u53EF\u6253\u5361\u72B6\u6001" : "\u9875\u9762\u672A\u8FD4\u56DE\u6253\u5361\u6A21\u5757") + (pddSummary(before) ? "\n" + pddSummary(before) : ""));
      return;
    }
    let signRes;
    try {
      signRes = await pddPost(st, "/brand-burberry/bybt_point/manual_sign", { is_draw: false, isPostRisk: true });
    } catch (e) {
      pddNotify("\u6253\u5361\u5931\u8D25", "\u7B7E\u5230\u8BF7\u6C42\u5931\u8D25\uFF1A" + pddError(e));
      return;
    }
    if (pddIsAuthFail(signRes.json)) {
      pddNotify("\u62FC\u591A\u591A CK \u5DF2\u5931\u6548", "\u8BF7\u6253\u5F00\u62FC\u591A\u591A App \u6216\u767E\u4EBF\u8865\u8D34\u4F1A\u5458\u6253\u5361\u9875\u4E00\u6B21\uFF0C\u81EA\u52A8\u6355\u83B7\u65B0\u7684 CK");
      return;
    }
    if (!signRes.json || signRes.json.success === false) {
      const msg = pddRespMsg(signRes.json) || "HTTP " + signRes.status;
      const code = pddRespCode(signRes.json);
      if (/已打卡|已签到|已签|重复/.test(msg)) {
        pddNotify("\u4ECA\u65E5\u5DF2\u6253\u5361", (pddSummary(before) ? pddSummary(before) + "\n" : "") + msg);
        return;
      }
      pddNotify(pddIsRisk(signRes.json) ? "\u6253\u5361\u88AB\u98CE\u63A7" : "\u6253\u5361\u5931\u8D25", (code !== null ? "\u9519\u8BEF\u7801\uFF1A" + code + "\n" : "") + msg);
      return;
    }
    const signResult = signRes.json && (signRes.json.result || {}) || {};
    const toast = String(signResult.toast || signRes.json.toast || "").trim();
    await pddSleep(1e3);
    let after = before;
    try {
      const again = await pddPost(st, "/brand-burberry/bybt_point/index", { access_from: "home", isPostRisk: true });
      if (again.json && again.json.success !== false && !pddIsAuthFail(again.json)) after = pddAnalyzeIndex(again.json);
    } catch (e) {
      pddLog("\u590D\u67E5\u5931\u8D25\uFF1A" + pddError(e));
    }
    const lines = [];
    if (toast) lines.push(toast);
    if (after.point !== null && before.point !== null && after.point !== before.point) {
      lines.push("\u79EF\u5206\uFF1A" + before.point + " \u2192 " + after.point + "\uFF08+" + (after.point - before.point) + "\uFF09");
    } else if (after.point !== null) {
      lines.push("\u79EF\u5206\uFF1A" + after.point);
    }
    if (after.days !== null && after.days !== void 0) lines.push("\u8FDE\u7EED\u6253\u5361\uFF1A" + after.days + " \u5929");
    pddNotify("\u62FC\u591A\u591A\u6253\u5361\u6210\u529F", lines.join("\n") || "\u6253\u5361\u5B8C\u6210");
  }
  var pddIsRequest = typeof $request !== "undefined" && $request !== null;
  if (pddIsRequest) {
    try {
      pddCaptureRequest($request);
    } catch (e) {
      pddLog("\u83B7\u53D6\u767B\u5F55\u51ED\u8BC1\u5F02\u5E38\uFF1A" + pddError(e));
    }
    done();
  } else {
    pddCron().catch((e) => {
      pddLog("\u6253\u5361\u5F02\u5E38\uFF1A" + pddError(e));
      pddNotify("\u6253\u5361\u5F02\u5E38", pddError(e));
    }).then(() => {
      done();
    });
  }
})();
