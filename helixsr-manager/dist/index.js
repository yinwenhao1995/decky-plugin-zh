const manifest = {"name":"HelixSR 管理器"};
const API_VERSION = 2;
const internalAPIConnection = window.__DECKY_SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED_deckyLoaderAPIInit;
if (!internalAPIConnection) {
    throw new Error('[@decky/api]: Failed to connect to the loader as as the loader API was not initialized. This is likely a bug in Decky Loader.');
}
let api;
try {
    api = internalAPIConnection.connect(API_VERSION, manifest.name);
}
catch {
    api = internalAPIConnection.connect(1, manifest.name);
    console.warn(`[@decky/api] Requested API version ${API_VERSION} but the running loader only supports version 1. Some features may not work.`);
}
if (api._version != API_VERSION) {
    console.warn(`[@decky/api] Requested API version ${API_VERSION} but the running loader only supports version ${api._version}. Some features may not work.`);
}
const callable = api.callable;
const addEventListener = api.addEventListener;
const removeEventListener = api.removeEventListener;
const toaster = api.toaster;
const openFilePicker = api.openFilePicker;
const definePlugin = (fn) => {
    return (...args) => {
        return fn(...args);
    };
};

var DefaultContext = {
  color: undefined,
  size: undefined,
  className: undefined,
  style: undefined,
  attr: undefined
};
var IconContext = SP_REACT.createContext && /*#__PURE__*/SP_REACT.createContext(DefaultContext);

var _excluded = ["attr", "size", "title"];
function _objectWithoutProperties(e, t) { if (null == e) return {}; var o, r, i = _objectWithoutPropertiesLoose(e, t); if (Object.getOwnPropertySymbols) { var n = Object.getOwnPropertySymbols(e); for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), true).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function Tree2Element(tree) {
  return tree && tree.map((node, i) => /*#__PURE__*/SP_REACT.createElement(node.tag, _objectSpread({
    key: i
  }, node.attr), Tree2Element(node.child)));
}
function GenIcon(data) {
  return props => /*#__PURE__*/SP_REACT.createElement(IconBase, _extends({
    attr: _objectSpread({}, data.attr)
  }, props), Tree2Element(data.child));
}
function IconBase(props) {
  var elem = conf => {
    var attr = props.attr,
      size = props.size,
      title = props.title,
      svgProps = _objectWithoutProperties(props, _excluded);
    var computedSize = size || conf.size || "1em";
    var className;
    if (conf.className) className = conf.className;
    if (props.className) className = (className ? className + " " : "") + props.className;
    return /*#__PURE__*/SP_REACT.createElement("svg", _extends({
      stroke: "currentColor",
      fill: "currentColor",
      strokeWidth: "0"
    }, conf.attr, attr, svgProps, {
      className: className,
      style: _objectSpread(_objectSpread({
        color: props.color || conf.color
      }, conf.style), props.style),
      height: computedSize,
      width: computedSize,
      xmlns: "http://www.w3.org/2000/svg"
    }), title && /*#__PURE__*/SP_REACT.createElement("title", null, title), props.children);
  };
  return IconContext !== undefined ? /*#__PURE__*/SP_REACT.createElement(IconContext.Consumer, null, conf => elem(conf)) : elem(DefaultContext);
}

// THIS FILE IS AUTO GENERATED
function FaDna (props) {
  return GenIcon({"attr":{"viewBox":"0 0 448 512"},"child":[{"tag":"path","attr":{"d":"M.1 494.1c-1.1 9.5 6.3 17.8 15.9 17.8l32.3.1c8.1 0 14.9-5.9 16-13.9.7-4.9 1.8-11.1 3.4-18.1H380c1.6 6.9 2.9 13.2 3.5 18.1 1.1 8 7.9 14 16 13.9l32.3-.1c9.6 0 17.1-8.3 15.9-17.8-4.6-37.9-25.6-129-118.9-207.7-17.6 12.4-37.1 24.2-58.5 35.4 6.2 4.6 11.4 9.4 17 14.2H159.7c21.3-18.1 47-35.6 78.7-51.4C410.5 199.1 442.1 65.8 447.9 17.9 449 8.4 441.6.1 432 .1L399.6 0c-8.1 0-14.9 5.9-16 13.9-.7 4.9-1.8 11.1-3.4 18.1H67.8c-1.6-7-2.7-13.1-3.4-18.1-1.1-8-7.9-14-16-13.9L16.1.1C6.5.1-1 8.4.1 17.9 5.3 60.8 31.4 171.8 160 256 31.5 340.2 5.3 451.2.1 494.1zM224 219.6c-25.1-13.7-46.4-28.4-64.3-43.6h128.5c-17.8 15.2-39.1 30-64.2 43.6zM355.1 96c-5.8 10.4-12.8 21.1-21 32H114c-8.3-10.9-15.3-21.6-21-32h262.1zM92.9 416c5.8-10.4 12.8-21.1 21-32h219.4c8.3 10.9 15.4 21.6 21.2 32H92.9z"},"child":[]}]})(props);
}

// HLX DLSS needs HelixSR Scaler: stock OptiScaler 0.10 never counts the Deck's GPU as DLSS-capable, so it runs its own
// FSR 2.1.2 instead. HelixSR's own network for a 3.x release's OptiScaler section comes from the newest built release
// before 3.0 (2.0.0): one that puts its own network into games as the FSR drop-in.
function ownNetworkRelease(versions) {
    const v = (versions ?? []).find((x) => x.built && !x.upscaler && x.kind === "ffx");
    return v ? { tag: v.tag, version: v.version } : null;
}
const FULL_NAME = "HLX FSR 4 Full";
// HelixSR calls it "HLX FSR 4"; the panel says "Lite" so it reads clearly apart from HLX FSR 4 Full
const LITE_NAME = "HLX FSR 4 Lite";
const shown = (upscaler) => (upscaler === "HLX FSR 4" ? LITE_NAME : upscaler);
// "HelixSR 3.0.0 (HLX FSR 4 Lite)": from 3.0 games get HLX FSR 4 rather than HelixSR's own network
function helixName(version, upscaler) {
    return `HelixSR ${version ?? ""}${upscaler ? ` (${shown(upscaler)})` : ""}`.replace("  ", " ");
}
function versionAtLeast(v, major, minor) {
    const m = (v ?? "").match(/(\d+)\.(\d+)/);
    return !!m && (Number(m[1]) > major || (Number(m[1]) === major && Number(m[2]) >= minor));
}
// a newer than b by their x.y.z numbers ("v3.1.0" vs "v3.2.0"); false when either has none (e.g. "local")
function versionNewer(a, b) {
    const nums = (v) => (v ?? "").match(/\d+(\.\d+)*/)?.[0].split(".").map(Number);
    const x = nums(a), y = nums(b);
    if (!x || !y)
        return false;
    for (let i = 0; i < Math.max(x.length, y.length); i++) {
        if ((x[i] ?? 0) !== (y[i] ?? 0))
            return (x[i] ?? 0) > (y[i] ?? 0);
    }
    return false;
}
// Only 1.5.x and 1.6.x were the DLSS (NGX) route; 1.7 went back to replacing FSR 3.1. Before a release is downloaded,
// its tag is all there is to go by.
function isNgxRelease(tag, local) {
    if (local)
        return local.kind === "ngx";
    return versionAtLeast(tag, 1, 5) && !versionAtLeast(tag, 1, 7);
}
function settingsStyle(kind, version) {
    if (versionAtLeast(version, 1, 8))
        return "sharpener";
    if (kind === "ngx" || kind === "official" || versionAtLeast(version, 1, 5))
        return "none";
    return "legacy";
}
const SHARPENERS = [
    { data: "off", label: "关闭（作为 DLSS）" },
    { data: "nvidia", label: "NVIDIA（图像锐化）" },
    { data: "rcas", label: "AMD RCAS（FSR 锐化）" },
];
const INT8 = [
    { data: "auto", label: "自动（RDNA 2 及更新显卡开启，如 Steam Deck）" },
    { data: "on", label: "On" },
    { data: "off", label: "关闭（标准网络）" },
];
const SHARPNESS = ["0.1", "0.2", "0.3", "0.4", "0.5", "0.6", "0.7", "0.8", "0.9", "1.0"];
const SOURCE_LABEL = {
    steam: "",
    unifideck: "Unifideck",
    heroic: "Heroic",
    legendary: "Legendary",
    lutris: "Lutris",
    shortcut: "non-Steam",
    folder: "added folder",
};
const sourceLabel = (g) => g.source === "heroic" && g.store ? `Heroic (${g.store})` : SOURCE_LABEL[g.source];
// When the last session began: its logged start, else LastPlayed (late by however long that session lasted)
const lastSessionStart = (s) => s.last_started ?? s.last_played;
const getHelixState = callable("get_helix_state");
const checkPluginUpdate = callable("check_plugin_update");
const PLUGIN_NAME = "HelixSR 管理器"; // must equal plugin.json "name": Decky finds the installed plugin by it
const INSTALL_TYPE_UPDATE = 2;
const setAnticheatAck = callable("set_anticheat_ack");
const setDisabled = callable("set_disabled");
const setHelixDir = callable("set_helix_dir");
const listReleases = callable("list_releases");
const setActive = callable("set_active");
const downloadRelease = callable("download_release");
const getDownloadStatus = callable("get_download_status");
const deleteRelease = callable("delete_release");
const startSetup = callable("start_setup");
const cancelSetup = callable("cancel_setup");
const getSetupLog = callable("get_setup_log");
const runDiagnostics = callable("run_diagnostics");
const saveDebugReport = callable("save_debug_report");
const cleanPreview = callable("clean_preview");
const cleanAll = callable("clean");
const listGames = callable("list_games");
const getGame = callable("get_game");
const addCustomGame = callable("add_custom_game");
const removeCustomGame = callable("remove_custom_game");
const homeDir = callable("home_dir");
const getUnresolvedShortcuts = callable("get_unresolved_shortcuts");
const getStores = callable("get_stores");
const setStore = callable("set_store");
const installDirect = callable("install_direct");
const uninstallDirect = callable("uninstall_direct");
// tag: a downloaded release with HelixSR's own network (2.0.0) instead of the selected one
const installOptiscaler = callable("install_optiscaler");
const uninstallOptiscaler = callable("uninstall_optiscaler");
// HelixSR Scaler through HelixSR's own installer; path: the game's folder
const installScaler = callable("install_scaler");
const uninstallScaler = callable("uninstall_scaler");
const setOptiLogging = callable("set_opti_logging");
const setHelixOption = callable("set_helix_option");
const SHARPENING = ["off", "game", "override"];
// --- small UI helpers --------------------------------------------------------------------------------------------------
const small = { fontSize: 12, lineHeight: 1.35, color: "#b8bcbf", wordBreak: "break-word" };
const mono = {
    fontFamily: "monospace", fontSize: 10, lineHeight: 1.35, color: "#c9ced1", wordBreak: "break-all",
    whiteSpace: "pre-wrap", background: "rgba(0,0,0,0.25)", padding: 6, borderRadius: 3,
};
const STATUS = {
    running: { color: "#5ba32b", text: "HelixSR 网络运行中" },
    fallback: { color: "#e5a50a", text: "HLX FSR 4 Lite loaded, but AMD's own FSR upscaled (see the log lines)" },
    error: { color: "#d94126", text: "HelixSR 已加载，但网络未运行" },
    loaded: { color: "#e5a50a", text: "HelixSR 已加载，尚未启用超分" },
    none: { color: "#8b929a", text: "HelixSR 尚未加载" },
};
function toast(r, title = "HelixSR") {
    toaster.toast({ title, body: r.ok ? r.message ?? "完成" : r.error ?? "失败" });
}
function storage(key, fallback) {
    try {
        return localStorage.getItem(`helixsr-manager:${key}`) ?? fallback;
    }
    catch {
        return fallback;
    }
}
function store(key, value) {
    try {
        localStorage.setItem(`helixsr-manager:${key}`, value);
    }
    catch {
        /* ignore */
    }
}
function notReady(a) {
    if (!a.tag)
        return "请先选择 HelixSR 版本";
    return a.version ? `Run the setup for ${a.tag} first` : `Download ${a.tag} first`;
}
const GREEN = "#5ba32b";
const YELLOW = "#e5a50a";
const RED = "#d94126";
const GREY = "#8b929a";
const mb = (b) => (b / 1048576).toFixed(1);
// A switch whose state each viewer keeps (localStorage), e.g. "显示技术细节".
function useStoredFlag(key, fallback = false) {
    const [on, setOn] = SP_REACT.useState(storage(key, fallback ? "1" : "0") === "1");
    return [
        on,
        (v) => {
            setOn(v);
            store(key, v ? "1" : "0");
        },
    ];
}
// A panel section that folds away: the header toggles it (A button or touch), the open state is kept per viewer, and a
// short summary shows while it's closed so nothing important is hidden without a trace.
function Accordion({ id, title, summary, defaultOpen = false, children, }) {
    const [open, setOpen] = useStoredFlag(`open:${id}`, defaultOpen);
    const [focused, setFocused] = SP_REACT.useState(false);
    const toggle = () => setOpen(!open);
    return (SP_JSX.jsxs(DFL.PanelSection, { children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(DFL.Focusable, { onActivate: toggle, onClick: toggle, onGamepadFocus: () => setFocused(true), onGamepadBlur: () => setFocused(false), style: {
                        display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, cursor: "pointer",
                        padding: "6px 8px", margin: "0 -8px", borderRadius: 3,
                        background: focused ? "rgba(255,255,255,0.12)" : "transparent",
                    }, children: [SP_JSX.jsx("div", { className: DFL.staticClasses.PanelSectionTitle, style: { margin: 0, padding: 0 }, children: title }), SP_JSX.jsx("span", { style: { fontSize: 12, color: "#b8bcbf" }, children: open ? "▾" : "▸" })] }) }), !open && summary && SP_JSX.jsx(Note, { children: summary }), open && children] }));
}
// A progress bar with its text above, aligned with the other rows. (ProgressBarWithInfo is a full list item with its
// own padding; inside a PanelSectionRow it got indented twice and ran past the right edge.)
function Progress({ percent, indeterminate, text, right }) {
    return (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs("div", { style: { width: "100%", boxSizing: "border-box" }, children: [SP_JSX.jsxs("div", { style: { ...small, display: "flex", justifyContent: "space-between", gap: 8, marginBottom: 4 }, children: [SP_JSX.jsx("span", { children: text }), right && SP_JSX.jsx("span", { style: { flexShrink: 0 }, children: right })] }), SP_JSX.jsx(DFL.ProgressBar, { nProgress: percent, indeterminate: indeterminate })] }) }));
}
// Shown instead of the install button when the game's exe looks DirectX 11 only, with a way past it in case the check
// is wrong (a game that loads DirectX 12 in a way the exe check can't see).
function Dx11Note({ exe, disabled, onInstall }) {
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsx(Note, { children: SP_JSX.jsxs("span", { style: { color: YELLOW }, children: [exe ?? "The game", " looks like a DirectX 11 game. HelixSR only works in DirectX 12 games, so it isn't offered here."] }) }), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", disabled: disabled, onClick: () => DFL.showModal(SP_JSX.jsx(DFL.ConfirmModal, { strTitle: "仍要安装 HelixSR？", strDescription: "Only if you're sure this game runs on DirectX 12 (the check reads the game's .exe and can be wrong). If it's really DirectX 11, HelixSR is simply never used and you can remove it again.", strOKButtonText: "仍然安装", onOK: onInstall })), children: "仍然安装（游戏使用 DirectX 12）" }) })] }));
}
function Note({ children }) {
    return (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx("div", { style: small, children: children }) }));
}
// --- HelixSR download + setup ------------------------------------------------------------------------------------------
function FolderModal({ initial, closeModal, onSave }) {
    const [value, setValue] = SP_REACT.useState(initial);
    return (SP_JSX.jsx(DFL.ConfirmModal, { strTitle: "HelixSR 文件夹", strDescription: "Each downloaded release gets its own subfolder here (v1.4.1, ...), built by its setup. Leave empty for ~/HelixSR.", strOKButtonText: "Save", closeModal: closeModal, onOK: () => onSave(value), children: SP_JSX.jsx(DFL.TextField, { value: value, onChange: (e) => setValue(e.target.value) }) }));
}
function duration(sec) {
    const s = Math.max(0, Math.floor(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const pad = (n) => String(n).padStart(2, "0");
    return h ? `${h}:${pad(m)}:${pad(s % 60)}` : `${m}:${pad(s % 60)}`;
}
// A long text the controller can scroll through: one focusable block per chunk, so D-pad down moves through it.
function ScrollText({ lines }) {
    const chunks = [];
    for (let i = 0; i < lines.length; i += 20)
        chunks.push(lines.slice(i, i + 20));
    return (SP_JSX.jsxs("div", { style: { maxHeight: "60vh", overflowY: "auto" }, children: [chunks.length === 0 && SP_JSX.jsx("div", { style: mono, children: "(empty)" }), chunks.map((c, i) => (SP_JSX.jsx(DFL.Focusable, { onActivate: () => { }, style: { ...mono, borderRadius: 0, marginBottom: 1 }, children: c.join("\n") }, i)))] }));
}
function LogModal({ closeModal }) {
    const [log, setLog] = SP_REACT.useState(null);
    SP_REACT.useEffect(() => {
        getSetupLog().then(setLog);
    }, []);
    return (SP_JSX.jsxs(DFL.ModalRoot, { closeModal: closeModal, children: [SP_JSX.jsx("div", { className: DFL.staticClasses.Title, style: { marginBottom: 4 }, children: "安装日志" }), SP_JSX.jsx("div", { style: { ...small, marginBottom: 8 }, children: log?.path ?? "加载中…" }), log && SP_JSX.jsx(ScrollText, { lines: log.lines })] }));
}
function DiagnosticsModal({ closeModal }) {
    const [items, setItems] = SP_REACT.useState(null);
    SP_REACT.useEffect(() => {
        runDiagnostics().then(setItems);
    }, []);
    return (SP_JSX.jsxs(DFL.ModalRoot, { closeModal: closeModal, children: [SP_JSX.jsx("div", { className: DFL.staticClasses.Title, style: { marginBottom: 8 }, children: "安装诊断" }), !items ? (SP_JSX.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", ...small }, children: [SP_JSX.jsx(DFL.Spinner, { style: { width: 20, height: 20 } }), " Checking\u2026"] })) : (SP_JSX.jsx("div", { style: { maxHeight: "60vh", overflowY: "auto" }, children: items.map((d) => (SP_JSX.jsxs(DFL.Focusable, { onActivate: () => { }, style: { ...small, padding: "4px 0" }, children: [SP_JSX.jsxs("span", { style: { color: d.ok ? "#5ba32b" : "#d94126", fontWeight: 600 }, children: [d.ok ? "✓" : "✗", " ", d.name] }), SP_JSX.jsx("div", { style: { wordBreak: "break-all" }, children: d.detail })] }, d.name))) }))] }));
}
function CleanModal({ closeModal, onDone }) {
    const [preview, setPreview] = SP_REACT.useState(null);
    SP_REACT.useEffect(() => {
        cleanPreview().then(setPreview);
    }, []);
    const empty = preview !== null && preview.items.length === 0;
    return (SP_JSX.jsx(DFL.ConfirmModal, { strTitle: "移除所有已下载文件？", strDescription: empty
            ? "Nothing to remove."
            : "Deletes every downloaded HelixSR release with its built network, plus the setup's Python, shader " +
                "compiler and temporary files. Games that have HelixSR installed keep working (they have their own copy); " +
                "to use another release later, download it and run its setup again.", strOKButtonText: preview ? `Remove (${(preview.bytes / 1048576).toFixed(0)} MB)` : "移除", bOKDisabled: !preview || empty, closeModal: closeModal, onOK: async () => {
            toast(await cleanAll(), "Clean");
            onDone();
        }, children: preview && !empty && SP_JSX.jsx(ScrollText, { lines: preview.items }) }));
}
function SetupPanel({ s, refresh }) {
    // the backend's clock vs. ours, so the elapsed time ticks every second between polls
    const offset = SP_REACT.useMemo(() => s.now - Date.now() / 1000, [s.now]);
    const [, tick] = SP_REACT.useState(0);
    const cpuHistory = SP_REACT.useRef([]);
    const running = s.state === "running";
    SP_REACT.useEffect(() => {
        if (!running)
            return;
        const id = setInterval(() => tick((n) => n + 1), 1000);
        return () => clearInterval(id);
    }, [running]);
    SP_REACT.useEffect(() => {
        const h = cpuHistory.current;
        h.push({ t: s.now, cpu: s.cpu_seconds });
        while (h.length > 2 && s.now - h[0].t > 90)
            h.shift();
    }, [s.now, s.cpu_seconds]);
    const now = Date.now() / 1000 + offset;
    const elapsed = s.started ? (s.finished ?? now) - s.started : null;
    const h = cpuHistory.current;
    const span = h.length > 1 ? h[h.length - 1].t - h[0].t : 0;
    const cpuRate = span >= 20 ? (h[h.length - 1].cpu - h[0].cpu) / span : null; // CPU seconds per second
    const busy = cpuRate !== null && cpuRate > 0.05;
    const stuck = running && cpuRate !== null && !busy && (s.log_age ?? 0) > 600;
    const tools = (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: () => DFL.showModal(SP_JSX.jsx(LogModal, {})), children: "显示完整日志" }) }), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: () => DFL.showModal(SP_JSX.jsx(DiagnosticsModal, {})), children: "运行诊断" }) }), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: async () => toast(await saveDebugReport(), "调试报告"), children: "保存调试报告" }) })] }));
    if (running) {
        return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, ...small, color: "#dcdedf", fontWeight: 600 }, children: [SP_JSX.jsx(DFL.Spinner, { style: { width: 22, height: 22, flexShrink: 0 } }), SP_JSX.jsxs("span", { children: ["Setup ", s.tag ?? "", " running", s.adopted ? " (started outside this plugin version)" : ""] })] }) }), SP_JSX.jsx(Progress, { percent: s.progress, indeterminate: s.progress === 0, text: s.phase, right: elapsed !== null ? `${duration(elapsed)} elapsed` : undefined }), SP_JSX.jsxs(Note, { children: [SP_JSX.jsxs("div", { children: ["活动：", " ", cpuRate === null ? ("measuring…") : busy ? (SP_JSX.jsxs("span", { style: { color: "#5ba32b" }, children: ["working (CPU ", Math.round(cpuRate * 100), "%)"] })) : (SP_JSX.jsx("span", { style: { color: "#e5a50a" }, children: "idle (waiting, or downloading)" })), " · ", "CPU time ", duration(s.cpu_seconds)] }), s.log_age !== null && SP_JSX.jsxs("div", { children: ["最后一行日志：", duration(s.log_age), " ago"] }), s.processes.length > 0 && SP_JSX.jsxs("div", { children: ["正在运行：", s.processes.join(", ")] }), SP_JSX.jsx("div", { children: "Steps print nothing while they work, so the log can stay unchanged for minutes." })] }), stuck && (SP_JSX.jsx(Note, { children: SP_JSX.jsxs("span", { style: { color: "#d94126" }, children: ["No CPU activity and no log output for ", duration(s.log_age ?? 0), ": the setup looks stuck. Check the full log and diagnostics, then cancel and retry (or run it once from Konsole in Desktop Mode)."] }) })), s.tail.length > 0 && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx("div", { style: mono, children: s.tail.slice(-5).join("\n") }) })), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: async () => {
                            await cancelSetup();
                            refresh();
                        }, children: "取消安装" }) }), tools] }));
    }
    if (s.state === "idle")
        return null;
    const outcome = {
        succeeded: {
            color: "#5ba32b",
            text: `Setup of ${s.tag} finished${elapsed ? ` in ${duration(elapsed)}` : ""}: network built`,
        },
        failed: {
            color: "#d94126",
            text: s.rc === 0
                ? `Setup of ${s.tag} ended, but the DLL has no network`
                : `Setup of ${s.tag} failed (exit code ${s.rc})${elapsed ? ` after ${duration(elapsed)}` : ""}`,
        },
        cancelled: { color: "#e5a50a", text: `Setup of ${s.tag} was cancelled` },
        stopped: {
            color: "#e5a50a",
            text: `Setup of ${s.tag} stopped without finishing (the Deck restarted, or the process was killed). Run it again.`,
        },
    };
    const o = outcome[s.state];
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsx(Note, { children: SP_JSX.jsx("span", { style: { color: o.color, fontWeight: 600 }, children: o.text }) }), s.state !== "succeeded" && (s.errors.length > 0 || s.tail.length > 0) && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx("div", { style: mono, children: (s.errors.length > 0 ? s.errors : s.tail.slice(-5)).join("\n") }) })), s.state !== "succeeded" && tools] }));
}
function DownloadProgress({ tag }) {
    const [d, setD] = SP_REACT.useState(null);
    SP_REACT.useEffect(() => {
        const poll = () => getDownloadStatus().then(setD);
        poll();
        const id = setInterval(poll, 700);
        return () => clearInterval(id);
    }, []);
    const total = d?.total ?? 0;
    const bytes = d?.bytes ?? 0;
    const text = d?.phase === "verifying"
        ? "Checking the download (SHA256)…"
        : d?.phase === "extracting"
            ? "Unpacking…"
            : total
                ? `Downloading ${tag}: ${mb(bytes)} of ${mb(total)} MB`
                : `Downloading ${tag}${bytes ? `: ${mb(bytes)} MB` : "…"}`;
    return (SP_JSX.jsx(Progress, { percent: total && d?.phase === "downloading" ? Math.min(100, (bytes / total) * 100) : 0, indeterminate: !total || d?.phase !== "downloading", text: text }));
}
function Step({ n, done, current, children }) {
    return (SP_JSX.jsxs("div", { style: { display: "flex", gap: 6, marginTop: 3, color: done ? GREEN : current ? "#dcdedf" : GREY, fontWeight: current ? 600 : 400 }, children: [SP_JSX.jsx("span", { style: { width: 14, flexShrink: 0, textAlign: "center" }, children: done ? "✓" : n }), SP_JSX.jsx("span", { children: children })] }));
}
function HelixSection({ state, refresh }) {
    const [busy, setBusy] = SP_REACT.useState(false);
    const [releases, setReleases] = SP_REACT.useState(null);
    const [offline, setOffline] = SP_REACT.useState(false);
    const [more, setMore] = useStoredFlag("moreOptions");
    const loadReleases = SP_REACT.useCallback(async () => {
        const r = await listReleases();
        setReleases(r.releases);
        setOffline(r.offline);
    }, []);
    SP_REACT.useEffect(() => {
        loadReleases();
    }, [loadReleases]);
    const setupRunning = state?.setup.state === "running";
    SP_REACT.useEffect(() => {
        if (!setupRunning)
            return;
        const id = setInterval(refresh, 2000);
        return () => clearInterval(id);
    }, [setupRunning, refresh]);
    if (!state)
        return SP_JSX.jsx(DFL.PanelSection, { title: "HelixSR 安装", children: SP_JSX.jsx(Note, { children: "Loading\u2026" }) });
    const latest = releases?.find((r) => !r.prerelease)?.tag;
    const local = new Map(state.versions.map((v) => [v.tag, v]));
    // every release on GitHub, plus downloaded ones GitHub no longer lists (or a hand-extracted one)
    const tags = [...(releases ?? []).map((r) => r.tag), ...state.versions.map((v) => v.tag)].filter((t, i, all) => all.indexOf(t) === i);
    if (state.active && !tags.includes(state.active))
        tags.unshift(state.active);
    const label = (tag) => {
        const v = local.get(tag);
        const name = tag === "local" ? `${v?.version ?? "?"} (in ${state.base})` : tag;
        const parts = [name];
        if (tag === latest)
            parts.push("latest");
        if (releases?.find((r) => r.tag === tag)?.prerelease)
            parts.push("pre-release");
        if (isNgxRelease(tag, v))
            parts.push("通过 OptiScaler 的 DLSS");
        parts.push(v ? (v.built ? "✓ ready" : "需要构建") : "未下载");
        return parts.join(" · ");
    };
    const tag = state.active;
    const rel = releases?.find((r) => r.tag === tag);
    const setupHere = setupRunning && state.setup.tag === tag;
    const version = state.version ?? tag;
    const choose = async (t) => {
        await setActive(t);
        refresh();
    };
    const download = async () => {
        if (!tag)
            return;
        setBusy(true);
        toast(await downloadRelease(tag));
        setBusy(false);
        refresh();
    };
    const remove = () => tag &&
        DFL.showModal(SP_JSX.jsx(DFL.ConfirmModal, { strTitle: `Delete HelixSR ${tag}?`, strDescription: `Removes ${state.dir}, including its built network. Games that have this version installed keep working.`, strOKButtonText: "Delete", onOK: async () => {
                toast(await deleteRelease(tag));
                refresh();
            } }));
    const setup = () => tag &&
        DFL.showModal(SP_JSX.jsx(DFL.ConfirmModal, { strTitle: `Build HelixSR ${tag}`, strDescription: "Takes about 7-10 minutes on a Steam Deck. Keep it plugged in and awake (sleep pauses the build); you can " +
                "close this menu meanwhile, a notification tells you when it's done. NVIDIA's DLSS DLL is downloaded from " +
                "NVIDIA's GitHub (NVIDIA's license applies; checked against the checksum HelixSR names), plus a portable " +
                "Python and Microsoft's shader compiler; HelixSR's setup builds the network into the HelixSR DLL and NVIDIA's " +
                "DLL is deleted again. " +
                (local.get(tag)?.amd_download
                    ? "Then HLX FSR 4 Lite is built (what games get from this release): about 420 MB of AMD's driver package " +
                        "(AMD Software 26.10.1) are downloaded from AMD (AMD's license applies), only its FSR 4 file is read and " +
                        "checked, nothing is installed. This adds several minutes. "
                    : local.get(tag)?.upscaler
                        ? "HLX FSR 4 Lite (what games get from this release) comes built with it. "
                        : "") +
                "HelixSR's own game installer is never answered, so it changes no game. The result is for this device only, " +
                "don't share it.", strOKButtonText: "Download and build", onOK: async () => {
                const r = await startSetup(tag);
                if (!r.ok)
                    toast(r);
                refresh();
            } }));
    const step = !tag ? 0 : !state.downloaded ? 1 : !state.built ? 2 : 3;
    const summary = setupRunning
        ? `Building HelixSR ${state.setup.tag ?? ""}… ${Math.round(state.setup.progress)}%`
        : busy
            ? `Downloading HelixSR ${tag}…`
            : step === 0
                ? "未选择版本"
                : step === 1
                    ? `HelixSR ${tag}: download it next`
                    : step === 2
                        ? `HelixSR ${tag}: build it next`
                        : `HelixSR ${version} ready to install`;
    return (SP_JSX.jsxs(Accordion, { id: "install", title: "HelixSR 安装", defaultOpen: true, summary: summary, children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: releases === null && tags.length === 0 ? (SP_JSX.jsx(DFL.Field, { label: "Loading releases from GitHub\u2026" })) : (SP_JSX.jsx(DFL.DropdownItem, { label: "版本", rgOptions: tags.map((t) => ({ data: t, label: label(t) })), selectedOption: tag ?? undefined, strDefaultLabel: "选择版本", disabled: setupRunning || busy, onChange: (o) => choose(o.data) })) }), tag && (SP_JSX.jsxs(Note, { children: [SP_JSX.jsxs(Step, { n: 1, done: state.downloaded, current: step === 1, children: ["下载 HelixSR ", tag] }), SP_JSX.jsx(Step, { n: 2, done: state.built, current: step === 2, children: "Build it (setup, about 7-10 min on the Deck)" }), SP_JSX.jsx(Step, { n: 3, done: false, current: step === 3, children: "Install it into a game: pick the game below" }), step === 3 && (SP_JSX.jsxs("div", { style: { color: GREEN, marginTop: 4 }, children: ["HelixSR ", version, " is ready to install."] })), latest && versionNewer(latest, tag === "local" ? version : tag) && SP_JSX.jsxs("div", { style: { color: YELLOW, marginTop: 4 }, children: ["有更新版本：", latest] }), local.get(tag)?.replaced_upstream && (SP_JSX.jsx("div", { style: { color: YELLOW, marginTop: 4 }, children: "The author replaced this version's files on GitHub since you downloaded it. Download it again (More options) and build it again to get the current files." })), offline && SP_JSX.jsx("div", { style: { marginTop: 4 }, children: "GitHub not reachable: showing the last known versions." })] })), busy && tag && SP_JSX.jsx(DownloadProgress, { tag: tag }), step === 1 && rel && !busy && !setupRunning && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(DFL.ButtonItem, { layout: "below", onClick: download, children: ["下载 HelixSR ", tag] }) })), step === 2 && state.setup_script && !setupRunning && !busy && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(DFL.ButtonItem, { layout: "below", onClick: setup, children: ["构建 HelixSR ", tag] }) })), step === 3 && tag && local.get(tag)?.scaler && !local.get(tag)?.dlss_built && state.setup_script && !setupRunning && !busy && (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsx(Note, { children: "HelixSR Scaler (for games without OptiScaler) also needs this release's DLSS network." }), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(DFL.ButtonItem, { layout: "below", onClick: setup, children: ["构建 HelixSR ", tag, "'s DLSS network (for HelixSR Scaler)"] }) })] })), SP_JSX.jsx(SetupPanel, { s: state.setup, refresh: refresh }), SP_JSX.jsx(Note, { children: "Updating later: pick the newer version here, download and build it, then press \"Switch to \u2026\" in each game. It replaces the old version, no cleanup needed." }), !setupRunning && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: "更多选项", checked: more, onChange: setMore }) })), more && !setupRunning && (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsxs(Note, { children: [tag && local.get(tag)?.verified && SP_JSX.jsx("div", { children: "Download verified against GitHub's checksum (SHA256)." }), rel?.published_at && SP_JSX.jsxs("div", { children: ["发布于 ", new Date(rel.published_at).toLocaleDateString()] }), tag && versionAtLeast(local.get(tag)?.version ?? tag, 1, 7) && (SP_JSX.jsx("div", { children: "Since 1.7, HelixSR replaces FSR 3.1: through OptiScaler (select DLSS in the game) or in place of a game's own FSR 3.1 (select AMD FSR). The plugin only builds HelixSR and uses the OptiScaler you already have; HelixSR's own setup in Desktop Mode would also install its own OptiScaler." })), tag && isNgxRelease(tag, local.get(tag)) && (SP_JSX.jsx("div", { children: "1.5 and 1.6 run as DLSS, only through OptiScaler (0.9.4), and need a Steam launch option the plugin can set per game. These versions were withdrawn by the author." })), SP_JSX.jsxs("div", { children: ["Stored in ", state.base] })] }), tag && rel && state.downloaded && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(DFL.ButtonItem, { layout: "below", disabled: busy, onClick: download, children: ["Download ", tag, " again"] }) })), state.setup_script && state.built && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(DFL.ButtonItem, { layout: "below", disabled: busy, onClick: setup, children: ["Build ", tag, " again"] }) })), state.downloaded && tag !== "local" && !setupHere && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(DFL.ButtonItem, { layout: "below", disabled: busy, onClick: remove, children: ["Delete ", tag, " from the Deck"] }) })), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: loadReleases, children: "在 GitHub 检查新版本" }) }), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", description: "Optional. Frees space on the Deck; games with HelixSR keep working.", onClick: () => DFL.showModal(SP_JSX.jsx(CleanModal, { onDone: refresh })), children: "清理下载文件" }) }), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: () => DFL.showModal(SP_JSX.jsx(LogModal, {})), children: "显示安装日志" }) }), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: () => DFL.showModal(SP_JSX.jsx(DiagnosticsModal, {})), children: "运行诊断" }) }), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: async () => toast(await saveDebugReport(), "调试报告"), children: "保存调试报告" }) }), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: () => DFL.showModal(SP_JSX.jsx(FolderModal, { initial: state.base, onSave: async (v) => {
                                    await setHelixDir(v);
                                    refresh();
                                } })), children: "更改 HelixSR 文件夹" }) })] }))] }));
}
// --- per-install pieces ------------------------------------------------------------------------------------------------
function sessionNote(check, session) {
    if (!session)
        return null;
    const date = (t) => new Date(t * 1000).toLocaleString();
    if (session.running) {
        if (!session.started)
            return null;
        return check.mtime && check.mtime >= session.started
            ? { color: "#5ba32b", text: "日志来自当前游戏会话。" }
            : { color: "#e5a50a", text: "Nothing logged in the current session yet: HelixSR hasn't been asked to upscale (select it in the game / OptiScaler)." };
    }
    const since = lastSessionStart(session);
    if (!since)
        return null;
    if (!check.mtime)
        return { color: "#8b929a", text: `HelixSR wasn't loaded in the last session (${date(since)}).` };
    return check.mtime >= since - 60
        ? { color: "#8b929a", text: `The log is from the last game session (${date(since)}).` }
        : { color: "#e5a50a", text: `The log is older than the last game session (${date(since)}): HelixSR wasn't used then.` };
}
function CheckBlock({ check, ini, session, details }) {
    const s = STATUS[check.status];
    const u = check.last_upscale;
    const fresh = sessionNote(check, session);
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [!ini.model_e_enabled && (SP_JSX.jsx(Note, { children: SP_JSX.jsx("span", { style: { color: "#e5a50a", fontWeight: 600 }, children: "Test mode: the DLSS network is switched off. After a game restart the picture should be HelixSR's simple, blurry placeholder upscale. If it looks unchanged, HelixSR isn't the active upscaler. Switch it back on when you're done." }) })), details && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs("div", { style: small, children: [SP_JSX.jsxs("span", { style: { color: s.color, fontWeight: 600 }, children: ["\u25CF ", s.text] }), check.mtime && SP_JSX.jsxs("div", { children: [check.log ?? "helixsr.log", " written ", new Date(check.mtime * 1000).toLocaleString()] }), fresh && SP_JSX.jsx("div", { style: { color: fresh.color }, children: fresh.text }), u && (SP_JSX.jsxs("div", { children: [u.per_frame ? `Last frame logged: ${u.render} → ${u.output} (${u.mode}, ${u.ratio}x)` : `Created for up to ${u.render} → ${u.output} (no frame logged yet)`, u.network && SP_JSX.jsxs("div", { children: ["网络：", u.network] })] }))] }) })), details && check.highlights.length > 0 && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx("div", { style: mono, children: check.highlights.join("\n") }) }))] }));
}
function IniControls({ folder, ini, style, details, int8 = false, onChange, }) {
    const settingsFile = style === "legacy";
    const save = async (option, value) => {
        toast(await setHelixOption(folder, option, value));
        onChange();
    };
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [(details || !ini.model_e_enabled) && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: "DLSS 网络（模型 E）", description: !settingsFile
                        ? "Experimental for 1.5+: this release documents no settings but its DLL still contains this helixsr.ini switch. Turn off and restart the game; if the picture turns blurry, HelixSR is upscaling. If nothing changes, the switch may simply not apply."
                        : "Turn off to prove HelixSR is upscaling: it then falls back to a simple, blurry upscale. Takes effect after restarting the game; for live comparisons switch upscalers in OptiScaler's menu.", checked: ini.model_e_enabled, onChange: (on) => save("model_e", on ? "true" : "false") }) })), int8 && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.DropdownItem, { label: "Int8 网络（加速）", description: "About 15% faster on RDNA 2 and newer, with output that differs only invisibly. Auto picks it by GPU. Turn it off if something looks wrong. Restart the game after changing it.", rgOptions: INT8, selectedOption: INT8.some((o) => o.data === ini.int8) ? ini.int8 : "auto", onChange: (o) => save("int8", o.data) }) })), style === "sharpener" && (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.DropdownItem, { label: "锐化", description: ini.sharpener_default === "off"
                                ? "Off by default, as DLSS. Restart the game after changing it."
                                : `HelixSR's default: light NVIDIA sharpening (${ini.sharpness_default}). Off = no sharpening, as DLSS. Restart the game after changing it.`, rgOptions: SHARPENERS, selectedOption: SHARPENERS.some((o) => o.data === ini.sharpener) ? ini.sharpener : ini.sharpener_default, onChange: (o) => save("sharpener", o.data) }) }), ini.sharpener !== "off" && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.DropdownItem, { label: "锐度", description: ini.sharpness_default === "0.1" ? "0.1 is HelixSR's default, 0.5 NVIDIA's." : "0.5 is NVIDIA's default.", rgOptions: SHARPNESS.map((v) => ({ data: v, label: v })), selectedOption: SHARPNESS.find((v) => Number(v) === Number(ini.sharpness)) ?? ini.sharpness_default, onChange: (o) => save("sharpness", o.data) }) }))] })), settingsFile && (SP_JSX.jsxs(SP_JSX.Fragment, { children: [ini.network_resolutions.length > 0 && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.DropdownItem, { label: "网络分辨率", description: ini.network_resolutions.some((v) => v.startsWith("QSSM"))
                                ? "QSSM: sharper, slower. PRSM: faster, softer."
                                : ini.network_resolutions.includes("fast")
                                    ? "fast: faster, a little softer (also in Performance mode). full: always the full output size."
                                    : undefined, rgOptions: ini.network_resolutions.map((v) => ({ data: v, label: v })), selectedOption: ini.network_resolution, onChange: (o) => save("network_resolution", o.data) }) })), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.DropdownItem, { label: "锐化", rgOptions: SHARPENING.map((v) => ({ data: v, label: v })), selectedOption: ini.sharpening, onChange: (o) => save("sharpening", o.data) }) })] }))] }));
}
function DirectSection({ items, active, guard, session, details, reload, }) {
    const [busy, setBusy] = SP_REACT.useState(null);
    if (items.length === 0)
        return null;
    const run = async (path, fn) => {
        setBusy(path);
        toast(await fn());
        setBusy(null);
        reload();
    };
    const summary = items
        .map((t) => t.state === "helixsr" || t.state === "helixsr_no_backup"
        ? `${helixName(t.helix_version, t.upscaler)} installed`
        : t.dx11 && t.state === "original"
            ? "不支持（DirectX 11 游戏）"
            : t.state === "disabled"
                ? "HelixSR 已禁用"
                : t.state === "conflict"
                    ? "Needs attention (game updated?)"
                    : "HelixSR 未安装")
        .filter((v, i, all) => all.indexOf(v) === i)
        .join(" · ");
    return (SP_JSX.jsx(Accordion, { id: "direct", title: "In place of the game's FSR 3.1", defaultOpen: true, summary: summary, children: items.map((t) => {
            const installed = t.state === "helixsr";
            const differs = installed && !!active.version && t.helix_version !== active.version;
            return (SP_JSX.jsxs("div", { children: [SP_JSX.jsxs(Note, { children: [SP_JSX.jsx("div", { style: { fontWeight: 600 }, children: t.rel }), SP_JSX.jsxs("div", { children: [t.state === "original" && "The game's own FSR 3.1. Installing HelixSR here means: select AMD FSR in the game.", installed && `${helixName(t.helix_version, t.upscaler)} installed`, t.state === "helixsr_no_backup" && "HelixSR without a backup of the game's file", t.state === "conflict" && "A backup exists but this file is not HelixSR (game updated?)", t.state === "disabled" && `${helixName(t.helix_version, t.upscaler)} disabled: the game's own FSR is active`] }), t.near_optiscaler && !installed && (SP_JSX.jsx("div", { style: { color: "#e5a50a" }, children: "This DLL sits next to OptiScaler and is probably OptiScaler's own FSR DLL. Use the OptiScaler section below instead." }))] }), t.state === "original" && active.kind === "ngx" && (SP_JSX.jsxs(Note, { children: ["HelixSR ", active.version, " only works through OptiScaler (as DLSS). Pick a 1.4 release to replace this DLL directly."] })), t.state === "original" && t.dx11 && active.kind !== "ngx" && (SP_JSX.jsx(Dx11Note, { exe: t.dx11_exe, disabled: !active.ready || busy !== null || !!guard.install, onInstall: () => run(t.path, () => installDirect(t.path, true)) })), t.state === "original" && active.kind !== "ngx" && !t.dx11 && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", disabled: !active.ready || busy !== null || !!guard.install, onClick: () => run(t.path, () => installDirect(t.path)), children: active.ready ? `Install HelixSR ${active.version} here` : notReady(active) }) })), differs && active.ready && active.kind !== "ngx" && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(DFL.ButtonItem, { layout: "below", disabled: busy !== null || !!guard.install, onClick: () => run(t.path, () => installDirect(t.path)), children: ["切换到 HelixSR ", active.version] }) })), t.state === "disabled" && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", disabled: busy !== null || !!guard.install, onClick: () => run(t.path, () => setDisabled(t.path, false)), children: "重新启用 HelixSR" }) })), installed && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", disabled: busy !== null || !!guard.remove, onClick: () => run(t.path, () => setDisabled(t.path, true)), children: "Disable (keep HelixSR, use the game's FSR)" }) })), (installed || t.state === "conflict" || t.state === "disabled") && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", disabled: busy !== null || !!guard.remove, onClick: () => run(t.path, () => uninstallDirect(t.path)), children: t.state === "disabled" ? "移除 HelixSR" : "Restore the game's FSR" }) })), installed && (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsx(CheckBlock, { check: t.check, ini: t.ini, session: session, details: details }), !t.upscaler && (SP_JSX.jsx(IniControls, { folder: t.path.replace(/\/[^/]+$/, ""), ini: t.ini, style: settingsStyle("ffx", t.helix_version), details: details, int8: versionAtLeast(t.helix_version, 1, 9) && t.ini.int8_supported, onChange: reload }))] }))] }, t.path));
        }) }));
}
// --- Steam launch options (HelixSR 1.5+ needs the GPU to look like an NVIDIA one) --------------------------------------
// DXVK_NVAPI_ALLOW_OTHER_DRIVERS: dxvk-nvapi only initializes on an AMD GPU with it; OptiScaler 0.10 needs that to
// count the GPU as DLSS-capable (otherwise its DLSS backend silently falls back to FSR 2.1.2)
const NGX_LAUNCH_VARS = "PROTON_FORCE_NVAPI=1 DXVK_NVAPI_GPU_ARCH=AD100 DXVK_NVAPI_ALLOW_OTHER_DRIVERS=1";
function readLaunchOptions(appId) {
    return new Promise((resolve) => {
        let done = false;
        let reg = null;
        const finish = (value) => {
            if (done)
                return;
            done = true;
            setTimeout(() => reg?.unregister(), 0); // the callback can fire before RegisterForAppDetails returns
            resolve(value);
        };
        try {
            reg = SteamClient.Apps.RegisterForAppDetails(appId, (d) => finish(d?.strLaunchOptions ?? ""));
        }
        catch {
            finish(null);
        }
        setTimeout(() => finish(null), 3000);
    });
}
// all three, so an option set by an older version of the plugin (without ALLOW_OTHER_DRIVERS) is offered again
const hasNgxVars = (o) => /\bPROTON_FORCE_NVAPI=1\b/.test(o) && /\bDXVK_NVAPI_GPU_ARCH=\S+/.test(o) && /\bDXVK_NVAPI_ALLOW_OTHER_DRIVERS=1\b/.test(o);
const stripNgxVars = (o) => o
    .replace(/\bPROTON_FORCE_NVAPI=\S*\s*/g, "")
    .replace(/\bDXVK_NVAPI_GPU_ARCH=\S*\s*/g, "")
    .replace(/\bDXVK_NVAPI_ALLOW_OTHER_DRIVERS=\S*\s*/g, "")
    .trim();
// The variables go first; whatever was there (e.g. Decky Framegen's "~/fgmod/fgmod %command%") stays after them.
function withNgxVars(o) {
    const rest = stripNgxVars(o);
    if (!rest)
        return `${NGX_LAUNCH_VARS} %command%`;
    return `${NGX_LAUNCH_VARS} ${rest.includes("%command%") ? rest : `%command% ${rest}`}`;
}
function withoutNgxVars(o) {
    const rest = stripNgxVars(o);
    if (rest === "%command%")
        return "";
    // "%command% -dx12" means the same to Steam as "-dx12", the form a game with only arguments had before
    return rest.startsWith("%command% ") && !rest.slice(10).includes("%command%") ? rest.slice(10) : rest;
}
function LaunchOptionControl({ appid, needed }) {
    const id = Number(appid);
    const [opts, setOpts] = SP_REACT.useState(undefined);
    const load = SP_REACT.useCallback(() => {
        readLaunchOptions(id).then(setOpts);
    }, [id]);
    SP_REACT.useEffect(() => {
        load();
    }, [load]);
    const apply = (value) => {
        try {
            SteamClient.Apps.SetAppLaunchOptions(id, value);
            toaster.toast({ title: "启动选项", body: value ? `Set to: ${value}` : "已清理" });
        }
        catch (e) {
            toaster.toast({ title: "启动选项", body: `Couldn't set them: ${e}` });
        }
        setTimeout(load, 500);
    };
    if (opts === undefined)
        return needed ? SP_JSX.jsx(Note, { children: "Reading the game's launch options\u2026" }) : null;
    if (opts === null) {
        return needed ? (SP_JSX.jsxs(Note, { children: [SP_JSX.jsx("span", { style: { color: "#e5a50a" }, children: "Couldn't read this game's launch options. Add them in Steam (game \u2192 Properties \u2192 Launch Options):" }), SP_JSX.jsxs("div", { style: mono, children: [NGX_LAUNCH_VARS, " %command%"] })] })) : null;
    }
    const has = hasNgxVars(opts);
    if (!needed && !has)
        return null;
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsxs(Note, { children: [needed ? (has ? (SP_JSX.jsx("span", { style: { color: "#5ba32b", fontWeight: 600 }, children: "\u2713 Launch option set (GPU shows up as NVIDIA for DLSS)" })) : (SP_JSX.jsx("span", { style: { color: "#e5a50a", fontWeight: 600 }, children: "Launch option missing: without it OptiScaler doesn't offer DLSS, so HelixSR never runs." }))) : (SP_JSX.jsx("span", { style: { color: "#e5a50a" }, children: "The launch option for HelixSR 1.5+ is still set. It isn't needed without HelixSR 1.5+." })), SP_JSX.jsx("div", { style: mono, children: opts || "(no launch options)" })] }), needed && !has && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: () => apply(withNgxVars(opts)), children: "添加启动选项" }) })), (!needed || has) && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: () => apply(withoutNgxVars(opts)), children: "移除 HelixSR 启动选项" }) }))] }));
}
// --- HelixSR Scaler (3.0+): HelixSR's own OptiScaler package, installed by HelixSR's own installer (its bridge) ----------
// A Steam launch option HelixSR Scaler needs (e.g. WINEDLLOVERRIDES="winmm=n,b"), in front of the game's other options
const withVar = (o, v) => {
    const rest = o.split(v).join("").replace(/\s+/g, " ").trim();
    if (!rest)
        return `${v} %command%`;
    return `${v} ${rest.includes("%command%") ? rest : `%command% ${rest}`}`;
};
const withoutVar = (o, v) => {
    const rest = o.split(v).join("").replace(/\s+/g, " ").trim();
    if (rest === "%command%")
        return "";
    return rest.startsWith("%command% ") && !rest.slice(10).includes("%command%") ? rest.slice(10) : rest;
};
function ScalerLaunchControl({ appid, option }) {
    const id = Number(appid);
    const [opts, setOpts] = SP_REACT.useState(undefined);
    const load = SP_REACT.useCallback(() => {
        readLaunchOptions(id).then(setOpts);
    }, [id]);
    SP_REACT.useEffect(() => {
        load();
    }, [load]);
    const apply = (value) => {
        try {
            SteamClient.Apps.SetAppLaunchOptions(id, value);
            toaster.toast({ title: "启动选项", body: value ? `Set to: ${value}` : "已清理" });
        }
        catch (e) {
            toaster.toast({ title: "启动选项", body: `Couldn't set them: ${e}` });
        }
        setTimeout(load, 500);
    };
    if (opts === undefined)
        return SP_JSX.jsx(Note, { children: "Reading the game's launch options\u2026" });
    if (opts === null || !id) {
        return (SP_JSX.jsxs(Note, { children: [SP_JSX.jsx("span", { style: { color: YELLOW }, children: "HelixSR Scaler needs this in the game's Steam launch options (game \u2192 Properties \u2192 Launch Options):" }), SP_JSX.jsxs("div", { style: mono, children: [option, " %command%"] })] }));
    }
    const has = opts.includes(option);
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsxs(Note, { children: [has ? (SP_JSX.jsx("span", { style: { color: GREEN, fontWeight: 600 }, children: "\u2713 Launch option set (Proton loads HelixSR Scaler)" })) : (SP_JSX.jsx("span", { style: { color: YELLOW, fontWeight: 600 }, children: "Launch option missing: the game has its own dxgi.dll, so HelixSR Scaler went in under another name, which Proton only loads with this option." })), SP_JSX.jsx("div", { style: mono, children: opts || "(no launch options)" })] }), !has && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: () => apply(withVar(opts, option)), children: "添加启动选项" }) }))] }));
}
// Install for a game without OptiScaler: HelixSR's own installer puts HelixSR Scaler next to the game's .exe
function ScalerInstall({ game, active, guard, reload }) {
    const [busy, setBusy] = SP_REACT.useState(false);
    const ready = active.dlss_built;
    return (SP_JSX.jsxs(Accordion, { id: "scaler", title: "HelixSR 缩放器", defaultOpen: true, summary: `Not installed${ready ? "" : " (needs the DLSS network built)"}`, children: [SP_JSX.jsxs(Note, { children: ["HelixSR Scaler is HelixSR's own OptiScaler. It goes next to the game's .exe, so this game doesn't need OptiScaler from elsewhere. In the game select DLSS (or FSR / XeSS if there's no DLSS); in its menu (Insert key) you can switch between HLX DLSS, HLX FSR 4 Lite, HLX FSR 4 Full and AMD's FSR. Installed by HelixSR's own installer, the same way as HelixSR Desktop; Remove puts the game's files back.", game.inputs.length === 0 && game.direct.length === 0
                        ? " No DLSS, XeSS or FSR file was found in this game: it only works if the game offers one of them in its graphics settings and runs on DirectX 12."
                        : ""] }), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", disabled: !ready || busy || !!guard.install, onClick: async () => {
                        setBusy(true);
                        toast(await installScaler(game.path), "HelixSR 缩放器");
                        setBusy(false);
                        reload();
                    }, children: busy
                        ? "Installing… (takes a moment)"
                        : ready
                            ? `Install HelixSR Scaler with HelixSR ${active.version}`
                            : `Needs HelixSR ${active.version ?? ""}'s DLSS network: build it in HelixSR Installation` }) })] }));
}
// An installed HelixSR Scaler (by this plugin or HelixSR Desktop): update to the selected release, remove, launch option
function ScalerControls({ o, gamePath, appid, active, guard, reload, }) {
    const [busy, setBusy] = SP_REACT.useState(false);
    const run = async (fn) => {
        setBusy(true);
        toast(await fn(), "HelixSR 缩放器");
        setBusy(false);
        reload();
    };
    const differs = active.scaler && active.dlss_built && !!active.version && o.helix_version !== active.version;
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsx(Note, { children: "HelixSR's settings and the upscaler (HLX DLSS, HLX FSR 4 Lite, HLX FSR 4 Full, AMD's FSR) are in its in-game menu (Insert key) or OptiScaler.ini, section [HelixSR]. In the game, select DLSS." }), o.scaler_launch && appid && SP_JSX.jsx(ScalerLaunchControl, { appid: appid, option: o.scaler_launch }), differs && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(DFL.ButtonItem, { layout: "below", disabled: busy || !!guard.install, onClick: () => run(() => installScaler(gamePath)), children: ["切换到 HelixSR ", active.version, " (HelixSR Scaler)"] }) })), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", disabled: busy || !!guard.remove, onClick: () => run(async () => {
                        const r = await uninstallScaler(gamePath);
                        // its launch option goes with it (the game's other options stay)
                        const opts = r.ok && o.scaler_launch && appid ? await readLaunchOptions(Number(appid)) : null;
                        if (opts && o.scaler_launch && opts.includes(o.scaler_launch)) {
                            try {
                                SteamClient.Apps.SetAppLaunchOptions(Number(appid), withoutVar(opts, o.scaler_launch));
                            }
                            catch {
                                return { ...r, message: `${r.message} Take ${o.scaler_launch} out of the game's launch options.` };
                            }
                        }
                        return r;
                    }), children: busy ? "Working…" : "移除 HelixSR 缩放器" }) })] }));
}
function OptiItem({ o, gamePath, active, appid, guard, session, details, reload, }) {
    const [busy, setBusy] = SP_REACT.useState(false);
    const [keepFsr4, setKeepFsr4] = SP_REACT.useState(true);
    const run = async (fn) => {
        setBusy(true);
        toast(await fn(), "OptiScaler");
        setBusy(false);
        reload();
    };
    const ngxActive = active.kind === "ngx";
    const installed = o.installed_kind;
    // 3.0+ releases: HLX FSR 4 (OptiScaler's FSR) or HLX DLSS (OptiScaler's DLSS, the "ngx" kind of install)
    const hlxRelease = !!active.upscaler;
    const hlxDlss = hlxRelease && installed === "ngx"; // an HLX DLSS install from before it was taken out of the panel
    const fullInstalled = installed === "ffx" && o.upscaler === FULL_NAME;
    const keepFull = fullInstalled && active.full; // "Switch to" a newer release keeps Full where the release has it
    const own = hlxRelease ? active.own_net : null;
    // HelixSR's own network installed next to the selected 3.x release on purpose: not an older leftover to switch from
    const ownInstalled = !!own && installed === "ffx" && !o.upscaler && o.helix_version === own.version;
    const scaler = installed === "scaler"; // HelixSR Scaler (this plugin or HelixSR Desktop): managed by HelixSR's installer
    const official = installed === "official" || scaler;
    const differs = installed !== null && !!active.version && o.helix_version !== active.version && !ownInstalled;
    const sizeMb = o.current_sr_dll ? (o.current_sr_dll.size / 1048576).toFixed(1) : null;
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsxs(Note, { children: [SP_JSX.jsx("div", { style: { fontWeight: 600 }, children: o.rel === "." ? "Game folder" : o.rel }), SP_JSX.jsx("div", { children: scaler
                            ? `HelixSR ${o.helix_version ?? ""} installed with HelixSR Scaler${o.scaler_version ? ` ${o.scaler_version}` : ""}: HelixSR's own OptiScaler`
                            : official
                                ? o.official_route === "dlss"
                                    ? `HelixSR ${o.helix_version ?? ""} installed by HelixSR's own setup as the game's DLSS (experimental route, without OptiScaler)`
                                    : `HelixSR ${o.helix_version ?? ""} installed by HelixSR's own setup, together with its own OptiScaler`
                                : o.disabled
                                    ? `${helixName(o.helix_version, o.upscaler)} disabled: OptiScaler uses its previous upscaler`
                                    : o.configured
                                        ? installed === "ngx"
                                            ? `Uses ${helixName(o.helix_version, o.upscaler)} as DLSS`
                                            : o.upscaler
                                                ? `Uses ${helixName(o.helix_version, o.upscaler)} as its FSR upscaler${o.kept_fsr4 && !fullInstalled ? " (AMD's FSR selectable after it)" : ""}`
                                                : `Uses HelixSR ${o.helix_version ?? ""}${ownInstalled ? "'s DLSS network" : ""}${o.kept_fsr4 ? " (FSR 4 selectable next to it)" : ""}`
                                        : installed
                                            ? "HelixSR folder present, but OptiScaler.ini no longer points to it (OptiScaler reinstalled?)"
                                            : "OptiScaler found. Installing HelixSR here means: select DLSS in the game, which gives HelixSR the best input. XeSS or FSR also work if DLSS isn't offered, but can shimmer more." }), details && !o.configured && !installed && (SP_JSX.jsx("div", { children: ngxActive
                            ? `Dx12Upscaler=${o.dx12_upscaler}, NvngxPath=${o.nvngx_path}`
                            : `Dx12Upscaler=${o.dx12_upscaler}, FfxDx12SRPath=${o.ffx_sr_path}` })), details && !o.configured && o.current_sr_dll && (SP_JSX.jsxs("div", { children: ["当前 FSR 超分 DLL：", o.current_sr_dll.path.split("/").slice(-2).join("/"), " (", sizeMb, " MB)"] })), ngxActive && !o.configured && (SP_JSX.jsxs("div", { children: ["HelixSR ", active.version, " runs as DLSS through OptiScaler (0.9.4 needed). Your FSR setup stays selectable in OptiScaler's menu."] }))] }), !ngxActive && !active.upscaler && !o.configured && o.current_sr_dll && !(o.dx11 && !installed) && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: "允许选择当前 FSR", description: "Your FSR 4 DLL stays in OptiScaler's FFX Upscaler list after HelixSR, for comparing.", checked: keepFsr4, onChange: setKeepFsr4 }) })), o.disabled ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", disabled: busy || !!guard.install, onClick: () => run(() => setDisabled(o.dir, false)), children: "重新启用 HelixSR" }) })) : scaler ? (SP_JSX.jsx(ScalerControls, { o: o, gamePath: gamePath, appid: appid, active: active, guard: guard, reload: reload })) : official ? (SP_JSX.jsx(Note, { children: "The plugin leaves this install to HelixSR's setup. To update or remove it, run helixsr-setup.sh from HelixSR's folder in Desktop Mode (answer r for this game to remove). The check below still works." })) : o.dx11 && !installed ? (SP_JSX.jsx(Dx11Note, { exe: o.dx11_exe, disabled: !active.ready || busy || !!guard.install, onInstall: () => run(() => installOptiscaler(o.dir, !!o.current_sr_dll, true)) })) : !o.configured && hlxRelease && !installed ? (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsxs(Note, { children: ["HelixSR ", active.version, " brings HLX FSR 4 Lite: AMD's FSR 4 network on HelixSR's pipeline", active.full ? ", and HLX FSR 4 Full: AMD's full FSR 4 network, sharper and slower (experimental on the Deck)" : "", ". HelixSR's own DLSS network comes from HelixSR ", own?.version ?? "2.0.0", own
                                ? "; either can replace the other here."
                                : `: pick it under Version, download and build it, then pick ${active.version} again to offer it here too.`, " ", "Either way, select DLSS in the game."] }), own && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(DFL.ButtonItem, { layout: "below", disabled: busy || !!guard.install, onClick: () => run(() => installOptiscaler(o.dir, true, false, false, own.tag)), children: ["安装 HelixSR ", own.version, " (DLSS network) via OptiScaler"] }) })), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", disabled: !active.ready || busy || !!guard.install, onClick: () => run(() => installOptiscaler(o.dir, true)), children: active.ready ? `Install ${LITE_NAME} ${active.version} via OptiScaler` : notReady(active) }) }), active.ready && active.full && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(DFL.ButtonItem, { layout: "below", disabled: busy || !!guard.install, onClick: () => run(() => installOptiscaler(o.dir, true, false, false, null, true)), children: ["Install HLX FSR 4 Full ", active.version, " via OptiScaler (experimental)"] }) }))] })) : !o.configured ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", disabled: !active.ready || busy || !!guard.install, onClick: () => run(() => installOptiscaler(o.dir, keepFsr4 && !!o.current_sr_dll, false, hlxDlss)), children: active.ready
                        ? installed
                            ? `Point OptiScaler at HelixSR ${active.version} again`
                            : `Install HelixSR ${active.version} via OptiScaler${ngxActive ? " (as DLSS)" : ""}`
                        : notReady(active) }) })) : (active.ready && (SP_JSX.jsxs(SP_JSX.Fragment, { children: [differs && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(DFL.ButtonItem, { layout: "below", disabled: busy || !!guard.install, onClick: () => run(() => installOptiscaler(o.dir, o.kept_fsr4, false, hlxDlss, null, keepFull)), children: ["Switch to", " ", hlxRelease
                                    ? helixName(active.version, hlxDlss ? "HLX DLSS" : keepFull ? FULL_NAME : LITE_NAME)
                                    : `HelixSR ${active.version}`, ngxActive && installed === "ffx" ? " (as DLSS)" : ""] }) })), hlxRelease && !official && !o.disabled && (hlxDlss || ownInstalled || (fullInstalled && !differs)) && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(DFL.ButtonItem, { layout: "below", disabled: busy || !!guard.install, onClick: () => run(() => installOptiscaler(o.dir, true)), children: ["Use ", LITE_NAME, " ", active.version, " instead"] }) })), hlxRelease && active.full && !official && !o.disabled && !fullInstalled && (ownInstalled || (!!o.upscaler && !differs)) && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(DFL.ButtonItem, { layout: "below", disabled: busy || !!guard.install, onClick: () => run(() => installOptiscaler(o.dir, true, false, false, null, true)), children: ["Use HLX FSR 4 Full ", active.version, " instead (experimental)"] }) })), own && !official && !o.disabled && !!o.upscaler && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(DFL.ButtonItem, { layout: "below", disabled: busy || !!guard.install, onClick: () => run(() => installOptiscaler(o.dir, true, false, false, own.tag)), children: ["使用 HelixSR ", own.version, " (DLSS network) instead"] }) }))] }))), o.configured && !official && !o.disabled && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", disabled: busy || !!guard.remove, onClick: () => run(() => setDisabled(o.dir, true)), children: "Disable (keep HelixSR, use the previous upscaler)" }) })), installed && !official && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", disabled: busy || !!guard.remove, onClick: () => run(() => uninstallOptiscaler(o.dir)), children: "将 OptiScaler 还原为之前的超分器" }) })), SP_JSX.jsx(LaunchOptionControl, { appid: appid, needed: installed === "ngx" }), o.hints.some((h) => details || h.level === "warn") && (SP_JSX.jsx(Note, { children: o.hints.filter((h) => details || h.level === "warn").map((h) => (SP_JSX.jsxs("div", { style: { color: h.level === "warn" ? "#e5a50a" : undefined, marginTop: 2 }, children: [h.level === "warn" ? "⚠ " : "ⓘ ", h.text] }, h.text))) })), o.configured && (SP_JSX.jsxs(SP_JSX.Fragment, { children: [installed === "ngx" && o.opti_log.not_nvidia && (SP_JSX.jsx(Note, { children: SP_JSX.jsx("span", { style: { color: "#d94126" }, children: "OptiScaler.log says \"Not running on Nvidia, disabling DLSS\": the launch option wasn't active when the game last started. Check it above, then restart the game." }) })), SP_JSX.jsx(CheckBlock, { check: o.check, ini: o.ini, session: session, details: details }), SP_JSX.jsx(Note, { children: installed === "ngx"
                            ? "To compare live: OptiScaler's menu shows DLSS as the upscaler (that's HelixSR); switch to FSR there and back."
                            : fullInstalled
                                ? 'To compare live: in OptiScaler\'s menu, Upscalers → FFX Upscaler lists HLX FSR 4 Full as "FSR 4.1.2" (its own name); switch to XeSS there and back.'
                                : o.upscaler
                                    ? 'To compare live: in OptiScaler\'s menu, Upscalers → FFX Upscaler lists HLX FSR 4 Lite first (as "HLX FSR 4") and AMD\'s FSR versions after it; switch there and back.'
                                    : 'To compare live: in OptiScaler\'s menu, Upscalers → FFX Upscaler reads "FSR HelixSR (3.1.5)" when HelixSR is used; switch to XeSS or FSR 4 there and back. A red frame around the picture means HelixSR has no network (build it again).' }), details && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: "OptiScaler log file", description: "写入 OptiScaler.log，使其中与 HelixSR 相关的行显示在下方。", checked: o.log_to_file, disabled: busy, onChange: (on) => run(() => setOptiLogging(o.dir, on)) }) })), details && o.opti_log.exists && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx("div", { style: mono, children: o.opti_log.lines.length > 0
                                ? o.opti_log.lines.join("\n")
                                : "OptiScaler.log has no lines about HelixSR / DLSS / FFX yet." }) })), !scaler && !o.upscaler?.startsWith("HLX FSR 4") && (SP_JSX.jsx(IniControls, { folder: o.helix_folder, ini: o.ini, style: settingsStyle(installed, o.helix_version), details: details, int8: versionAtLeast(o.helix_version, 1, 9) && o.ini.int8_supported, onChange: reload }))] }))] }));
}
// What the closed OptiScaler section says: HelixSR's state there, plus how many warnings it holds.
function optiSummary(items) {
    const states = items
        .map((o) => o.installed_kind === "scaler"
        ? `HelixSR ${o.helix_version ?? ""} (HelixSR Scaler)`
        : o.installed_kind === "official"
            ? `HelixSR ${o.helix_version ?? ""} (installed by HelixSR's setup)`
            : o.disabled
                ? "HelixSR 已禁用"
                : o.configured
                    ? `${helixName(o.helix_version, o.upscaler)} in use`
                    : o.dx11 && !o.installed_kind
                        ? "不支持（DirectX 11 游戏）"
                        : o.installed_kind
                            ? "Needs attention (OptiScaler reinstalled?)"
                            : "HelixSR 未安装")
        .filter((v, i, all) => all.indexOf(v) === i);
    const warnings = items.reduce((n, o) => n + o.hints.filter((h) => h.level === "warn").length, 0);
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [states.join(" · "), warnings > 0 && SP_JSX.jsxs("span", { style: { color: YELLOW }, children: [" \u00B7 \u26A0 ", warnings === 1 ? "1 个警告" : `${warnings} warnings`, " inside"] })] }));
}
// Whether a helixsr.log belongs to the current/last game session ("unknown" without session data).
function freshness(check, session) {
    if (session.running && session.started)
        return check.mtime && check.mtime >= session.started ? "current" : "stale";
    const since = lastSessionStart(session);
    if (!session.running && since)
        return check.mtime && check.mtime >= since - 60 ? "last" : "stale";
    return "unknown";
}
// HelixSR Scaler (3.0+) for a game without OptiScaler, without HelixSR in place of its FSR and without a DirectX 11 exe
function scalerOffered(game, active) {
    return (active.scaler &&
        game.optiscaler.length === 0 &&
        game.official_dlss.length === 0 &&
        !game.inputs_dx11 &&
        !game.direct.some((t) => t.state !== "original" || t.dx11));
}
function gameWays(game, active) {
    const out = [];
    if (game.optiscaler.length > 0)
        out.push("opti");
    if (scalerOffered(game, active))
        out.push("scaler");
    if (game.direct.length > 0)
        out.push("direct");
    return out;
}
// the way installed here, else the game's OptiScaler, else HelixSR Scaler, else in place of its FSR 3.1
function pickedWay(game, active) {
    if (game.direct.some((t) => t.state !== "original"))
        return "direct";
    const ways = gameWays(game, active);
    return ways[0] ?? null;
}
const WAY_HINT = {
    opti: "OptiScaler (the one the game has, e.g. from Decky Framegen): HLX FSR 4 Lite / Full or HelixSR 2.0.0's network.",
    scaler: "HelixSR Scaler: HelixSR's own OptiScaler, with HLX DLSS. Select DLSS in the game.",
    direct: "In place of the game's FSR 3.1: no OptiScaler involved. Select AMD FSR in the game.",
};
// "Other ways (n)": one line each when folded; open, the sections follow as their own sections
function OtherWays({ ways, children }) {
    const [open, setOpen] = useStoredFlag("open:otherways", false);
    const [focused, setFocused] = SP_REACT.useState(false);
    if (ways.length === 0)
        return null;
    const toggle = () => setOpen(!open);
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsxs(DFL.PanelSection, { children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(DFL.Focusable, { onActivate: toggle, onClick: toggle, onGamepadFocus: () => setFocused(true), onGamepadBlur: () => setFocused(false), style: {
                                display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, cursor: "pointer",
                                padding: "6px 8px", margin: "0 -8px", borderRadius: 3,
                                background: focused ? "rgba(255,255,255,0.12)" : "transparent",
                            }, children: [SP_JSX.jsxs("div", { className: DFL.staticClasses.PanelSectionTitle, style: { margin: 0, padding: 0 }, children: ["其他方式（", ways.length, ")"] }), SP_JSX.jsx("span", { style: { fontSize: 12, color: "#b8bcbf" }, children: open ? "▾" : "▸" })] }) }), !open && (SP_JSX.jsx(Note, { children: ways.map((w) => (SP_JSX.jsx("div", { children: WAY_HINT[w] }, w))) }))] }), open && children] }));
}
const SELECT_TEXT = {
    direct: "在游戏中选择 AMD FSR 作为超分器",
    opti: "select DLSS as the upscaler in the game: it gives HelixSR the best input (XeSS or FSR also work if the game doesn't offer DLSS, but can shimmer more)",
    dlss: "select DLSS as the upscaler in the game",
    scaler: "select DLSS as the upscaler in the game (or FSR / XeSS if it has no DLSS); HelixSR Scaler's menu (Insert key) picks HelixSR's upscaler",
};
// One line per game: is HelixSR installed here, and did it actually upscale? Built from the install state, helixsr.log
// and the game's session times.
function gameStatus(game, active) {
    const installs = [
        ...game.direct
            .filter((t) => t.state === "helixsr" || t.state === "helixsr_no_backup")
            .map((t) => ({ how: "direct", version: t.helix_version, upscaler: t.upscaler, check: t.check })),
        ...game.optiscaler
            .filter((o) => o.configured && !o.disabled)
            .map((o) => o.installed_kind === "scaler"
            ? // the upscaler whose log is newest: Scaler's menu picks HLX DLSS, HLX FSR 4 Lite or Full
                { how: "scaler", version: o.helix_version, upscaler: o.check.upscaler ?? o.upscaler, check: o.check }
            : { how: "opti", version: o.helix_version, upscaler: o.upscaler, check: o.check }),
        ...game.official_dlss.map((d) => ({ how: "dlss", version: d.helix_version, check: d.check })),
    ];
    if (installs.length === 0) {
        if (game.direct.some((t) => t.state === "disabled") || game.optiscaler.some((o) => o.disabled)) {
            return { color: GREY, title: "此游戏中 HelixSR 已禁用", detail: 'The game uses its previous upscaler. "重新启用 HelixSR" below switches back.' };
        }
        const targets = [...game.direct.filter((t) => t.state === "original"), ...game.optiscaler.filter((o) => !o.installed_kind)];
        if (targets.length > 0 && targets.every((t) => t.dx11)) {
            return {
                color: YELLOW,
                title: "不支持：此游戏看起来是 DirectX 11",
                detail: "HelixSR only works in DirectX 12 games. If the game has a DirectX 12 mode (often a launch option or a setting), switch to it and press Check again. If you're sure it already runs on DirectX 12, use \"Install anyway\" below.",
            };
        }
        if (!active.ready) {
            return { color: GREY, title: "HelixSR isn't installed in this game", detail: "First download and build HelixSR (steps 1 and 2 above), then install it here." };
        }
        const way = pickedWay(game, active);
        const where = way === "opti"
            ? `open the OptiScaler section and press "通过 OptiScaler 安装 HelixSR ${active.version}"`
            : way === "scaler"
                ? `open the HelixSR Scaler section and press "使用 HelixSR ${active.version} 安装 HelixSR 缩放器"`
                : `open "In place of the game's FSR 3.1" and press "在此安装 HelixSR ${active.version}"`;
        return { color: GREY, title: "HelixSR isn't installed in this game", detail: `To install it, ${where} below.` };
    }
    // the install the game used last (newest log), else the one with the selected release (not an older leftover), else
    // the first
    const current = (x) => (active.version && x.version === active.version ? 1 : 0);
    const i = [...installs].sort((a, b) => (b.check.mtime ?? 0) - (a.check.mtime ?? 0) || current(b) - current(a))[0];
    const v = i.version ? helixName(i.version, i.upscaler) : "HelixSR";
    const pick = SELECT_TEXT[i.how];
    const chosenOwnNet = !!active.own_net && !i.upscaler && i.version === active.own_net.version;
    const extra = active.ready && active.version && i.version && i.version !== active.version && !chosenOwnNet
        ? `This game has ${v}; ${active.version} is selected above. "切换到 HelixSR ${active.version}" below replaces it, no cleanup needed.`
        : undefined;
    const fresh = freshness(i.check, game.session);
    const u = i.check.last_upscale;
    if (i.check.status === "error" && i.upscaler === FULL_NAME) {
        return { color: RED, title: `Installed, but ${FULL_NAME} can't upscale`, detail: `Its log says why (Show technical details). "Use HLX FSR 4 Lite instead" below switches to HLX FSR 4 Lite, which runs on more GPUs.`, extra };
    }
    if (i.check.status === "error" && i.upscaler === "HLX FSR 4") {
        // HLX FSR 4 (Lite) doesn't show a red frame: AMD's own FSR runs instead, and its log says why
        return { color: RED, title: `Installed, but ${LITE_NAME} can't upscale`, detail: `AMD's own FSR runs instead. Its log says why (Show technical details); if it says the shaders aren't built, build HelixSR above and install it here again.`, extra };
    }
    if (i.check.status === "error") {
        return { color: RED, title: "Installed, but HelixSR can't upscale", detail: `${v} here has no built network (red frame in the game). Build HelixSR above, then install it here again.`, extra };
    }
    if (i.check.status === "fallback" && fresh !== "stale") {
        return { color: YELLOW, title: "Installed, AMD's FSR stepped in", detail: `${shown(i.upscaler) ?? LITE_NAME} handed some upscaling to AMD's own FSR (a request it doesn't cover). Its log lines are under "显示技术细节".`, extra };
    }
    if (i.check.status === "running" && fresh !== "stale") {
        const when = fresh === "current" ? "当前游戏会话中" : fresh === "last" ? "上次游戏会话中" : "";
        return { color: GREEN, title: "✓ Working", detail: `${v} upscaled ${when}${u?.per_frame ? `: ${u.render} → ${u.output} (${u.mode})` : ""}.`, extra };
    }
    if (i.check.status === "running") {
        return { color: YELLOW, title: "Installed, but not used last time", detail: `${v} worked before, but not in the last game session. In the game, ${pick}.`, extra };
    }
    if (i.check.status === "loaded") {
        return { color: YELLOW, title: "Installed, waiting for the game", detail: `${v} was loaded, but the game didn't ask it to upscale. In the game, ${pick}.`, extra };
    }
    return {
        color: "#dcdedf",
        title: `${v} installed, not used yet`,
        detail: `Start the game, ${pick}, play a few seconds, then come back and press "重新检查".`,
        extra,
    };
}
function GameSection({ appid, active, onRemoved }) {
    const [game, setGame] = SP_REACT.useState(null);
    const [loading, setLoading] = SP_REACT.useState(false);
    const [details, setDetails] = useStoredFlag("details");
    const reload = SP_REACT.useCallback(async () => {
        setLoading(true);
        setGame(await getGame(appid));
        setLoading(false);
    }, [appid]);
    SP_REACT.useEffect(() => {
        setGame(null);
        reload();
    }, [reload]);
    if (!game)
        return SP_JSX.jsx(DFL.PanelSection, { title: "游戏配置", children: SP_JSX.jsx(Note, { children: "Scanning\u2026" }) });
    if (!game.ok)
        return SP_JSX.jsx(DFL.PanelSection, { title: "游戏配置", children: SP_JSX.jsx(Note, { children: game.error }) });
    const removeBlock = game.running.length > 0 ? "running" : game.steam_busy;
    const guard = {
        remove: removeBlock,
        install: removeBlock || (game.anticheat.length > 0 && !game.anticheat_ack ? "anticheat" : null),
    };
    const relevant = game.direct.length > 0 || game.optiscaler.length > 0 || game.official_dlss.length > 0;
    const scalerOffer = scalerOffered(game, active);
    const picked = pickedWay(game, active);
    const others = gameWays(game, active).filter((w) => w !== picked);
    const status = relevant ? gameStatus(game, active) : null;
    // a Scaler install shows up as an OptiScaler folder: the section is named after it
    const scalerOnly = game.optiscaler.length > 0 && game.optiscaler.every((o) => o.installed_kind === "scaler");
    const wayView = (w) => w === "direct" ? (SP_JSX.jsx(DirectSection, { items: game.direct, active: active, guard: guard, session: game.session, details: details, reload: reload }, "direct")) : w === "scaler" ? (SP_JSX.jsx(ScalerInstall, { game: game, active: active, guard: guard, reload: reload }, "scaler")) : (SP_JSX.jsx(Accordion, { id: "optiscaler", title: scalerOnly ? "HelixSR 缩放器" : "OptiScaler", defaultOpen: true, summary: optiSummary(game.optiscaler), children: game.optiscaler.map((o) => (SP_JSX.jsx(OptiItem, { o: o, gamePath: game.path, active: active, appid: game.source === "steam" ? game.appid : String(game.shortcut_appid ?? ""), guard: guard, session: game.session, details: details, reload: reload }, o.dir))) }, "opti"));
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [status && (SP_JSX.jsxs(DFL.PanelSection, { title: game.name, children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs("div", { style: { ...small, color: "#dcdedf" }, children: [SP_JSX.jsx("div", { style: { fontSize: 15, fontWeight: 700, color: status.color, marginBottom: 2 }, children: status.title }), SP_JSX.jsx("div", { children: status.detail }), status.extra && SP_JSX.jsx("div", { style: { color: YELLOW, marginTop: 4 }, children: status.extra })] }) }), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", disabled: loading, onClick: reload, children: loading ? "Checking…" : "重新检查" }) }), game.source !== "steam" && (SP_JSX.jsxs(Note, { children: [game.source === "folder" ? "已添加文件夹" : `From ${sourceLabel(game)}`, ": ", game.path] })), game.source === "folder" && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: async () => {
                                toast(await removeCustomGame(game.appid), "游戏列表");
                                onRemoved();
                            }, children: "从列表移除（文件保留）" }) })), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: "显示技术细节", description: "Logs, paths and OptiScaler settings.", checked: details, onChange: setDetails }) }), game.running.length > 0 && (SP_JSX.jsx(Note, { children: SP_JSX.jsxs("span", { style: { color: YELLOW }, children: ["游戏正在运行（", game.running.find((n) => n.toLowerCase().includes(".exe")) ?? game.running[0], "). Installing, switching or removing HelixSR works after you quit it; the status above still updates."] }) })), game.steam_busy && (SP_JSX.jsx(Note, { children: SP_JSX.jsx("span", { style: { color: "#e5a50a", fontWeight: 600 }, children: game.steam_busy }) })), game.anticheat.length > 0 && (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsx(Note, { children: SP_JSX.jsxs("span", { style: { color: "#d94126", fontWeight: 600 }, children: ["此游戏带有反作弊（", game.anticheat.slice(0, 2).join(", "), "). Anti-cheat can flag changed game DLLs, and online play could get your account banned. Only use HelixSR here for offline or single-player play, at your own risk."] }) }), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: "我了解风险", description: "允许在此游戏中安装 HelixSR。", checked: game.anticheat_ack, onChange: async (on) => {
                                        await setAnticheatAck(game.appid, on);
                                        reload();
                                    } }) })] }))] })), !relevant && (SP_JSX.jsxs(DFL.PanelSection, { title: game.name, children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx("div", { style: { ...small, color: "#dcdedf" }, children: game.inputs.length > 0 && game.inputs_dx11 ? (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsx("div", { style: { fontSize: 15, fontWeight: 700, color: YELLOW, marginBottom: 2 }, children: "不支持：此游戏看起来是 DirectX 11" }), SP_JSX.jsxs("div", { children: [game.inputs_dx11, " uses DirectX 11. HelixSR only works in DirectX 12 games, also through OptiScaler."] })] })) : game.inputs.length > 0 ? (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsxs("div", { style: { fontSize: 15, fontWeight: 700, color: "#dcdedf", marginBottom: 2 }, children: [game.inputs.join(" / "), " only: ", scalerOffer ? "install HelixSR Scaler below" : "install OptiScaler first"] }), SP_JSX.jsx("div", { children: scalerOffer
                                            ? `This game has no FSR 3.1 and no OptiScaler. HelixSR Scaler (below) brings its own OptiScaler; in the game, select ${game.inputs[0]}.`
                                            : `This game has no FSR 3.1 and no OptiScaler yet, so there's nothing to install HelixSR into. Install OptiScaler into it (for example with the Decky Framegen plugin), or select a HelixSR 3.x release to use HelixSR Scaler, then press Check again. In the game, select ${game.inputs[0]}; OptiScaler hands it to HelixSR.` })] })) : (SP_JSX.jsxs("div", { children: ["No FSR 3.1, OptiScaler, DLSS or XeSS found in this game", scalerOffer
                                        ? ". HelixSR Scaler (below) can still find an upscaler built into the game while it runs."
                                        : ", so HelixSR has nothing to work with here."] })) }) }), game.inputs.length > 0 && !game.inputs_dx11 && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", disabled: loading, onClick: reload, children: loading ? "Checking…" : "重新检查" }) }))] })), game.official_dlss.length > 0 && (SP_JSX.jsx(Accordion, { id: "official", title: "Installed by HelixSR's setup", summary: `HelixSR ${game.official_dlss[0].helix_version ?? ""} as the game's DLSS (managed by HelixSR's setup)`, children: game.official_dlss.map((d) => (SP_JSX.jsxs("div", { children: [SP_JSX.jsxs(Note, { children: [SP_JSX.jsx("div", { style: { fontWeight: 600 }, children: d.rel === "." ? "Game folder" : d.rel }), SP_JSX.jsxs("div", { children: ["HelixSR ", d.helix_version ?? "", " as the game's DLSS (HelixSR's experimental route, without OptiScaler): select DLSS in the game. The plugin leaves it to HelixSR's setup; to remove it, run helixsr-setup.sh in Desktop Mode and answer r for this game. Don't use it in online games (ban risk)."] })] }), SP_JSX.jsx(CheckBlock, { check: d.check, ini: { exists: false, network_resolution: "auto", sharpening: "off", upscaler_dll: "", model_e_enabled: true, network_resolutions: [], sharpener: "off", sharpness: "0.5", int8: "auto", int8_supported: false, sharpener_default: "off", sharpness_default: "0.5" }, session: game.session, details: details })] }, d.dir))) })), picked && wayView(picked), SP_JSX.jsx(OtherWays, { ways: others, children: others.map((w) => wayView(w)) })] }));
}
// --- other stores (opt-in) -------------------------------------------------------------------------------------------
function OtherStoresSection({ unresolved, rescan, onAdded, }) {
    const [stores, setStores] = SP_REACT.useState(null);
    const load = SP_REACT.useCallback(() => {
        getStores().then(setStores);
    }, []);
    SP_REACT.useEffect(load, [load]);
    const on = (stores ?? []).filter((s) => s.enabled);
    const summary = on.length ? `On: ${on.map((s) => s.label).join(", ")}` : "Off: only Steam games are listed";
    const showUnresolved = unresolved.length > 0 && on.some((s) => s.id === "shortcuts");
    return (SP_JSX.jsxs(Accordion, { id: "stores", title: "Other Stores", summary: summary, children: [SP_JSX.jsx(Note, { children: "Games from other stores show up in the game list once you turn their store on. Nothing is read from a store that is off." }), stores === null && SP_JSX.jsx(Note, { children: "Looking for stores\u2026" }), (stores ?? []).map((s) => (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: s.label, description: `${s.description}. ${s.found ? (s.count === 1 ? "找到 1 个游戏。" : `${s.count} games found.`) : "此设备上未找到。"}`, checked: s.enabled, disabled: !s.found && !s.enabled, onChange: async (v) => {
                        await setStore(s.id, v);
                        load();
                        await rescan();
                    } }) }, s.id))), showUnresolved && (SP_JSX.jsxs(Note, { children: [unresolved.length === 1 ? "一个非 Steam 快捷方式启动" : `${unresolved.length} non-Steam shortcuts start`, " a launcher, so the game's folder isn't known: ", unresolved.slice(0, 3).join(", "), unresolved.length > 3 ? ` and ${unresolved.length - 3} more` : "", ". To use HelixSR there, add the game's folder with \"Add game folder\"."] })), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", description: "For a game that isn't listed: pick the folder it's installed in.", onClick: async () => {
                        try {
                            const picked = await openFilePicker(1 /* FileSelectionType.FOLDER */, await homeDir(), false, true);
                            const r = await addCustomGame(picked.realpath || picked.path);
                            toast(r, "游戏列表");
                            if (r.ok && r.appid)
                                await onAdded(r.appid);
                        }
                        catch {
                            /* picker closed */
                        }
                    }, children: "添加游戏文件夹" }) })] }));
}
// --- plugin updates -------------------------------------------------------------------------------------------------
async function installPluginUpdate(u) {
    const install = window.DeckyBackend?.callable?.("utilities/install_plugin");
    if (!install || !u.url || !u.latest) {
        toaster.toast({
            title: "Plugin update",
            body: "Decky's installer isn't reachable from here. Download the zip from the release page and use Decky → Developer → Install Plugin from ZIP File.",
        });
        return;
    }
    try {
        await install(u.url, PLUGIN_NAME, u.latest, u.sha256 ?? "", INSTALL_TYPE_UPDATE);
    }
    catch (e) {
        toaster.toast({ title: "Plugin update", body: `Decky couldn't start the update: ${e}` });
    }
}
// "HelixSR Manager x.y.z is available": shown at the top only when a newer release exists (checked when the panel
// opens, at most every few hours unless "立即检查" is pressed).
function PluginUpdateBanner({ update }) {
    if (!update?.ok || !update.newer)
        return null;
    return (SP_JSX.jsxs(DFL.PanelSection, { title: "Plugin update", children: [SP_JSX.jsxs(Note, { children: [SP_JSX.jsxs("div", { style: { color: GREEN, fontWeight: 600 }, children: ["HelixSR 管理器 ", update.latest, " is available"] }), SP_JSX.jsxs("div", { children: ["你有 ", update.current, ". Decky asks you to confirm, then installs it and reloads the plugin."] })] }), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(DFL.ButtonItem, { layout: "below", onClick: () => installPluginUpdate(update), children: ["更新至 ", update.latest] }) })] }));
}
function AboutSection({ update, check }) {
    const [checking, setChecking] = SP_REACT.useState(false);
    return (SP_JSX.jsxs(Accordion, { id: "about", title: "关于此插件", summary: update ? `HelixSR Manager ${update.current}${update.ok && update.newer ? ` · ${update.latest} available` : ""}` : undefined, children: [SP_JSX.jsxs(Note, { children: [SP_JSX.jsxs("div", { children: ["HelixSR 管理器 ", update?.current ?? ""] }), update && !update.ok && SP_JSX.jsx("div", { style: { color: YELLOW }, children: update.error }), update?.ok && (SP_JSX.jsx("div", { style: { color: update.newer ? GREEN : undefined }, children: update.newer ? `Version ${update.latest} is available.` : `Up to date (latest release: ${update.latest}).` })), SP_JSX.jsx("div", { children: "github.com/PeroTuncay/DeckyHelixSRManager" })] }), update?.ok && update.newer && (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(DFL.ButtonItem, { layout: "below", onClick: () => installPluginUpdate(update), children: ["更新至 ", update.latest] }) })), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", disabled: checking, onClick: async () => {
                        setChecking(true);
                        await check();
                        setChecking(false);
                    }, children: checking ? "Checking…" : "检查插件更新" }) })] }));
}
// --- main panel --------------------------------------------------------------------------------------------------------
function Content() {
    const [helix, setHelix] = SP_REACT.useState(null);
    const [games, setGames] = SP_REACT.useState(null);
    const [onlyCompatible, setOnlyCompatible] = SP_REACT.useState(storage("onlyCompatible", "1") === "1");
    const [selected, setSelected] = SP_REACT.useState(storage("selected", ""));
    const [scanning, setScanning] = SP_REACT.useState(false);
    const [update, setUpdate] = SP_REACT.useState(null);
    const [unresolved, setUnresolved] = SP_REACT.useState([]);
    const refreshHelix = SP_REACT.useCallback(() => {
        getHelixState().then(setHelix);
    }, []);
    const scan = SP_REACT.useCallback(async () => {
        setScanning(true);
        setGames(await listGames());
        setUnresolved(await getUnresolvedShortcuts());
        setScanning(false);
    }, []);
    SP_REACT.useEffect(() => {
        checkPluginUpdate(false).then(setUpdate);
    }, []);
    SP_REACT.useEffect(() => {
        refreshHelix();
        scan();
        const l = addEventListener("setup_done", () => refreshHelix());
        return () => {
            removeEventListener("setup_done", l);
        };
    }, [refreshHelix, scan]);
    const shown = SP_REACT.useMemo(() => (games ?? []).filter((g) => !onlyCompatible || g.fsr || g.optiscaler || g.helixsr || g.inputs.length > 0), [games, onlyCompatible]);
    const pick = (appid) => {
        setSelected(appid);
        store("selected", appid);
    };
    const current = shown.find((g) => g.appid === selected);
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsx(PluginUpdateBanner, { update: update }), SP_JSX.jsx(HelixSection, { state: helix, refresh: refreshHelix }), SP_JSX.jsx(OtherStoresSection, { unresolved: unresolved, rescan: scan, onAdded: async (appid) => {
                    await scan();
                    pick(appid);
                } }), SP_JSX.jsxs(DFL.PanelSection, { title: "游戏配置", children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: "仅显示 HelixSR 可用的游戏", description: "With FSR 3.1, OptiScaler, DLSS, XeSS or FSR 2", checked: onlyCompatible, onChange: (v) => {
                                setOnlyCompatible(v);
                                store("onlyCompatible", v ? "1" : "0");
                            } }) }), SP_JSX.jsx(DFL.PanelSectionRow, { children: games === null ? (SP_JSX.jsx(DFL.Field, { label: "Scanning Steam libraries\u2026" })) : shown.length === 0 ? (SP_JSX.jsx("div", { style: small, children: "未找到匹配的游戏。" })) : (SP_JSX.jsx(DFL.DropdownItem, { label: "游戏", rgOptions: shown.map((g) => ({
                                data: g.appid,
                                label: `${g.name}${g.source !== "steam" ? ` · ${sourceLabel(g)}` : ""}${!g.fsr && !g.optiscaler && !g.helixsr && g.inputs.length > 0 ? " · needs OptiScaler" : ""}${g.helixsr ? "  ✓" : ""}`,
                            })), selectedOption: current?.appid, strDefaultLabel: "选择游戏", onChange: (o) => pick(o.data) })) }), current && (SP_JSX.jsx(Note, { children: [current.fsr && "FSR 3.1", current.optiscaler && "OptiScaler", current.helixsr && "HelixSR 已安装"]
                            .filter(Boolean)
                            .join(" · ") || "未找到 FSR 3.1 或 OptiScaler" })), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", disabled: scanning, onClick: scan, children: scanning ? "Scanning…" : "重新扫描游戏" }) })] }), current && (SP_JSX.jsx(GameSection, { appid: current.appid, active: {
                    ready: !!helix?.built,
                    tag: helix?.active ?? null,
                    version: helix?.version ?? null,
                    kind: helix?.kind ?? null,
                    upscaler: helix?.upscaler ?? null,
                    dlss_built: helix?.dlss_built ?? false,
                    full: helix?.full ?? false,
                    scaler: helix?.scaler ?? false,
                    own_net: helix?.upscaler ? ownNetworkRelease(helix?.versions) : null,
                }, onRemoved: scan }, current.appid)), SP_JSX.jsx(AboutSection, { update: update, check: async () => {
                    const u = await checkPluginUpdate(true);
                    setUpdate(u);
                    toaster.toast({
                        title: "Plugin update",
                        body: !u.ok ? u.error ?? "检查失败" : u.newer ? `Version ${u.latest} is available.` : `Up to date (${u.current}).`,
                    });
                } })] }));
}
var index = definePlugin(() => {
    const listener = addEventListener("setup_done", (ok) => {
        toaster.toast({
            title: "HelixSR 安装",
            body: ok ? "网络已构建，HelixSR 可以安装。" : "安装失败。打开插件查看日志。",
        });
    });
    return {
        name: "HelixSR 管理器",
        titleView: SP_JSX.jsx("div", { className: DFL.staticClasses.Title, children: "HelixSR 管理器" }),
        content: SP_JSX.jsx(Content, {}),
        icon: SP_JSX.jsx(FaDna, {}),
        onDismount() {
            removeEventListener("setup_done", listener);
        },
    };
});

export { index as default };
//# sourceMappingURL=index.js.map
