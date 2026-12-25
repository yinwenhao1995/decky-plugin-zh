const manifest = {"name":"Decky OptiScaler"};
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
const routerHook = api.routerHook;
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
function FaLayerGroup (props) {
  return GenIcon({"attr":{"viewBox":"0 0 512 512"},"child":[{"tag":"path","attr":{"d":"M12.41 148.02l232.94 105.67c6.8 3.09 14.49 3.09 21.29 0l232.94-105.67c16.55-7.51 16.55-32.52 0-40.03L266.65 2.31a25.607 25.607 0 0 0-21.29 0L12.41 107.98c-16.55 7.51-16.55 32.53 0 40.04zm487.18 88.28l-58.09-26.33-161.64 73.27c-7.56 3.43-15.59 5.17-23.86 5.17s-16.29-1.74-23.86-5.17L70.51 209.97l-58.1 26.33c-16.55 7.5-16.55 32.5 0 40l232.94 105.59c6.8 3.08 14.49 3.08 21.29 0L499.59 276.3c16.55-7.5 16.55-32.5 0-40zm0 127.8l-57.87-26.23-161.86 73.37c-7.56 3.43-15.59 5.17-23.86 5.17s-16.29-1.74-23.86-5.17L70.29 337.87 12.41 364.1c-16.55 7.5-16.55 32.5 0 40l232.94 105.59c6.8 3.08 14.49 3.08 21.29 0L499.59 404.1c16.55-7.5 16.55-32.5 0-40z"},"child":[]}]})(props);
}function FaCheck (props) {
  return GenIcon({"attr":{"viewBox":"0 0 512 512"},"child":[{"tag":"path","attr":{"d":"M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z"},"child":[]}]})(props);
}

/**
 * Opening the full page at a particular game.
 *
 * The route is entered from three places — the Quick Access panel, the Steam
 * library context menu, and "Libraries & all settings" — and two of those know
 * which game they mean. That used to travel as a query string on the route and
 * be read back with `window.location.search`, which is why picking a game
 * landed on Now Playing instead: the Steam client's router does not put the
 * query where `window.location` can be read for it, so the page always came up
 * with no selection at all.
 *
 * The request therefore travels in this module, which both sides are already
 * inside. The query string is still appended — it costs nothing, it makes the
 * route readable in the client's own history, and `targetFromUrl` reads it back
 * on the clients where it does survive — but nothing depends on it.
 */

const ROUTE = "/decky-optiscaler";
/** Set before navigating, taken by the page when it mounts. */
let pending = null;
const listeners = new Set();
function isEmpty(target) {
    return !target.path && !target.name && !target.appid;
}
function routeFor(target) {
    const params = [];
    if (target.path)
        params.push(`path=${encodeURIComponent(target.path)}`);
    if (target.name)
        params.push(`name=${encodeURIComponent(target.name)}`);
    if (target.appid)
        params.push(`appid=${encodeURIComponent(target.appid)}`);
    return params.length > 0 ? `${ROUTE}?${params.join("&")}` : ROUTE;
}
/** Navigate to the full page, at a game when one is named. */
function openManager(target = {}) {
    // Always overwritten, never merged: a request with no game is a request for
    // the library list, and must not be answered with the last game picked.
    pending = isEmpty(target) ? null : { ...target };
    DFL.Navigation.Navigate(routeFor(target));
    DFL.Navigation.CloseSideMenus();
    // The page may already be open — the Quick Access panel can be pulled up over
    // it — in which case nothing mounts and the pending request would sit unread.
    for (const listener of listeners)
        listener({ ...target });
}
/** The request the page was opened with, consumed once. */
function takePendingTarget() {
    const target = pending;
    pending = null;
    return target;
}
/** Called when a game is asked for while the page is already open. */
function subscribeManagerTarget(listener) {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
}
/**
 * The same request read off the URL, for clients that do keep it there.
 *
 * Both halves are searched: a hash-based history puts the query after the `#`,
 * where `window.location.search` is empty.
 */
function targetFromUrl() {
    try {
        const query = (text) => {
            const at = text.indexOf("?");
            return at === -1 ? "" : text.slice(at + 1);
        };
        const search = query(window.location.search ? `?${window.location.search.slice(1)}` : "") ||
            query(window.location.hash);
        if (!search)
            return null;
        const params = new URLSearchParams(search);
        const target = {
            path: params.get("path") ?? undefined,
            name: params.get("name") ?? undefined,
            appid: params.get("appid") ?? undefined,
        };
        return isEmpty(target) ? null : target;
    }
    catch {
        /* no query string available in this client */
        return null;
    }
}

const MENU_LABEL = "OptiScaler 设置";
/** Marks our injected node so repeated renders do not stack duplicates. */
const MARKER = "decky-optiscaler-menu-item";
const LOG = "[decky-optiscaler]";
function openSettings(appid) {
    // The app id alone: the page looks the folder up. It travels through the
    // navigation module rather than only on the route, because the Steam client
    // does not hand the query string back to the page that route renders.
    openManager({ appid: String(appid) });
}
/** Insert ahead of "Properties...", where the other plugins' entries go. */
function spliceMenuItem(items, appid) {
    const propertiesIdx = items.findIndex((item) => DFL.findInReactTree(item, (node) => node?.onSelected && String(node.onSelected).includes("AppProperties")));
    const item = (SP_JSX.jsx(DFL.MenuItem, { onSelected: () => openSettings(appid), children: MENU_LABEL }, MARKER));
    if (propertiesIdx >= 0)
        items.splice(propertiesIdx, 0, item);
    else
        items.push(item);
}
/**
 * Whether this is the *game* context menu.
 *
 * Steam renders several menus through the same component; the game one is the
 * only one carrying an item that launches something, so its `launchSource` is
 * the distinguishing mark. Without this check the entry also lands on the
 * screenshot and collection menus.
 */
function isAppContextMenu(items) {
    if (!items?.length)
        return false;
    return Boolean(DFL.findInReactTree(items, (node) => node?.props?.onSelected && String(node.props.onSelected).includes("launchSource")));
}
function removeExisting(items) {
    const index = items.findIndex((item) => item?.key === MARKER);
    if (index !== -1)
        items.splice(index, 1);
}
/**
 * The app id for the menu being rendered.
 *
 * The one captured when the menu component first rendered can be stale — Steam
 * reuses the component — so the items themselves are checked first.
 */
function resolveAppid(items, fallback) {
    const parentOverview = items.find((item) => item?._owner?.pendingProps?.overview?.appid &&
        item._owner.pendingProps.overview.appid !== fallback);
    if (parentOverview)
        return Number(parentOverview._owner.pendingProps.overview.appid);
    const found = DFL.findInTree(items, (node) => node?.app?.appid, {
        walkable: ["props", "children"],
    });
    if (found?.app?.appid)
        return Number(found.app.appid);
    return fallback;
}
function patchMenuItems(items, fallbackAppid) {
    const appid = resolveAppid(items, fallbackAppid);
    if (!Number.isFinite(appid) || appid <= 0)
        return;
    spliceMenuItem(items, appid);
}
/** Find the menu class. See the note at the top of this file. */
function findLibraryContextMenu() {
    try {
        const module = DFL.findModuleByExport((e) => e?.toString && e.toString().includes("().LibraryContextMenu"));
        if (!module)
            return null;
        const wrapper = Object.values(module).find((sibling) => sibling?.toString && sibling.toString().includes("navigator:"));
        if (!wrapper)
            return null;
        return DFL.fakeRenderComponent(wrapper)?.type ?? null;
    }
    catch (err) {
        console.warn(`${LOG} could not resolve the library context menu`, err);
        return null;
    }
}
function patchLibraryContextMenu() {
    const LibraryContextMenu = findLibraryContextMenu();
    if (!LibraryContextMenu?.prototype?.render) {
        console.warn(`${LOG} library context menu not found; no Steam menu entry this session`);
        return () => { };
    }
    let inner;
    let outer;
    try {
        outer = DFL.afterPatch(LibraryContextMenu.prototype, "render", (_args, component) => {
            let appid;
            try {
                appid = Number(component?._owner?.pendingProps?.overview?.appid);
                if (!Number.isFinite(appid)) {
                    const found = DFL.findInTree(component?.props?.children, (node) => node?.app?.appid, {
                        walkable: ["props", "children"],
                    });
                    appid = found?.app?.appid ? Number(found.app.appid) : undefined;
                }
            }
            catch {
                appid = undefined;
            }
            try {
                if (!inner) {
                    // The items belong to the component this render *returns*, so the
                    // element's `type` is patched to get at it on the way through.
                    inner = DFL.afterPatch(component, "type", (_, ret) => {
                        try {
                            DFL.afterPatch(ret.type.prototype, "render", (_a, rendered) => {
                                try {
                                    const items = rendered?.props?.children?.[0];
                                    if (!Array.isArray(items) || !isAppContextMenu(items))
                                        return rendered;
                                    removeExisting(items);
                                    patchMenuItems(items, appid);
                                }
                                catch {
                                    /* leave the menu untouched on any shape change */
                                }
                                return rendered;
                            });
                            // Steam refreshes the overview behind an open menu.
                            DFL.afterPatch(ret.type.prototype, "shouldComponentUpdate", ([nextProps], shouldUpdate) => {
                                try {
                                    const items = nextProps?.children;
                                    if (!Array.isArray(items) || !isAppContextMenu(items))
                                        return shouldUpdate;
                                    removeExisting(items);
                                    if (shouldUpdate === true)
                                        patchMenuItems(items, appid);
                                }
                                catch {
                                    /* wrong menu, probably */
                                }
                                return shouldUpdate;
                            });
                        }
                        catch (err) {
                            console.warn(`${LOG} could not patch the menu body`, err);
                        }
                        return ret;
                    });
                }
                else if (Array.isArray(component?.props?.children)) {
                    const items = component.props.children;
                    if (isAppContextMenu(items)) {
                        removeExisting(items);
                        patchMenuItems(items, appid);
                    }
                }
            }
            catch (err) {
                console.warn(`${LOG} could not add the menu entry`, err);
            }
            return component;
        });
        console.info(`${LOG} library context menu patched`);
    }
    catch (err) {
        console.warn(`${LOG} could not patch the library context menu`, err);
        return () => { };
    }
    return () => {
        try {
            inner?.unpatch();
        }
        catch {
            /* already gone */
        }
        try {
            outer?.unpatch();
        }
        catch {
            /* already gone */
        }
    };
}

const getStatus = callable("get_status");
const preparePayload = callable("prepare_payload");
const listLibraries = callable("list_libraries");
const addCustomLibrary = callable("add_custom_library");
const removeCustomLibrary = callable("remove_custom_library");
callable("list_games");
const getGame = callable("get_game");
/* `shortcut` carries what the Steam client said about a non-Steam entry, which
   is the only place a shortcut's install folder can come from. Call it through
   `resolveGame` in shortcuts.ts rather than directly. */
const findRunningGame = callable("find_running_game");
const getFsr4Info = callable("get_fsr4_info");
const importFsr4Files = callable("import_fsr4_files");
/** Download a pinned FSR 4 upscaler build and put it in the game folder. */
const setFsr4Build = callable("set_fsr4_build");
/** Put the build that ships inside the OptiScaler release back. */
const restoreFsr4Build = callable("restore_fsr4_build");
const setGameTarget = callable("set_game_target");
/**
 * Keep this game's Steam launch options as they were before the install, so
 * removing OptiScaler can put them back. Written once per install.
 */
const recordLaunchOptions = callable("record_launch_options");
/**
 * What Steam passes a game, read out of its own config file. The fallback for
 * client builds with no `GetAppLaunchOptions`, where nothing else can tell.
 */
const getLaunchOptions = callable("get_launch_options");
/** Small UI answers the user asked to be remembered, e.g. launch options. */
const getPref = callable("get_pref");
const setPref = callable("set_pref");
callable("get_recommendation");
const searchWiki = callable("search_wiki");
const setWikiEntry = callable("set_wiki_entry");
const verifyInstall = callable("verify_install");
const refreshWiki = callable("refresh_wiki");
/** Whether the compatibility list is reachable at all, and what failed if not. */
const getWikiStatus = callable("wiki_status");
const getAutoPlan = callable("get_auto_plan");
const setAutoMode = callable("set_auto_mode");
const autoInstall = callable("auto_install");
const applyAutoSettings = callable("apply_auto_settings");
const listAllGames = callable("list_all_games");
const install = callable("install");
const uninstall = callable("uninstall");
const readConfig = callable("read_config");
const writeConfig = callable("write_config");
const resetConfig = callable("reset_config");
callable("get_reframework_status");
const installReframework = callable("install_reframework");
const removeReframework = callable("remove_reframework");
const getOptipatcherStatus = callable("get_optipatcher_status");
const installOptipatcher = callable("install_optipatcher");
const getLiveStatus = callable("get_live_status");
const installLive = callable("install_live");
const switchUpscaler = callable("switch_upscaler");
const getLiveLog = callable("get_live_log");
const getMonitor = callable("get_monitor");
const clearLog = callable("clear_log");
const setLogging = callable("set_logging");

/**
 * Non-Steam games: the ones Steam runs but has no install folder for.
 *
 * Everything else in this plugin starts from an app manifest —
 * `appmanifest_<id>.acf` names the folder under `steamapps/common`, and that
 * is the game. A shortcut added by hand has none of that. Steam stores the
 * command line and nothing else, so asking it where the game is installed gets
 * no answer, and the library context menu's **OptiScaler Settings** entry
 * ended on "Steam 没有报告此游戏的安装文件夹" for every
 * one of them.
 *
 * The target is the answer. A shortcut points at an executable, and the folder
 * holding that executable is the folder OptiScaler goes into — it is where the
 * renderer lives, which is the only thing the install cares about. The folder
 * is worked out by the backend, which is the side that can look at the disk;
 * this module's job is to hand it whatever the client will say, because
 * `shortcuts.vdf` is flushed on Steam's schedule and a shortcut added this
 * session is not in it yet.
 */
/**
 * What the Steam client says about a shortcut, or null when it says nothing.
 *
 * `appDetailsStore` is the same undocumented store the launch-options read
 * falls back to — the one the library's own Properties dialog is built on —
 * and it is reached the same way, through a cast and a try. A Steam game has
 * no shortcut fields, so a null here is the ordinary answer for most of the
 * library rather than a failure.
 */
function readShortcut(appid) {
    const target = {};
    try {
        const details = globalThis.appDetailsStore?.GetAppDetails?.(appid);
        if (details?.strShortcutExe)
            target.exe = details.strShortcutExe;
        if (details?.strShortcutStartDir)
            target.start_dir = details.strShortcutStartDir;
        if (details?.strDisplayName)
            target.name = details.strDisplayName;
    }
    catch {
        /* the store is not there; the backend reads shortcuts.vdf instead */
    }
    if (!target.name) {
        try {
            const overview = appStore?.GetAppOverviewByAppID?.(appid);
            if (overview?.display_name)
                target.name = overview.display_name;
        }
        catch {
            /* no overview either, and the backend names it after its folder */
        }
    }
    return target.exe || target.start_dir ? target : null;
}
/**
 * Resolve one app id to its folder and install state, shortcut or not.
 *
 * Every caller of `find_running_game` goes through here rather than calling it
 * directly: a non-Steam game is not a special case of the library page, it is
 * a game that can be running, sitting in the Quick Access panel and listed
 * under Now Playing, and all three used to fail on it identically.
 */
function resolveGame(appid) {
    const id = Number(appid);
    const shortcut = Number.isFinite(id) ? readShortcut(id) : null;
    return findRunningGame(String(appid), shortcut ?? undefined);
}

const POLL_MS$1 = 4000;
function fromOverview(overview) {
    if (!overview)
        return null;
    const app = overview;
    if (typeof app.appid !== "number")
        return null;
    return {
        appid: app.appid,
        name: app.display_name || `App ${app.appid}`,
        gameid: app.gameid || String(app.appid),
    };
}
function currentApp() {
    try {
        return fromOverview(DFL.Router.MainRunningApp);
    }
    catch {
        return null;
    }
}
function describeAppId(appid) {
    try {
        const overview = fromOverview(appStore?.GetAppOverviewByAppID?.(appid));
        if (overview)
            return overview;
    }
    catch {
        /* non-Steam shortcuts have no overview */
    }
    return { appid, name: `App ${appid}`, gameid: String(appid) };
}
/**
 * The game Steam currently has running.
 *
 * Lifetime notifications only fire on change, and this panel is usually opened
 * while a game is already up, so the current app is read on mount and polled as
 * a safety net.
 */
function useRunningGame() {
    const [game, setGame] = SP_REACT.useState(() => currentApp());
    SP_REACT.useEffect(() => {
        let registration;
        try {
            registration = SteamClient?.GameSessions?.RegisterForAppLifetimeNotifications((notification) => {
                if (notification.bRunning) {
                    setGame(describeAppId(notification.unAppID));
                }
                else {
                    setGame((current) => current && current.appid === notification.unAppID ? currentApp() : current);
                }
            });
        }
        catch {
            /* not running inside the Steam client */
        }
        const poll = window.setInterval(() => {
            const running = currentApp();
            setGame((current) => {
                if (running?.appid === current?.appid)
                    return current;
                return running;
            });
        }, POLL_MS$1);
        return () => {
            registration?.unregister();
            window.clearInterval(poll);
        };
    }, []);
    return game;
}
function restartGame(game) {
    try {
        SteamClient.Apps.TerminateApp(game.gameid, false);
        window.setTimeout(() => {
            try {
                SteamClient.Apps.RunGame(game.gameid, "", -1, 100);
            }
            catch {
                /* the user can relaunch manually */
            }
        }, 2500);
        return true;
    }
    catch {
        return false;
    }
}
/**
 * What Steam currently passes this game, or null when it will not say.
 *
 * `GetAppLaunchOptions` is undocumented and **absent from some client builds
 * entirely** — which is not a rare edge to shrug at. On a Deck where it is
 * missing, every launch-options question the plugin asks answers itself with
 * "cannot tell", and every action it would take on the answer turns into
 * nothing at all: the install records nothing to put back, and removing
 * OptiScaler leaves its own override behind because it cannot see it. So the
 * client is asked two ways before giving up, and `launchOptions.ts` asks the
 * backend — which reads Steam's own config file — when both come back empty.
 */
async function readLaunchOptions(appid) {
    // Neither of these is part of the Apps interface @decky/ui declares; both are
    // read through a cast, the same way the library-menu patch reaches Steam's
    // own internals.
    try {
        const apps = SteamClient?.Apps;
        if (apps?.GetAppLaunchOptions) {
            const value = await apps.GetAppLaunchOptions(appid);
            if (typeof value === "string")
                return value;
        }
    }
    catch {
        /* fall through to the app details store */
    }
    try {
        // The store the Steam library's own Properties dialog reads its launch
        // options box out of, which is present on builds that have no getter.
        const details = globalThis.appDetailsStore?.GetAppDetails?.(appid);
        if (details && typeof details.strLaunchOptions === "string")
            return details.strLaunchOptions;
    }
    catch {
        /* the store is not there either; the backend is asked next */
    }
    return null;
}
/**
 * When Steam last ran this game, as a unix time, or null if it will not say.
 *
 * `rt_last_played` is on Steam's own app overview rather than anything decky
 * declares, so it is read through a cast and every caller has to cope with
 * null: a library scanned from a custom folder has no overview at all.
 */
function lastPlayed(appid) {
    if (!appid)
        return null;
    try {
        const overview = appStore?.GetAppOverviewByAppID?.(Number(appid));
        const value = overview?.rt_last_played;
        return typeof value === "number" && value > 0 ? value : null;
    }
    catch {
        return null;
    }
}
function setLaunchOptions(appid, options) {
    try {
        SteamClient.Apps.SetAppLaunchOptions(appid, options);
        return true;
    }
    catch {
        return false;
    }
}

const TONE_COLORS = {
    info: "#1a9fff",
    warn: "#e8a33d",
    error: "#e05c5c",
    success: "#5ba85b",
};
function Notice({ tone = "info", title, children, }) {
    // Focusable, not a plain div: the Steam UI only scrolls to follow the focused
    // element, so a notice sitting after the last control on a page is otherwise
    // unreachable with the D-pad and the page appears to stop scrolling there.
    return (SP_JSX.jsxs(DFL.Focusable, { focusWithinClassName: "gpfocuswithin", style: {
            borderLeft: `3px solid ${TONE_COLORS[tone]}`,
            background: "rgba(255,255,255,0.04)",
            padding: "8px 10px",
            margin: "6px 0",
            borderRadius: "3px",
            fontSize: "13px",
            lineHeight: 1.45,
        }, children: [title ? SP_JSX.jsx("div", { style: { fontWeight: 600, marginBottom: "2px" }, children: title }) : null, SP_JSX.jsx("div", { style: { opacity: 0.9 }, children: children })] }));
}
function KeyValue({ label, value }) {
    return (SP_JSX.jsxs("div", { style: {
            display: "flex",
            justifyContent: "space-between",
            gap: "12px",
            padding: "3px 0",
            fontSize: "13px",
        }, children: [SP_JSX.jsx("span", { style: { opacity: 0.65 }, children: label }), SP_JSX.jsx("span", { style: { textAlign: "right", wordBreak: "break-word" }, children: value })] }));
}
function Pill({ children, color }) {
    return (SP_JSX.jsx("span", { style: {
            display: "inline-block",
            padding: "1px 7px",
            borderRadius: "9px",
            fontSize: "11px",
            fontWeight: 600,
            background: color ?? "rgba(255,255,255,0.12)",
            marginRight: "5px",
            whiteSpace: "nowrap",
        }, children: children }));
}
function Mono({ children }) {
    return (SP_JSX.jsx("code", { style: { fontFamily: "monospace", fontSize: "12px", wordBreak: "break-all" }, children: children }));
}
/** A tappable row used for lists of libraries, games and folders. */
function RowButton({ onClick, label, description, right, disabled, }) {
    return (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.Field, { label: label, description: description, onClick: disabled ? undefined : onClick, onActivate: disabled ? undefined : onClick, focusable: !disabled, bottomSeparator: "standard", childrenLayout: "inline", childrenContainerWidth: "min", children: right }) }));
}
function Centered({ children }) {
    return (SP_JSX.jsx(DFL.Focusable, { style: { padding: "24px", textAlign: "center", opacity: 0.75 }, children: children }));
}

const GENERATED_OPTIONS = [
    {
        "section": "Upscalers",
        "key": "Dx11Upscaler",
        "label": "Dx11 超分器",
        "description": "选择 Dx11 游戏的超分器",
        "default": "fsr22",
        "type": "enum",
        "options": [
            "fsr22",
            "fsr31",
            "xess",
            "xess_12",
            "fsr21_12",
            "fsr22_12",
            "fsr31_12",
            "dlss"
        ],
        "optionLabels": {
            "fsr22": "fsr22 \u2014 native DX11",
            "fsr31": "fsr31 \u2014 native DX11",
            "xess": "xess \u2014 native DX11, Arc only",
            "xess_12": "xess_12 \u2014 dx11on12",
            "fsr21_12": "fsr21_12 \u2014 dx11on12",
            "fsr22_12": "fsr22_12 \u2014 dx11on12",
            "fsr31_12": "fsr31_12 \u2014 dx11on12, FSR4"
        }
    },
    {
        "section": "Upscalers",
        "key": "Dx12Upscaler",
        "label": "Dx12 超分器",
        "description": "选择 Dx12 游戏的超分器",
        "default": "xess",
        "type": "enum",
        "options": [
            "xess",
            "fsr21",
            "fsr22",
            "fsr31",
            "dlss"
        ],
        "optionLabels": {
            "fsr31": "fsr31 \u2014 also for FSR4"
        }
    },
    {
        "section": "Upscalers",
        "key": "VulkanUpscaler",
        "label": "Vulkan 超分器",
        "description": "选择 Vulkan 游戏的超分器",
        "default": "fsr22",
        "type": "enum",
        "options": [
            "fsr21",
            "fsr22",
            "fsr31",
            "xess",
            "fsr21_12",
            "fsr31_12",
            "dlss"
        ],
        "optionLabels": {
            "fsr21": "fsr21 \u2014 native VK",
            "fsr22": "fsr22 \u2014 native VK",
            "fsr31": "fsr31 \u2014 native VK",
            "xess": "xess \u2014 native VK",
            "fsr21_12": "fsr21_12 \u2014 VKon12",
            "fsr31_12": "fsr31_12 \u2014 VKon12, FSR4"
        }
    },
    {
        "section": "FrameGen",
        "key": "Enabled",
        "label": "Enabled",
        "description": "启用帧生成",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "FrameGen",
        "key": "FGInput",
        "label": "FG Input",
        "description": "Selected FG Input/Source dlssg     - Can be used with any FG Output. Supports Hudless out of the box. Limited to games that use Streamline v2 and DLSSG nukems    - Limited to FSR 3 FG. Requires DLSSG in the game. Supports Hudless out of the box. Uses Streamline swapchain for pacing. fsrfg     - Can be used with any FG Output. Supports Hudless out of the box. upscaler  - Upscaler must be enabled. Can be used with any FG Output, but might be imperfect with some. To prevent UI glitching, Hudfix is required fsrfg30   - Can be used with any FG Output. Supports Hudless out of the box.",
        "default": "nofg",
        "type": "enum",
        "options": [
            "nofg",
            "dlssg",
            "nukems",
            "fsrfg",
            "upscaler",
            "fsrfg30"
        ]
    },
    {
        "section": "FrameGen",
        "key": "FGOutput",
        "label": "FG Output",
        "description": "Selected FG Output fsrfg  - requires amd_fidelityfx_dx12.dll or amd_fidelityfx_loader_dx12.dll + amd_fidelityfx_framegeneration_dx12.dll xefg   - requires libxess_fg.dll, libxell.dll and latest fakenvapi dll nukems - requires dlssg_to_fsr3_amd_is_better.dll, AMD/Intel GPU users need to add fakenvapi as well",
        "default": "nofg",
        "type": "enum",
        "options": [
            "nofg",
            "fsrfg",
            "xefg",
            "nukems"
        ]
    },
    {
        "section": "FrameGen",
        "key": "FTInput",
        "label": "FT Input",
        "description": "Frametime source, would affect frame pacing 0: Input (DLSSG/FSRFG/OptiFG) | 1: Time between Present calls | 2: Zero (Only for XeFG)",
        "default": "0",
        "type": "bool"
    },
    {
        "section": "FrameGen",
        "key": "DebugView",
        "label": "调试视图",
        "description": "启用帧生成调试视图",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "FrameGen",
        "key": "DrawUIOverFG",
        "label": "在帧生成上绘制 UI",
        "description": "Draw UI over FG, requires Hudless and a UI texture, mostly for FSR FG",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "FrameGen",
        "key": "UIPremultipliedAlpha",
        "label": "UI Premultiplied Alpha",
        "description": "Sets the type of a provided UI texture, with DrawUIOverFG + FSR FG it will change how the UI looks",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "FrameGen",
        "key": "DisableHudless",
        "label": "Disable Hudless",
        "description": "Control Hudless, even if FG source provides one",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "FrameGen",
        "key": "DisableUI",
        "label": "Disable UI",
        "description": "Control a UI texture, even if FG source provides one",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "FrameGen",
        "key": "SkipReset",
        "label": "Skip Reset",
        "description": "Ignores Reset signals coming from FG inputs",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "FrameGen",
        "key": "RectLeft",
        "label": "Rect Left",
        "description": "Defines FG rectangle",
        "default": "whole screen",
        "type": "int"
    },
    {
        "section": "FrameGen",
        "key": "RectTop",
        "label": "Rect Top",
        "description": "",
        "type": "int",
        "default": "auto",
        "inheritedFrom": "RectLeft"
    },
    {
        "section": "FrameGen",
        "key": "RectWidth",
        "label": "Rect Width",
        "description": "",
        "type": "int",
        "default": "auto",
        "inheritedFrom": "RectTop"
    },
    {
        "section": "FrameGen",
        "key": "RectHeight",
        "label": "Rect Height",
        "description": "",
        "type": "int",
        "default": "auto",
        "inheritedFrom": "RectWidth"
    },
    {
        "section": "FrameGen",
        "key": "AllowedFrameAhead",
        "label": "Allowed Frame Ahead",
        "description": "Number of frames the FG is allowed to be ahead of the game Might prevent FG on/off switching but also might cause issues",
        "default": "1",
        "type": "int",
        "min": 1,
        "max": 3
    },
    {
        "section": "FrameGen",
        "key": "DepthValidNow",
        "label": "Depth Valid Now",
        "description": "Always tag Depth as ValidNow Will use more VRAM but needed for Uniscaler",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "FrameGen",
        "key": "VelocityValidNow",
        "label": "Velocity Valid Now",
        "description": "Always tag Velocity as ValidNow Will use more VRAM but needed for Uniscaler",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "FrameGen",
        "key": "HudlessValidNow",
        "label": "Hudless Valid Now",
        "description": "Always tag Hudless as ValidNow Will use more VRAM but needed for Uniscaler",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "FrameGen",
        "key": "OnlyAcceptFirstHudless",
        "label": "Only Accept First Hudless",
        "description": "If source tags more than one hudless only use first one",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "FrameGen",
        "key": "PreserveSwapChain",
        "label": "Preserve Swap Chain",
        "description": "Preserve and prevent releasing FG swapchain Might prevents crashes when releasing swapchain",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "FrameGen",
        "key": "SkipResizeBuffers",
        "label": "Skip Resize Buffers",
        "description": "Skip ResizeBuffers call to swapchain If old and new descriptions are the same Prevents crashes after ResizeBuffers calls",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "FrameGen",
        "key": "ModifyBufferState",
        "label": "Modify Buffer State",
        "description": "Normally after ResizeBuffers call swapchain buffers should be in state COMMON, when this option enabled OptiScaler will try to set swapchain buffer states when skipping ResizeBuffers call Might cause crashes or fix them",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "FrameGen",
        "key": "ModifySCIndex",
        "label": "Modify SC Index",
        "description": "Normally after ResizeBuffers call swapchain current index should be 0, when this option enabled OptiScaler will try to set swapchain index by calling present until index reaches 0 Might cause crashes or fix them",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "FSRFG",
        "key": "DebugTearLines",
        "label": "Debug Tear Lines",
        "description": "Enables FSR3.1 Frame Generation Tear Lines",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "FSRFG",
        "key": "DebugResetLines",
        "label": "Debug Reset Lines",
        "description": "Enables FSR3.1 Frame Generation interpolation skip lines",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "FSRFG",
        "key": "DebugPacingLines",
        "label": "Debug Pacing Lines",
        "description": "Enables FSR3.1 Frame Generation pacing lines",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "FSRFG",
        "key": "AllowAsync",
        "label": "Allow Async",
        "description": "Enables Async FSR3.1 Frame Generation",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "FSRFG",
        "key": "UseMutexForSwapchain",
        "label": "Use Mutex For Swapchain",
        "description": "Enables usage of mutex for FG swapchain present calls Disabling it might improve performance in cost of stability",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "FSRFG",
        "key": "FramePacingTuning",
        "label": "Frame Pacing Tuning",
        "description": "Frame Pace Tuning Enables custom Frame Pace Tuning parameters",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "FSRFG",
        "key": "FPTSafetyMarginInMs",
        "label": "FPT Safety Margin In Ms",
        "description": "This info is from: https://github.com/GPUOpen-LibrariesAndSDKs/FidelityFX-SDK/blob/54fbaafdc34716811751bea5032700e78f5a0f33/ffx-api/include/ffx_api/ffx_api_types.h#L197 Default Tuning safetyMarginInMs==0.1ms and varianceFactor==0.1. Tuning set A safetyMarginInMs==0.75ms, and varianceFactor==0.1. Tuning Set B safetyMarginInMs==0.01ms and varianceFactor==0.3. If your game when using FG, frame rate is running at unexpectly low frame rate, after gradual transition from rendering complex to easy scene complexity, you could try setting \"Tuning Set B\" to recover lost FPS at cost of a bit higher variance. OptiScaler will use Tuning B as default Frame Pace Tuning Sets safety margin",
        "default": "0.01",
        "type": "float"
    },
    {
        "section": "FSRFG",
        "key": "FPTVarianceFactor",
        "label": "FPT Variance Factor",
        "description": "Frame Pace Tuning Sets variance factor",
        "default": "0.3",
        "type": "float",
        "min": 0.0,
        "max": 1.0
    },
    {
        "section": "FSRFG",
        "key": "FPTHybridSpin",
        "label": "FPT Hybrid Spin",
        "description": "Frame Pace Tuning Allows pacing spinlock to sleep, should reduce CPU usage Might cause slow ramp up of FPS",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "FSRFG",
        "key": "FPTHybridSpinTime",
        "label": "FPT Hybrid Spin Time",
        "description": "Frame Pace Tuning How long to spin if FPTHybridSpin is true. Measured in timer resolution units. Not recommended to go below 2. Will result in frequent overshoots",
        "default": "2",
        "type": "int",
        "min": 0
    },
    {
        "section": "FSRFG",
        "key": "FPTWaitForSingleObjectOnFence",
        "label": "FPT Wait For Single Object On Fence",
        "description": "Frame Pace Tuning Allows WaitForSingleObject instead of spinning for fence value",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "FSRFG",
        "key": "EnableWatermark",
        "label": "Enable Watermark",
        "description": "Enable FSR-FG Redstone Watermark",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "XeFG",
        "key": "IgnoreInitChecks",
        "label": "Ignore Init Checks",
        "description": "Skips pre ini checks for XeFG Might cause bad IQ or crashes!",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "XeFG",
        "key": "InterpolationCount",
        "label": "Interpolation Count",
        "description": "Sets interpolated frame count (MFG)",
        "default": "1",
        "type": "enum",
        "options": [
            "1",
            "2",
            "3"
        ],
        "optionLabels": {
            "1": "2X",
            "2": "3X",
            "3": "4X"
        }
    },
    {
        "section": "XeFG",
        "key": "DepthInverted",
        "label": "Depth Inverted",
        "description": "XeFG DepthInverted flag",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "XeFG",
        "key": "UIComposition",
        "label": "UI Composition",
        "description": "Disable UI interpolation Only works when hudless is provided",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "XeFG",
        "key": "JitteredMV",
        "label": "Jittered MV",
        "description": "XeFG JitteredMV flag",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "XeFG",
        "key": "HighResMV",
        "label": "High Res MV",
        "description": "XeFG HighResMV flag",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "XeFG",
        "key": "DebugView",
        "label": "调试视图",
        "description": "Enables XeFG debug squares",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "XeFG",
        "key": "ForceBorderless",
        "label": "Force Borderless",
        "description": "Forces Borderless mode instead of Exclusive Fullscreen It might cause stability issues on mode changes or IQ issues when exclusive fullscreen mode is smaller than diplay resolution",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "OptiFG",
        "key": "DisableHUDFix",
        "label": "Disable HUD Fix",
        "description": "Disables HUDFix resource tracking along with reducing CPU overhead when used with ML Frame Generators which handle HUD elements",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "OptiFG",
        "key": "HUDFix",
        "label": "HUD Fix",
        "description": "Enables HUDFix Hudless tracking for Frame Generation Might cause crashes, especially with Async",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "OptiFG",
        "key": "HUDLimit",
        "label": "HUD Limit",
        "description": "Delays HUDless image capture Might cause crashes, especially if set too high!",
        "default": "1",
        "type": "int",
        "min": 1
    },
    {
        "section": "OptiFG",
        "key": "HUDFixExtended",
        "label": "HUD Fix Extended",
        "description": "Extended HUDless checks for more image formats Might cause crash and slowdowns.",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "OptiFG",
        "key": "HudfixDisableRTV",
        "label": "Hudfix Disable RTV",
        "description": "Do not use CreateRenderTargetView for resource tracking",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "OptiFG",
        "key": "HudfixDisableSRV",
        "label": "Hudfix Disable SRV",
        "description": "Do not use CreateShaderResourceView for resource tracking",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "OptiFG",
        "key": "HudfixDisableUAV",
        "label": "Hudfix Disable UAV",
        "description": "Do not use CreateUnorderedAccessView for resource tracking",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "OptiFG",
        "key": "HudfixDisableOM",
        "label": "Hudfix Disable OM",
        "description": "Do not use OMSetRenderTargets for resource tracking",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "OptiFG",
        "key": "HudfixDisableSCR",
        "label": "Hudfix Disable SCR",
        "description": "Do not use SetComputeRootDescriptorTable for resource tracking",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "OptiFG",
        "key": "HudfixDisableSGR",
        "label": "Hudfix Disable SGR",
        "description": "Do not use SetGraphicsRootDescriptorTable for resource tracking",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "OptiFG",
        "key": "HudfixDisableDI",
        "label": "Hudfix Disable DI",
        "description": "Do not use DrawInstanced for resource tracking",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "OptiFG",
        "key": "HudfixDisableDII",
        "label": "Hudfix Disable DII",
        "description": "Do not use DrawIndexedInstanced for resource tracking",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "OptiFG",
        "key": "HudfixDisableDispatch",
        "label": "Hudfix Disable Dispatch",
        "description": "Do not use Dispatch for resource tracking",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "OptiFG",
        "key": "HUDFixDontUseSwapchainBuffers",
        "label": "HUD Fix Dont Use Swapchain Buffers",
        "description": "Prevent swapchain buffers to be used as Hudless Might help fixing overlay issues but also might reduce compatibility",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "OptiFG",
        "key": "HUDFixRelaxedResolutionCheck",
        "label": "HUD Fix Relaxed Resolution Check",
        "description": "Relax resolution checks for Hudless by 32 pixels Helps games which use black borders for some resolutions and screen ratios (e.g. Witcher 3)",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "OptiFG",
        "key": "HUDFixImmediate",
        "label": "HUD Fix Immediate",
        "description": "Enables capturing of resources before shader execution. Increase hudless capture chances but might cause capturing of unnecessary resources.",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "OptiFG",
        "key": "AlwaysTrackHeaps",
        "label": "Always Track Heaps",
        "description": "Resource tracking is always enabled regardless of Hudfix setting Might cause performance issues but disabling might cause stability issues",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "OptiFG",
        "key": "UseShards",
        "label": "Use Shards",
        "description": "Instead of single mutex use shards for tracking resources Might improve performance on heavy multithreaded games",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "OptiFG",
        "key": "ResourceBlocking",
        "label": "Resource Blocking",
        "description": "Block rarely used resources from using as hudless to prevent flickers and other issues",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "OptiFG",
        "key": "MakeDepthCopy",
        "label": "Make Depth Copy",
        "description": "Makes a copy of Depth to be used with Hudfix FG call Setting it false most probably cause occasional garbling",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "OptiFG",
        "key": "EnableDepthScale",
        "label": "Enable Depth Scale",
        "description": "Scale depth buffer according to DepthScaleMax value Fixes broken depth buffer info for DLSS-D + UE",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "OptiFG",
        "key": "DepthScaleMax",
        "label": "Depth Scale Max",
        "description": "Scale value for EnableDepthScale Depth value will be divided to this value",
        "default": "10000.0",
        "type": "float"
    },
    {
        "section": "OptiFG",
        "key": "MakeMVCopy",
        "label": "Make MV Copy",
        "description": "Makes a copy of motion vectors to be used with Hudfix FG call Setting it false most probably cause occasional garbling",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "OptiFG",
        "key": "ResourceFlip",
        "label": "Resource Flip",
        "description": "Flip Depth & Velocity textures This should fix OptiFG issues with Unity games",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "OptiFG",
        "key": "ResourceFlipOffset",
        "label": "Resource Flip Offset",
        "description": "Flip Depth & Velocity textures according to interpolation area This should fix OptiFG issues with Unity games",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "OptiFG",
        "key": "AlwaysCaptureFSRFGSwapchain",
        "label": "Always Capture FSRFG Swapchain",
        "description": "Always captures and swaps FSR-FG 3.1 swapchain with selected output This should fix double present call issue with games create but not use FSR-FG swapchain (Silent Hill f)",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Inputs",
        "key": "EnableDlssInputs",
        "label": "Enable Dlss Inputs",
        "description": "OptiScaler will hook (nvngx.dll) and use Dlss Inputs",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "Inputs",
        "key": "EnableXeSSInputs",
        "label": "Enable Xe SS Inputs",
        "description": "OptiScaler will hook (libxess.dll) and use XeSS Inputs",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "Inputs",
        "key": "EnableFsr2Inputs",
        "label": "Enable Fsr2 Inputs",
        "description": "OptiScaler will hook Fsr2 Inputs",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "Inputs",
        "key": "UseFsr2Dx11Inputs",
        "label": "Use Fsr2 Dx11 Inputs",
        "description": "OptiScaler will hook Fsr2 Dx11 Inputs instead of Dx12 one",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Inputs",
        "key": "UseFsr2VulkanInputs",
        "label": "Use Fsr2 Vulkan Inputs",
        "description": "OptiScaler will hook Fsr2 Vulkan Inputs instead of Dx11 & Dx12 ones",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Inputs",
        "key": "UseFsr2Inputs",
        "label": "Use Fsr2 Inputs",
        "description": "OptiScaler will use Fsr2 Inputs",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "Inputs",
        "key": "Fsr2Pattern",
        "label": "Fsr2 Pattern",
        "description": "Try to find FSR2 methods with pattern matching Will slow down the loading of the game",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Inputs",
        "key": "EnableFsr3Inputs",
        "label": "Enable Fsr3 Inputs",
        "description": "OptiScaler will hook Fsr3 Inputs",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "Inputs",
        "key": "UseFsr3Inputs",
        "label": "Use Fsr3 Inputs",
        "description": "OptiScaler will use Fsr3 Inputs",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "Inputs",
        "key": "Fsr3Pattern",
        "label": "Fsr3 Pattern",
        "description": "Try to find FSR3 methods with pattern matching Will slow down the loading of the game",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Inputs",
        "key": "EnableFfxInputs",
        "label": "Enable Ffx Inputs",
        "description": "OptiScaler will hook FidelityFX (amd_fidelityfx_dx12.dll) API Inputs",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "Inputs",
        "key": "UseFfxInputs",
        "label": "Use Ffx Inputs",
        "description": "OptiScaler will use FidelityFX API Inputs",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "Inputs",
        "key": "EnableHotSwapping",
        "label": "Enable Hot Swapping",
        "description": "Enables hot swapping between games FSR3.1 upscaler and OptiScaler's selected upscaler",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "FSRFGInputs",
        "key": "SkipConfigForHudless",
        "label": "Skip Config For Hudless",
        "description": "Do not use Hudless set at ffxConfig",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "FSRFGInputs",
        "key": "SkipDispatchForHudless",
        "label": "Skip Dispatch For Hudless",
        "description": "Do not use Hudless set at ffxDispatch",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Framerate",
        "key": "FramerateLimit",
        "label": "Framerate Limit",
        "description": "Frame rate limit that uses Reflex, therefore the game has to support Reflex and have it enabled AMD users can use Fakenvapi to get this feature working",
        "default": "0.0",
        "type": "float"
    },
    {
        "section": "XeSS",
        "key": "BuildPipelines",
        "label": "Build Pipelines",
        "description": "Building pipeline for XeSS before init",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "XeSS",
        "key": "CreateHeaps",
        "label": "Create Heaps",
        "description": "Creating heap objects for XeSS before init",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "XeSS",
        "key": "NetworkModel",
        "label": "Network Model",
        "description": "Select XeSS network model Currently doesn't seem to do anything",
        "default": "0",
        "type": "enum",
        "options": [
            "0",
            "1",
            "2",
            "3",
            "4",
            "5"
        ],
        "optionLabels": {
            "0": "KPSS",
            "1": "Splat",
            "2": "Model 3",
            "3": "Model 4",
            "4": "Model 5",
            "5": "Model 6"
        }
    },
    {
        "section": "FSR",
        "key": "VerticalFov",
        "label": "Vertical Fov",
        "description": "Sets camera vertical FOV value for FSR and FSR FG",
        "default": "60.0",
        "type": "float",
        "min": 0.0,
        "max": 180.0
    },
    {
        "section": "FSR",
        "key": "HorizontalFov",
        "label": "Horizontal Fov",
        "description": "If Vertical FOV is not defined will be used to calculate Vertical FOV",
        "default": "off",
        "type": "float",
        "min": 0.0,
        "max": 180.0
    },
    {
        "section": "FSR",
        "key": "CameraNear",
        "label": "Camera Near",
        "description": "Sets camera near value for FSR and FSR FG",
        "default": "0.1",
        "type": "float",
        "min": 0.0
    },
    {
        "section": "FSR",
        "key": "CameraFar",
        "label": "Camera Far",
        "description": "Sets camera far value for FSR and FSR FG",
        "default": "10000.0",
        "type": "float",
        "min": 0.0
    },
    {
        "section": "FSR",
        "key": "UseFsrInputValues",
        "label": "Use Fsr Input Values",
        "description": "Enables usage of camera values (near, far, FOV) received from FSR2/3 or FFX inputs",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "FSR",
        "key": "DebugView",
        "label": "调试视图",
        "description": "Enables Debug View for FSR3.X upscaler",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "FSR",
        "key": "UpscalerIndex",
        "label": "Upscaler Index",
        "description": "Selects upscaler backend for FSR3.X/4",
        "default": "0",
        "type": "enum",
        "options": [
            "0",
            "1",
            "2"
        ],
        "optionLabels": {
            "0": "FSR 4.0.2",
            "1": "FSR 3.1.5",
            "2": "FSR 2.3.4"
        }
    },
    {
        "section": "FSR",
        "key": "FGIndex",
        "label": "FG Index",
        "description": "Selects FG backend for FFX",
        "default": "0",
        "type": "enum",
        "options": [
            "0",
            "1"
        ],
        "optionLabels": {
            "0": "FSR 4.0.0",
            "1": "FSR 3.1.6"
        }
    },
    {
        "section": "FSR",
        "key": "VelocityFactor",
        "label": "Velocity Factor",
        "description": "Sets Velocity Factor for FSR3.1.1 and above Value of 0.0f can improve temporal stability of bright pixels.",
        "default": "1.0",
        "type": "float",
        "min": 0.0,
        "max": 1.0
    },
    {
        "section": "FSR",
        "key": "ReactiveScale",
        "label": "Reactive Scale",
        "description": "Sets Reactiveness Scale for FSR3.1.4 and above Meant for development purpose to test if writing a larger value to reactive mask, reduces ghosting",
        "default": "1.0",
        "type": "float"
    },
    {
        "section": "FSR",
        "key": "ShadingScale",
        "label": "Shading Scale",
        "description": "Sets Shading Scale for FSR3.1.4 and above Increasing this scales fsr3.1 computed shading change value at read to have higher reactiveness.",
        "default": "1.0",
        "type": "float"
    },
    {
        "section": "FSR",
        "key": "AccAddPerFrame",
        "label": "Acc Add Per Frame",
        "description": "Sets Accumulation added per frame for FSR3.1.4 and above Corresponds to amount of accumulation added per frame at pixel coordinate where disocclusion occurred or when reactive mask value is > 0.0f. Decreasing this and drawing the ghosting object (IE no mv) to reactive mask with value close to 1.0f can decrease temporal ghosting. Decreasing this value could result in more thin feature pixels flickering.",
        "default": "0.333",
        "type": "float",
        "min": 0.0,
        "max": 1.0
    },
    {
        "section": "FSR",
        "key": "MinDisOccAcc",
        "label": "Min Dis Occ Acc",
        "description": "Sets Minimum Disocclusion Accumulation for FSR3.1.4 and above Increasing this value may reduce white pixel temporal flickering around swaying thin objects that are disoccluding one another often. Too high value may increase ghosting. A sufficiently negative value means for pixel coordinate at frame N that is disoccluded, add fAccumulationAddedPerFrame starting at frame N+2.",
        "default": "-0.333",
        "type": "float",
        "min": -1,
        "max": 1.0
    },
    {
        "section": "FSR",
        "key": "UseReactiveMaskForTransparency",
        "label": "Use Reactive Mask For Transparency",
        "description": "Use raw DLSS reactive mask as transparency mask",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "FSR",
        "key": "DlssReactiveMaskBias",
        "label": "Dlss Reactive Mask Bias",
        "description": "Bias to apply DLSS reactive mask when using with FSR Higher the value, more bias on new frame",
        "default": "0.45",
        "type": "float",
        "min": 0.0,
        "max": 0.9
    },
    {
        "section": "FSR",
        "key": "Fsr4Update",
        "label": "Fsr4 Update",
        "description": "Enables updating of FSR3.X to FSR4",
        "default": "auto",
        "type": "bool"
    },
    {
        "section": "FSR",
        "key": "Fsr4ForceEnableInt8",
        "label": "Fsr4 Force Enable Int8",
        "description": "Enables INT8 model for all GPUs",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "FSR",
        "key": "Fsr4Preset",
        "label": "Fsr4 Preset",
        "description": "Select internal FSR4 preset to use",
        "default": "game's default",
        "type": "enum",
        "options": [
            "0",
            "1",
            "2",
            "3",
            "4",
            "5"
        ],
        "optionLabels": {
            "0": "For FSR Native AA",
            "1": "Ultra Quality",
            "2": "Balanced",
            "3": "Performance",
            "4": "DRS",
            "5": "Ultra Performance"
        }
    },
    {
        "section": "FSR",
        "key": "Fsr4EnableDebugView",
        "label": "Fsr4 Enable Debug View",
        "description": "Enable FSR4 Debug View visualization Might consume more VRAM",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "FSR",
        "key": "Fsr4EnableWatermark",
        "label": "Fsr4 Enable Watermark",
        "description": "Enable FSR4 Watermark",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "FSR",
        "key": "Fsr4DoNotLoadAmdxc64",
        "label": "Fsr4 Do Not Load Amdxc64",
        "description": "Prevents OptiScaler from loading amdxc64.dll",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "FSR",
        "key": "FsrNonLinearColorSpace",
        "label": "Fsr Non Linear Color Space",
        "description": "Indicates input color resource uses Non-Linear color space Might improve IQ of FSR4",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "FSR",
        "key": "FsrNonLinearSRGB",
        "label": "Fsr Non Linear SRGB",
        "description": "Indicates input color resource contains perceptual sRGB colors Might improve IQ of FSR4",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "FSR",
        "key": "FsrNonLinearPQ",
        "label": "Fsr Non Linear PQ",
        "description": "Indicates input color resource contains perceptual PQ colors Might improve IQ of FSR4",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "FSR",
        "key": "FsrAgilitySDKUpgrade",
        "label": "Fsr Agility SDK Upgrade",
        "description": "Updates the DirectX 12 Agility SDK Enabling the use of FSR4 on Windows 10 in older titles like Cyberpunk 2077 You MUST copy D3D12_OptiScaler folder next to game's exe!",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "DLSS",
        "key": "Enabled",
        "label": "Enabled",
        "description": "Enables calls to original NVNGX",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "DLSS",
        "key": "RenderPresetOverride",
        "label": "Render Preset Override",
        "description": "Set this to true to enable custom render preset overrides",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "DLSS",
        "key": "RenderPresetForAll",
        "label": "Render Preset For All",
        "description": "Render presets for quality settings Depends on DLSS version, but most recent order is",
        "default": "0",
        "type": "enum",
        "options": [
            "0",
            "1",
            "2",
            "3",
            "4",
            "5",
            "6",
            "7"
        ],
        "optionLabels": {
            "0": "Default",
            "1": "A",
            "2": "B",
            "3": "C",
            "4": "D",
            "5": "E",
            "6": "F",
            "7": "G"
        }
    },
    {
        "section": "DLSS",
        "key": "RenderPresetDLAA",
        "label": "Render Preset DLAA",
        "description": "",
        "type": "enum",
        "options": [
            "0",
            "1",
            "2",
            "3",
            "4",
            "5",
            "6",
            "7"
        ],
        "optionLabels": {
            "0": "Default",
            "1": "A",
            "2": "B",
            "3": "C",
            "4": "D",
            "5": "E",
            "6": "F",
            "7": "G"
        },
        "default": "auto",
        "inheritedFrom": "RenderPresetForAll"
    },
    {
        "section": "DLSS",
        "key": "RenderPresetUltraQuality",
        "label": "Render Preset Ultra Quality",
        "description": "",
        "type": "enum",
        "options": [
            "0",
            "1",
            "2",
            "3",
            "4",
            "5",
            "6",
            "7"
        ],
        "optionLabels": {
            "0": "Default",
            "1": "A",
            "2": "B",
            "3": "C",
            "4": "D",
            "5": "E",
            "6": "F",
            "7": "G"
        },
        "default": "auto",
        "inheritedFrom": "RenderPresetDLAA"
    },
    {
        "section": "DLSS",
        "key": "RenderPresetQuality",
        "label": "Render Preset Quality",
        "description": "",
        "type": "enum",
        "options": [
            "0",
            "1",
            "2",
            "3",
            "4",
            "5",
            "6",
            "7"
        ],
        "optionLabels": {
            "0": "Default",
            "1": "A",
            "2": "B",
            "3": "C",
            "4": "D",
            "5": "E",
            "6": "F",
            "7": "G"
        },
        "default": "auto",
        "inheritedFrom": "RenderPresetUltraQuality"
    },
    {
        "section": "DLSS",
        "key": "RenderPresetBalanced",
        "label": "Render Preset Balanced",
        "description": "",
        "type": "enum",
        "options": [
            "0",
            "1",
            "2",
            "3",
            "4",
            "5",
            "6",
            "7"
        ],
        "optionLabels": {
            "0": "Default",
            "1": "A",
            "2": "B",
            "3": "C",
            "4": "D",
            "5": "E",
            "6": "F",
            "7": "G"
        },
        "default": "auto",
        "inheritedFrom": "RenderPresetQuality"
    },
    {
        "section": "DLSS",
        "key": "RenderPresetPerformance",
        "label": "Render Preset Performance",
        "description": "",
        "type": "enum",
        "options": [
            "0",
            "1",
            "2",
            "3",
            "4",
            "5",
            "6",
            "7"
        ],
        "optionLabels": {
            "0": "Default",
            "1": "A",
            "2": "B",
            "3": "C",
            "4": "D",
            "5": "E",
            "6": "F",
            "7": "G"
        },
        "default": "auto",
        "inheritedFrom": "RenderPresetBalanced"
    },
    {
        "section": "DLSS",
        "key": "RenderPresetUltraPerformance",
        "label": "Render Preset Ultra Performance",
        "description": "",
        "type": "enum",
        "options": [
            "0",
            "1",
            "2",
            "3",
            "4",
            "5",
            "6",
            "7"
        ],
        "optionLabels": {
            "0": "Default",
            "1": "A",
            "2": "B",
            "3": "C",
            "4": "D",
            "5": "E",
            "6": "F",
            "7": "G"
        },
        "default": "auto",
        "inheritedFrom": "RenderPresetPerformance"
    },
    {
        "section": "DLSS",
        "key": "UseGenericAppIdWithDlss",
        "label": "Use Generic App Id With Dlss",
        "description": "Use generic appid with NGX, fixes OptiScaler preset override not working with certain games",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "DLSSD",
        "key": "RenderPresetOverride",
        "label": "Render Preset Override",
        "description": "Set this to true to enable custom render preset overrides",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "DLSSD",
        "key": "RenderPresetForAll",
        "label": "Render Preset For All",
        "description": "Render presets for quality settings Depends on DLSSD version, but most recent order is",
        "default": "0",
        "type": "enum",
        "options": [
            "0",
            "1",
            "2",
            "3",
            "4",
            "5"
        ],
        "optionLabels": {
            "0": "Default",
            "1": "A",
            "2": "B",
            "3": "C",
            "4": "D",
            "5": "E"
        }
    },
    {
        "section": "DLSSD",
        "key": "RenderPresetDLAA",
        "label": "Render Preset DLAA",
        "description": "",
        "type": "enum",
        "options": [
            "0",
            "1",
            "2",
            "3",
            "4",
            "5"
        ],
        "optionLabels": {
            "0": "Default",
            "1": "A",
            "2": "B",
            "3": "C",
            "4": "D",
            "5": "E"
        },
        "default": "auto",
        "inheritedFrom": "RenderPresetForAll"
    },
    {
        "section": "DLSSD",
        "key": "RenderPresetUltraQuality",
        "label": "Render Preset Ultra Quality",
        "description": "",
        "type": "enum",
        "options": [
            "0",
            "1",
            "2",
            "3",
            "4",
            "5"
        ],
        "optionLabels": {
            "0": "Default",
            "1": "A",
            "2": "B",
            "3": "C",
            "4": "D",
            "5": "E"
        },
        "default": "auto",
        "inheritedFrom": "RenderPresetDLAA"
    },
    {
        "section": "DLSSD",
        "key": "RenderPresetQuality",
        "label": "Render Preset Quality",
        "description": "",
        "type": "enum",
        "options": [
            "0",
            "1",
            "2",
            "3",
            "4",
            "5"
        ],
        "optionLabels": {
            "0": "Default",
            "1": "A",
            "2": "B",
            "3": "C",
            "4": "D",
            "5": "E"
        },
        "default": "auto",
        "inheritedFrom": "RenderPresetUltraQuality"
    },
    {
        "section": "DLSSD",
        "key": "RenderPresetBalanced",
        "label": "Render Preset Balanced",
        "description": "",
        "type": "enum",
        "options": [
            "0",
            "1",
            "2",
            "3",
            "4",
            "5"
        ],
        "optionLabels": {
            "0": "Default",
            "1": "A",
            "2": "B",
            "3": "C",
            "4": "D",
            "5": "E"
        },
        "default": "auto",
        "inheritedFrom": "RenderPresetQuality"
    },
    {
        "section": "DLSSD",
        "key": "RenderPresetPerformance",
        "label": "Render Preset Performance",
        "description": "",
        "type": "enum",
        "options": [
            "0",
            "1",
            "2",
            "3",
            "4",
            "5"
        ],
        "optionLabels": {
            "0": "Default",
            "1": "A",
            "2": "B",
            "3": "C",
            "4": "D",
            "5": "E"
        },
        "default": "auto",
        "inheritedFrom": "RenderPresetBalanced"
    },
    {
        "section": "DLSSD",
        "key": "RenderPresetUltraPerformance",
        "label": "Render Preset Ultra Performance",
        "description": "",
        "type": "enum",
        "options": [
            "0",
            "1",
            "2",
            "3",
            "4",
            "5"
        ],
        "optionLabels": {
            "0": "Default",
            "1": "A",
            "2": "B",
            "3": "C",
            "4": "D",
            "5": "E"
        },
        "default": "auto",
        "inheritedFrom": "RenderPresetPerformance"
    },
    {
        "section": "Nukems",
        "key": "MakeDepthCopy",
        "label": "Make Depth Copy",
        "description": "Fix broken visuals in some games (mostly non-UE) on AMD GPUs under Windows Can cause stutters, so best to use only when necessary and mentioned",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Libraries",
        "key": "OptiDllPath",
        "label": "Opti Dll Path",
        "description": "Main folder for OptiScaler to check dll files below",
        "default": ".\\",
        "type": "string"
    },
    {
        "section": "Libraries",
        "key": "NvngxPath",
        "label": "Nvngx Path",
        "description": "Options below for overriding path per dll nvngx.dll or _nvngx.dll",
        "default": "auto",
        "type": "string"
    },
    {
        "section": "Libraries",
        "key": "NvngxDlssPath",
        "label": "Nvngx Dlss Path",
        "description": "nvngx_dlss.dll",
        "default": "auto",
        "type": "string"
    },
    {
        "section": "Libraries",
        "key": "NvapiPath",
        "label": "Nvapi Path",
        "description": "nvapi64.dll or fakenvapi.dll",
        "default": "auto",
        "type": "string"
    },
    {
        "section": "Libraries",
        "key": "FfxDx12Path",
        "label": "Ffx Dx12 Path",
        "description": "amd_fidelityfx_dx12.dll or amd_fidelityfx_loader_dx12.dll",
        "default": "auto",
        "type": "string"
    },
    {
        "section": "Libraries",
        "key": "FfxDx12SRPath",
        "label": "Ffx Dx12 SR Path",
        "description": "amd_fidelityfx_upscaler_dx12.dll",
        "default": "auto",
        "type": "string"
    },
    {
        "section": "Libraries",
        "key": "FfxDx12FGPath",
        "label": "Ffx Dx12 FG Path",
        "description": "amd_fidelityfx_framegeneration_dx12.dll",
        "default": "auto",
        "type": "string"
    },
    {
        "section": "Libraries",
        "key": "FfxDx12RRPath",
        "label": "Ffx Dx12 RR Path",
        "description": "amd_fidelityfx_denoiser_dx12.dll",
        "default": "auto",
        "type": "string"
    },
    {
        "section": "Libraries",
        "key": "FfxDx12RCPath",
        "label": "Ffx Dx12 RC Path",
        "description": "amd_fidelityfx_radiancecache_dx12.dll",
        "default": "auto",
        "type": "string"
    },
    {
        "section": "Libraries",
        "key": "FfxVkPath",
        "label": "Ffx Vk Path",
        "description": "amd_fidelityfx_vk.dll",
        "default": "auto",
        "type": "string"
    },
    {
        "section": "Libraries",
        "key": "XeSSPath",
        "label": "Xe SS Path",
        "description": "libxess.dll",
        "default": "auto",
        "type": "string"
    },
    {
        "section": "Libraries",
        "key": "XeFGPath",
        "label": "Xe FG Path",
        "description": "libxess_fg.dll",
        "default": "auto",
        "type": "string"
    },
    {
        "section": "Libraries",
        "key": "XeLLPath",
        "label": "Xe LL Path",
        "description": "libxell.dll",
        "default": "auto",
        "type": "string"
    },
    {
        "section": "Libraries",
        "key": "XeSSDx11Path",
        "label": "Xe SS Dx11 Path",
        "description": "libxess_dx11.dll",
        "default": "auto",
        "type": "string"
    },
    {
        "section": "Libraries",
        "key": "NvngxFeaturePath",
        "label": "Nvngx Feature Path",
        "description": "This path will be added to paths of Nvngx during init",
        "default": "auto",
        "type": "string"
    },
    {
        "section": "Menu",
        "key": "OverlayMenu",
        "label": "Overlay Menu",
        "description": "Enables new Overlay ImGui menus without this option OptiScaler will disable all FG features",
        "default": "when OptiScaler is nvngx.dll false otherwise true",
        "type": "bool"
    },
    {
        "section": "Menu",
        "key": "Scale",
        "label": "Scale",
        "description": "In-game ImGui menu scale",
        "default": "1.0",
        "type": "float",
        "min": 0.5,
        "max": 2.0
    },
    {
        "section": "Menu",
        "key": "ShortcutKey",
        "label": "Shortcut Key",
        "description": "Shortcut key for opening menu For all keycode values, you can check this address Match Description with key Value https://learn.microsoft.com/en-us/windows/win32/inputdev/virtual-key-codes Integer value - Default (auto) is 0x2D which equals VK_INSERT/Insert key, previous default key was 0x24 -> VK_HOME/Home key If you want to use e.g. VK_BACK/Backspace key, that would be 0x08 - set ShortcutKey=0x08",
        "default": "auto",
        "type": "keycode"
    },
    {
        "section": "Menu",
        "key": "ExtendedLimits",
        "label": "Extended Limits",
        "description": "Extends Scaling Ratio limits to 0.1 - 6.0",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Menu",
        "key": "UseHQFont",
        "label": "Use HQ Font",
        "description": "Use High Quality Font for Menu Might use more VRAM If you see a black overlay or experience menu related crashes with Vulkan, try disabling",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "Menu",
        "key": "FontSize",
        "label": "Font Size",
        "description": "Controls the size of just the font without touching other style elements Mostly useful when using custom fonts via TTFFontPath",
        "default": "14.0",
        "type": "float"
    },
    {
        "section": "Menu",
        "key": "TTFFontPath",
        "label": "TTF Font Path",
        "description": "Path to a font to be used as HQ Font, requires UseHQFont=true Best to use monospace fonts Example path: C:\\\\Windows\\\\Fonts\\\\comic.ttf",
        "default": "Hack-Regular bundled with OptiScaler",
        "type": "string"
    },
    {
        "section": "Menu",
        "key": "DisableSplash",
        "label": "Disable Splash",
        "description": "Disables Startup Splash message",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Menu",
        "key": "ShowFps",
        "label": "Show Fps",
        "description": "启用 FPS 覆盖层",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Menu",
        "key": "FpsScale",
        "label": "Fps Scale",
        "description": "In-game FPS Overlay scale",
        "default": "using the same scale as menu",
        "type": "float",
        "min": 0.5,
        "max": 2.0
    },
    {
        "section": "Menu",
        "key": "FpsOverlayPos",
        "label": "Fps Overlay Pos",
        "description": "FPS overlay position",
        "default": "0",
        "type": "enum",
        "options": [
            "0",
            "1",
            "2"
        ],
        "optionLabels": {
            "0": "Top Left",
            "1": "Top Right",
            "2": "Bottom Left"
        }
    },
    {
        "section": "Menu",
        "key": "FpsOverlayType",
        "label": "Fps Overlay Type",
        "description": "FPS overlay type",
        "default": "0",
        "type": "enum",
        "options": [
            "0",
            "1",
            "2",
            "3"
        ],
        "optionLabels": {
            "0": "Just FPS",
            "1": "Simple",
            "2": "Detailed",
            "3": "Detailed + Graph"
        }
    },
    {
        "section": "Menu",
        "key": "FpsShortcutKey",
        "label": "Fps Shortcut Key",
        "description": "Shortcut key for FPS overlay https://learn.microsoft.com/en-us/windows/win32/inputdev/virtual-key-codes Integer value - Default (auto) is 0x21 -> VK_PRIOR/Page up key",
        "default": "auto",
        "type": "keycode"
    },
    {
        "section": "Menu",
        "key": "FpsCycleShortcutKey",
        "label": "Fps Cycle Shortcut Key",
        "description": "Shortcut key for FPS overlay type cycle https://learn.microsoft.com/en-us/windows/win32/inputdev/virtual-key-codes Integer value - Default (auto) is 0x22 -> VK_NEXT/Page down key",
        "default": "auto",
        "type": "keycode"
    },
    {
        "section": "Menu",
        "key": "FpsOverlayHorizontal",
        "label": "Fps Overlay Horizontal",
        "description": "Enables Horizontal FPS overlay layout",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Menu",
        "key": "FpsOverlayAlpha",
        "label": "Fps Overlay Alpha",
        "description": "FPS Overlay background alpha",
        "default": "0.4",
        "type": "float",
        "min": 0.0,
        "max": 1.0
    },
    {
        "section": "Menu",
        "key": "FGShortcutKey",
        "label": "FG Shortcut Key",
        "description": "Shortcut key for FG enabled/disabled https://learn.microsoft.com/en-us/windows/win32/inputdev/virtual-key-codes Integer value - Default (auto) is 0x23 -> VK_END/End key",
        "default": "auto",
        "type": "keycode"
    },
    {
        "section": "Menu",
        "key": "LightTheme",
        "label": "Light Theme",
        "description": "Enables Light Theme for Menu",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Menu",
        "key": "AccentColorR",
        "label": "Accent Color R",
        "description": "Accent color for the menu R/G/B float colors values of the accent color for the menu 0.0 to 1.0 - Default (auto) R: 0.0, G: 0.4, B: 0.77 (Blue)",
        "default": "auto",
        "type": "string"
    },
    {
        "section": "Menu",
        "key": "AccentColorG",
        "label": "Accent Color G",
        "description": "",
        "type": "string",
        "default": "auto",
        "inheritedFrom": "AccentColorR"
    },
    {
        "section": "Menu",
        "key": "AccentColorB",
        "label": "Accent Color B",
        "description": "",
        "type": "string",
        "default": "auto",
        "inheritedFrom": "AccentColorG"
    },
    {
        "section": "Menu",
        "key": "BGColorR",
        "label": "BG Color R",
        "description": "Background color for the menu R/G/B float colors values of the accent color for the menu 0.0 to 1.0 - Default (auto) R: 0.0, G: 0.0, B: 0.0 (Black)",
        "default": "auto",
        "type": "string"
    },
    {
        "section": "Menu",
        "key": "BGColorG",
        "label": "BG Color G",
        "description": "",
        "type": "string",
        "default": "auto",
        "inheritedFrom": "BGColorR"
    },
    {
        "section": "Menu",
        "key": "BGColorB",
        "label": "BG Color B",
        "description": "",
        "type": "string",
        "default": "auto",
        "inheritedFrom": "BGColorG"
    },
    {
        "section": "Menu",
        "key": "BGColorA",
        "label": "BG Color A",
        "description": "Background alpha for the menu 0 is transparent and 1 is opaque 0.0 to 1.0 - Default (auto) 0.99",
        "default": "auto",
        "type": "string"
    },
    {
        "section": "Spoofing",
        "key": "SpoofedVendorId",
        "label": "Spoofed Vendor Id",
        "description": "VendorID to spoof",
        "default": "0x10de",
        "type": "enum",
        "options": [
            "8086",
            "1002"
        ],
        "optionLabels": {
            "8086": "Intel",
            "1002": "AMD"
        }
    },
    {
        "section": "Spoofing",
        "key": "SpoofedDeviceId",
        "label": "Spoofed Device Id",
        "description": "DeviceID to spoof 0x2684 = 4090 | 0xE20B = B580 | 0x7550 9070 XT",
        "default": "0x2684 (4090)",
        "type": "int"
    },
    {
        "section": "Spoofing",
        "key": "TargetVendorId",
        "label": "Target Vendor Id",
        "description": "Target VendorID to be spoofed",
        "default": "all",
        "type": "int"
    },
    {
        "section": "Spoofing",
        "key": "TargetDeviceId",
        "label": "Target Device Id",
        "description": "Target DeviceID to be spoofed",
        "default": "all",
        "type": "string"
    },
    {
        "section": "Spoofing",
        "key": "SpoofedGPUName",
        "label": "Spoofed GPU Name",
        "description": "Spoofed GPU name NVIDIA GeForce RTX 4090 | Intel(R) Arc(TM) B580 Graphics | AMD Radeon RX 9070 XT",
        "default": "NVIDIA GeForce RTX 4090",
        "type": "string"
    },
    {
        "section": "Spoofing",
        "key": "StreamlineSpoofing",
        "label": "Streamline Spoofing",
        "description": "Enables GPU spoofing for Streamline, even if Dxgi spoofing is disabled for the rest of the game Usually allows for using Fakenvapi without spoofing the whole game, and sometimes DLSS/DLSSG",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "Spoofing",
        "key": "Dxgi",
        "label": "Dxgi",
        "description": "Enables Nvidia GPU spoofing for DXGI (can be changed above to spoof other vendors)",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "Spoofing",
        "key": "DxgiFactoryWrapping",
        "label": "Dxgi Factory Wrapping",
        "description": "Enables wrapping of DxgiFactory instead of hooking Might cause issues or help Nvidia cards with other mods",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Spoofing",
        "key": "DxgiBlacklist",
        "label": "Dxgi Blacklist",
        "description": "Skips DXGI GPU spoofing when caller method in the list (example: slInit|slGetPluginFunction|nvapi_QueryInterface) Be careful this will disable spoofing for rest of the calls, also does not work on Linux",
        "default": "disabled",
        "type": "string"
    },
    {
        "section": "Spoofing",
        "key": "DxgiVRAM",
        "label": "Dxgi VRAM",
        "description": "Spoof amount of VRAM for DXGI",
        "default": "disabled",
        "type": "string"
    },
    {
        "section": "Spoofing",
        "key": "Vulkan",
        "label": "Vulkan",
        "description": "Enables Nvidia GPU spoofing for Vulkan (can be changed above to spoof other vendors)",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Spoofing",
        "key": "VulkanExtensionSpoofing",
        "label": "Vulkan Extension Spoofing",
        "description": "Enables Nvidia extension spoofing for Vulkan",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Spoofing",
        "key": "VulkanVRAM",
        "label": "Vulkan VRAM",
        "description": "Spoof amount of VRAM for Vulkan",
        "default": "disabled",
        "type": "string"
    },
    {
        "section": "Spoofing",
        "key": "SpoofHAGS",
        "label": "Spoof HAGS",
        "description": "Enables spoofing of Hardware Accelerated GPU Scheduling Required for Nukem's mod, also lets RTX40xx series users use DLSSG without HAGS enabled",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Spoofing",
        "key": "D3DFeatureLevel",
        "label": "D3 D Feature Level",
        "description": "Enables overriding of requested D3D feature level",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Spoofing",
        "key": "UEIntelAtomics",
        "label": "UE Intel Atomics",
        "description": "Prevents DirectX12 not supported error on UE games with Intel cards when spoofing enabled",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Spoofing",
        "key": "Registry",
        "label": "Registry",
        "description": "Spoofs Vendor ID, Device ID and Driver Version at registry level",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Spoofing",
        "key": "RegistryDriver",
        "label": "Registry Driver",
        "description": "Driver version to be spoofed at registry",
        "default": "32.0.15.9155 (For Nvidia)",
        "type": "string"
    },
    {
        "section": "Spoofing",
        "key": "User32",
        "label": "User32",
        "description": "Spoofs Vendor ID, Device ID at User32 level",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Plugins",
        "key": "Path",
        "label": "Path",
        "description": "Path that will be searched for same filename plugins (dxgi.dll, winmm.dll, etc.)",
        "default": "plugins under OptiDllPath \".\\OptiScaler\\plugins\\\"",
        "type": "string"
    },
    {
        "section": "Plugins",
        "key": "LoadAsiPlugins",
        "label": "Load Asi Plugins",
        "description": "Lets OptiScaler load *.asi files in plugins folder",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Plugins",
        "key": "LateAsiPluginsDelay",
        "label": "Late Asi Plugins Delay",
        "description": "Delay before injecting late-loaded *.asi files in plugins folder To load an ASI plugin late, add -loadlate to its filename before the extension, e.g. \"myplugin-loadlate.asi\"",
        "default": "30",
        "type": "int"
    },
    {
        "section": "Plugins",
        "key": "LoadSpecialK",
        "label": "Load Special K",
        "description": "Loads SpecialK64.dll from game's exe folder Please create an empty SpecialK.dxgi file next to SpecialK64.dll to set SpecialK's working mode, otherwise it will not be activated BECAUSE OF STABILITY ISSUES, WILL NOT BE LOADED WHEN OPTIFG, DLSSG via SL or FSR-FG INPUTS ARE ENABLED",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Plugins",
        "key": "LoadReshade",
        "label": "Load Reshade",
        "description": "Loads Reshade64.dll from game's exe folder Rename Reshade dll to ReShade64.dll, put next to OptiScaler and set to true",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "NvApi",
        "key": "OverrideNvapiDll",
        "label": "Override Nvapi Dll",
        "description": "Override loading of nvapi64.dll",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "NvApi",
        "key": "DisableFlipMetering",
        "label": "Disable Flip Metering",
        "description": "Disable FlipMetering Fix the thick frametime graph caused by Nvidia's Flip Metering when using NukemFG, needs Fakenvapi to work",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "NvApi",
        "key": "DontUseFakenvapiForXeLLOnNvidia",
        "label": "Dont Use Fakenvapi For Xe LL On Nvidia",
        "description": "Do not use fakenvapi for converting Reflex calls to XeLL calls on Nvidia GPUs",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Dx11withDx12",
        "key": "UseDelayedInit",
        "label": "Use Delayed Init",
        "description": "Delay some operations during creation of D11wDx12 features to increase compatibility",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Dx11withDx12",
        "key": "DontUseNTShared",
        "label": "Dont Use NT Shared",
        "description": "Prefer using D3D11_RESOURCE_MISC_SHARED, which is lower level and a bit more performant and possibly less compatible",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "Hooks",
        "key": "EarlyHooking",
        "label": "Early Hooking",
        "description": "Early hooking of kernel methods May cause compatibility issues!!!",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Hooks",
        "key": "HookOriginalNvngxOnly",
        "label": "Hook Original Nvngx Only",
        "description": "Skip hooking of local nvngx files and only hook nvngx at registry Needed for Uniscaler + FG",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Hooks",
        "key": "UseNtdllHooks",
        "label": "Use Ntdll Hooks",
        "description": "Only hook ntdll.dll methods, skip kernel32.dll and kernelbase.dll hooks",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "Sharpness",
        "key": "OverrideSharpness",
        "label": "Override Sharpness",
        "description": "Override DLSS Sharpness parameter with fixed Sharpness value",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Sharpness",
        "key": "Sharpness",
        "label": "Sharpness",
        "description": "Strength of Sharpening,",
        "default": "0.3",
        "type": "float",
        "min": 0.0,
        "max": 1.0
    },
    {
        "section": "OutputScaling",
        "key": "Enabled",
        "label": "Enabled",
        "description": "Enable Output Scaling option for Dx12 and Dx11 with Dx12 backends",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "OutputScaling",
        "key": "Multiplier",
        "label": "Multiplier",
        "description": "Output Scaling ratio",
        "default": "1.5",
        "type": "float",
        "min": 0.5,
        "max": 3.0
    },
    {
        "section": "OutputScaling",
        "key": "Downscaler",
        "label": "Downscaler",
        "description": "Downscaler to use for Output Scaling",
        "default": "0",
        "type": "enum",
        "options": [
            "0",
            "1",
            "2",
            "3",
            "4",
            "5",
            "6",
            "7"
        ],
        "optionLabels": {
            "0": "FSR1",
            "1": "Bicubic",
            "2": "Catmull-Rom",
            "3": "Lanczos2",
            "4": "Lanczos3",
            "5": "Kaiser2",
            "6": "Kaiser3",
            "7": "MAGIC"
        }
    },
    {
        "section": "CAS",
        "key": "Enabled",
        "label": "Enabled",
        "description": "Enables RCAS sharpening",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "CAS",
        "key": "MotionSharpnessEnabled",
        "label": "Motion Sharpness Enabled",
        "description": "Enable Motion Sharpness",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "CAS",
        "key": "MotionSharpness",
        "label": "Motion Sharpness",
        "description": "Sharpening will be added or removed according to motion length",
        "default": "0.4",
        "type": "float",
        "min": -1.3,
        "max": 1.3
    },
    {
        "section": "CAS",
        "key": "MotionThreshold",
        "label": "Motion Threshold",
        "description": "How much a pixel should move before Motion Sharpness is applied",
        "default": "0.0",
        "type": "float",
        "min": 0.0,
        "max": 100.0
    },
    {
        "section": "CAS",
        "key": "MotionScaleLimit",
        "label": "Motion Scale Limit",
        "description": "How much a pixel should move to reach maximum MotionSharpness value Values between MotionThreshold and this value will use be used to scale sharpness value",
        "default": "10.0",
        "type": "float",
        "min": 0.0,
        "max": 100.0
    },
    {
        "section": "CAS",
        "key": "ContrastEnabled",
        "label": "Contrast Enabled",
        "description": "Enable Contrast based sharpening Increases sharpness at high contrast areas.",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "CAS",
        "key": "Contrast",
        "label": "Contrast",
        "description": "Contrast based sharpening value Higher values increases sharpness at high contrast areas. High values might cause graphical GLITCHES when used with high sharpness values !!!",
        "default": "-0.3",
        "type": "float",
        "min": -2,
        "max": 2.0
    },
    {
        "section": "CAS",
        "key": "SharpenerDebug",
        "label": "Sharpener Debug",
        "description": "Enable Debug Highlighting for Motion/DA Sharpening Reddish hue for added, greenish for reduced sharpness Blue tint for detected edges in Depth Aware sharpening",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "CAS",
        "key": "UseDepthAwareSharpen",
        "label": "Use Depth Aware Sharpen",
        "description": "Enables Depth-Aware RCAS sharpening. Reduces sharpening across object boundaries to prevent halos and artifacts. The farther away is the object, the more sharpening is applied (limited to 1.0) Recommended for scenes with complex geometry or upscaling.",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "CAS",
        "key": "UseDASDepthAwareSharpen",
        "label": "Use DAS Depth Aware Sharpen",
        "description": "Enables Depth-Aware Directional Adaptive Sharpening (DAS). Reduces sharpening across object boundaries to prevent halos and artifacts. The farther away is the object, the more sharpening is applied (limited to 1.0) Recommended for scenes with complex geometry or upscaling.",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "CAS",
        "key": "DADepthIsLinear",
        "label": "DA Depth Is Linear",
        "description": "Indicates whether the input depth is already linear. Enable if depth represents real distance (linear space). Disable if using hardware depth (non-linear), which will be linearized in the shader. Incorrect setting will cause broken edge detection.",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "CAS",
        "key": "DADepthScale",
        "label": "DA Depth Scale",
        "description": "Controls how strongly sharpening is reduced across depth edges. Higher values more aggressively block sharpening at object boundaries (reduces halos). Lower values allow more sharpening across edges (sharper, but riskier).",
        "default": "4.0",
        "type": "float",
        "min": 2.0,
        "max": 600.0
    },
    {
        "section": "CAS",
        "key": "DADepthBias",
        "label": "DA Depth Bias",
        "description": "Ignores small depth differences before edge detection. Higher values reduce noise and flickering from minor depth changes. Lower values preserve fine detail, but may react to depth noise.",
        "default": "0.01",
        "type": "float",
        "min": 0.005,
        "max": 0.03
    },
    {
        "section": "CAS",
        "key": "DAClampOutput",
        "label": "DA Clamp Output",
        "description": "Clamps the final image to the [0, 1] range. Prevents overshoot artifacts such as bright halos or negative colors. Recommended for LDR pipelines; optional for HDR depending on tone-mapping.",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Log",
        "key": "LogToFile",
        "label": "Log To File",
        "description": "Should a log file be created",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Log",
        "key": "LogLevel",
        "label": "Log Level",
        "description": "Verbosity level of file logs",
        "default": "0",
        "type": "enum",
        "options": [
            "0",
            "1",
            "2",
            "3",
            "4"
        ],
        "optionLabels": {
            "0": "Trace",
            "1": "Debug",
            "2": "Info",
            "3": "Warning",
            "4": "Error"
        }
    },
    {
        "section": "Log",
        "key": "LogToConsole",
        "label": "Log To Console",
        "description": "Log to console (Log level is always 2 (Info) for performance reasons)",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Log",
        "key": "LogToNGX",
        "label": "Log To NGX",
        "description": "Log to NVNGX API",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Log",
        "key": "LogToDebug",
        "label": "Log To Debug",
        "description": "Log to Debug output",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Log",
        "key": "OpenConsole",
        "label": "Open Console",
        "description": "Open console window for logs",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Log",
        "key": "SingleFile",
        "label": "Single File",
        "description": "When set to false creates a new log file for every OptiScaler session",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "Log",
        "key": "LogFileName",
        "label": "Log File Name",
        "description": "Custom log filename You can also specify a custom *path* for the log",
        "default": "OptiScaler.log in current folder",
        "type": "string"
    },
    {
        "section": "Log",
        "key": "LogAsync",
        "label": "Log Async",
        "description": "Enables Async logging",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "Log",
        "key": "LogAsyncThreads",
        "label": "Log Async Threads",
        "description": "Async logging threads",
        "default": "1",
        "type": "int",
        "min": 1,
        "max": 8
    },
    {
        "section": "InitFlags",
        "key": "AutoExposure",
        "label": "Auto Exposure",
        "description": "Force add ENABLE_AUTOEXPOSURE to init flags Some Unreal Engine games need this, fixes colors specially in dark areas",
        "default": "DLSS value",
        "type": "bool"
    },
    {
        "section": "InitFlags",
        "key": "HDR",
        "label": "HDR",
        "description": "Force add HDR_INPUT_COLOR to init flags",
        "default": "DLSS value",
        "type": "bool"
    },
    {
        "section": "InitFlags",
        "key": "DepthInverted",
        "label": "Depth Inverted",
        "description": "Force add INVERTED_DEPTH to init flags",
        "default": "DLSS value",
        "type": "bool"
    },
    {
        "section": "InitFlags",
        "key": "JitterCancellation",
        "label": "Jitter Cancellation",
        "description": "Force add JITTERED_MV flag to init flags",
        "default": "DLSS value",
        "type": "bool"
    },
    {
        "section": "InitFlags",
        "key": "DisplayResolution",
        "label": "Display Resolution",
        "description": "Force add HIGH_RES_MV flag to init flags",
        "default": "DLSS value",
        "type": "bool"
    },
    {
        "section": "InitFlags",
        "key": "DisableReactiveMask",
        "label": "Disable Reactive Mask",
        "description": "Force remove RESPONSIVE_PIXEL_MASK from init flags",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "UpscaleRatio",
        "key": "UpscaleRatioOverrideEnabled",
        "label": "Upscale Ratio Override Enabled",
        "description": "Set this to true to enable the internal Resolution Override",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "UpscaleRatio",
        "key": "UpscaleRatioOverrideValue",
        "label": "Upscale Ratio Override Value",
        "description": "Set the forced Upscale Ratio value",
        "default": "1.3",
        "type": "string"
    },
    {
        "section": "QualityOverrides",
        "key": "QualityRatioOverrideEnabled",
        "label": "Quality Ratio Override Enabled",
        "description": "Set this to true to enable Custom quality mode overrides",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "QualityOverrides",
        "key": "QualityRatioDLAA",
        "label": "Quality Ratio DLAA",
        "description": "Set Custom Upscaling Ratio for each quality mode Default (auto) values: DLAA\t\t\t\t\t: 1.0 Ultra Quality         : 1.3 Quality               : 1.5 Balanced              : 1.7 Performance           : 2.0 Ultra Performance     : 3.0",
        "default": "auto",
        "type": "string"
    },
    {
        "section": "QualityOverrides",
        "key": "QualityRatioUltraQuality",
        "label": "Quality Ratio Ultra Quality",
        "description": "",
        "type": "string",
        "default": "auto",
        "inheritedFrom": "QualityRatioDLAA"
    },
    {
        "section": "QualityOverrides",
        "key": "QualityRatioQuality",
        "label": "Quality Ratio Quality",
        "description": "",
        "type": "string",
        "default": "auto",
        "inheritedFrom": "QualityRatioUltraQuality"
    },
    {
        "section": "QualityOverrides",
        "key": "QualityRatioBalanced",
        "label": "Quality Ratio Balanced",
        "description": "",
        "type": "string",
        "default": "auto",
        "inheritedFrom": "QualityRatioQuality"
    },
    {
        "section": "QualityOverrides",
        "key": "QualityRatioPerformance",
        "label": "Quality Ratio Performance",
        "description": "",
        "type": "string",
        "default": "auto",
        "inheritedFrom": "QualityRatioBalanced"
    },
    {
        "section": "QualityOverrides",
        "key": "QualityRatioUltraPerformance",
        "label": "Quality Ratio Ultra Performance",
        "description": "",
        "type": "string",
        "default": "auto",
        "inheritedFrom": "QualityRatioPerformance"
    },
    {
        "section": "DRS",
        "key": "DrsMinOverrideEnabled",
        "label": "Drs Min Override Enabled",
        "description": "Set this to true to enable limiting DRS min resolution to Rendering resolution",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "DRS",
        "key": "DrsMaxOverrideEnabled",
        "label": "Drs Max Override Enabled",
        "description": "Set this to true to enable limiting DRS max resolution to Rendering resolution",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "HDR",
        "key": "ForceHDR",
        "label": "Force HDR",
        "description": "Force HDR color space",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "HDR",
        "key": "UseHDR10",
        "label": "Use HDR10",
        "description": "Use HDR10 DXGI_FORMAT_R10G10B10A2_UNORM instead of DXGI_FORMAT_R16G16B16A16_FLOAT",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "HDR",
        "key": "SkipColorSpace",
        "label": "Skip Color Space",
        "description": "Skip setting HDR colorspace",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "V-Sync",
        "key": "OverrideVsync",
        "label": "Override Vsync",
        "description": "Enable V-Sync controls",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "V-Sync",
        "key": "ForceVsync",
        "label": "Force Vsync",
        "description": "Force V-Sync value",
        "default": "none selected",
        "type": "bool"
    },
    {
        "section": "V-Sync",
        "key": "SyncInterval",
        "label": "Sync Interval",
        "description": "Sync interval value for V-Sync",
        "default": "none selected",
        "type": "int",
        "min": 0,
        "max": 3
    },
    {
        "section": "Anisotropy",
        "key": "AnisotropyOverride",
        "label": "Anisotropy Override",
        "description": "Override max Anisotropy/Anisotropic Filtering for textures",
        "default": "disabled",
        "type": "enum",
        "options": [
            "2",
            "4",
            "8",
            "16"
        ]
    },
    {
        "section": "Anisotropy",
        "key": "ModifyComparison",
        "label": "Modify Comparison",
        "description": "Change comparison filters to Anisotropic ones",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "Anisotropy",
        "key": "ModifyMinMax",
        "label": "Modify Min Max",
        "description": "Change min/max filters to Anisotropic ones",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "Anisotropy",
        "key": "SkipPointFilter",
        "label": "Skip Point Filter",
        "description": "Skip overriding on point filters",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "Mipmap",
        "key": "MipmapBiasOverride",
        "label": "Mipmap Bias Override",
        "description": "Override value for Mipmap LOD bias",
        "default": "disabled",
        "type": "float",
        "min": -15,
        "max": 15.0
    },
    {
        "section": "Mipmap",
        "key": "MipmapBiasFixedOverride",
        "label": "Mipmap Bias Fixed Override",
        "description": "Use a fixed value for LOD bias",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Mipmap",
        "key": "MipmapBiasScaleOverride",
        "label": "Mipmap Bias Scale Override",
        "description": "Use override value as scale multiplier",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Mipmap",
        "key": "MipmapBiasOverrideAll",
        "label": "Mipmap Bias Override All",
        "description": "Override all textures LOD bias (normally only overriding < 0 values)",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "ProcessFilter",
        "key": "TargetProcessName",
        "label": "Target Process Name",
        "description": "Only inject into this specific process (case-insensitive) Example: TargetProcessName=endfield.exe",
        "default": "disabled",
        "type": "string"
    },
    {
        "section": "ProcessFilter",
        "key": "ProcessExclusionList",
        "label": "Process Exclusion List",
        "description": "Don't inject into this specific process (case-insensitive) Process names seperated with pipe \"|\" - Default (auto) is crashpad_handler.exe and others - listed in Config.h under ProcessFilter",
        "default": "auto",
        "type": "string"
    },
    {
        "section": "Hotfix",
        "key": "CheckForUpdate",
        "label": "Check For Update",
        "description": "Enables checking for latest version from Github",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "Hotfix",
        "key": "DisableOverlays",
        "label": "Disable Overlays",
        "description": "Enables blocking of Steam and Epic overlays Also blocks Steam Input",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Hotfix",
        "key": "ManualInputPolling",
        "label": "Manual Input Polling",
        "description": "Use manual input polling instead of hooking WndProc Might help games which does not capture inputs properly As a downside it will not be able to block inputs when menu is open",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Hotfix",
        "key": "SimulateWaitableObject",
        "label": "Simulate Waitable Object",
        "description": "Simulate waitable object event signals for FG swapchain",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Hotfix",
        "key": "CreateD3D12DeviceForLuma",
        "label": "Create D3 D12 Device For Luma",
        "description": "OptiScaler will delay loading of Reshade and create D3D12 device first This option will prevent warnings/crashes with Luma and some other ReShade mods When using Luma mod and this will be enabled",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Hotfix",
        "key": "PreferDedicatedGpu",
        "label": "Prefer Dedicated Gpu",
        "description": "OptiScaler will try to force High Performance GPU",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Hotfix",
        "key": "PreferFirstDedicatedGpu",
        "label": "Prefer First Dedicated Gpu",
        "description": "OptiScaler will report only first High Performance GPU",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Hotfix",
        "key": "RoundInternalResolution",
        "label": "Round Internal Resolution",
        "description": "Rounds internal resolutions width and height to multiple of this value",
        "default": "disabled",
        "type": "string"
    },
    {
        "section": "Hotfix",
        "key": "SkipFirstFrames",
        "label": "Skip First Frames",
        "description": "Skips upscaling of n frames",
        "default": "disabled",
        "type": "string"
    },
    {
        "section": "Hotfix",
        "key": "RestoreComputeSignature",
        "label": "Restore Compute Signature",
        "description": "Restore last used compute signature after upscaling",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Hotfix",
        "key": "RestoreGraphicSignature",
        "label": "Restore Graphic Signature",
        "description": "Restore last used graphics signature after upscaling",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Hotfix",
        "key": "ExtendedStateRestore",
        "label": "Extended State Restore",
        "description": "Tries to track signature changes to fully restore them Useful for games using bindless",
        "default": "false",
        "type": "bool"
    },
    {
        "section": "Hotfix",
        "key": "UsePrecompiledShaders",
        "label": "Use Precompiled Shaders",
        "description": "Use precompiled shaders for RCAS, Output Scaling and Mask Bias",
        "default": "true",
        "type": "bool"
    },
    {
        "section": "Hotfix",
        "key": "ColorResourceBarrier",
        "label": "Color Resource Barrier",
        "description": "Color texture resource state to fix for rainbow colors on AMD cards (for mostly UE games) For UE engine games on AMD, set Color to 4 (D3D12_RESOURCE_STATE_RENDER_TARGET)",
        "default": "auto",
        "type": "string"
    },
    {
        "section": "Hotfix",
        "key": "MotionVectorResourceBarrier",
        "label": "Motion Vector Resource Barrier",
        "description": "For UE engine games on AMD, set MotionVector to 8 (D3D12_RESOURCE_STATE_UNORDERED_ACCESS)",
        "default": "auto",
        "type": "string"
    },
    {
        "section": "Hotfix",
        "key": "DepthResourceBarrier",
        "label": "Depth Resource Barrier",
        "description": "",
        "type": "string",
        "default": "auto",
        "inheritedFrom": "MotionVectorResourceBarrier"
    },
    {
        "section": "Hotfix",
        "key": "ColorMaskResourceBarrier",
        "label": "Color Mask Resource Barrier",
        "description": "",
        "type": "string",
        "default": "auto",
        "inheritedFrom": "DepthResourceBarrier"
    },
    {
        "section": "Hotfix",
        "key": "ExposureResourceBarrier",
        "label": "Exposure Resource Barrier",
        "description": "",
        "type": "string",
        "default": "auto",
        "inheritedFrom": "ColorMaskResourceBarrier"
    },
    {
        "section": "Hotfix",
        "key": "OutputResourceBarrier",
        "label": "Output Resource Barrier",
        "description": "",
        "type": "string",
        "default": "auto",
        "inheritedFrom": "ExposureResourceBarrier"
    }
];

/** Friendlier headings than the raw INI section names. */
const SECTION_TITLES = {
    Upscalers: "超分器选择",
    FrameGen: "Frame Generation",
    FSRFG: "FSR Frame Generation",
    XeFG: "XeSS Frame Generation",
    OptiFG: "OptiFG & HUD Fix",
    Nukems: "Nukem's dlssg-to-fsr3",
    FSRFGInputs: "FSR FG Inputs",
    Inputs: "Upscaler Inputs",
    Framerate: "Framerate Limit",
    XeSS: "XeSS",
    FSR: "FSR / FidelityFX",
    DLSS: "DLSS",
    DLSSD: "DLSS Ray Reconstruction",
    Libraries: "库路径",
    Menu: "In-Game Overlay",
    Spoofing: "GPU Spoofing",
    Plugins: "ASI Plugins",
    NvApi: "NvAPI",
    Dx11withDx12: "DX11 on DX12",
    Hooks: "Hooking",
    Sharpness: "Sharpness",
    OutputScaling: "Output Scaling",
    CAS: "Contrast Adaptive Sharpening",
    Log: "Logging",
    InitFlags: "Init Flags",
    UpscaleRatio: "Upscale Ratio Override",
    QualityOverrides: "Quality Ratio Overrides",
    DRS: "Dynamic Resolution",
    HDR: "HDR",
    "V-Sync": "V-Sync",
    Anisotropy: "Anisotropic Filtering",
    Mipmap: "Mipmap Bias",
    ProcessFilter: "Process Filter",
    Hotfix: "Hotfixes & Workarounds",
};
const TABS = [
    {
        id: "framegen",
        title: "Frame Gen",
        sections: ["FrameGen", "FSRFG", "XeFG", "Nukems", "FSRFGInputs"],
        blurb: "选择 FG 输入（帧的来源）和 FG 输出（由哪个生成器绘制）。",
    },
    {
        id: "upscaling",
        title: "Upscaling",
        sections: [
            "Upscalers",
            "Inputs",
            "FSR",
            "XeSS",
            "DLSS",
            "DLSSD",
            "OutputScaling",
            "UpscaleRatio",
            "QualityOverrides",
            "DRS",
        ],
        blurb: "Which upscaler backend replaces the one the game asks for.",
    },
    {
        id: "hudfix",
        title: "HUD Fix",
        sections: ["OptiFG"],
        blurb: "Fixes UI ghosting and flicker when frame generation is active.",
    },
    {
        id: "image",
        title: "Image",
        sections: ["Sharpness", "CAS", "HDR", "InitFlags", "Anisotropy", "Mipmap", "V-Sync", "Framerate"],
    },
    {
        id: "compat",
        title: "Compatibility",
        sections: [
            "Spoofing",
            "Hotfix",
            "Hooks",
            "NvApi",
            "Dx11withDx12",
            "Plugins",
            "ProcessFilter",
            "Libraries",
        ],
        blurb: "按游戏应用的变通设置。仅在 wiki 条目提示时才需调整。",
    },
    { id: "overlay", title: "Overlay", sections: ["Menu", "Log"] },
];
/** Options surfaced at the top of a tab and in the quick panel. */
const FEATURED = {
    framegen: ["FrameGen.Enabled", "FrameGen.FGInput", "FrameGen.FGOutput", "FrameGen.FTInput"],
    upscaling: ["Upscalers.Dx12Upscaler", "Upscalers.Dx11Upscaler", "Upscalers.VulkanUpscaler"],
    hudfix: ["OptiFG.HUDFix", "OptiFG.HUDFixExtended", "OptiFG.HUDLimit"],
    image: ["Sharpness.OverrideSharpness", "Sharpness.Sharpness", "Framerate.FramerateLimit"],
    compat: ["Spoofing.Dxgi", "Spoofing.StreamlineSpoofing"],
    overlay: ["Menu.OverlayMenu", "Menu.ShowFps", "Log.LogToFile"],
};
const BY_ID = new Map();
const BY_SECTION = new Map();
for (const option of GENERATED_OPTIONS) {
    BY_ID.set(`${option.section}.${option.key}`, option);
    const list = BY_SECTION.get(option.section) ?? [];
    list.push(option);
    BY_SECTION.set(option.section, list);
}
const optionById = (id) => BY_ID.get(id);
const optionsInSection = (section) => BY_SECTION.get(section) ?? [];
const sectionTitle = (section) => SECTION_TITLES[section] ?? section;
/** Sections that exist in the INI but are not on any tab. */
Array.from(BY_SECTION.keys()).filter((section) => !TABS.some((tab) => tab.sections.includes(section)));

/** How long to keep watching for a background refresh, and how often. */
const WATCH_INTERVAL_MS = 2000;
const WATCH_ATTEMPTS = 10;
/**
 * How long "Checking the OptiScaler wiki…" may stay on screen.
 *
 * Every answer is meant to come from cache and arrive in milliseconds, so
 * anything near this is a fault. It has happened — a detail page that had
 * never been downloaded was fetched in front of the answer, two URLs deep,
 * each attempt only starting once the last had timed out — and the tab simply
 * sat there for ever. The cause is fixed; this is so the symptom cannot come
 * back whatever the cause.
 */
const ANSWER_TIMEOUT_MS = 8000;
/**
 * The wiki's set-up plan for one game, plus whether the user has asked for it.
 *
 * Three surfaces need this — the Setup tab, the Settings tab and the Quick
 * Access panel — and all three ask the same question of the same game, so it
 * lives here rather than being fetched three ways. The backend answers from its
 * wiki cache, so repeating the call is cheap.
 *
 * `auto` is deliberately separate from `plan.available`: a plan can exist for a
 * game whose owner would rather set it up by hand, and switching automatic mode
 * off must not make the plan disappear from view.
 *
 * The answer is always the cached list, which is why it arrives at once even on
 * a Deck with no route to the wiki. When that cache is old the backend
 * refreshes it behind the answer, and this then watches for the result: the
 * list carries a content fingerprint, so "something new arrived" is exactly
 * "the fingerprint changed", and the plan is quietly rebuilt when it does. A
 * refresh that brings back the same list — the usual outcome — redraws nothing.
 */
function useAutoPlan(gamePath, gameName, enabled = true) {
    const [plan, setPlan] = SP_REACT.useState(null);
    const [recommendation, setRecommendation] = SP_REACT.useState(null);
    const [loading, setLoading] = SP_REACT.useState(false);
    const [auto, setAuto] = SP_REACT.useState(false);
    /** The fingerprint of the list this plan was built from, and whether a
     *  refresh that could change it is running. */
    const [revision, setRevision] = SP_REACT.useState(null);
    const [watching, setWatching] = SP_REACT.useState(false);
    // Reloading must not re-run the effect that reloads.
    const reload = SP_REACT.useRef(async () => { });
    /**
     * Revisions this hook has already reloaded for.
     *
     * The watch reloads when the backend's revision differs from the one this
     * answer was built with — which assumes the two are comparable, and once
     * they were not: a pinned wiki entry came back with no revision at all, so
     * every check said "something changed" and the plan reloaded every two
     * seconds for ever, flickering. Refusing to reload twice for the same
     * revision makes that structurally impossible rather than merely fixed.
     */
    const reloadedFor = SP_REACT.useRef(new Set());
    /** Which target the current answers belong to, so a refresh is not a load. */
    const loadedTarget = SP_REACT.useRef(null);
    const load = SP_REACT.useCallback(async (force = false) => {
        if (!gamePath || !enabled) {
            setPlan(null);
            setRecommendation(null);
            loadedTarget.current = null;
            return;
        }
        if (loadedTarget.current !== gamePath)
            reloadedFor.current.clear();
        // Only the first answer for a game is a wait worth showing. A refresh
        // behind an answer already on screen is not: raising `loading` for one
        // swaps the whole panel back to "Checking the OptiScaler wiki…" and back
        // again, which reads as a flicker rather than as an update.
        const first = loadedTarget.current !== gamePath;
        if (first)
            setLoading(true);
        loadedTarget.current = gamePath;
        // Stop *showing* the wait, without abandoning the answer: if the call
        // does come back it is still applied below.
        const giveUp = window.setTimeout(() => setLoading(false), ANSWER_TIMEOUT_MS);
        try {
            // The install folder's name is often the only thing that matches the
            // wiki, so it is searched alongside the Steam title — the same pair the
            // Setup tab has always used.
            const folder = gamePath.split("/").filter(Boolean).pop() ?? gameName ?? "";
            const result = await getAutoPlan(gameName ?? folder, [folder], force, gamePath);
            setPlan(result.plan);
            setRecommendation(result.recommendation);
            setAuto(Boolean(result.plan.enabled));
            const meta = result.recommendation?.list_meta;
            setRevision(meta?.revision ?? null);
            // Worth watching in two cases: the list behind this answer is old
            // enough that the backend is refreshing it, or this game's own wiki
            // page has not been downloaded yet — the answer is then the
            // compatibility-list row, and the page arriving makes it a better one.
            setWatching(Boolean(meta?.stale) || Boolean(result.recommendation?.detail_pending));
        }
        catch {
            // A wiki lookup that fails is not an error the user can act on here;
            // the Setup tab reports it in full, and everything else simply carries
            // on without an automatic option.
            setPlan(null);
            setRecommendation(null);
            setWatching(false);
        }
        finally {
            window.clearTimeout(giveUp);
            setLoading(false);
        }
    }, [gamePath, gameName, enabled]);
    SP_REACT.useEffect(() => {
        reload.current = load;
    }, [load]);
    SP_REACT.useEffect(() => {
        void load(false);
    }, [load]);
    /**
     * Watch for the refresh running behind the answer already given.
     *
     * Bounded on purpose: a handful of cheap reads of the cached status, and it
     * stops as soon as the refresh finishes — whether or not it brought anything
     * new. It is not a poll of the wiki; nothing here goes to the network.
     */
    SP_REACT.useEffect(() => {
        if (!watching)
            return;
        let live = true;
        let attempts = 0;
        const timer = window.setInterval(() => {
            void (async () => {
                attempts += 1;
                let status;
                try {
                    status = await getWikiStatus(false);
                }
                catch {
                    if (live)
                        setWatching(false);
                    return;
                }
                if (!live)
                    return;
                if (status.revision &&
                    status.revision !== revision &&
                    !reloadedFor.current.has(status.revision)) {
                    // Something new: rebuild this game's plan from it. `load` sets the
                    // new fingerprint, which ends this watch.
                    reloadedFor.current.add(status.revision);
                    setWatching(false);
                    void reload.current(false);
                    return;
                }
                if (!status.revalidating || attempts >= WATCH_ATTEMPTS)
                    setWatching(false);
            })();
        }, WATCH_INTERVAL_MS);
        return () => {
            live = false;
            window.clearInterval(timer);
        };
    }, [watching, revision]);
    const changeAuto = SP_REACT.useCallback(async (value) => {
        setAuto(value);
        if (gamePath)
            await setAutoMode(gamePath, value);
    }, [gamePath]);
    return {
        plan,
        recommendation,
        loading,
        auto,
        setAuto: changeAuto,
        reload: load,
        /** True while a background refresh could still change this answer. */
        refreshing: watching,
    };
}

/**
 * Human-readable names for INI values.
 *
 * These follow OptiScaler's own overlay word for word, taken from the shipped
 * release's `menu/menu_common.cpp` (`GetBackendName` and the FG Input/Output
 * combos, vendored under `asi/optiscaler_ref/`). Inventing friendlier names
 * here would be actively harmful: the whole point of this plugin is that the
 * user can set something from the Deck UI and then recognise it when they open
 * the in-game overlay.
 */
/** `GetBackendName` in menu_common.cpp. */
const UPSCALER_LABELS = {
    xess: "XeSS",
    fsr21: "FSR 2.1.2",
    fsr22: "FSR 2.2.1",
    // OptiScaler shows "FSR 3.X/4" when the GPU and settings make FSR 4 possible
    // and plain "FSR 3.X" otherwise; it is one backend either way.
    fsr31: "FSR 3.X/4",
    dlss: "DLSS",
    dlssd: "DLSSD",
    // DX11 / Vulkan interop variants
    xess_12: "XeSS w/Dx12",
    fsr21_12: "FSR 2.1.2 w/Dx12",
    fsr22_12: "FSR 2.2.1 w/Dx12",
    fsr31_12: "FSR 3.X/4 w/Dx12",
};
/** The FG Input combo. */
const FG_INPUT_LABELS = {
    nofg: "No Frame Generation",
    nukems: "Nukem's DLSSG",
    fsrfg: "FSR 3.1 FG",
    dlssg: "DLSSG via Streamline",
    xefg: "XeFG",
    upscaler: "OptiFG (Upscaler)",
    fsrfg30: "FSR 3.0 FG",
};
/** The FG Output combo. */
const FG_OUTPUT_LABELS = {
    nofg: "No Frame Generation",
    nukems: "FSR3-FG via Nukem's",
    fsrfg: "FSR FG",
    dlssg: "DLSSG",
    xefg: "XeFG",
};
// OptiScaler builds these at runtime from the FidelityFX SDK it loaded
// ("FSR " + the SDK's own version name), so these are the versions the
// bundled release reports rather than a fixed list.
const FSR_BACKEND_LABELS = {
    "0": "FSR 4.0.2",
    "1": "FSR 3.1.5",
    "2": "FSR 2.3.4",
};
/** The overlay's own "FSR4 Preset" combo, plus what its help marker says each
 * one is for (menu_common.cpp: "Preset 0 is meant for FSR Native AA", …).
 *
 * The numbers are kept because that is how OptiScaler's overlay names them, and
 * because preset 0 is the one entry that is not just a quality hint: OptiScaler
 * uses the model itself to pick the FSR 4 preset, and it corrects 0 to 1 when
 * the feature's ratio is 1.29 or more (FSR4ModelSelection.cpp). Setting 0 from
 * here discards that correction, which is why the help text on the panel calls
 * it out. */
const FSR4_PRESET_LABELS = {
    "0": "Preset 0 — Native AA",
    "1": "Preset 1 — Quality / Ultra Quality",
    "2": "Preset 2 — Balanced",
    "3": "Preset 3 — Performance",
    "4": "Preset 4 — DRS",
    "5": "Preset 5 — Ultra Performance",
};
/** Curated labels keyed by "Section.Key". Applied on top of generated ones. */
const VALUE_LABELS = {
    "Upscalers.Dx11Upscaler": UPSCALER_LABELS,
    "Upscalers.Dx12Upscaler": UPSCALER_LABELS,
    "Upscalers.VulkanUpscaler": UPSCALER_LABELS,
    "FrameGen.FGInput": FG_INPUT_LABELS,
    "FrameGen.FGOutput": FG_OUTPUT_LABELS,
    "FSR.UpscalerIndex": FSR_BACKEND_LABELS,
    "FSR.Fsr4Preset": FSR4_PRESET_LABELS,
    "FSR.FGIndex": { "0": "FSR 4.0.0", "1": "FSR 3.1.6" },
    "XeFG.InterpolationCount": { "1": "2X", "2": "3X", "3": "4X" },
};
function curatedLabel(optionId, value) {
    return VALUE_LABELS[optionId]?.[value];
}

const AUTO = "auto";
/** The raw INI value for an option, or "auto" when unset. */
function rawValue(values, option) {
    return values[option.section]?.[option.key] ?? AUTO;
}
function isAuto(value) {
    return !value || value.toLowerCase() === AUTO;
}
/**
 * What OptiScaler will actually use. "auto" resolves to the default documented
 * in the shipped INI, so toggles show the real behaviour rather than a blank.
 */
function effectiveValue(values, option) {
    const raw = rawValue(values, option);
    return isAuto(raw) ? option.default : raw;
}
function asBool(value) {
    return value.toLowerCase() === "true" || value === "1";
}
function asNumber(value, fallback = 0) {
    const parsed = Number.parseFloat(value);
    return Number.isFinite(parsed) ? parsed : fallback;
}
/** True when the user has set this option to something explicit. */
function isOverridden(values, option) {
    return !isAuto(rawValue(values, option));
}
function optionId(option) {
    return `${option.section}.${option.key}`;
}
function labelFor(option, value) {
    if (isAuto(value))
        return "Auto";
    return curatedLabel(optionId(option), value) ?? option.optionLabels?.[value] ?? value;
}
/** Count of explicitly-set options within a set of sections. */
function countOverrides(values, options) {
    return options.filter((option) => isOverridden(values, option)).length;
}

/**
 * What this plugin has written to each OptiScaler.ini, remembered for longer
 * than the component that wrote it.
 *
 * The Quick Access panel is unmounted every time it is closed, which is the
 * normal thing to do after changing a setting — you close it to look at the
 * game. Writes are debounced and flushed on the way out, so reopening the panel
 * starts a fresh read that can be *issued before that write has landed*. The
 * controls then come up showing the value from before the change; do it again
 * and they show the one before that. The panel appears to lag exactly one step
 * behind, while the running game is correct, which is what it did.
 *
 * `useConfig` cannot fix that on its own: its refs die with the instance. So
 * the record lives here. A read is overlaid with anything written since, and an
 * entry is dropped as soon as the file comes back agreeing with it — or once it
 * is old enough that a file still disagreeing means somebody else wrote it,
 * OptiScaler's own overlay Save being the likely one.
 */
const RECENT_MS = 60000;
const written = new Map();
const now = () => Date.now();
const same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();
/** Note values this plugin has just asked the backend to write. */
function rememberWrites(dir, changes) {
    if (!dir)
        return;
    let record = written.get(dir);
    if (!record) {
        record = new Map();
        written.set(dir, record);
    }
    const at = now();
    for (const change of changes) {
        record.set(`${change.section}.${change.key}`, { value: change.value, at });
    }
}
/** Drop keys the backend refused: they were never written, so never ours. */
function forgetWrites(dir, changes) {
    if (!dir)
        return;
    if (!changes) {
        written.delete(dir);
        return;
    }
    const record = written.get(dir);
    if (!record)
        return;
    for (const change of changes)
        record.delete(`${change.section}.${change.key}`);
}
/**
 * A freshly-read file with anything newer this plugin wrote laid back over it.
 *
 * Entries retire themselves: once the file agrees, the record has served its
 * purpose, and after `RECENT_MS` a file that still disagrees is taken at its
 * word rather than argued with for ever.
 */
function overlayWrites(dir, values) {
    const record = dir ? written.get(dir) : undefined;
    if (!record || record.size === 0)
        return values;
    const cutoff = now() - RECENT_MS;
    const next = {};
    for (const [section, keys] of Object.entries(values))
        next[section] = { ...keys };
    for (const [id, entry] of Array.from(record)) {
        const split = id.indexOf(".");
        const section = id.slice(0, split);
        const key = id.slice(split + 1);
        const onDisk = values[section]?.[key];
        if (onDisk !== undefined && same(onDisk, entry.value)) {
            record.delete(id);
            continue;
        }
        if (entry.at < cutoff) {
            record.delete(id);
            continue;
        }
        next[section] = { ...(next[section] ?? {}), [key]: entry.value };
    }
    if (record.size === 0 && dir)
        written.delete(dir);
    return next;
}

const FLUSH_DELAY_MS = 400;
const changeId = (change) => `${change.section}.${change.key}`;
/**
 * Edits OptiScaler.ini for one install directory.
 *
 * Values update locally straight away and are flushed to disk on a short
 * debounce, so dragging a slider does not issue a write per frame.
 *
 * Two things follow from that gap between the screen and the file, and both are
 * what a control showing the wrong value comes down to:
 *
 * - A read that lands while an edit is queued or in flight is reading a file
 *   that does not have the edit in it yet. `overlay` puts the newer values back
 *   on top, so the control never reverts to the option the user just changed
 *   away from.
 * - A value the backend will not take never reaches the file *or* the running
 *   game, so leaving it on screen is the UI claiming a change that exists
 *   nowhere. Rejections put the option back to what the file says and are
 *   reported.
 *
 * The same race outlives this hook — closing the Quick Access panel unmounts it
 * mid-write — so what was written is also recorded in `config/writeRecord`,
 * which the next instance reads before it trusts the file.
 */
function useConfig(targetDir, enabled, reloadKey) {
    const [values, setValues] = SP_REACT.useState({});
    const [fsr4Build, setFsr4BuildId] = SP_REACT.useState(null);
    const [loading, setLoading] = SP_REACT.useState(false);
    const [error, setError] = SP_REACT.useState(null);
    const [dirty, setDirty] = SP_REACT.useState(false);
    const [saving, setSaving] = SP_REACT.useState(false);
    const [live, setLive] = SP_REACT.useState(null);
    /** Edited, waiting for the debounce. */
    const pending = SP_REACT.useRef(new Map());
    /** Sent to the backend, not yet answered. */
    const inFlight = SP_REACT.useRef(new Map());
    const timer = SP_REACT.useRef(null);
    /** Which target has been read at least once, so a refresh can stay quiet. */
    const seen = SP_REACT.useRef(null);
    /** A freshly-read file with every edit newer than it laid back on top. */
    const overlay = SP_REACT.useCallback((base) => {
        // Writes this plugin made before the panel was last closed come first;
        // this instance's own queue is newer still and goes over the top.
        const disk = overlayWrites(targetDir, base);
        const next = {};
        for (const [section, keys] of Object.entries(disk))
            next[section] = { ...keys };
        for (const newer of [inFlight.current, pending.current]) {
            for (const change of newer.values()) {
                next[change.section] = { ...(next[change.section] ?? {}), [change.key]: change.value };
            }
        }
        return next;
    }, [targetDir]);
    const load = SP_REACT.useCallback(async () => {
        if (!targetDir || !enabled)
            return;
        // Only the first read of a target blanks the panel. A refresh keeps the
        // controls on screen, because unmounting them throws away what the user is
        // half way through — the upscaler they just picked, and with it the live
        // switch button that only appears once one has been.
        if (seen.current !== targetDir)
            setLoading(true);
        setError(null);
        try {
            const result = await readConfig(targetDir);
            if (result.ok) {
                setFsr4BuildId(result.fsr4_build ?? null);
                seen.current = targetDir;
                setValues(overlay(result.values));
            }
            else {
                setError(result.error ?? "无法读取 OptiScaler.ini");
                setValues({});
            }
        }
        catch (exc) {
            setError(String(exc));
        }
        finally {
            setLoading(false);
        }
    }, [targetDir, enabled, overlay]);
    SP_REACT.useEffect(() => {
        void load();
    }, [load, reloadKey]);
    const flush = SP_REACT.useCallback(async () => {
        if (!targetDir || pending.current.size === 0)
            return;
        const changes = Array.from(pending.current.values());
        pending.current.clear();
        for (const change of changes)
            inFlight.current.set(changeId(change), change);
        setSaving(true);
        try {
            const result = await writeConfig(targetDir, changes);
            if (!result.ok)
                setError(result.error ?? "写入失败");
            // A change the running game already adopted needs no restart, so only
            // raise the restart flag for the parts that could not be applied live.
            const applied = result.live ?? null;
            setLive(applied);
            const fullyLive = Boolean(applied?.sent) && (applied?.deferred?.length ?? 0) === 0;
            if (!fullyLive)
                setDirty(true);
            const rejected = result.rejected ?? [];
            if (rejected.length > 0) {
                // Out of the in-flight set first: the re-read below has to be allowed
                // to bring these keys back to whatever the file actually holds.
                for (const change of rejected)
                    inFlight.current.delete(changeId(change));
                // Never written, so never ours to remember.
                forgetWrites(targetDir, rejected);
                // Put the controls back first — the read clears the error line, so
                // saying why has to come after it.
                await load();
                setError(`OptiScaler would not accept ${rejected
                    .map((change) => `${change.key}=${change.value}`)
                    .join(", ")}`);
            }
        }
        catch (exc) {
            setError(String(exc));
        }
        finally {
            // Keep anything a newer edit has replaced in the meantime.
            for (const change of changes) {
                const id = changeId(change);
                if (inFlight.current.get(id) === change)
                    inFlight.current.delete(id);
            }
            setSaving(false);
        }
    }, [targetDir, load]);
    const queue = SP_REACT.useCallback((changes, immediate = false) => {
        for (const change of changes) {
            pending.current.set(changeId(change), change);
        }
        rememberWrites(targetDir, changes);
        if (timer.current !== null)
            window.clearTimeout(timer.current);
        if (immediate) {
            timer.current = null;
            void flush();
            return;
        }
        timer.current = window.setTimeout(() => void flush(), FLUSH_DELAY_MS);
    }, [flush, targetDir]);
    const setOption = SP_REACT.useCallback((option, value) => {
        setValues((current) => ({
            ...current,
            [option.section]: { ...(current[option.section] ?? {}), [option.key]: value },
        }));
        queue([{ section: option.section, key: option.key, value }]);
    }, [queue]);
    /**
     * Apply several keys at once, for Basic mode's composite controls.
     *
     * Written straight away rather than on the debounce. The debounce is there so
     * dragging a slider does not write per frame; picking from a dropdown happens
     * once, and this is the surface that drives a running game, so the 400ms is
     * pure delay — and a window in which closing the panel races the write.
     */
    const setOptions = SP_REACT.useCallback((changes) => {
        if (changes.length === 0)
            return;
        setValues((current) => {
            const next = { ...current };
            for (const item of changes) {
                next[item.section] = { ...(next[item.section] ?? {}), [item.key]: item.value };
            }
            return next;
        });
        queue(changes, true);
    }, [queue]);
    const enableFsr4 = SP_REACT.useCallback(async () => {
        if (!targetDir)
            throw new Error("Install OptiScaler first.");
        setSaving(true);
        try {
            // Finish queued edits before the backend changes the preset as one operation.
            if (timer.current !== null)
                window.clearTimeout(timer.current);
            await flush();
            setSaving(true);
            const result = await setFsr4Build(targetDir, "4.1.1b");
            if (!result.ok)
                throw new Error(result.error ?? "无法启用 FSR 4.1.1b");
            forgetWrites(targetDir);
            await load();
            setDirty(true);
        }
        finally {
            setSaving(false);
        }
    }, [targetDir, flush, load]);
    const resetSection = SP_REACT.useCallback((section) => {
        const options = optionsInSection(section);
        setValues((current) => {
            const next = { ...(current[section] ?? {}) };
            for (const option of options)
                next[option.key] = AUTO;
            return { ...current, [section]: next };
        });
        queue(options.map((option) => ({ section, key: option.key, value: AUTO })));
    }, [queue]);
    // Never leave edits sitting in the debounce buffer when the view goes away.
    SP_REACT.useEffect(() => {
        return () => {
            if (timer.current !== null)
                window.clearTimeout(timer.current);
            void flush();
        };
    }, [flush]);
    return {
        values,
        fsr4Build,
        enableFsr4,
        loading,
        error,
        dirty,
        saving,
        live,
        setOption,
        setOptions,
        resetSection,
        reload: load,
        /** The ini has been replaced behind us; nothing we wrote applies to it. */
        forgetLocal: () => forgetWrites(targetDir),
        clearDirty: () => setDirty(false),
        clearLive: () => setLive(null),
    };
}

const POLL_MS = 4000;
/**
 * Tracks whether the in-game live-control plugin is answering for this install.
 *
 * It only reports "attached" while the ASI is loaded in a running game, so the
 * UI can tell the difference between a setting that took effect immediately and
 * one that is waiting for a restart.
 */
function useLiveStatus(targetDir, active) {
    const [status, setStatus] = SP_REACT.useState(null);
    const refresh = SP_REACT.useCallback(async () => {
        if (!targetDir) {
            setStatus(null);
            return;
        }
        try {
            setStatus(await getLiveStatus(targetDir));
        }
        catch {
            /* the panel just shows the restart path instead */
        }
    }, [targetDir]);
    SP_REACT.useEffect(() => {
        void refresh();
        if (!active || !targetDir)
            return;
        // Only poll while the game is running; there is nothing to watch otherwise.
        const handle = window.setInterval(() => void refresh(), POLL_MS);
        return () => window.clearInterval(handle);
    }, [refresh, active, targetDir]);
    return { status, refresh };
}

/**
 * Basic mode: a handful of controls that each drive several INI keys.
 *
 * OptiScaler's real configuration is split across keys that only make sense
 * together — an upscaler choice is a backend id plus an FSR4 flag, frame
 * generation is an input plus an output. Basic mode presents the combination.
 */
const get = (values, section, key) => (values[section]?.[key] ?? AUTO).toLowerCase();
const change = (section, key, value) => ({
    section,
    key,
    value,
});
// -- Upscaler ---------------------------------------------------------------
/** Sets the same backend for every graphics API so the game gets it whichever it uses. */
function upscalerPreset(id, label, description, dx12, dx11, vulkan, fsr4Update, int8) {
    const changes = [
        change("Upscalers", "Dx12Upscaler", dx12),
        change("Upscalers", "Dx11Upscaler", dx11),
        change("Upscalers", "VulkanUpscaler", vulkan),
    ];
    if (fsr4Update !== undefined) {
        changes.push(change("FSR", "Fsr4Update", fsr4Update ? "true" : "false"));
        // UpscalerIndex picks which FSR generation the fsr31 backend runs.
        // Its "auto" resolves to FSR3 on anything that is not RDNA4.
        changes.push(change("FSR", "UpscalerIndex", fsr4Update ? "0" : "1"));
    }
    // Only the presets that make a claim about FSR 4 say anything about the INT8
    // override. XeSS and DLSS have no stake in it, and writing it there would be
    // clearing a setting on the way past — the one thing that makes FSR 4
    // reachable on a Deck that does not have it natively.
    if (int8 !== undefined) {
        changes.push(change("FSR", "Fsr4ForceEnableInt8", int8 ? "true" : "false"));
    }
    return {
        id,
        label,
        description,
        changes,
        matches: (values) => {
            if (get(values, "Upscalers", "Dx12Upscaler") !== dx12)
                return false;
            if (fsr4Update === undefined)
                return true;
            // A preset that writes the override off is not the one in force while it
            // is on: the INT8 route cannot be described by any other preset's flag.
            if (int8 === false && get(values, "FSR", "Fsr4ForceEnableInt8") === "true") {
                return false;
            }
            const flag = get(values, "FSR", "Fsr4Update");
            return fsr4Update ? flag === "true" : flag !== "true";
        },
    };
}
const UPSCALER_PRESETS = [
    {
        id: "auto",
        label: "Auto (leave the game alone)",
        description: "OptiScaler picks its own default for each API.",
        changes: [
            change("Upscalers", "Dx12Upscaler", AUTO),
            change("Upscalers", "Dx11Upscaler", AUTO),
            change("Upscalers", "VulkanUpscaler", AUTO),
            change("FSR", "Fsr4Update", AUTO),
            change("FSR", "Fsr4ForceEnableInt8", AUTO),
            change("FSR", "UpscalerIndex", AUTO),
        ],
        matches: (values) => isAuto(get(values, "Upscalers", "Dx12Upscaler")),
    },
    {
        // installer._replace_fsr4 owns the atomic DLL/settings write. This list
        // documents the preset for matching/validation; onEnableFsr4 applies it.
        id: "fsr4-int8",
        label: "FSR 4.1.1b — Steam Deck",
        description: "Downloads the community RDNA2 ghosting fix and enables INT8 upscaling. Close the game first.",
        changes: [
            change("Upscalers", "Dx12Upscaler", "fsr31"),
            change("Upscalers", "Dx11Upscaler", "fsr31_12"),
            change("Upscalers", "VulkanUpscaler", "fsr31_12"),
            // Fsr4Update is left alone rather than turned on: v0.9.4's release notes
            // and the maintainer both say not to set it on a GPU AMD does not
            // officially support, because the upgrade path forces FP8 and OptiScaler
            // answers with its internal FSR 3 fallback. The INT8 override is the
            // route that keeps FSR 4 on an RDNA 2 part, and it is what this preset is.
            change("FSR", "Fsr4Update", AUTO),
            change("FSR", "Fsr4ForceEnableInt8", "true"),
            change("FSR", "UpscalerIndex", "0"),
            change("FSR", "Fsr4Preset", AUTO),
        ],
        matches: (values) => get(values, "Upscalers", "Dx12Upscaler") === "fsr31" &&
            get(values, "FSR", "Fsr4ForceEnableInt8") === "true" &&
            get(values, "FSR", "Fsr4Update") !== "true" &&
            get(values, "FSR", "UpscalerIndex") === "0",
    },
    upscalerPreset("fsr4", "FSR 3.X/4", "OptiScaler's FidelityFX backend with FSR 4 turned on. Needs an RDNA 3 or RDNA 4 GPU.", "fsr31", "fsr31_12", "fsr31_12", true, false),
    upscalerPreset("fsr31", "FSR 3.X", "The same backend running FSR 3.1. Works on any GPU — the safe choice on a Steam Deck.", "fsr31", "fsr31", "fsr31", false, false),
    upscalerPreset("fsr22", "FSR 2.2.1", "Older FSR, most compatible.", "fsr22", "fsr22", "fsr22"),
    upscalerPreset("xess", "XeSS", "Intel's upscaler. Often the best image quality on AMD hardware.", "xess", "xess_12", "xess"),
    upscalerPreset("dlss", "DLSS", "Nvidia only — needs a real DLSS-capable GPU.", "dlss", "dlss", "dlss"),
];
// -- Frame generation -------------------------------------------------------
function fgPreset(id, label, description, input, output) {
    return {
        id,
        label,
        description,
        changes: [
            change("FrameGen", "FGInput", input),
            change("FrameGen", "FGOutput", output),
        ],
        matches: (values) => get(values, "FrameGen", "FGInput") === input &&
            get(values, "FrameGen", "FGOutput") === output,
    };
}
// Each preset is an FG Input and an FG Output together, and is named after the
// pair the way OptiScaler's own overlay names them, so that what is picked here
// is recognisable in the in-game FG Input / FG Output combos.
const FG_PRESETS = [
    fgPreset("fsrfg", "FSR FG", "FG Input “FSR 3.1 FG” into FG Output “FSR FG”. The most broadly compatible pair.", "fsrfg", "fsrfg"),
    fgPreset("xefg", "XeFG", "FG Input “FSR 3.1 FG” into FG Output “XeFG”. Supports 3X and 4X as well as 2X.", "fsrfg", "xefg"),
    fgPreset("nukems", "FSR3-FG via Nukem's", "FG Input “Nukem's DLSSG”. Uses the game's own DLSS-FG path — only for games that have it.", "nukems", "nukems"),
    fgPreset("dlssg", "DLSSG via Streamline", "FG Input “DLSSG via Streamline” into FG Output “FSR FG”. Only for games built on Streamline v2.", "dlssg", "fsrfg"),
];
// -- The FFX frame generator ------------------------------------------------
/**
 * Which FidelityFX frame generator the FSR FG output runs.
 *
 * OptiScaler's overlay calls this "FFX FG" and changes it with a button
 * labelled "Change FG": it writes the index into its config and raises two
 * flags that make the FG context rebuild, which is the one part of frame
 * generation that genuinely does change mid-game. The list is not fixed — the
 * FFX SDK reports what it can offer to each game — so a running game is a
 * better source for it than the shipped INI, and `LiveStatus.ffx_fg_versions`
 * is that answer when there is one.
 */
const FFX_FG_SECTION = "FSR";
const FFX_FG_KEY = "FGIndex";
const FFX_FG_ID = `${FFX_FG_SECTION}.${FFX_FG_KEY}`;
/**
 * Whether the FFX generator is the one in use. Nukem's and XeFG are other
 * implementations entirely and take no notice of this index; "auto" is included
 * because OptiScaler resolves it to FSR FG in the common case, and a running
 * game settles the question by reporting a version list or not.
 */
function usesFfxFrameGen(values) {
    const output = get(values, "FrameGen", "FGOutput");
    return output === "fsrfg" || isAuto(output);
}
function ffxFgChanges(index) {
    return [change(FFX_FG_SECTION, FFX_FG_KEY, index)];
}
// -- The FFX upscaler version -----------------------------------------------
/**
 * Which version of FSR the FidelityFX backend runs.
 *
 * A different question from which backend runs, and the overlay asks both:
 * "Upscalers" picks fsr31 / xess / dlss, and the "FFX Upscaler" combo under
 * "FFX Settings" picks 4.1.1 / 3.1.5 / 2.3.4 within it. Only the FidelityFX
 * backend has versions to choose between — every other upscaler ignores the
 * index — and, as with the frame generator, the list belongs to the running
 * game rather than to the shipped INI: the FidelityFX SDK reports what it can
 * offer and OptiScaler stores the answer, which is what
 * `LiveStatus.ffx_upscaler_versions` carries.
 *
 * OptiScaler changes it with the same rebuild the upscaler switch uses, so it
 * applies without a restart wherever an upscaler switch would.
 */
const FFX_UPSCALER_SECTION = "FSR";
const FFX_UPSCALER_KEY = "UpscalerIndex";
const FFX_UPSCALER_ID = `${FFX_UPSCALER_SECTION}.${FFX_UPSCALER_KEY}`;
/** The backend ids that run FidelityFX upscaling, and so have a version. */
const FFX_BACKENDS = ["fsr31", "fsr31_12"];
function isFfxBackend(code) {
    return Boolean(code) && FFX_BACKENDS.includes(String(code).toLowerCase());
}
/**
 * Whether the FSR version is worth offering: the ini selects the FidelityFX
 * backend for some API, or "auto", which OptiScaler resolves to it on most of
 * the hardware this plugin runs on.
 */
function usesFfxUpscaler(values) {
    const dx12 = get(values, "Upscalers", "Dx12Upscaler");
    return isFfxBackend(dx12) || isAuto(dx12);
}
/** Whether a FidelityFX version name — "4.1.1 *", "3.1.5" — is an FSR 4 one. */
function isFsr4Version(name) {
    const major = Number.parseInt(String(name ?? "").trim(), 10);
    return Number.isFinite(major) && major >= 4;
}
/**
 * Whether FSR 4 on this device only runs through the forced INT8 model.
 *
 * `experimental` is RDNA 2, which OptiScaler reaches through `Fsr4ForceEnableInt8`
 * rather than through its own GPU checks; `unsupported` is everything AMD does
 * not cover at all. Both are the devices the release notes warn about below.
 */
function needsForcedInt8(gpu) {
    return gpu?.fsr4 === "experimental" || gpu?.fsr4 === "unsupported";
}
/**
 * Whether the FidelityFX upscaler in the folder is new enough for that override.
 *
 * This is not the same question as the GPU's, and it is the one that changes when
 * somebody swaps in a different build from the FSR 4 panel. OptiScaler's menu
 * offers its FSR 3.X/4 entry off `Fsr4ForceEnableInt8` only when the local
 * upscaler is 4.1.1 or newer (menu_common.cpp), so a 4.0.2 build — the one the
 * OptiScaler Client points RDNA 2 users at — is reached through `Fsr4Update`
 * instead, and the INT8 preset would do nothing at all with it in place.
 *
 * An unreadable version reads as yes: the file in an OptiScaler install is the
 * released 4.1.1 SDK unless somebody changed it, and the alternative is telling
 * every user of the bundled build to stop using the route that works for them.
 */
function supportsInt8Override(ffx) {
    const parts = String(ffx?.version ?? "").split(".");
    const major = Number.parseInt(parts[0] ?? "", 10);
    if (!Number.isFinite(major))
        return true;
    const minor = Number.parseInt(parts[1] ?? "0", 10);
    return major > 4 || (major === 4 && (Number.isFinite(minor) ? minor : 0) >= 1);
}
/**
 * Pick a FidelityFX upscaler version, and make it reachable.
 *
 * Asking for FSR 4 is not enough on its own. OptiScaler only reaches it when
 * `fsr4Possible` holds — `Fsr4Update`, or an RDNA 4 GPU, or the INT8 override
 * (menu_common.cpp) — so asking for an FSR 4 version from the FSR 3.X backend
 * would otherwise fall back to FSR 3 with nothing said about it. That is the
 * "(Potential FSR3 fallback)" the overlay prints.
 *
 * `Fsr4Update` is only the right lever where OptiScaler's own GPU checks allow
 * it, which is RDNA 3 and up. Where the INT8 override is what reaches FSR 4, it
 * is the wrong one: v0.9.4's notes say setting it on an unsupported GPU forces
 * FP8 and OptiScaler answers with its internal FSR 3 fallback, and the
 * maintainer said the same thing on the bug tracker, pointing at the override as
 * the option such a device needs. So `int8Route` — the device and the upscaler
 * build together, as `BasicPanel` works it out — turns this write off, and the
 * caller says what to do instead.
 *
 * Note that the build is half of that condition: a 4.0.2 upscaler is below the
 * 4.1.1 the override needs, so on the same device the upgrade path is the one
 * that works and this write is the right answer again.
 *
 * The reverse is deliberately not done: choosing an older version does not turn
 * it off. `Fsr4Update` is the hook that makes FSR 4 *available*, not a request
 * for it, and switching it off would be undoing a setting nobody asked about.
 */
function ffxUpscalerChanges(index, version, int8Route = false) {
    const changes = [change(FFX_UPSCALER_SECTION, FFX_UPSCALER_KEY, index)];
    if (isFsr4Version(version) && !int8Route) {
        changes.push(change("FSR", "Fsr4Update", "true"));
    }
    return changes;
}
/**
 * The running game's two frame rates, when frame generation means there are two.
 *
 * `total` is what reaches the screen and `base` what the game renders. Both are
 * shown whenever frame generation is switched on, because "how much is frame
 * generation buying me" is the question it is turned on to answer and one
 * number can only ever be half of it.
 *
 * `base` is null when the rendered interval has not been read — an in-game
 * plugin older than this one does not report it, and a generator that was
 * created but has never presented leaves its slot at zero. The second tile
 * still appears, showing nothing: the pair is the feature, and a tile that
 * quietly fails to exist is indistinguishable from one that was never built.
 * `LivePanel` prints both intervals, which is where the difference is visible.
 *
 * `generating` is the separate question of whether the generator is actually
 * running. The setting being on does not mean it is: OptiScaler reports FSR-FG
 * as off until the game selects frame generation in its own options, and the
 * two rates then measure the same frames and come out equal. That is worth
 * saying rather than hiding — equal numbers with nothing to explain them read
 * as a broken readout.
 */
function liveFrameRates(live) {
    if (!live?.fg_enabled)
        return null;
    const number = (value) => typeof value === "number" && value > 0 ? value : null;
    // The counter alone does not say which of the two rates it counted, so the
    // total comes from the derived pair when there is one and only falls back to
    // the raw count when there is not — where nothing has been generated and the
    // two are the same number anyway.
    const total = number(live.total_fps) ?? number(live.fps);
    const base = number(live.base_fps);
    if (total === null)
        return null;
    return { total, base, generating: base !== null && base < total * 0.95 };
}
/** The backend the running game ended up with, in the order it reports them. */
function runningBackend(live) {
    return live?.upscaler?.dx12 ?? live?.upscaler?.vulkan ?? live?.upscaler?.dx11 ?? null;
}
/**
 * What to call the upscaler the running game ended up with.
 *
 * The backend id alone cannot be specific — "fsr31" is FSR 2.3.4 through 4.1.1
 * and OptiScaler names it "FSR 3.X/4" for exactly that reason. The version the
 * game actually built is in its own reported list, at the index Config holds,
 * and OptiScaler's overlay prints it the same way: "FSR " and the SDK's own
 * name. Falls back to the backend's name when there is no list to read, which
 * is every non-FidelityFX upscaler and any game that has not queried the SDK.
 */
function liveUpscalerLabel(live) {
    const backend = runningBackend(live);
    if (!backend)
        return null;
    const versions = live?.ffx_upscaler_versions ?? [];
    const index = live?.ffx_upscaler_index;
    if (isFfxBackend(backend) && typeof index === "number" && versions[index]) {
        return `FSR ${versions[index]}`;
    }
    return UPSCALER_LABELS[backend] ?? backend;
}
/** The multiplier control only does anything on the XeSS FG output. */
const MULTIPLIER_SECTION = "XeFG";
const MULTIPLIER_KEY = "InterpolationCount";
function frameGenEnabled(values) {
    return get(values, "FrameGen", "Enabled") === "true";
}
function activeFgPreset(values) {
    return FG_PRESETS.find((preset) => preset.matches(values));
}
function activeUpscalerPreset(values) {
    return UPSCALER_PRESETS.find((preset) => preset.matches(values));
}
function supportsMultiplier(values) {
    return get(values, "FrameGen", "FGOutput") === "xefg";
}
/**
 * Turning frame generation on has to pick an input and an output too, or
 * OptiScaler comes up with FG "enabled" but doing nothing.
 */
function enableFrameGenChanges(values) {
    const changes = [change("FrameGen", "Enabled", "true")];
    if (!activeFgPreset(values)) {
        changes.push(...FG_PRESETS[0].changes);
    }
    return changes;
}
function disableFrameGenChanges() {
    return [change("FrameGen", "Enabled", "false")];
}
/**
 * Turn frame generation on with a named input and output pair.
 *
 * Automatic mode uses this instead of the preset list: the wiki names the pair
 * the game can actually feed, which is a stronger statement than any default
 * this plugin could pick, and it can be a combination no preset covers.
 */
function enableFrameGenWith(input, output) {
    return [
        change("FrameGen", "Enabled", "true"),
        change("FrameGen", "FGInput", input),
        change("FrameGen", "FGOutput", output),
    ];
}

const MULTIPLIER_ID = `${MULTIPLIER_SECTION}.${MULTIPLIER_KEY}`;
/**
 * One of the two FidelityFX version lists to offer, and where it came from.
 *
 * A running game is the authority for both: OptiScaler asks the FidelityFX SDK
 * what it can offer and that answer depends on the game's own runtime, so the
 * shipped INI's documented list is only a stand-in for when nothing is attached
 * to ask. OptiScaler's overlay names each entry "FSR " and the SDK's own
 * version string, and so does this.
 *
 * That stand-in is a snapshot of a *different* build. The reference ini this
 * plugin generates its schema from documents the versions the OptiScaler
 * release it came with provided — for the upscaler, "0 = FSR 4.0.2" — while the
 * library actually shipped here is 4.1.1, which is the version the game reports
 * and the overlay prints. So when the FidelityFX library next to the game can
 * be read, `newest` names entry 0 from the file rather than from the comment,
 * and only the older compatibility providers below it stay as documented.
 */
function ffxVersionOptions(reported, option, newest) {
    if (reported && reported.length > 0) {
        return {
            fromGame: true,
            options: reported.map((name, index) => ({
                data: String(index),
                label: `FSR ${name}`,
                version: name,
            })),
        };
    }
    return {
        fromGame: false,
        options: (option?.options ?? []).map((value) => {
            const label = value === "0" && newest ? `FSR ${newest}` : labelFor(option, value);
            return { data: value, label, version: label.replace(/^FSR\s+/i, "") };
        }),
    };
}
/**
 * The FidelityFX library's version as OptiScaler would name it.
 *
 * The file carries four components ("4.1.1.2740"); the SDK reports three, and
 * three is what the overlay shows.
 */
function ffxVersionName(ffx) {
    const parts = (ffx?.version ?? "").split(".").filter(Boolean);
    return parts.length >= 3 ? parts.slice(0, 3).join(".") : null;
}
/**
 * A dropdown whose value is worked out from the ini and the running game rather
 * than remembered by the control.
 *
 * Steam's Dropdown shows the option whose `data` equals `selectedOption`. Given
 * a value that is in none of them it has nothing to show and keeps the label it
 * built last, which reads as the control ignoring the choice just made. Neither
 * source is guaranteed to name one of the choices on offer: an ini written from
 * the Advanced page or by a wiki plan can hold an upscaler or an FG pair no
 * preset covers, and the FFX FG list comes from the running game, which can
 * report fewer generators than the index the ini holds. So a value with no
 * option of its own is given one, named after itself — what the file says is
 * then readable here instead of being displayed as something it is not.
 *
 * The `key` is the same problem from the other end. Nothing here can see
 * whether Steam's control picked a new value up, so it is rebuilt whenever what
 * it should be displaying changes; the value is derived state, so there is
 * nothing in the control worth preserving across that.
 *
 * "What it should be displaying" is the label, not the value — and the label
 * can change while the value does not. Both FidelityFX lists start as the
 * shipped INI's snapshot and are replaced the moment the running game reports
 * its own, under an index that does not move: index 0 goes from "FSR 4.0.2",
 * which is what OptiScaler's reference ini documents, to "FSR 4.1.1", which is
 * what the game actually has. Re-keying on the value alone left the first name
 * on screen for ever. It showed up as the full page and the Quick Access panel
 * disagreeing about the same install — the panel mounts its controls only after
 * the config read resolves, by which time the first live poll has landed, so it
 * built the right label first time and the page never did.
 */
function ValueDropdown({ options, selected, describe, onPick, ...rest }) {
    const known = options.some((choice) => choice.data === selected);
    const rgOptions = known ? options : [...options, { data: selected, label: describe(selected) }];
    const shown = `${selected}\u0000${rgOptions.map((choice) => choice.label).join("\u0000")}`;
    return (SP_JSX.jsx(DFL.DropdownItem, { ...rest, rgOptions: rgOptions, selectedOption: selected, onChange: (picked) => onPick(String(picked.data)) }, shown));
}
/** The DX12 backend id a preset selects, or null for "leave the game alone". */
function backendCode(preset) {
    const change = preset?.changes.find((item) => item.section === "Upscalers" && item.key === "Dx12Upscaler");
    const value = change?.value?.toLowerCase();
    return value && value !== "auto" ? value : null;
}
function BasicPanel({ values, disabled, gpu, live, ffx, targetDir, compact, plan, auto, onAutoChange, onLiveChanged, onApply, fsr4Build, onEnableFsr4, }) {
    // Which upscaler the user just picked, if it is not the one the game is
    // running. Cleared once the game has taken it, so the switch is offered only
    // when there is something to switch to.
    const [installingFsr4, setInstallingFsr4] = SP_REACT.useState(false);
    const [fsr4Error, setFsr4Error] = SP_REACT.useState(null);
    const busy = disabled || installingFsr4;
    const [picked, setPicked] = SP_REACT.useState(null);
    const [methodChanged, setMethodChanged] = SP_REACT.useState(false);
    const [ffxFgChanged, setFfxFgChanged] = SP_REACT.useState(false);
    const [ffxUpscalerChanged, setFfxUpscalerChanged] = SP_REACT.useState(false);
    const [switching, setSwitching] = SP_REACT.useState(false);
    const [switchError, setSwitchError] = SP_REACT.useState(null);
    /** Explanatory text, dropped in the narrow Quick Access column. */
    const hint = (text) => (compact ? undefined : text);
    const fgOn = frameGenEnabled(values);
    const fgPreset = activeFgPreset(values);
    const upscalerPreset = activeUpscalerPreset(values);
    // What the ini actually holds, for the cases the presets do not cover. Basic
    // mode is a view of a file the Advanced page and the wiki plan also write, so
    // it has to be able to say "this is set to something I have no name for".
    const rawUpscaler = (values.Upscalers?.Dx12Upscaler ?? AUTO).toLowerCase();
    const rawFgInput = (values.FrameGen?.FGInput ?? AUTO).toLowerCase();
    const rawFgOutput = (values.FrameGen?.FGOutput ?? AUTO).toLowerCase();
    const multiplierOption = optionById(MULTIPLIER_ID);
    const multiplierUsable = supportsMultiplier(values);
    // Automatic mode is only on offer when the wiki actually matched this game.
    const planned = plan?.available ? plan : null;
    const automatic = Boolean(planned) && Boolean(auto);
    const plannedFg = planned?.framegen ?? null;
    // A wiki entry that reports no working frame-generation input is a statement
    // worth honouring: the toggle is left visible so the reason can be read, but
    // turning it on would only produce FG that never engages.
    const fgUnavailable = automatic && plannedFg?.input === "nofg";
    // On a device without native FSR 4 the plain FSR 4 preset is the wrong choice
    // rather than an impossible one — but only while the upscaler in the folder is
    // new enough for the INT8 override to be the route. With a 4.0.2 build swapped
    // in it is the other way round: the upgrade path is what reaches FSR 4, and
    // the INT8 preset is the one that does nothing.
    const fsr4Selected = upscalerPreset?.id === "fsr4";
    const int8Selected = upscalerPreset?.id === "fsr4-int8";
    const int8Route = needsForcedInt8(gpu) && (fsr4Build === "4.1.1b" || supportsInt8Override(ffx));
    // DLSS needs a real Nvidia GPU; offering it on a Deck is offering a setting
    // that can only fail. Kept visible when the ini already selects it, so the
    // dropdown can still show what is configured, and when the GPU is unknown.
    //
    // The INT8 preset gets the same treatment for the same reason: with an
    // upscaler that is below the 4.1.1 its override needs, picking it writes a
    // setting OptiScaler then ignores, and the FSR 3.X/4 preset beside it is the
    // one that works. Visible while it is what the ini holds, so the selection can
    // still be read.
    const upscalerChoices = UPSCALER_PRESETS.filter((preset) => (preset.id !== "dlss" ||
        upscalerPreset?.id === "dlss" ||
        !gpu?.vendor ||
        gpu.vendor === "nvidia") &&
        (preset.id !== "fsr4-int8" || needsForcedInt8(gpu) || int8Selected));
    const needsInt8 = fsr4Selected && int8Route;
    // An FSR 4 version picked while the FidelityFX backend is on something else.
    // The version is recorded, but nothing here makes it reachable, and the one
    // setting that would is the setting this device must not have written.
    const ffxUpsNeedsInt8 = ffxUpscalerChanged && int8Route && !int8Selected;
    // The FFX frame generator, which only the FSR FG output runs. When the game
    // is attached its own reported list wins; otherwise the shipped INI's.
    const ffxOption = optionById(FFX_FG_ID);
    const ffxChoices = ffxVersionOptions(live?.ffx_fg_versions, ffxOption);
    // A game that reports a generator list has OptiScaler's FidelityFX FG built
    // for it, which is a firmer answer than the ini can give — FGOutput "auto"
    // resolves at runtime and the file cannot say which way it went. Either is
    // reason enough to show the control.
    const ffxUsable = usesFfxFrameGen(values) || ffxChoices.fromGame;
    // Nothing to pick when the runtime offers one generator, but which one the
    // game got is still worth seeing, so the control stays and goes quiet
    // instead of disappearing — it used to vanish on exactly those games.
    const ffxFixed = ffxChoices.options.length < 2;
    const ffxSelected = ffxOption ? effectiveValue(values, ffxOption) : "0";
    // Attached, the user has moved it, and there is no way to act on it: the
    // in-game plugin did not find State's two FG change flags, so this was an ini
    // write only. Only worth saying once it has actually been asked for.
    const ffxNotLive = ffxFgChanged && Boolean(live?.attached) && !live?.can_change_fg;
    // Which version of FSR the FidelityFX backend runs — the overlay's "FFX
    // Upscaler" combo, and the only place the exact version is written down.
    const ffxUpsOption = optionById(FFX_UPSCALER_ID);
    const ffxUpsChoices = ffxVersionOptions(live?.ffx_upscaler_versions, ffxUpsOption, ffxVersionName(ffx));
    const ffxUpsSelected = ffxUpsOption ? effectiveValue(values, ffxUpsOption) : "0";
    const ffxUpsFixed = ffxUpsChoices.options.length < 2;
    const liveFg = typeof live?.fg_enabled === "boolean" ? live.fg_enabled : null;
    // The same order the live tiles read it in — a DX11 game reports its backend
    // under dx11 and nowhere else, and leaving that out made the switch compare
    // the pick against nothing at all.
    const liveBackend = runningBackend(live);
    // Only the FidelityFX backend has versions to choose between. The ini answers
    // for a game that is not running; a game that *is* running has already picked
    // one, which settles it for the "auto" the ini can only leave open.
    const ffxUpsUsable = live?.attached ? isFfxBackend(liveBackend) : usesFfxUpscaler(values);
    // Attached, the user has moved it, and there was nothing to act on: no
    // upscaler is registered yet, so this was an ini write only.
    const ffxUpsNotLive = ffxUpscalerChanged && Boolean(live?.attached) && !live?.can_change_ffx_upscaler;
    const wanted = backendCode(UPSCALER_PRESETS.find((preset) => preset.id === picked));
    // The backend switch is live; the INT8 override is not, and it is read where
    // the upscaler is created. Offering the switch under that preset would move
    // the backend now and leave the thing the user actually asked for waiting for
    // a restart, so that preset says so and this stays out of it.
    const int8RestartOnly = int8Selected;
    // Nothing to apply once the game is already on it, or if the choice cannot be
    // pushed at all — the plugin has to be attached with an upscaler registered.
    const canSwitchNow = Boolean(targetDir) &&
        Boolean(wanted) &&
        wanted !== liveBackend &&
        Boolean(live?.attached) &&
        Boolean(live?.can_switch_upscaler) &&
        !int8RestartOnly;
    // Attached, a different upscaler picked, and still no switch on offer. The
    // one thing that causes this is a game that has not built an upscaler yet, so
    // say so rather than leaving the button mysteriously absent.
    const switchNotReady = Boolean(targetDir) &&
        Boolean(wanted) &&
        wanted !== liveBackend &&
        Boolean(live?.attached) &&
        !live?.can_switch_upscaler &&
        !int8RestartOnly;
    const applyUpscalerNow = async () => {
        if (!targetDir || !wanted)
            return;
        setSwitching(true);
        setSwitchError(null);
        try {
            const result = await switchUpscaler(targetDir, wanted);
            if (result.ok)
                setPicked(null);
            else
                setSwitchError(result.error ?? "无法切换超分器");
            onLiveChanged?.();
        }
        catch (error_) {
            setSwitchError(String(error_));
        }
        finally {
            setSwitching(false);
        }
    };
    const turnFrameGenOn = () => onApply(automatic && plannedFg && plannedFg.input !== "nofg"
        ? enableFrameGenWith(plannedFg.input, plannedFg.output)
        : enableFrameGenChanges(values));
    /**
     * The one control here the running game cannot take.
     *
     * FG Input and FG Output are read when the swapchain is built, so this is a
     * restart either way — which is why in the Quick Access panel it is moved out
     * of the frame-generation section and put last, behind everything that does
     * apply now. Over a running game the controls that change what is on screen
     * are the ones worth reaching first, and a control that cannot act yet is not
     * one of them.
     */
    const methodControls = (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(ValueDropdown, { label: "Method", description: hint(fgPreset?.description ?? "选择要使用的帧生成器。"), disabled: busy || !fgOn, bottomSeparator: automatic && plannedFg ? "none" : "standard", options: FG_PRESETS.map((preset) => ({ data: preset.id, label: preset.label })), 
                    // A wiki plan writes the pair the entry names, which is a stronger
                    // statement than any preset and need not be one of them.
                    selected: fgPreset?.id ?? `${rawFgInput} \u2192 ${rawFgOutput}`, describe: () => `${curatedLabel("FrameGen.FGInput", rawFgInput) ?? rawFgInput} \u2192 ` +
                        `${curatedLabel("FrameGen.FGOutput", rawFgOutput) ?? rawFgOutput}`, onPick: (id) => {
                        const preset = FG_PRESETS.find((p) => p.id === id);
                        if (!preset)
                            return;
                        setMethodChanged(true);
                        onApply(preset.changes);
                    } }) }), automatic && plannedFg ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs("div", { style: { padding: "0 0 8px", fontSize: "12px", opacity: 0.85 }, children: ["wiki 建议", " ", SP_JSX.jsx("strong", { children: plannedFg.input === "nofg"
                                ? "no frame generation"
                                : `${plannedFg.input_label} → ${plannedFg.output_label}` }), SP_JSX.jsx("div", { style: { opacity: 0.65, fontSize: "11px" }, children: plannedFg.source })] }) })) : null, methodChanged ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: "warn", title: "重启游戏以应用", children: "The frame generation method is chosen when the game starts." }) })) : null] }));
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [planned ? (SP_JSX.jsxs(DFL.PanelSection, { title: "Settings mode", children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: "Automatic", description: hint(automatic
                                ? `Set from “${planned.game}” on the OptiScaler wiki. You choose frame ` +
                                    "generation and how it runs, the multiplier and the upscaler; " +
                                    "everything else follows the entry."
                                : "Let this game's wiki entry set everything except frame generation " +
                                    "and how it runs, the multiplier and the upscaler."), checked: automatic, disabled: busy || !onAutoChange, bottomSeparator: automatic ? "none" : "standard", onChange: (checked) => onAutoChange?.(checked) }) }), automatic && !compact ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx("div", { style: { padding: "0 0 8px", fontSize: "12px", opacity: 0.8 }, children: planned.settings.length > 0 ? (SP_JSX.jsxs(SP_JSX.Fragment, { children: ["wiki 设置了", " ", planned.settings.map((item, index) => (SP_JSX.jsxs("span", { children: [index > 0 ? ", " : "", SP_JSX.jsxs(Mono, { children: [item.key, "=", item.value] })] }, `${item.section}.${item.key}`))), plannedFg && plannedFg.input !== "nofg" ? (SP_JSX.jsxs(SP_JSX.Fragment, { children: [", and frame generation through ", plannedFg.input_label, " \u2192", " ", plannedFg.output_label] })) : null, ". Turn this off to get every option back."] })) : (SP_JSX.jsxs(SP_JSX.Fragment, { children: ["This entry needs no special OptiScaler settings", plannedFg && plannedFg.input !== "nofg"
                                        ? ` beyond frame generation through ${plannedFg.input_label} → ${plannedFg.output_label}`
                                        : "", ". Turn this off to get every option back."] })) }) })) : null] })) : null, SP_JSX.jsxs(DFL.PanelSection, { title: "Frame Generation", children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: "Frame generation", description: hint(fgUnavailable
                                ? "The wiki reports no working frame-generation input for this game."
                                : "在渲染帧之间插入生成的帧。"), checked: fgOn, disabled: busy || fgUnavailable, bottomSeparator: liveFg === null ? "standard" : "none", onChange: (checked) => checked ? turnFrameGenOn() : onApply(disableFrameGenChanges()) }) }), liveFg !== null ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs("div", { style: { padding: "0 0 6px", fontSize: "12px", opacity: 0.85 }, children: ["In game:", " ", liveFg ? SP_JSX.jsx(Pill, { color: "#2f6b3f", children: "ON" }) : SP_JSX.jsx(Pill, { color: "#6b2f2f", children: "OFF" }), typeof live?.fps === "number" && live.fps > 0 ? (SP_JSX.jsxs("span", { style: { opacity: 0.75 }, children: [live.fps.toFixed(0), " fps"] })) : null] }) })) : null, compact ? null : methodControls, ffxUsable && ffxChoices.options.length > 0 ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(ValueDropdown, { label: "FFX FG version", description: hint(ffxFixed
                                ? "The only frame generator this game's FidelityFX runtime offers."
                                : ffxChoices.fromGame
                                    ? "The frame generators this game's FidelityFX runtime reports."
                                    : "Which FidelityFX frame generator the FSR FG output runs."), disabled: busy || !fgOn || ffxFixed, bottomSeparator: ffxNotLive ? "none" : "standard", options: ffxChoices.options, selected: ffxSelected, 
                            // The ini can hold an index this game's runtime does not offer —
                            // it was set for another game, or by an older release with a
                            // different list.
                            describe: (index) => `Generator ${index} (not offered here)`, onPick: (index) => {
                                setFfxFgChanged(true);
                                onApply(ffxFgChanges(index));
                            } }) })) : null, ffxNotLive ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: "info", children: "Saved. This game's frame generator cannot be rebuilt from here, so it changes when the game restarts." }) })) : null, multiplierOption ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(ValueDropdown, { label: "Frame multiplier", description: multiplierUsable
                                ? hint("How many frames to present per rendered frame.")
                                : "Only XeSS Frame Generation can do more than 2X.", disabled: busy || !fgOn || !multiplierUsable, bottomSeparator: "standard", options: (multiplierOption.options ?? []).map((value) => ({
                                data: value,
                                label: labelFor(multiplierOption, value),
                            })), selected: effectiveValue(values, multiplierOption), describe: (value) => labelFor(multiplierOption, value), onPick: (value) => onApply([
                                { section: MULTIPLIER_SECTION, key: MULTIPLIER_KEY, value },
                            ]) }) })) : null, !compact && live?.attached ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: "success", title: "Live control is connected", children: "Frame generation changes as soon as you set it here \u2014 no restart, no overlay." }) })) : null] }), SP_JSX.jsxs(DFL.PanelSection, { title: "Upscaler", children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(ValueDropdown, { label: "Override upscaler with", description: hint(upscalerPreset?.description ?? "Replaces whichever upscaler the game asks for."), disabled: busy, bottomSeparator: "standard", options: upscalerChoices.map((preset) => ({
                                data: preset.id,
                                label: preset.label,
                            })), 
                            // The Advanced page can set a backend no preset covers — fsr21, or
                            // one of the dx11on12 variants. Showing "Auto" for those said the
                            // opposite of what the file holds.
                            selected: int8Selected && fsr4Build !== "4.1.1b" ? "manual-int8" : upscalerPreset?.id ?? rawUpscaler, describe: (code) => code === "manual-int8" ? "FSR 4 INT8 (manual)" : curatedLabel("Upscalers.Dx12Upscaler", code) ?? code, onPick: (id) => {
                                const preset = UPSCALER_PRESETS.find((p) => p.id === id);
                                if (!preset)
                                    return;
                                setFsr4Error(null);
                                if (preset.id === "fsr4-int8") {
                                    if (!onEnableFsr4)
                                        return;
                                    setInstallingFsr4(true);
                                    void onEnableFsr4().then(() => setPicked(preset.id))
                                        .catch((error) => setFsr4Error(String(error)))
                                        .finally(() => setInstallingFsr4(false));
                                    return;
                                }
                                setPicked(preset.id);
                                setSwitchError(null);
                                onApply(preset.changes);
                            } }) }), upscalerChoices.some((preset) => preset.id === "fsr4-int8") ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx("div", { style: { fontSize: "12px", color: "#b8bcbf", padding: "4px 0" }, children: "The Steam Deck preset downloads a modified game DLL redistributed by the community. Avoid using it in games with anti-cheat." }) })) : null, ffxUpsUsable && ffxUpsChoices.options.length > 0 ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(ValueDropdown, { label: "FSR version", description: hint(ffxUpsFixed
                                ? "The only FSR version this game's FidelityFX runtime offers."
                                : ffxUpsChoices.fromGame
                                    ? "The FSR versions this game's FidelityFX runtime reports."
                                    : "Which version of FSR the FidelityFX backend runs."), disabled: busy || ffxUpsFixed, bottomSeparator: ffxUpsNotLive ? "none" : "standard", options: ffxUpsChoices.options, selected: ffxUpsSelected, 
                            // The ini can hold an index this game's runtime does not offer —
                            // it was set for another game, or written from the list a
                            // different FidelityFX build reported.
                            describe: (index) => `Version ${index} (not offered here)`, onPick: (index) => {
                                setFfxUpscalerChanged(true);
                                onApply(ffxUpscalerChanges(index, ffxUpsChoices.options.find((choice) => choice.data === index)?.version, int8Route));
                            } }) })) : null, ffxUpsNotLive ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: "info", children: "Saved. The game has not started upscaling yet, so the version changes as soon as it does." }) })) : null, canSwitchNow ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", disabled: switching, onClick: () => void applyUpscalerNow(), children: switching ? "Switching…" : "Switch now, without restarting" }) })) : null, switchNotReady ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: "info", children: live?.backend_entries === 0
                                ? "Saved. The game has not started upscaling yet, so there is nothing to switch — it takes effect as soon as it does."
                                : "Saved. It applies when the game restarts." }) })) : null, switchError ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: "error", children: switchError }) })) : null, installingFsr4 || fsr4Error ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: fsr4Error ? "error" : "info", title: fsr4Error ? "FSR 4 setup failed" : "Setting up FSR 4.1.1b…", children: fsr4Error ?? "正在下载并启用 Steam Deck 超分器。" }) })) : null, int8Selected ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: "info", title: fsr4Build === "4.1.1b" ? "FSR 4.1.1b ready for the next launch" : "Manual INT8 settings", children: fsr4Build === "4.1.1b"
                                ? "Experimental RDNA2 upscaling. Check for FSR4-I8 in the game's watermark. Frame generation is configured separately."
                                : "Select FSR 4.1.1b — Steam Deck to install the RDNA2 ghosting fix." }) })) : needsInt8 || ffxUpsNeedsInt8 ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: "info", title: "FSR 4 on Steam Deck", children: "Select FSR 4.1.1b \u2014 Steam Deck to install the RDNA2 build and enable INT8." }) })) : fsr4Selected && !compact ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: "info", title: "FSR 4 selected", children: "Uses the FidelityFX 4.1 library bundled with OptiScaler. OptiScaler only picks FSR 4 by itself on RDNA 4, which is why choosing it here also sets the FSR backend explicitly." }) })) : null] }), compact ? (SP_JSX.jsx(DFL.PanelSection, { title: "Needs a restart", children: methodControls })) : null] }));
}

/** Marks options the user has explicitly set, so overrides are easy to spot. */
function labelWithState(option, values) {
    return isOverridden(values, option) ? `${option.label} •` : option.label;
}
function describe(option, values) {
    const raw = rawValue(values, option);
    const parts = [];
    if (option.description)
        parts.push(option.description);
    if (raw.toLowerCase() === AUTO) {
        parts.push(`Auto — OptiScaler uses ${option.default}.`);
    }
    return parts.join(" ");
}
function OptionControl({ option, values, onChange, disabled }) {
    const raw = rawValue(values, option);
    const effective = effectiveValue(values, option);
    const label = labelWithState(option, values);
    const description = describe(option, values);
    if (option.type === "bool") {
        return (SP_JSX.jsx(DFL.ToggleField, { label: label, description: description, checked: asBool(effective), disabled: disabled, bottomSeparator: "standard", onChange: (checked) => onChange(option, checked ? "true" : "false") }));
    }
    if (option.type === "enum") {
        const choices = [AUTO, ...(option.options ?? [])];
        // OptiScaler's ini is case-insensitive and hand-edited files show it, so
        // the value is matched to a choice rather than compared to one. A value
        // that matches nothing keeps an option of its own: Steam's dropdown shows
        // the option whose data equals selectedOption and has nothing to fall back
        // on, so without this the control silently displays the wrong setting.
        const selected = choices.find((choice) => choice.toLowerCase() === raw.toLowerCase()) ?? raw;
        const known = choices.includes(selected);
        return (SP_JSX.jsx(DFL.DropdownItem, { label: label, description: description, disabled: disabled, bottomSeparator: "standard", rgOptions: (known ? choices : [...choices, selected]).map((choice) => ({
                data: choice,
                label: choice === AUTO
                    ? `Auto (${labelFor(option, option.default)})`
                    : labelFor(option, choice),
            })), selectedOption: selected, onChange: (picked) => onChange(option, String(picked.data)) }, selected));
    }
    if ((option.type === "int" || option.type === "float") &&
        option.min !== undefined &&
        option.max !== undefined) {
        const step = option.type === "float" ? (option.max - option.min) / 100 : 1;
        return (SP_JSX.jsx(DFL.SliderField, { label: label, description: description, disabled: disabled, bottomSeparator: "standard", value: asNumber(effective, option.min), min: option.min, max: option.max, step: step, showValue: true, editableValue: true, validValues: "range", onChange: (value) => onChange(option, option.type === "int" ? String(Math.round(value)) : value.toFixed(3)) }));
    }
    return SP_JSX.jsx(TextOption, { option: option, raw: raw, label: label, description: description, disabled: disabled, onChange: onChange });
}
/** Free-text and unbounded numeric options commit on blur, not per keystroke. */
function TextOption({ option, raw, label, description, disabled, onChange }) {
    const [draft, setDraft] = SP_REACT.useState(raw);
    SP_REACT.useEffect(() => {
        setDraft(raw);
    }, [raw]);
    const commit = () => {
        const trimmed = draft.trim();
        if (trimmed === raw)
            return;
        if (option.type === "int" || option.type === "float" || option.type === "keycode") {
            if (trimmed && trimmed.toLowerCase() !== AUTO && !Number.isFinite(Number(trimmed))) {
                setDraft(raw);
                return;
            }
        }
        onChange(option, trimmed || AUTO);
    };
    return (SP_JSX.jsx(DFL.TextField, { label: label, description: description, disabled: disabled, value: draft, onChange: (event) => setDraft(event.target.value), onBlur: commit }));
}

function ConfigTab({ tabId, sections, blurb, values, disabled, onChange, onResetSection, }) {
    const featuredIds = FEATURED[tabId] ?? [];
    const featured = featuredIds
        .map((id) => optionById(id))
        .filter((option) => Boolean(option));
    const featuredSet = new Set(featured.map(optionId));
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [blurb ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: "info", children: blurb }) })) : null, featured.length > 0 ? (SP_JSX.jsx(DFL.PanelSection, { title: "Main Settings", children: featured.map((option) => (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(OptionControl, { option: option, values: values, onChange: onChange, disabled: disabled }) }, optionId(option)))) })) : null, sections.map((section) => (SP_JSX.jsx(CollapsibleSection, { section: section, values: values, disabled: disabled, skip: featuredSet, onChange: onChange, onResetSection: onResetSection, startOpen: featured.length === 0 && sections.length === 1 }, section)))] }));
}
function CollapsibleSection({ section, values, disabled, skip, onChange, onResetSection, startOpen, }) {
    const all = optionsInSection(section);
    const options = all.filter((option) => !skip.has(optionId(option)));
    const [open, setOpen] = SP_REACT.useState(Boolean(startOpen));
    if (options.length === 0)
        return null;
    const overrides = countOverrides(values, all);
    const summary = `${options.length} option${options.length === 1 ? "" : "s"}${overrides > 0 ? ` · ${overrides} changed` : ""}`;
    return (SP_JSX.jsxs(DFL.PanelSection, { title: sectionTitle(section), children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: () => setOpen((value) => !value), children: open ? `Hide ${summary}` : `Show ${summary}` }) }), open ? (SP_JSX.jsxs(SP_JSX.Fragment, { children: [options.map((option) => (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(OptionControl, { option: option, values: values, onChange: onChange, disabled: disabled }) }, optionId(option)))), overrides > 0 ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", disabled: disabled, onClick: () => onResetSection(section), children: "Reset this section to auto" }) })) : null] })) : null] }));
}

/**
 * One compact row instead of a stack of PanelSections.
 *
 * On a handheld every row of chrome is a row of settings you cannot see, so the
 * back action, title, status and mode switch all share ~32px.
 */
function DetailHeader({ title, badges, onBack, action, }) {
    return (SP_JSX.jsxs(DFL.Focusable, { style: {
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "2px 12px 4px",
            flexShrink: 0,
            minHeight: "30px",
        }, children: [onBack ? (SP_JSX.jsx(DFL.DialogButton, { onClick: onBack, onOKActionDescription: "返回游戏列表", ...{ "data-back": "games" }, style: {
                    width: "auto",
                    minWidth: 0,
                    flexShrink: 0,
                    fontSize: "12px",
                    padding: "3px 9px",
                }, children: "\u2039 Back" })) : null, SP_JSX.jsx("span", { style: {
                    fontSize: "15px",
                    fontWeight: 600,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    flexShrink: 1,
                    minWidth: 0,
                }, children: title }), SP_JSX.jsx("span", { style: { flexShrink: 0 }, children: badges }), SP_JSX.jsx("span", { style: { marginLeft: "auto", flexShrink: 0 }, children: action })] }));
}
/**
 * The Basic/Advanced switch, as a two-state toggle rather than a label.
 *
 * It used to be a bare `<button>` printing whichever mode was current, which
 * left it both unreachable with the D-pad — Steam only routes gamepad focus to
 * its own focusable components — and mute about there being another mode at
 * all. Both halves are drawn, so the one that is not lit is the offer, and
 * activating it moves to that one.
 */
function ModeSwitch({ advanced, onChange, }) {
    const [focused, setFocused] = SP_REACT.useState(false);
    const segment = (label, on) => (SP_JSX.jsx("span", { style: {
            padding: "2px 9px",
            borderRadius: "8px",
            // Focus paints the button light and its text dark, so the lit segment
            // has to invert with it or it turns into a light block on light.
            background: on ? (focused ? "#1a1c20" : "#1a9fff") : "transparent",
            color: on ? (focused ? "#ffffff" : "#06121d") : "inherit",
            opacity: on ? 1 : 0.75,
            fontWeight: on ? 700 : 500,
        }, children: label }));
    return (SP_JSX.jsxs(DFL.DialogButton, { onClick: () => onChange(!advanced), onOKActionDescription: advanced ? "显示基本设置" : "显示所有选项", ...{
            onFocus: () => setFocused(true),
            onBlur: () => setFocused(false),
            "data-mode-switch": advanced ? "advanced" : "basic",
        }, style: {
            width: "auto",
            minWidth: 0,
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            gap: "2px",
            borderRadius: "10px",
            fontSize: "11px",
            padding: "2px 3px",
            whiteSpace: "nowrap",
        }, children: [segment("Basic", !advanced), segment("Advanced", advanced)] }));
}

/**
 * The Steam launch options this plugin writes, and how to take them back out.
 *
 * Installing OptiScaler is two changes, not one: a folder full of files, and a
 * `WINEDLLOVERRIDES` entry in Steam. Removing it used to undo only the first,
 * so a game that had been "removed" still carried an override for a DLL that
 * was no longer there — harmless, but it is litter this plugin left behind and
 * nothing on screen admitted to it.
 *
 * Undoing the second half properly needs to know what was there first, which
 * only Steam can say and only while the plugin is running. `record_launch_options`
 * is therefore called at install time with whatever Steam currently passes, and
 * the answer is kept next to the install. Three things then become tellable
 * apart, which is the whole point:
 *
 * - **recorded and empty** — the game had no launch options at all, so removing
 *   OptiScaler can clear the field outright.
 * - **recorded and not empty** — there is something to put back, verbatim.
 * - **not recorded** — the install predates this, or Steam would not say. Only
 *   the override this plugin recognises is removed; anything else is left, on
 *   the grounds that it is not ours to guess about.
 */
/** The `WINEDLLOVERRIDES` entry an install under this filename adds. */
function overrideStem(filename) {
    return filename.replace(/\.(dll|asi)$/i, "");
}
function launchOptionFor(filename) {
    if (filename.toLowerCase().endsWith(".asi"))
        return "%command%";
    return `WINEDLLOVERRIDES="${overrideStem(filename)}=n,b" %command%`;
}
function hasOverride(options, filename) {
    if (!options)
        return false;
    return options.toLowerCase().includes(`${overrideStem(filename).toLowerCase()}=n,b`);
}
/**
 * The same launch options with our override taken out and nothing else.
 *
 * Conservative on purpose: a user may have added `-dx12` or a gamescope
 * wrapper of their own alongside the override, and those are not this plugin's
 * to delete. Only a `WINEDLLOVERRIDES=` assignment naming the proxy we
 * installed is dropped. A leftover bare `%command%` is Steam's own default
 * written out longhand, so that collapses to an empty field.
 */
function stripOverride(options, filename) {
    const stem = overrideStem(filename).toLowerCase();
    const withoutOurs = options.replace(/WINEDLLOVERRIDES=(?:"[^"]*"|'[^']*'|\S+)/gi, (match) => (match.toLowerCase().includes(`${stem}=`) ? "" : match));
    const collapsed = withoutOurs.replace(/\s+/g, " ").trim();
    return collapsed === "%command%" ? "" : collapsed;
}
/**
 * What the user can be offered when OptiScaler is removed, best answer first.
 *
 * "Put back what was there" is only offered when there was something — which is
 * exactly the condition the question is worth asking under. Clearing is offered
 * whenever the result is known: the record says the game had no launch options
 * at all, or the override we installed is visibly in what Steam reports.
 *
 * When neither is true, nothing here is known to be ours — and the honest
 * answer used to be to offer nothing, which is how a client build with no way
 * to read launch options turned this whole feature into a dialog that did
 * nothing. Clearing is offered even then, last and never as the default, and
 * says plainly that it empties the field rather than pruning it. Doing nothing
 * has to be a choice the user makes, not one made for them by a missing API.
 *
 * Two choices that would produce the same launch options are collapsed into
 * one, because a dialog offering the same outcome twice is one nobody can
 * answer.
 */
function launchChoices(state) {
    const { current, recorded, filename } = state;
    const restore = recorded !== null && recorded.trim() !== "" && recorded !== current
        ? [{
                action: "restore",
                label: "Put back what was there before",
                description: recorded,
                value: recorded,
            }]
        : [];
    const keep = {
        action: "keep",
        label: "保持原样",
        description: current
            ? `Steam keeps passing: ${current}`
            : "不会改动 Steam 中的任何内容。",
        value: null,
    };
    // What removing our half would leave behind, when that is knowable.
    const known = recorded === ""
        ? ""
        : current !== null && hasOverride(current, filename)
            ? stripOverride(current, filename)
            : null;
    const blind = known === null && current === null;
    if (known === null && !blind)
        return [...restore, keep];
    const cleared = known ?? "";
    const clear = {
        action: "clear",
        label: blind
            ? "Clear the launch options"
            : cleared === ""
                ? "Clear the launch options"
                : "Remove only the OptiScaler override",
        description: blind
            ? `Steam would not report this game's launch options, so this empties the field
         completely — including anything you added yourself.`
            : cleared === ""
                ? recorded === ""
                    ? "This game had none before OptiScaler was installed."
                    : "Leaves the launch options empty."
                : `Leaves: ${cleared}`,
        value: cleared,
    };
    // A choice that would write back what Steam already has, or that lands on
    // the same string as one already on offer, is not a choice.
    const duplicate = cleared === current || restore.some((choice) => choice.value === cleared);
    if (duplicate)
        return [...restore, keep];
    // Blind clearing is a guess, so it never leads — the safe answer does.
    return blind ? [...restore, keep, clear] : [...restore, clear, keep];
}
/**
 * The choice to act on, honouring a remembered answer only if it still applies.
 *
 * Undefined when there is nothing to choose between — a game Steam does not
 * own, which has no launch options to decide about at all.
 */
function resolveChoice(choices, remembered) {
    const match = remembered && choices.find((choice) => choice.action === remembered);
    return match || choices[0];
}
/** The record as the backend reports it, as the nullable string the UI reasons in. */
function recordedValue(record) {
    return record?.recorded ? record.value : null;
}
/**
 * What Steam passes this game right now, from whichever source can say.
 *
 * The client is asked first because it is live; Steam only flushes its config
 * file periodically, so a value written seconds ago may not be in it yet. But
 * the client getter is missing from some builds entirely, and on those this
 * was the single point of failure that made the whole feature inert — the
 * plugin could see neither its own override nor anything it had replaced.
 */
async function currentLaunchOptions(appid) {
    if (!appid)
        return null;
    const fromClient = await readLaunchOptions(Number(appid));
    if (fromClient !== null)
        return fromClient;
    try {
        const found = await getLaunchOptions(appid);
        return found.found ? found.value : null;
    }
    catch {
        return null;
    }
}
/**
 * Keep this game's launch options as they were, before we write our own.
 *
 * Called after a successful install and before the override is set, which is
 * the only moment Steam still holds the answer. Write-once in the backend, so
 * calling it again — a reinstall, or the checklist's launch-options toggle
 * being switched back on — cannot overwrite the original with our own override.
 *
 * What the client reads is passed along rather than looked up again in the
 * backend, because it is the fresher of the two; `null` tells the backend to
 * fall back to Steam's config file instead of recording a value nobody read.
 */
async function recordPreviousLaunchOptions(appid, targetDir) {
    if (!appid)
        return;
    const current = await readLaunchOptions(Number(appid));
    try {
        await recordLaunchOptions(targetDir, current, appid);
    }
    catch {
        /* the record is a convenience; failing to write it must not fail an install */
    }
}

/**
 * The answers the user asked not to be asked for twice.
 *
 * Two questions in this plugin interrupt something: whether to set the Steam
 * launch options after an install, and what to do with them when OptiScaler is
 * removed. Both carry "记住我的选择", and a remembered answer is applied
 * silently from then on — which is only acceptable if it can be taken back.
 * That is what the Settings tab is for, and why every read goes through here:
 * turning remembering off makes `recall` return nothing at all, so the question
 * comes back without anything having to be un-stored first.
 */
/** Whether answers are remembered at all. Absent means yes. */
const PREF_REMEMBER = "remember_choices";
/** "always" | "never" — set the launch options after an install? */
const PREF_INSTALL_LAUNCH = "launch_options";
/** A `LaunchAction` — what to do with them when OptiScaler is removed. */
const PREF_REMOVE_LAUNCH = "remove_launch_options";
/** The questions the Settings tab can show and forget, in the order it shows them. */
const REMEMBERED_QUESTIONS = [
    {
        key: PREF_INSTALL_LAUNCH,
        title: "Setting the launch options after an install",
        describe: (value) => value === "always"
            ? "Set them without asking."
            : "Never set them; the game is left as Steam has it.",
    },
    {
        key: PREF_REMOVE_LAUNCH,
        title: "The launch options when OptiScaler is removed",
        describe: (value) => value === "restore"
            ? "Put back what was there before the install."
            : value === "clear"
                ? "Take the OptiScaler override back out."
                : "完全保持原样。",
    },
];
async function isRemembering() {
    try {
        return (await getPref(PREF_REMEMBER, true)).value !== false;
    }
    catch {
        return true;
    }
}
/** A stored answer, or null when there is none — or when remembering is off. */
async function recall(key) {
    if (!(await isRemembering()))
        return null;
    try {
        const { value } = await getPref(key);
        return value ?? null;
    }
    catch {
        return null;
    }
}
async function recallLaunchAction(key) {
    const value = await recall(key);
    return value === "restore" || value === "clear" || value === "keep" ? value : null;
}
/** Store an answer, unless the user has turned remembering off. */
async function remember(key, value) {
    if (!(await isRemembering()))
        return;
    try {
        await setPref(key, value);
    }
    catch {
        /* a preference that will not save is a question asked again, not a failure */
    }
}
async function forget(key) {
    await setPref(key, null);
}
/**
 * Turn remembering on or off.
 *
 * Switching it off also drops what is already stored: leaving the answers in
 * place would mean turning it back on silently restored decisions the user has
 * just said they wanted to be asked about again.
 */
async function setRemembering(enabled) {
    await setPref(PREF_REMEMBER, enabled);
    if (!enabled) {
        for (const question of REMEMBERED_QUESTIONS)
            await forget(question.key);
    }
}

const GPU_NOTE = {
    native: "This GPU runs FSR 4 natively.",
    int8: "This GPU can run FSR 4 through the INT8 model.",
    experimental: "Select FSR 4.1.1b — Steam Deck in Basic settings for experimental RDNA2 upscaling.",
    unsupported: "AMD supports FSR 4 on RDNA 3 and RDNA 4 only. RDNA 2 — which includes the Steam Deck — is not supported yet.",
    unknown: "Could not identify this GPU from sysfs.",
};
/**
 * Reports what actually landed in the game folder.
 *
 * FSR 4 comes from the bundled FidelityFX SDK (amd_fidelityfx_upscaler_dx12.dll),
 * so the useful question is whether that file is really there and which version
 * it is — not whether some extra download is missing.
 */
function Fsr4Panel({ targetDir, sources, gpu, onChanged }) {
    const [report, setReport] = SP_REACT.useState(null);
    const [build, setBuild] = SP_REACT.useState(null);
    const [busy, setBusy] = SP_REACT.useState(false);
    const verify = SP_REACT.useCallback(async () => {
        try {
            setReport(await verifyInstall(targetDir));
            setBuild((await getFsr4Info(targetDir)).status.build ?? null);
        }
        catch (exc) {
            toaster.toast({ title: "验证失败", body: String(exc) });
        }
    }, [targetDir]);
    SP_REACT.useEffect(() => {
        void verify();
    }, [verify]);
    const ffx = report?.ffx_upscaler;
    const problems = report?.problems ?? [];
    return (SP_JSX.jsxs(DFL.PanelSection, { title: "Installed Files & FSR 4", children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs("div", { style: { padding: "2px 0" }, children: [SP_JSX.jsxs("div", { style: { marginBottom: "6px" }, children: [report?.complete ? (SP_JSX.jsx(Pill, { color: "#2f6b3f", children: "all files installed" })) : report ? (SP_JSX.jsxs(Pill, { color: "#8a5a2b", children: [problems.length, " problem(s)"] })) : (SP_JSX.jsx(Pill, { children: "checking\u2026" })), gpu?.generation ? SP_JSX.jsx(Pill, { children: gpu.generation }) : null] }), SP_JSX.jsx(KeyValue, { label: "Upscaler build", value: build?.label ?? "Unknown" }), SP_JSX.jsx(KeyValue, { label: SP_JSX.jsx(Mono, { children: "amd_fidelityfx_upscaler_dx12.dll" }), value: ffx?.present ? `v${ffx.version ?? "?"}` : "missing" }), SP_JSX.jsx(KeyValue, { label: "FSR 4 available from it", value: ffx?.fsr4_capable ? "yes" : "no" })] }) }), ffx?.fsr4_capable ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(Notice, { tone: "success", title: "FSR 4 is present", children: ["On Steam Deck, select ", SP_JSX.jsx("b", { children: "FSR 4.1.1b \u2014 Steam Deck" }), " in Basic settings. This installs the community RDNA2 fix and enables INT8 upscaling."] }) })) : null, problems.length > 0 ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(Notice, { tone: "warn", title: "Some files did not install cleanly", children: [problems.join(", "), ". For a changed FSR 4 build, enable it again in Basic settings or restore the bundled upscaler. Reinstall to repair other files."] }) })) : null, gpu?.fsr4 ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(Notice, { tone: gpu.fsr4 === "unsupported" ? "warn" : "info", title: "This device", children: [gpu.name ? `${gpu.name}. ` : "", GPU_NOTE[gpu.fsr4] ?? GPU_NOTE.unknown] }) })) : null, build?.known && build.id !== "bundled" ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", disabled: Boolean(busy), description: "Close the game first. Keeps your upscaler and frame generation settings.", onClick: async () => {
                        setBusy(true);
                        try {
                            const result = await restoreFsr4Build(targetDir);
                            if (!result.ok)
                                throw new Error(result.error);
                            await onChanged();
                            await verify();
                        }
                        catch (error) {
                            toaster.toast({ title: "无法恢复内置超分器", body: String(error) });
                        }
                        finally {
                            setBusy(false);
                        }
                    }, children: "恢复内置超分器" }) })) : null, SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", disabled: busy, onClick: () => void verify(), children: "重新检查已安装文件" }) }), sources.length > 0 ? (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(Notice, { tone: "info", title: "Optional: driver FSR 4", children: ["OptiScaler can also take FSR 4 from AMD's ", SP_JSX.jsx(Mono, { children: "amdxcffx64.dll" }), " instead of the bundled SDK. Only needed if you want a specific driver build \u2014 found these on this device:"] }) }), sources.map((source) => (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", disabled: busy, description: source.files.join(", "), onClick: async () => {
                                setBusy(true);
                                try {
                                    const result = await importFsr4Files(targetDir, source.path);
                                    if (result.ok) {
                                        toaster.toast({ title: "Copied into game folder", body: source.files.join(", ") });
                                        await onChanged();
                                        await verify();
                                    }
                                    else {
                                        toaster.toast({ title: "复制失败", body: String(result.error) });
                                    }
                                }
                                finally {
                                    setBusy(false);
                                }
                            }, children: shorten$2(source.path) }) }, source.path)))] })) : null] }));
}
function shorten$2(path, keep = 3) {
    const parts = path.split("/").filter(Boolean);
    return parts.length <= keep ? path : `…/${parts.slice(-keep).join("/")}`;
}

/**
 * Status and repair for the in-game live-control plugin.
 *
 * OptiScaler reads its config once, at startup. The plugin shipped here is an
 * .asi that OptiScaler loads into the game, letting frame generation and the
 * upscaler change while playing instead of on the next launch.
 */
/**
 * Why the upscaler cannot be switched, when everything else is working.
 *
 * The two causes need different words: OptiScaler registers a backend only
 * once the game has created an upscaler, which is a matter of waiting, whereas
 * a map this plugin could not locate at all is a build mismatch and waiting
 * will not fix it.
 */
function upscalerBlockedReason(status) {
    if (status.backend_entries === 0) {
        return "Upscaler switching turns on once the game has drawn its first upscaled frame.";
    }
    return "Upscaler switching is unavailable: OptiScaler's backend list could not be read.";
}
/**
 * What the in-game plugin is actually measuring, when it is attached.
 *
 * The two frame rates come from three separate readings — a frame counter and
 * two frame intervals — and when one of them is missing the panel above simply
 * shows fewer numbers, which is indistinguishable from a game that is not
 * generating any frames. This is where the difference is visible: an interval
 * of "—" is a reading the plugin could not take, and an interval that matches
 * the other is a generator that is not running.
 */
function Measurements({ status }) {
    if (!status.attached)
        return null;
    const ms = (value) => typeof value === "number" && value > 0 ? `${value.toFixed(2)} ms` : "—";
    const fps = (value) => typeof value === "number" && value > 0 ? `${value.toFixed(1)} fps` : "—";
    const rates = liveFrameRates(status);
    return (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs("div", { style: { padding: "2px 0" }, children: [SP_JSX.jsx(KeyValue, { label: "Presented", value: fps(status.total_fps) }), SP_JSX.jsx(KeyValue, { label: "Rendered", value: fps(status.base_fps) }), SP_JSX.jsx(KeyValue, { label: "Intervals", value: `${ms(status.presented_ms)} present · ${ms(status.rendered_ms)} fg · ${fps(status.fps)} counted` }), SP_JSX.jsx(KeyValue, { label: "In-game plugin", value: status.schema === null || status.schema === undefined
                        ? "did not report a version"
                        : `format ${status.schema}${status.asi_current === false
                            ? " · older than the one shipped here"
                            : status.asi_current
                                ? " · current"
                                : ""}` }), rates && !rates.generating ? (SP_JSX.jsx(KeyValue, { label: "Frame generation", value: "on, but no frames are being generated" })) : null] }) }));
}
function LivePanel({ targetDir, status, onChanged }) {
    const [busy, setBusy] = SP_REACT.useState(false);
    const [log, setLog] = SP_REACT.useState(null);
    if (!status)
        return null;
    // Each of these is a different failure with a different fix, and the whole
    // point of reporting them separately is that "not connected" on its own tells
    // the user nothing about what to do next.
    const chain = status.attached ? null : !status.asi_available ? (SP_JSX.jsx(Notice, { tone: "warn", title: "Not included in this build", children: "This copy of the plugin was packaged without the live-control module, so every setting needs a game restart." })) : !status.asi_installed ? (SP_JSX.jsx(Notice, { tone: "info", title: "Not installed for this game", children: "Add it below to change frame generation and the upscaler without restarting." })) : status.load_enabled === false ? (SP_JSX.jsxs(Notice, { tone: "warn", title: "OptiScaler is not set to load plugins", children: [SP_JSX.jsx("b", { children: "LoadAsiPlugins" }), " is off in OptiScaler.ini, and it defaults to off \u2014 so the plugin is installed but never loaded. Use ", SP_JSX.jsx("b", { children: "Add live control" }), " below to switch it on."] })) : status.loaded_by_optiscaler === false ? (SP_JSX.jsxs(Notice, { tone: "warn", title: "OptiScaler did not load it", children: ["OptiScaler searched its plugins folder this run and did not load the module. Check that it is still in ", SP_JSX.jsx(Mono, { children: "plugins/" }), " next to OptiScaler."] })) : null;
    const body = chain ? (chain) : status.attached ? (SP_JSX.jsxs(Notice, { tone: "success", title: "Connected to the running game", children: ["Frame generation", status.can_switch_upscaler ? " and the upscaler apply" : " applies", " immediately.", status.can_switch_upscaler ? "" : ` ${upscalerBlockedReason(status)}`] })) : status.state === "failed" ? (SP_JSX.jsxs(Notice, { tone: "warn", title: "Loaded, but could not attach", children: [status.error || "It could not locate OptiScaler's settings in memory.", " This usually means the game is running a different OptiScaler build than the one bundled here. Everything still works through a restart."] })) : (SP_JSX.jsxs(Notice, { tone: "info", title: "Installed, waiting for the game", children: ["It reports in a few seconds after the game starts.", status.state !== "absent" ? ` Last state: ${status.state}.` : "", status.loaded_by_optiscaler ? " OptiScaler's log says it was loaded." : ""] }));
    return (SP_JSX.jsxs(DFL.PanelSection, { title: "Live in-game control", children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: body }), SP_JSX.jsx(Measurements, { status: status }), status.dir_matches === false ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(Notice, { tone: "warn", title: "Reporting from a different folder", children: ["The in-game plugin is writing to ", SP_JSX.jsx(Mono, { children: status.dir }), ", which is not this game's OptiScaler folder. Reinstall live control below."] }) })) : null, status.asi_current === false ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(Notice, { tone: "warn", title: "The in-game plugin is out of date", children: ["This game has an older build of the live-control plugin than the one shipped here. It still works, but anything added since is missing \u2014 including the rendered frame rate and the FSR version list.", status.attached
                            ? " Close the game, then reinstall live control here."
                            : " Reinstall live control below."] }) })) : null, status.asi_available && !status.attached ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", disabled: busy, onClick: async () => {
                        setBusy(true);
                        try {
                            await installLive(targetDir);
                            await onChanged();
                        }
                        finally {
                            setBusy(false);
                        }
                    }, children: status.asi_installed ? "Reinstall live control" : "Add live control" }) })) : null, status.asi_installed ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", disabled: busy, onClick: async () => {
                        setBusy(true);
                        try {
                            setLog((await getLiveLog(targetDir, 30)).lines);
                        }
                        finally {
                            setBusy(false);
                        }
                    }, children: log ? "刷新诊断" : "显示诊断" }) })) : null, log ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.Field, { label: "Plugin log", bottomSeparator: "none", children: SP_JSX.jsx("div", { style: { fontSize: "11px", opacity: 0.8, maxHeight: "160px", overflowY: "auto" }, children: log.length === 0 ? (SP_JSX.jsx("div", { children: "No log yet \u2014 it is written the first time the game runs." })) : (log.map((line, index) => SP_JSX.jsx("div", { children: line }, index))) }) }) })) : null] }));
}

/**
 * OptiPatcher, added or removed after the fact.
 *
 * It is a separate ASI from the OptiScaler project that patches supported games
 * so their DLSS / DLSS-FG inputs are visible without spoofing the GPU through
 * DXGI. Games differ on whether they need it, so it stays opt-in rather than
 * being installed for everyone.
 */
function OptipatcherPanel({ targetDir }) {
    const [status, setStatus] = SP_REACT.useState(null);
    const [busy, setBusy] = SP_REACT.useState(false);
    const [error, setError] = SP_REACT.useState(null);
    const refresh = SP_REACT.useCallback(async () => {
        try {
            setStatus(await getOptipatcherStatus(targetDir));
        }
        catch (exc) {
            setError(String(exc));
        }
    }, [targetDir]);
    SP_REACT.useEffect(() => {
        void refresh();
    }, [refresh]);
    if (!status)
        return null;
    const toggle = async (enabled) => {
        setBusy(true);
        setError(null);
        try {
            const result = await installOptipatcher(targetDir, enabled);
            if (!result.ok)
                setError(result.error ?? "无法更改 OptiPatcher");
            await refresh();
        }
        catch (exc) {
            setError(String(exc));
        }
        finally {
            setBusy(false);
        }
    };
    return (SP_JSX.jsxs(DFL.PanelSection, { title: "OptiPatcher", children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: "Install OptiPatcher", description: status.available
                        ? "Exposes a supported game's DLSS and DLSS-FG inputs without GPU spoofing."
                        : "This build of the plugin does not bundle OptiPatcher.", checked: status.installed, disabled: busy || !status.available, bottomSeparator: "standard", onChange: (checked) => void toggle(checked) }) }), error ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: "error", children: error }) })) : null, SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(Notice, { tone: "info", title: status.installed ? "Installed" : "When to use it", children: [status.installed
                            ? "OptiScaler shows (OP) next to the game title in its overlay when a patch actually applied, and Spoof reads OFF."
                            : "Some games — Red Dead Redemption 2 among them — need it before OptiScaler can use their DLSS inputs. It does nothing in games it has no patterns for.", " ", "Build: ", status.version, "."] }) })] }));
}

/** Manual compatibility-list picker, for when name matching gets it wrong. */
function WikiSearch({ initialQuery, current, onPick, }) {
    const [query, setQuery] = SP_REACT.useState(initialQuery);
    const [results, setResults] = SP_REACT.useState(null);
    const [error, setError] = SP_REACT.useState(null);
    const [count, setCount] = SP_REACT.useState(0);
    const run = SP_REACT.useCallback(async (text) => {
        if (!text.trim()) {
            setResults([]);
            return;
        }
        try {
            const response = await searchWiki(text, 25);
            setResults(response.results);
            setCount(response.entry_count);
            setError(response.meta?.error ?? null);
        }
        catch (exc) {
            setError(String(exc));
            setResults([]);
        }
    }, []);
    SP_REACT.useEffect(() => {
        void run(initialQuery);
    }, [run, initialQuery]);
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.TextField, { label: "搜索兼容列表", value: query, onChange: (event) => setQuery(event.target.value) }) }), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(DFL.ButtonItem, { layout: "below", onClick: () => void run(query), children: ["搜索 ", count > 0 ? `${count} entries` : ""] }) }), error ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: "error", children: error }) })) : null, current ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(Notice, { tone: "info", children: ["已固定到 ", SP_JSX.jsx("b", { children: current }), ". Pick another entry to change it."] }) })) : null, results === null ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx("div", { style: { opacity: 0.6, fontSize: "13px" }, children: "Searching\u2026" }) })) : results.length === 0 ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx("div", { style: { opacity: 0.6, fontSize: "13px" }, children: "没有匹配该文本的条目。" }) })) : (results.map((result) => (SP_JSX.jsx(RowButton, { label: result.name, description: result.inputs || undefined, right: SP_JSX.jsx(Pill, { children: result.compatibility }), onClick: () => void onPick(result.name) }, result.name))))] }));
}

/**
 * Asked once, right after an install that needs it.
 *
 * Without the override Proton loads its own copy of the DLL and OptiScaler
 * never runs at all, so this is the difference between an install that works
 * and one that silently does nothing — worth interrupting for, but not worth
 * asking twice, hence "记住我的选择".
 */
function LaunchOptionsPrompt({ filename, launchOption, canRemember, closeModal, onDecide, }) {
    const [rememberIt, setRememberIt] = SP_REACT.useState(false);
    return (SP_JSX.jsxs(DFL.ConfirmModal, { strTitle: "Set the Steam launch options?", strOKButtonText: "帮我设置", strCancelButtonText: "暂不", closeModal: closeModal, onOK: () => onDecide(true, rememberIt), onCancel: () => onDecide(false, rememberIt), children: [SP_JSX.jsxs("div", { style: { fontSize: "14px", lineHeight: 1.5 }, children: ["Proton loads its own ", SP_JSX.jsx(Mono, { children: filename }), " unless this override is set, and OptiScaler never gets to run:", SP_JSX.jsx("div", { style: { margin: "8px 0" }, children: SP_JSX.jsx(Mono, { children: launchOption }) })] }), canRemember ? (SP_JSX.jsx(DFL.ToggleField, { label: "记住我的选择", checked: rememberIt, bottomSeparator: "none", onChange: setRememberIt })) : null] }));
}
/**
 * Everything about one install that is not the three steps: which file name,
 * which folder, OptiPatcher, FSR 4 files, the wiki entry to follow and the
 * launch options. Reached from "Manual setup" on the setup checklist,
 * which is where the majority of games never have to come.
 */
function InstallPanel({ detail, status, appid, live, onChanged }) {
    const [filename, setFilename] = SP_REACT.useState(detail.install.filename ?? "dxgi.dll");
    const [target, setTarget] = SP_REACT.useState(detail.target);
    const [preserveIni, setPreserveIni] = SP_REACT.useState(false);
    const [optipatcher, setOptipatcher] = SP_REACT.useState(false);
    const [busy, setBusy] = SP_REACT.useState(false);
    const [searching, setSearching] = SP_REACT.useState(false);
    /**
     * What Steam is passing right now, or null when no source could say.
     *
     * Stated on the page rather than only used: when the launch options are the
     * half of an install that is not working, "the plugin cannot read them" and
     * "they are empty" look identical from the outside, and telling them apart
     * took a source-code read the last time it mattered.
     */
    const [launchNow, setLaunchNow] = SP_REACT.useState(null);
    const [launchRead, setLaunchRead] = SP_REACT.useState(false);
    const proxies = status?.proxy_filenames ?? ["dxgi.dll"];
    const { recommendation, loading: loadingWiki, reload: lookup, } = useAutoPlan(detail.path, detail.name);
    SP_REACT.useEffect(() => {
        setTarget(detail.target);
        if (detail.install.filename)
            setFilename(detail.install.filename);
    }, [detail.target, detail.install.filename]);
    SP_REACT.useEffect(() => {
        if (recommendation && !detail.install.installed)
            setFilename(recommendation.filename);
    }, [recommendation, detail.install.installed]);
    SP_REACT.useEffect(() => {
        void (async () => {
            const value = await currentLaunchOptions(appid);
            setLaunchNow(value);
            setLaunchRead(true);
        })();
    }, [appid, detail.install.installed]);
    // An .asi build is loaded by an ASI loader, so Proton has nothing to shadow.
    const needsNoOverride = filename.toLowerCase().endsWith(".asi");
    const launchOption = launchOptionFor(filename);
    const doInstall = async () => {
        setBusy(true);
        try {
            const result = await install(target, filename, preserveIni, optipatcher);
            if (result.ok) {
                toaster.toast({
                    title: "OptiScaler installed",
                    body: `${filename} in ${target.split("/").slice(-2).join("/")}`,
                });
                await setGameTarget(detail.path, target);
                // Before anything of ours reaches Steam: what the game was launched
                // with until now is what removing OptiScaler will offer to put back.
                await recordPreviousLaunchOptions(appid, target);
                await onChanged();
                await offerLaunchOptions();
            }
            else {
                toaster.toast({ title: "安装失败", body: String(result.error) });
            }
        }
        finally {
            setBusy(false);
        }
    };
    /**
     * The one thing an install cannot do for itself without being asked.
     * Answered already? Honour that answer and say nothing.
     */
    const offerLaunchOptions = async () => {
        if (!appid || needsNoOverride)
            return;
        const remembered = await recall(PREF_INSTALL_LAUNCH);
        if (remembered === "never")
            return;
        if (remembered === "always") {
            applyLaunchOptions();
            return;
        }
        const canRemember = await isRemembering();
        DFL.showModal(SP_JSX.jsx(LaunchOptionsPrompt, { filename: filename, launchOption: launchOption, canRemember: canRemember, onDecide: (apply, rememberIt) => {
                if (rememberIt)
                    void remember(PREF_INSTALL_LAUNCH, apply ? "always" : "never");
                if (apply)
                    applyLaunchOptions();
            } }));
    };
    const applyLaunchOptions = () => {
        if (!appid)
            return;
        if (setLaunchOptions(Number(appid), launchOption)) {
            setLaunchNow(launchOption);
            setLaunchRead(true);
            toaster.toast({ title: "Launch options set", body: launchOption });
        }
        else {
            toaster.toast({ title: "无法设置启动选项", body: "Set them manually in Steam." });
        }
    };
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsxs(DFL.PanelSection, { title: "Compatibility", children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: loadingWiki ? (SP_JSX.jsx(Notice, { tone: "info", children: "Checking the OptiScaler wiki\u2026" })) : recommendation?.matched ? (SP_JSX.jsxs("div", { style: { padding: "2px 0" }, children: [SP_JSX.jsxs("div", { style: { marginBottom: "6px" }, children: [SP_JSX.jsx(Pill, { color: "#3a6ea5", children: recommendation.compatibility ?? "?" }), SP_JSX.jsx(Pill, { children: recommendation.game }), recommendation.optipatcher ? SP_JSX.jsx(Pill, { color: "#5b4a85", children: "OptiPatcher" }) : null] }), SP_JSX.jsx(KeyValue, { label: "Recommended file", value: SP_JSX.jsx(Mono, { children: recommendation.filename }) }), SP_JSX.jsx(KeyValue, { label: "Source", value: recommendation.filename_source }), recommendation.alternatives.length > 0 ? (SP_JSX.jsx(KeyValue, { label: "Also reported", value: recommendation.alternatives.join(", ") })) : null, recommendation.inputs ? (SP_JSX.jsx(KeyValue, { label: "Upscaler inputs", value: recommendation.inputs })) : null, recommendation.detail?.["FG Inputs"] ? (SP_JSX.jsx(KeyValue, { label: "FG inputs", value: recommendation.detail["FG Inputs"] })) : null, recommendation.notes ? (SP_JSX.jsx(Notice, { tone: "info", title: "Notes", children: stripMarkdown(recommendation.notes) })) : null, recommendation.detail?.["Known Issues"] &&
                                    recommendation.detail["Known Issues"] !== "-" ? (SP_JSX.jsx(Notice, { tone: "warn", title: "Known issues", children: stripMarkdown(recommendation.detail["Known Issues"]) })) : null] })) : recommendation && !recommendation.list_available ? (SP_JSX.jsxs(Notice, { tone: "error", title: "无法加载兼容列表", children: [recommendation.list_meta?.error ?? "无法访问 wiki。", " Check the network and use \u201CRefresh from wiki\u201D."] })) : (SP_JSX.jsxs(Notice, { tone: "warn", title: "未能自动匹配条目", children: ["Searched ", (recommendation?.searched ?? []).map((n) => `“${n}”`).join(" and "), " ", "against ", recommendation?.entry_count ?? 0, " entries. Pick the game by hand below \u2014 OptiScaler still works with most DLSS/FSR2+/XeSS games, and ", SP_JSX.jsx(Mono, { children: "dxgi.dll" }), " ", "is the usual choice."] })) }), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", disabled: loadingWiki, onClick: () => void lookup(true), children: "从 wiki 刷新" }) }), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: () => setSearching((value) => !value), children: searching ? "Hide search" : "Find this game in the list myself" }) }), searching ? (SP_JSX.jsx(WikiSearch, { initialQuery: detail.name, current: detail.wiki_entry, onPick: async (entryName) => {
                            await setWikiEntry(detail.path, entryName);
                            setSearching(false);
                            await onChanged();
                            await lookup(false);
                            toaster.toast({ title: "Compatibility entry set", body: entryName });
                        } })) : null] }), SP_JSX.jsxs(DFL.PanelSection, { title: detail.install.installed ? "Installation" : "Install OptiScaler", children: [detail.install.installed ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs("div", { style: { padding: "2px 0" }, children: [SP_JSX.jsx(KeyValue, { label: "Installed as", value: SP_JSX.jsx(Mono, { children: detail.install.filename }) }), SP_JSX.jsx(KeyValue, { label: "Version", value: detail.install.version ?? "unknown build" }), SP_JSX.jsx(KeyValue, { label: "由谁管理", value: detail.install.managed ? "this plugin" : "installed externally" }), SP_JSX.jsx(KeyValue, { label: "Folder", value: SP_JSX.jsx(Mono, { children: shorten$1(detail.install.path) }) }), detail.install.backed_up.length > 0 ? (SP_JSX.jsx(KeyValue, { label: "已暂存文件", value: `${detail.install.backed_up.length} in ${detail.install.backup_dir
                                        .split("/")
                                        .pop()}/` })) : null, detail.install.extra_proxies.length > 0 ? (SP_JSX.jsxs(Notice, { tone: "warn", title: "重复的 OptiScaler 副本", children: ["Also found ", detail.install.extra_proxies.join(", "), " in this folder. Loading OptiScaler twice can crash the game \u2014 reinstall to clean them up."] })) : null] }) })) : null, detail.candidates.length > 1 ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.DropdownItem, { label: "安装位置", description: "OptiScaler must sit next to the executable that renders the game.", disabled: busy || detail.install.installed, bottomSeparator: "standard", rgOptions: detail.candidates.map((candidate) => ({
                                data: candidate.path,
                                label: `${candidate.relative === "." ? "game root" : candidate.relative} (${candidate.executables[0] ?? "no exe"})`,
                            })), selectedOption: target, onChange: (selected) => setTarget(String(selected.data)) }) })) : null, SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.DropdownItem, { label: "Filename override", description: "OptiScaler 以此名称安装，以便游戏加载它。", disabled: busy, bottomSeparator: "standard", rgOptions: proxies.map((name) => ({
                                data: name,
                                label: recommendation?.matched && name === recommendation.filename
                                    ? `${name} — recommended`
                                    : name,
                            })), selectedOption: filename, onChange: (selected) => setFilename(String(selected.data)) }) }), detail.ini_info?.legacy ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(Notice, { tone: "warn", title: "现有配置似乎过时", children: ["The OptiScaler.ini already here still uses the old ", SP_JSX.jsx(Mono, { children: "FGType" }), " key, so it was written by an older tool. Install with a fresh config unless you know you want to keep it."] }) })) : null, detail.install.installed ? null : (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: "Also install OptiPatcher", description: "Patches supported games so OptiScaler sees their DLSS and DLSS-FG inputs " +
                                "without spoofing the GPU. Red Dead Redemption 2 is one of the games that " +
                                "needs it. Harmless on games it has no patterns for.", checked: optipatcher, disabled: busy, bottomSeparator: "standard", onChange: setOptipatcher }) })), detail.install.installed ? null : (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: "Keep existing OptiScaler.ini", description: "Preserve settings from a previous install instead of writing a fresh config.", checked: preserveIni, disabled: busy, bottomSeparator: "standard", onChange: setPreserveIni }) })), !detail.install.installed ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(Notice, { tone: "info", title: "不会丢失任何内容", children: ["Any file OptiScaler would overwrite \u2014 including DLLs the game ships itself \u2014 is moved into ", SP_JSX.jsx(Mono, { children: "decky_optiscaler_backup_files/" }), " and put back when you uninstall."] }) })) : null, !detail.writable ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: "error", title: "文件夹不可写", children: SP_JSX.jsx(Mono, { children: shorten$1(target) }) }) })) : null, SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", disabled: busy || !detail.writable, onClick: doInstall, children: busy
                                ? "Working…"
                                : detail.install.installed
                                    ? detail.install.filename === filename
                                        ? `Reinstall as ${filename}`
                                        : `Switch to ${filename}`
                                    : `Install as ${filename}` }) })] }), detail.install.installed ? (SP_JSX.jsx(Fsr4Panel, { targetDir: detail.install.path, sources: detail.fsr4_sources ?? [], gpu: detail.gpu, onChanged: onChanged })) : null, detail.install.installed ? (SP_JSX.jsx(LivePanel, { targetDir: detail.install.path, status: live, onChanged: onChanged })) : null, detail.install.installed ? (SP_JSX.jsx(OptipatcherPanel, { targetDir: detail.install.path })) : null, SP_JSX.jsxs(DFL.PanelSection, { title: "Steam Launch Options", children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: needsNoOverride ? "info" : "warn", children: needsNoOverride ? (SP_JSX.jsxs(SP_JSX.Fragment, { children: ["An ", SP_JSX.jsx(Mono, { children: ".asi" }), " build is loaded by an ASI loader and needs no override."] })) : (SP_JSX.jsxs(SP_JSX.Fragment, { children: ["Proton will load its own ", SP_JSX.jsx(Mono, { children: filename }), " unless you add this override:", SP_JSX.jsx("div", { style: { marginTop: "6px" }, children: SP_JSX.jsx(Mono, { children: launchOption }) })] })) }) }), appid ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(DFL.Focusable, { focusWithinClassName: "gpfocuswithin", style: { padding: "2px 0", width: "100%" }, children: [SP_JSX.jsx(KeyValue, { label: "Steam is passing", value: !launchRead ? ("reading…") : launchNow === null ? ("Steam would not say") : launchNow === "" ? ("nothing") : (SP_JSX.jsx(Mono, { children: launchNow })) }), SP_JSX.jsx(KeyValue, { label: "Before the install", value: !detail.install.installed
                                        ? "—"
                                        : detail.install.launch_record?.recorded
                                            ? detail.install.launch_record.value
                                                ? SP_JSX.jsx(Mono, { children: detail.install.launch_record.value })
                                                : "nothing"
                                            : "not recorded" })] }) })) : null, appid && !needsNoOverride ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", disabled: busy, onClick: applyLaunchOptions, children: "帮我设置启动选项" }) })) : null, !appid ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.Focusable, { style: { fontSize: "12px", opacity: 0.7, padding: "4px 0" }, children: "This game came from a custom folder, so add the override yourself in whichever launcher starts it." }) })) : null] })] }));
}
function shorten$1(path, keep = 3) {
    const parts = path.split("/").filter(Boolean);
    return parts.length <= keep ? path : `…/${parts.slice(-keep).join("/")}`;
}
/** The wiki cells contain markdown links and AsciiDoc markup. */
function stripMarkdown(text) {
    return text
        .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
        .replace(/\+\+\+<\/?s>\+\+\+/g, "")
        .replace(/[`*_]/g, "")
        .replace(/<br\s*\/?>/gi, " ")
        .trim();
}

/**
 * What the game is doing right now, read out of OptiScaler itself.
 *
 * Read-only on purpose. Changing things live belongs next to the control that
 * changes them — the frame-generation state sits with the toggle, and the
 * upscaler switch appears beside the upscaler dropdown once one is picked — so
 * this is only the report: frame rate and the upscaler that is actually up.
 */
/**
 * One number, labelled, sized to be read at a glance over a running game.
 *
 * `min` is what decides how many fit on a line. The row wraps rather than
 * scrolls, so a tile that appears only sometimes — the second frame rate —
 * pushes the row onto two lines instead of squeezing every tile past
 * legibility in a ~310px column.
 */
function Tile({ label, value, sub, color, grow = 1, min = 80, }) {
    return (SP_JSX.jsxs("div", { style: {
            flex: `${grow} 1 ${min}px`,
            minWidth: `${min}px`,
            background: "rgba(255,255,255,0.05)",
            borderRadius: "4px",
            padding: "8px 9px",
        }, children: [SP_JSX.jsx("div", { style: {
                    fontSize: "10px",
                    letterSpacing: "0.7px",
                    textTransform: "uppercase",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    opacity: 0.42,
                    marginBottom: "3px",
                }, children: label }), SP_JSX.jsxs("div", { style: {
                    fontSize: "16px",
                    fontWeight: 700,
                    color,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                }, children: [value, sub ? SP_JSX.jsxs("span", { style: { fontSize: "11px", fontWeight: 400, opacity: 0.55 }, children: [" ", sub] }) : null] })] }));
}
/**
 * The answers `LiveStats` gives, laid out to be read rather than scrolled past:
 * what the frame rate is, whether frame generation is on, and which upscaler
 * the game actually ended up with.
 *
 * The Quick Access panel opens over a running game, so these sit at the top of
 * it and the controls that change them follow underneath.
 *
 * Frame generation splits the frame rate in two, so with it on there are two to
 * show: what the game renders and what reaches the screen. That is the whole
 * point of turning it on, and one number could only ever answer half of it — so
 * both appear whenever it is on, and the row wraps to make room for them. When
 * they come out equal the generator is not actually running, which the
 * frame-generation tile says rather than leaving two identical numbers to look
 * like a fault; when the rendered rate was never read at all the tile is still
 * there and says that instead, because a pair of counters that silently becomes
 * one counter reads as the feature not being there.
 */
function LiveTiles({ live, fgSub }) {
    if (!live?.attached)
        return null;
    const rate = (value) => typeof value === "number" && value > 0 ? value.toFixed(0) : "—";
    const fg = typeof live.fg_enabled === "boolean" ? (live.fg_enabled ? "ON" : "OFF") : "—";
    const rates = liveFrameRates(live);
    const upscaler = liveUpscalerLabel(live);
    return (SP_JSX.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: "6px", padding: "2px 0 4px" }, children: [rates ? (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsx(Tile, { label: "base fps", value: rate(rates.base), grow: 0.7, min: 76 }), SP_JSX.jsx(Tile, { label: "with fg", value: rate(rates.total), color: rates.generating ? "#7fd08a" : undefined, grow: 0.7, min: 76 })] })) : (SP_JSX.jsx(Tile, { label: "fps", value: rate(live.fps), grow: 0.7, min: 76 })), SP_JSX.jsx(Tile, { label: "frame gen", value: fg, 
                // Frame generation on and not generating is the state that otherwise
                // shows up as two identical frame rates and no reason for them.
                sub: rates && rates.base === null
                    ? "no reading"
                    : rates && !rates.generating
                        ? "idle"
                        : live.fg_enabled
                            ? fgSub
                            : undefined, color: rates?.generating ? "#7fd08a" : undefined, grow: 0.9, min: 80 }), SP_JSX.jsx(Tile, { label: "upscaler", value: upscaler ?? "—", grow: 1.4, min: 100 })] }));
}
function LiveStats({ live }) {
    if (!live?.attached)
        return null;
    const upscalerName = liveUpscalerLabel(live) ?? "unknown";
    // A status file written by an older build of the in-game plugin has none of
    // these fields, so every one of them is treated as optional.
    const rates = liveFrameRates(live);
    // The counter on its own does not say which rate it counted, so what is
    // labelled the frame rate here is the derived total wherever there is one.
    const fps = rates?.total ?? (typeof live.fps === "number" ? live.fps : null);
    return (SP_JSX.jsx(DFL.PanelSection, { title: "In-game now", children: SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs("div", { style: { padding: "2px 0" }, children: [SP_JSX.jsx(KeyValue, { label: rates ? "Frame rate, with FG" : "Frame rate", value: fps === null || fps <= 0 ? "measuring…" : SP_JSX.jsxs("b", { children: [fps.toFixed(1), " fps"] }) }), rates ? (SP_JSX.jsx(KeyValue, { label: "Rendered", value: rates.base === null ? ("not reported by the in-game plugin") : (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsxs("b", { children: [rates.base.toFixed(1), " fps"] }), rates.generating ? "" : " (no frames being generated)"] })) })) : null, SP_JSX.jsx(KeyValue, { label: "Upscaler", value: upscalerName }), live.pending_backend ? (SP_JSX.jsx(KeyValue, { label: "Switching to", value: UPSCALER_LABELS[live.pending_backend] ?? live.pending_backend })) : null] }) }) }));
}

const REFRESH_MS = 3000;
const LEVEL_COLORS = {
    error: "#e05c5c",
    critical: "#e05c5c",
    warning: "#e8a33d",
    info: "#9fb4c7",
    debug: "#7d8b99",
    trace: "#6b7681",
};
function MonitorTab({ targetDir, live, onNeedsRestart, }) {
    const [report, setReport] = SP_REACT.useState(null);
    const [busy, setBusy] = SP_REACT.useState(false);
    const timer = SP_REACT.useRef(null);
    const refresh = SP_REACT.useCallback(async () => {
        try {
            setReport(await getMonitor(targetDir));
        }
        catch {
            /* the game may be mid-write; the next tick will pick it up */
        }
    }, [targetDir]);
    SP_REACT.useEffect(() => {
        void refresh();
        if (!live)
            return;
        timer.current = window.setInterval(() => void refresh(), REFRESH_MS);
        return () => {
            if (timer.current !== null)
                window.clearInterval(timer.current);
        };
    }, [refresh, live]);
    if (!report) {
        return (SP_JSX.jsx(DFL.PanelSection, { title: "Monitoring", children: SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: "info", children: "Reading OptiScaler log\u2026" }) }) }));
    }
    const loggingOn = report.logging_enabled === "true";
    const state = report.state ?? {};
    const problems = report.problems ?? [];
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsxs(DFL.PanelSection, { title: "Monitoring", children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: "Write OptiScaler log", description: "监视功能读取 OptiScaler.log。开启后将在下次启动游戏时生效。", checked: loggingOn, disabled: busy, bottomSeparator: "standard", onChange: async (checked) => {
                                setBusy(true);
                                await setLogging(targetDir, checked);
                                await refresh();
                                onNeedsRestart();
                                setBusy(false);
                            } }) }), !report.log_present ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: "warn", title: "No log yet", children: loggingOn
                                ? "日志已启用。启动一次游戏后，运行详情会显示在这里。"
                                : "Enable logging above, then launch the game to see what OptiScaler actually loaded." }) })) : null] }), report.log_present ? (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsx(DFL.PanelSection, { title: "Detected at Runtime", children: SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs("div", { style: { padding: "2px 0" }, children: [SP_JSX.jsx(KeyValue, { label: "Upscaler in use", value: state.upscaler ?? "—" }), SP_JSX.jsx(KeyValue, { label: "Frame generation", value: report.frame_generation.length > 0
                                            ? report.frame_generation.join(", ")
                                            : "none detected" }), SP_JSX.jsx(KeyValue, { label: "Loaded as", value: state.proxy ? SP_JSX.jsx(Mono, { children: state.proxy }) : "—" }), SP_JSX.jsx(KeyValue, { label: "GPU", value: state.gpu ?? "—" }), SP_JSX.jsx(KeyValue, { label: "Game", value: state.game_name ?? "—" }), SP_JSX.jsx(KeyValue, { label: "Executable", value: state.game_exe ? SP_JSX.jsx(Mono, { children: state.game_exe }) : "—" }), SP_JSX.jsx(KeyValue, { label: "Game version", value: state.game_version ?? "—" }), SP_JSX.jsx(KeyValue, { label: "Wine/Proton", value: state.wine ?? "—" }), SP_JSX.jsx(KeyValue, { label: "Log updated", value: report.log_modified
                                            ? new Date(report.log_modified * 1000).toLocaleTimeString()
                                            : "—" })] }) }) }), SP_JSX.jsx(DFL.PanelSection, { title: "Configured (next launch)", children: SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx("div", { style: { padding: "2px 0" }, children: Object.entries(report.configured ?? {}).map(([key, value]) => (SP_JSX.jsx(KeyValue, { label: prettyKey(key), value: value }, key))) }) }) }), SP_JSX.jsx(DFL.PanelSection, { title: "Log Health", children: SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs("div", { style: { padding: "4px 0" }, children: [Object.entries(report.counts ?? {})
                                        .filter(([, count]) => count > 0)
                                        .map(([level, count]) => (SP_JSX.jsxs(Pill, { color: LEVEL_COLORS[level], children: [level, " ", count] }, level))), SP_JSX.jsxs("div", { style: { fontSize: "12px", opacity: 0.6, marginTop: "6px" }, children: [(report.log_size / 1024).toFixed(0), " KB \u00B7 ", report.total_lines ?? 0, " lines read"] })] }) }) }), (report.hints ?? []).length > 0 ? (SP_JSX.jsx(DFL.PanelSection, { title: "What the log is telling you", children: report.hints.map((hint, index) => (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: "warn", children: hint }) }, index))) })) : null, problems.length > 0 ? (SP_JSX.jsx(DFL.PanelSection, { title: "Warnings & Errors", children: SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(LogList, { entries: problems }) }) })) : null, SP_JSX.jsxs(DFL.PanelSection, { title: "Recent Log", children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(LogList, { entries: (report.recent ?? []).slice(-40) }) }), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", disabled: busy, onClick: async () => {
                                        setBusy(true);
                                        await clearLog(targetDir);
                                        await refresh();
                                        setBusy(false);
                                    }, children: "清除日志文件" }) })] })] })) : null] }));
}
function LogList({ entries }) {
    return (SP_JSX.jsx("div", { style: {
            maxHeight: "260px",
            overflowY: "auto",
            background: "rgba(0,0,0,0.25)",
            borderRadius: "3px",
            padding: "6px 8px",
            fontFamily: "monospace",
            fontSize: "11px",
            lineHeight: 1.4,
        }, children: entries.length === 0 ? (SP_JSX.jsx("div", { style: { opacity: 0.5 }, children: "Nothing logged." })) : (entries.map((entry, index) => (SP_JSX.jsxs("div", { style: { color: LEVEL_COLORS[entry.level] ?? "#c8d3dd" }, children: [entry.time ? SP_JSX.jsxs("span", { style: { opacity: 0.5 }, children: [entry.time, " "] }) : null, entry.message] }, index)))) }));
}
function prettyKey(key) {
    return key
        .split("_")
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ");
}

/**
 * The question removing OptiScaler has always had and never asked.
 *
 * Installing writes a `WINEDLLOVERRIDES` entry into Steam; removing used to
 * clear it, but only when the plugin could still read the field, and never
 * considered that the game might have had launch options of its own first —
 * which it then destroyed. Both halves are now decisions rather than side
 * effects, and the choice is made from what was actually recorded at install
 * time: "put back what was there" is only offered when there was something.
 *
 * The answer can be remembered, because most people set every game up the same
 * way and being asked each time is the same nag twice. A remembered answer is
 * shown here rather than applied invisibly, and the Settings tab is where it is
 * taken back.
 */
function RemovePrompt({ gameName, filename, backedUp, launch, remembered, canRemember, closeModal, onConfirm, }) {
    const choices = launch ? launchChoices(launch) : [];
    const asked = choices.filter((choice) => choice.action !== "keep").length > 0;
    const initial = resolveChoice(choices, remembered);
    const [action, setAction] = SP_REACT.useState(initial?.action ?? "keep");
    const [remember, setRemember] = SP_REACT.useState(false);
    const chosen = choices.find((choice) => choice.action === action) ?? initial;
    return (SP_JSX.jsxs(DFL.ConfirmModal, { strTitle: "Remove OptiScaler?", strOKButtonText: "Remove", strCancelButtonText: "保留", closeModal: closeModal, onOK: () => onConfirm(action, remember), children: [SP_JSX.jsxs("div", { style: { fontSize: "14px", lineHeight: 1.5 }, children: [backedUp > 0
                        ? `The ${backedUp} file${backedUp === 1 ? "" : "s"} it set aside in ${gameName} are put
             back, and its settings are removed.`
                        : `Its files and settings are removed from ${gameName}'s folder.`, filename ? (SP_JSX.jsxs(SP_JSX.Fragment, { children: [" ", SP_JSX.jsx(Mono, { children: filename }), " goes with them."] })) : null] }), asked && remembered ? (SP_JSX.jsxs(Notice, { tone: "info", title: "Steam launch options", children: [chosen?.label, ". This is the answer you asked to be remembered \u2014 change it under Settings on the main page."] })) : null, asked && !remembered ? (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsx(DFL.DropdownItem, { label: "Steam launch options", description: chosen?.description, rgOptions: choices.map((choice) => ({ data: choice.action, label: choice.label })), selectedOption: action, bottomSeparator: "none", onChange: (option) => setAction(option.data) }), canRemember ? (SP_JSX.jsx(DFL.ToggleField, { label: "记住我的选择", description: "Later removals do this without asking.", checked: remember, bottomSeparator: "none", onChange: setRemember })) : null] })) : null, !asked ? (SP_JSX.jsx("div", { style: { fontSize: "13px", opacity: 0.7, marginTop: "6px" }, children: "Steam has no launch options for this game to put back." })) : null] }));
}

/** The numbered circle before a step, or a tick once it is done. */
function Mark({ n, done }) {
    return (SP_JSX.jsx("span", { style: {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: "22px",
            height: "22px",
            borderRadius: "50%",
            marginRight: "9px",
            flexShrink: 0,
            fontSize: "11px",
            fontWeight: 700,
            background: done ? "#3e8a4a" : "transparent",
            border: done ? "none" : "1.5px solid rgba(255,255,255,0.3)",
            color: done ? "#fff" : "rgba(255,255,255,0.65)",
        }, children: done ? SP_JSX.jsx(FaCheck, { size: 11 }) : n }));
}
function StepLabel({ n, done, children }) {
    return (SP_JSX.jsxs("span", { style: { display: "flex", alignItems: "center", minWidth: 0 }, children: [SP_JSX.jsx(Mark, { n: n, done: done }), SP_JSX.jsx("span", { style: { minWidth: 0 }, children: children })] }));
}
function shorten(path, keep = 3) {
    const parts = path.split("/").filter(Boolean);
    return parts.length <= keep ? path : `…/${parts.slice(-keep).join("/")}`;
}
/**
 * Why live control is not answering, in the same four cases the live panel
 * separates — each has a different fix, and "not connected" on its own sends
 * nobody anywhere.
 */
function liveReason(live) {
    if (!live)
        return "Live control has not reported in yet.";
    if (!live.asi_installed) {
        return "The in-game plugin is not installed for this game. Add it under “Manual setup”.";
    }
    if (live.load_enabled === false) {
        return "OptiScaler is not set to load .asi plugins, so the in-game plugin never ran.";
    }
    if (live.loaded_by_optiscaler === false) {
        return "OptiScaler 没有加载游戏内插件。";
    }
    return `OptiScaler loaded the in-game plugin, but it could not attach${live.error ? `: ${live.error}` : "."}`;
}
/**
 * Why there is no plan: the list could not be downloaded, or this game is not
 * on it.
 *
 * These are not the same thing and used to render identically. A game that is
 * genuinely not in the compatibility list is the ordinary case and nothing is
 * wrong; a list that would not download is a fault, usually a network one, and
 * telling the user "no wiki entry matched this game" for every game they open
 * is how "the wiki feature is not working" becomes impossible to act on. The
 * failure is printed in the words of whatever actually failed, with the one
 * button that can do anything about it.
 */
function WikiTrouble({ recommendation, busy, onRetry, }) {
    const unreachable = recommendation !== null && !recommendation.list_available;
    if (!unreachable) {
        return (SP_JSX.jsxs(Notice, { tone: "warn", title: "未找到此游戏的 wiki 条目", children: ["OptiScaler still works with most DLSS, FSR 2+ and XeSS games. Set it up by hand \u2014", SP_JSX.jsx(Mono, { children: "dxgi.dll" }), " is the usual choice \u2014 or find this game in the wiki list yourself."] }));
    }
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsxs(Notice, { tone: "error", title: "The compatibility list could not be downloaded", children: ["This is not the same as your game being missing from it \u2014 nothing could be checked at all. ", recommendation?.list_meta?.error ? SP_JSX.jsx(Mono, { children: recommendation.list_meta.error })
                        : "无法访问 wiki。", " ", "Check the Deck's network connection, then try again. Setting the game up by hand works either way."] }), SP_JSX.jsx(DFL.Focusable, { style: { display: "flex", marginTop: "6px" }, children: SP_JSX.jsx(DFL.DialogButton, { disabled: busy, onClick: onRetry, onOKActionDescription: "Download the compatibility list again", style: { flexGrow: 1 }, children: busy ? "Trying…" : "重试" }) })] }));
}
/** What the wiki asks to be written, as one readable line. */
function settingsSummary(plan) {
    const pairs = plan.settings.map((item) => `${item.key}=${item.value}`);
    const fg = plan.framegen && plan.framegen.input !== "nofg"
        ? `frame generation through ${plan.framegen.input_label} → ${plan.framegen.output_label}`
        : null;
    return [pairs.join(", "), fg].filter(Boolean).join(", plus ");
}
/**
 * The REFramework step, said in one line.
 *
 * Which build matters and is not interchangeable: praydog's unified nightly and
 * the per-game pd-upscaler branch are different mods that happen to share a
 * filename, and the entries that want one explicitly do not work with the
 * other. Naming it is also what makes the step checkable by hand afterwards.
 */
function reframeworkSummary(ref) {
    const build = ref.variant === "pd-upscaler"
        ? "the pd-upscaler build for this game"
        : "praydog's nightly build";
    if (ref.automatic)
        return `Downloads ${build} and puts ${ref.dll} next to the executable.`;
    // The reason is a clause written to sit mid-sentence — "no build is known for
    // this game", "this plugin no longer downloads it for you" — and this is
    // where it starts one.
    const why = ref.reason ?? "it cannot be downloaded from here";
    return `${why.charAt(0).toUpperCase()}${why.slice(1)} — get ${build} from ${ref.page}, and put ${ref.dll} next to the executable yourself.`;
}
/**
 * The one file in this whole flow that cannot be automatic.
 *
 * PureDark's UpscalerBasePlugin is on Nexus Mods behind a login, so nothing
 * here can fetch it, and the pd-upscaler games do not work without it. It gets
 * a row of its own rather than a line in a warning: an install that reports
 * success and leaves the game rendering exactly as before is the failure this
 * whole feature exists to stop, and it would be absurd to reintroduce it one
 * file further down.
 */
/* The prop is `wanted`, not `ref`: React reserves `ref`, strips it from the
   props object, and the component receives nothing at all. */
function PluginStep({ wanted, present, }) {
    if (!wanted.plugin)
        return null;
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [!present ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(Notice, { tone: "warn", title: "This game will not upscale yet", children: [SP_JSX.jsx(Mono, { children: wanted.plugin }), " has to be next to the executable before OptiScaler can do anything in this game, and it is on Nexus Mods behind a login, so nothing here can fetch it. Get ", wanted.plugin_name, " from ", SP_JSX.jsx(Mono, { children: wanted.plugin_url }), " ", "and put ", SP_JSX.jsx(Mono, { children: wanted.plugin }), " in the game folder. Until then the panel will connect and report normally while nothing on screen changes."] }) })) : null, SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.Field, { label: SP_JSX.jsx(StepLabel, { done: present, children: present ? (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsx(Mono, { children: wanted.plugin }), " is there"] })) : (SP_JSX.jsxs(SP_JSX.Fragment, { children: ["Add ", SP_JSX.jsx(Mono, { children: wanted.plugin }), " yourself"] })) }), description: present
                        ? `From ${wanted.plugin_name}. Nothing else to do for this step.`
                        : `This game also needs ${wanted.plugin_name}, which is on Nexus Mods behind a
               login — nothing here can download it. Put ${wanted.plugin} next to the
               executable: ${wanted.plugin_url}`, bottomSeparator: "standard", childrenLayout: "inline", childrenContainerWidth: "min", focusable: true, children: present ? SP_JSX.jsx(Pill, { color: "#2f6b3f", children: "done" }) : SP_JSX.jsx(Pill, { color: "#5a4a20", children: "you" }) }) })] }));
}
/**
 * What the plan will do to the overlay's shortcut key, said out loud.
 *
 * Several REFramework entries ask for `ShortcutKey=0x24` because REF's own
 * overlay is on Insert as well. Applying it is right; applying it in silence is
 * not — "pressing Insert doesn't pop the OptiScaler overlay" is what a moved
 * key looks like from the outside, and it reads as the plugin being broken.
 */
function HotkeyNote({ plan }) {
    const hotkey = plan.hotkey;
    if (!hotkey)
        return null;
    return (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(Notice, { tone: "info", title: "The overlay opens on a different key", children: ["This entry asks for OptiScaler's overlay to move to", " ", SP_JSX.jsx(Mono, { children: hotkey.name ?? hotkey.value }), plan.reframework ? ", because REFramework's overlay uses Insert too" : "", ". Press", " ", SP_JSX.jsx(Mono, { children: hotkey.name ?? hotkey.value }), " in game, not Insert."] }) }));
}
function SetupChecklist({ detail, appid, plan, recommendation, loadingWiki, refreshing, auto, live, running, onSetAuto, onManual, onLogs, onChanged, onReloadPlan, onResetConfig, }) {
    const installed = Boolean(detail.install.installed);
    const planned = plan?.available ? plan : null;
    const filename = detail.install.filename ?? planned?.filename ?? "dxgi.dll";
    // An .asi build is loaded by an ASI loader, so Proton has nothing to shadow
    // and there is no override to set.
    const needsOverride = !filename.toLowerCase().endsWith(".asi");
    const launchWanted = planned?.launch_options ?? launchOptionFor(filename);
    const [withLaunch, setWithLaunch] = SP_REACT.useState(true);
    const [withSettings, setWithSettings] = SP_REACT.useState(true);
    const [busy, setBusy] = SP_REACT.useState(false);
    /** Steam's current launch options, or null when the client will not say. */
    const [launchNow, setLaunchNow] = SP_REACT.useState(null);
    const [launchReadable, setLaunchReadable] = SP_REACT.useState(false);
    const [report, setReport] = SP_REACT.useState(null);
    const refreshLaunch = SP_REACT.useCallback(async () => {
        if (!appid) {
            setLaunchReadable(false);
            return;
        }
        const value = await currentLaunchOptions(appid);
        setLaunchNow(value);
        setLaunchReadable(value !== null);
    }, [appid]);
    SP_REACT.useEffect(() => {
        void refreshLaunch();
    }, [refreshLaunch]);
    SP_REACT.useEffect(() => {
        if (!installed)
            return;
        void (async () => {
            try {
                setReport(await getMonitor(detail.install.path));
            }
            catch {
                /* the log is optional; the row falls back to what it knows */
            }
        })();
    }, [installed, detail.install.path]);
    /**
     * REFramework, when this game's entry says OptiScaler does nothing without it.
     *
     * Taken from the plan before the install and from the folder after it, which
     * are answers to two different questions: what this game needs, and what it
     * has. The second is read from the folder rather than from our own manifest
     * on purpose — somebody's existing working copy of REF counts, and
     * re-installing over it would be a worse answer than leaving it alone.
     */
    const ref = planned?.reframework ?? null;
    const refPresent = detail.reframework?.installed ?? detail.install.reframework?.installed
        ?? false;
    const pluginPresent = detail.reframework?.plugin_installed ?? false;
    /**
     * Both overrides, not just OptiScaler's.
     *
     * REFramework needs its own `WINEDLLOVERRIDES` entry for exactly the reason
     * OptiScaler's proxy does: Proton ships a dinput8 of its own and loads that
     * in preference to the game folder. The wiki never mentions it — it is
     * written for Windows, where the folder wins — so a set-up that followed the
     * entry to the letter would put REF in place and never load it.
     */
    const overrideSet = launchNow !== null &&
        hasOverride(launchNow, filename) &&
        (!ref || hasOverride(launchNow, ref.override));
    /**
     * Whether this answer may still improve on its own.
     *
     * The compatibility-list row answers first and this game's own wiki page
     * arrives behind it — and the page is what names the filename to install as,
     * so acting in that window would install under the default name when the
     * entry says otherwise. Both halves matter: a page that is *pending* but no
     * longer being fetched is one the wiki would not serve, and waiting on that
     * is waiting for ever.
     */
    const settling = Boolean(recommendation?.detail_pending) && Boolean(refreshing);
    const applyLaunchOptions = async (value) => {
        if (!appid)
            return;
        // Before writing our own override, keep whatever Steam is passing now: this
        // is the last moment it is still the game's own answer rather than ours.
        // Write-once in the backend, so the install's record wins if there is one.
        if (value && installed)
            await recordPreviousLaunchOptions(appid, detail.install.path);
        if (setLaunchOptions(Number(appid), value)) {
            // Shown from what was written rather than read back: Steam flushes its
            // config file on its own schedule, so a read landing in that window
            // reports the old value and the row appears not to have taken.
            setLaunchNow(value);
            setLaunchReadable(true);
            void refreshLaunch();
            toaster.toast({
                title: value ? "Launch options set" : "Launch options cleared",
                body: value || detail.name,
            });
        }
        else {
            toaster.toast({
                title: "无法访问 Steam",
                body: "手动设置启动选项。",
            });
        }
    };
    /** Step 1, plus whichever of steps 2 and 3 are switched on. */
    const run = async () => {
        if (!planned)
            return;
        setBusy(true);
        try {
            const folder = detail.path.split("/").filter(Boolean).pop() ?? detail.name;
            if (withSettings) {
                const result = await autoInstall(detail.target, detail.path, detail.name, [folder]);
                if (!result.ok) {
                    toaster.toast({ title: "设置失败", body: String(result.error) });
                    return;
                }
            }
            else {
                const result = await install(detail.target, planned.filename, false, planned.optipatcher);
                if (!result.ok) {
                    toaster.toast({ title: "安装失败", body: String(result.error) });
                    return;
                }
                // REFramework is not one of the wiki's *settings*, so switching those
                // off must not switch it off with them: it is the reason OptiScaler
                // can hook this game at all, and an install without it is one that
                // loads, reports nothing wrong and changes nothing on screen. The
                // automatic path above places it as part of the plan; this one has to
                // ask for it separately.
                if (ref?.automatic) {
                    const added = await installReframework(detail.target, detail.path, detail.name, [folder]);
                    if (!added.ok) {
                        toaster.toast({
                            title: "OptiScaler installed, REFramework did not",
                            body: String(added.error),
                        });
                    }
                }
                await setGameTarget(detail.path, detail.target);
                // Nothing is following the wiki, so every option stays the user's.
                await setAutoMode(detail.path, false);
            }
            if (withLaunch && appid && needsOverride) {
                await recordPreviousLaunchOptions(appid, detail.target);
                setLaunchOptions(Number(appid), planned.launch_options);
            }
            toaster.toast({
                title: `${detail.name} is set up`,
                body: `Installed as ${planned.filename}.`,
            });
            await onChanged();
            await onReloadPlan();
            await refreshLaunch();
        }
        finally {
            setBusy(false);
        }
    };
    /**
     * Add REFramework on its own, for a game already set up or a download that
     * failed the first time.
     *
     * Its own action rather than "install everything again" because a 13 MB
     * download over a handheld's connection is the part that fails, and making
     * somebody reinstall OptiScaler to retry it is a poor answer to a flaky
     * network.
     */
    const addReframework = async () => {
        setBusy(true);
        try {
            const folder = detail.path.split("/").filter(Boolean).pop() ?? detail.name;
            const result = await installReframework(detail.target, detail.path, detail.name, [folder]);
            if (result.ok) {
                toaster.toast({ title: "REFramework installed", body: detail.name });
                await onChanged();
            }
            else {
                toaster.toast({ title: "无法安装 REFramework", body: String(result.error) });
            }
        }
        finally {
            setBusy(false);
        }
    };
    /**
     * Take REFramework back out, leaving OptiScaler where it is.
     *
     * The isolation test. REFramework is a third-party DLL that hooks the engine,
     * and when a game stops booting after a set-up there is no way to learn
     * whether that was OptiScaler or REF unless one of them can come out on its
     * own. Making the install all-or-nothing left exactly that: a game that would
     * not start and nothing to bisect it with.
     */
    const dropReframework = async () => {
        setBusy(true);
        try {
            const result = await removeReframework(detail.install.path);
            if (result.ok) {
                toaster.toast({
                    title: "REFramework removed",
                    body: "OptiScaler is still installed. Launch the game to see which one it was.",
                });
                await onChanged();
            }
            else {
                toaster.toast({ title: "Could not remove REFramework", body: String(result.error) });
            }
        }
        finally {
            setBusy(false);
        }
    };
    /** Download the list again and rebuild this game's plan from it. */
    const retryWiki = async () => {
        setBusy(true);
        try {
            const result = await refreshWiki();
            await onReloadPlan();
            toaster.toast({
                title: result.count > 0 ? "Compatibility list downloaded" : "Still could not download it",
                body: result.count > 0
                    ? `${result.count} entries.`
                    : String(result.meta?.error ?? "无法访问 wiki。"),
            });
        }
        catch (exc) {
            toaster.toast({ title: "Still could not download it", body: String(exc) });
        }
        finally {
            setBusy(false);
        }
    };
    const reapply = async () => {
        if (!planned)
            return;
        setBusy(true);
        try {
            const folder = detail.path.split("/").filter(Boolean).pop() ?? detail.name;
            const result = await autoInstall(detail.target, detail.path, detail.name, [folder]);
            if (result.ok) {
                toaster.toast({ title: "按 wiki 重新设置", body: planned.game ?? detail.name });
                await onChanged();
                await onReloadPlan();
            }
            else {
                toaster.toast({ title: "无法重新应用", body: String(result.error) });
            }
        }
        finally {
            setBusy(false);
        }
    };
    /**
     * What Steam is passing now, and what it was passing before the install.
     *
     * The pair is what makes the removal question answerable: with a record,
     * "put it back" is exact and "there were none" is a fact rather than a
     * guess; without one, only the override this plugin recognises comes out.
     */
    const launchState = {
        current: launchNow,
        recorded: recordedValue(detail.install.launch_record),
        filename: detail.install.filename ?? filename,
    };
    const doUninstall = async (action, rememberIt) => {
        setBusy(true);
        try {
            if (rememberIt)
                await remember(PREF_REMOVE_LAUNCH, action);
            const result = await uninstall(detail.install.path, true);
            if (result.ok) {
                toaster.toast({ title: "OptiScaler removed", body: detail.name });
                const chosen = launchChoices(launchState).find((choice) => choice.action === action);
                if (appid && chosen && chosen.value !== null) {
                    const wrote = setLaunchOptions(Number(appid), chosen.value);
                    toaster.toast({
                        title: wrote
                            ? chosen.value === ""
                                ? "Launch options cleared"
                                : "Launch options restored"
                            : "无法访问 Steam",
                        body: wrote ? chosen.value || detail.name : "Change the launch options manually.",
                    });
                    if (wrote) {
                        setLaunchNow(chosen.value);
                        setLaunchReadable(true);
                    }
                }
                await onChanged();
                await refreshLaunch();
            }
            else {
                toaster.toast({ title: "卸载失败", body: String(result.error) });
            }
        }
        finally {
            setBusy(false);
        }
    };
    const confirmUninstall = async () => {
        // Both reads happen before the modal opens: it is a plain render of an
        // answer already known, so nothing on it can arrive after the user has
        // looked at it and moved on.
        const [rememberedAction, canRemember] = await Promise.all([
            recallLaunchAction(PREF_REMOVE_LAUNCH),
            isRemembering(),
        ]);
        // A remembered answer is only honoured while it still applies to this game:
        // "put back what was there" means nothing for a game with no record, and a
        // game Steam does not own has no choices at all.
        const choices = appid ? launchChoices(launchState) : [];
        const applicable = resolveChoice(choices, rememberedAction)?.action === rememberedAction
            ? rememberedAction
            : null;
        DFL.showModal(SP_JSX.jsx(RemovePrompt, { gameName: detail.name, filename: detail.install.filename, backedUp: detail.install.backed_up.length, launch: appid ? launchState : null, remembered: applicable, canRemember: canRemember, onConfirm: (action, rememberIt) => void doUninstall(action, rememberIt) }));
    };
    const doReset = async () => {
        setBusy(true);
        try {
            const result = await resetConfig(detail.install.path);
            if (result.ok) {
                await onResetConfig();
                toaster.toast({ title: "Config reset", body: "Stock OptiScaler.ini restored." });
            }
            else {
                toaster.toast({ title: "重置失败", body: String(result.error) });
            }
        }
        finally {
            setBusy(false);
        }
    };
    // -- what the log row has to say -----------------------------------------
    const problems = report?.problems?.length ?? 0;
    const logSummary = !report?.log_present
        ? "还没有日志。在这里开启日志并启动一次游戏。"
        : problems > 0
            ? `${problems} warning${problems === 1 ? "" : "s"} or error${problems === 1 ? "" : "s"} in the log.`
            : "Nothing wrong in the log.";
    const logPill = !report?.log_present ? (SP_JSX.jsx(Pill, { children: "no log yet" })) : problems > 0 ? (SP_JSX.jsx(Pill, { color: "#5a4a20", children: problems })) : (SP_JSX.jsx(Pill, { color: "#2f6b3f", children: "no problems" }));
    const foldRows = (SP_JSX.jsxs(DFL.PanelSection, { children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.Field, { label: "Manual setup", description: "File name, folder, OptiPatcher, FSR 4 files, launch options.", onClick: onManual, onActivate: onManual, focusable: true, bottomSeparator: "standard", childrenLayout: "inline", childrenContainerWidth: "min", children: SP_JSX.jsx("span", { style: { opacity: 0.5 }, children: "\u203A" }) }) }), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.Field, { label: "Logs", 
                    // What the log says once there is one: that sentence used to be on
                    // the "Not running" row, which was never a step of setting a game up.
                    description: installed
                        ? logSummary
                        : "What OptiScaler loaded, the GPU it found, and any errors.", onClick: onLogs, onActivate: onLogs, focusable: true, bottomSeparator: "standard", childrenLayout: "inline", childrenContainerWidth: "min", children: installed ? logPill : SP_JSX.jsx(Pill, { children: "no log yet" }) }) })] }));
    // -- not set up yet -------------------------------------------------------
    if (!installed) {
        // REFramework, when this game needs it, goes first: it is what OptiScaler
        // hooks into, so it is the step everything below depends on. It is not
        // offered as a toggle the way the launch options and the wiki's settings
        // are — those are choices, and "install OptiScaler in a configuration that
        // cannot work" is not one.
        const refStep = ref && ref.automatic ? 1 : 0;
        const steps = refStep + 1 +
            (planned && needsOverride && appid && withLaunch ? 1 : 0) +
            (planned && withSettings ? 1 : 0);
        /** Step numbers, so inserting one above does not renumber by hand. */
        let step = 0;
        const next = () => (step += 1);
        const runLabel = busy
            ? "Setting up…"
            : settling
                ? "Reading this game's entry…"
                : steps >= 4
                    ? `Do all ${steps === 4 ? "four" : steps}`
                    : steps === 3
                        ? "Do all three"
                        : steps === 2
                            ? "Do both"
                            : "直接安装";
        return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsxs(DFL.PanelSection, { title: detail.name, children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: loadingWiki ? (SP_JSX.jsx(Notice, { tone: "info", children: "Checking the OptiScaler wiki\u2026" })) : planned ? (SP_JSX.jsxs(Notice, { tone: "success", title: "This game can be set up automatically", children: ["Matched \u201C", planned.game, "\u201D on the OptiScaler wiki", recommendation?.compatibility
                                        ? ` — reported ${recommendation.compatibility}`
                                        : "", ".", settling
                                        ? " Still reading this game's own entry — the steps below may fill in shortly."
                                        : ""] })) : (SP_JSX.jsx(WikiTrouble, { recommendation: recommendation, busy: busy, onRetry: () => void retryWiki() })) }), !planned && !loadingWiki ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.Focusable, { style: { display: "flex" }, children: SP_JSX.jsx(DFL.DialogButton, { onClick: onManual, onOKActionDescription: "手动设置此游戏", style: { flexGrow: 1 }, children: "Manual setup" }) }) })) : null] }), planned ? (SP_JSX.jsxs(DFL.PanelSection, { children: [ref ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.Field, { label: SP_JSX.jsx(StepLabel, { n: ref.automatic ? next() : undefined, done: refPresent, children: refPresent ? "REFramework is already here" : "Install REFramework" }), description: refPresent
                                    ? `${detail.reframework?.dll ?? ref.dll} is next to the executable already.
                         The build this entry asks for goes in over it, and yours is set aside.`
                                    : `OptiScaler cannot hook this game without it — the wiki says so under
                         “${ref.source}”. ${reframeworkSummary(ref)}`, bottomSeparator: "standard", childrenLayout: "inline", childrenContainerWidth: "min", focusable: true, children: ref.automatic ? (SP_JSX.jsx("span", { style: { fontSize: "11px", opacity: 0.5 }, children: "required" })) : (SP_JSX.jsx(Pill, { color: "#5a4a20", children: "you" })) }) })) : null, ref ? SP_JSX.jsx(PluginStep, { wanted: ref, present: pluginPresent }) : null, SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.Field, { label: SP_JSX.jsxs(StepLabel, { n: next(), children: ["Install OptiScaler as ", SP_JSX.jsx(Mono, { children: planned.filename })] }), description: `Into ${shorten(detail.target)}, next to the executable that renders the game.`, bottomSeparator: "standard", childrenLayout: "inline", childrenContainerWidth: "min", children: SP_JSX.jsx("span", { style: { fontSize: "11px", opacity: 0.5 }, children: "required" }) }) }), needsOverride && appid ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: SP_JSX.jsx(StepLabel, { n: next(), children: "Set the Steam launch options" }), description: ref
                                    ? `${planned.launch_options} — without it Proton loads its own
                         ${planned.filename} and its own ${ref.dll}, and neither mod runs.`
                                    : `${planned.launch_options} — without it Proton loads its own ${planned.filename}.`, checked: withLaunch, disabled: busy, bottomSeparator: "standard", onChange: setWithLaunch }) })) : null, !appid && needsOverride ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(Notice, { tone: "warn", title: "自行设置启动选项", children: ["This game came from a custom folder rather than Steam, so nothing here can set them. Add ", SP_JSX.jsx(Mono, { children: planned.launch_options }), " in whichever launcher starts it."] }) })) : null, SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: SP_JSX.jsx(StepLabel, { n: next(), children: planned.settings.length > 0
                                        ? `Apply the ${planned.settings.length} setting${planned.settings.length === 1 ? "" : "s"} the entry asks for`
                                        : "Follow this game's wiki entry" }), description: settingsSummary(planned) ||
                                    "This entry needs no special settings, but keeping it on means later wiki changes reach this game.", checked: withSettings, disabled: busy, bottomSeparator: "standard", onChange: setWithSettings }) }), planned && withSettings ? SP_JSX.jsx(HotkeyNote, { plan: planned }) : null, !detail.writable ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: "error", title: "文件夹不可写", children: SP_JSX.jsx(Mono, { children: shorten(detail.target) }) }) })) : null, SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.Focusable, { style: { display: "flex" }, children: SP_JSX.jsx(DFL.DialogButton, { disabled: busy || settling || !detail.writable, onClick: () => void run(), onOKActionDescription: "设置此游戏", style: { flexGrow: 1 }, children: runLabel }) }) })] })) : null, foldRows, SP_JSX.jsx(DFL.PanelSection, { children: SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.Focusable, { focusWithinClassName: "gpfocuswithin", style: { fontSize: "12px", opacity: 0.6, padding: "4px 0", lineHeight: 1.45 }, children: "Nothing gets lost: any file OptiScaler replaces is set aside and put back when you remove it." }) }) })] }));
    }
    // -- already set up -------------------------------------------------------
    const backedUp = detail.install.backed_up.length;
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsxs(DFL.PanelSection, { title: detail.name, children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.Field, { label: SP_JSX.jsxs(StepLabel, { done: true, children: ["Installed as ", SP_JSX.jsx(Mono, { children: detail.install.filename })] }), description: [
                                detail.install.version ?? "unknown build",
                                backedUp > 0 ? `${backedUp} file${backedUp === 1 ? "" : "s"} set aside` : null,
                                detail.install.managed ? "managed by this plugin" : "installed externally",
                            ]
                                .filter(Boolean)
                                .join(" · "), onClick: onManual, onActivate: onManual, focusable: true, bottomSeparator: "standard", childrenLayout: "inline", childrenContainerWidth: "min", children: SP_JSX.jsx(Pill, { children: "change" }) }) }), needsOverride && appid ? (launchReadable ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: SP_JSX.jsx(StepLabel, { done: overrideSet, children: overrideSet ? "Launch options set" : "Launch options not set" }), description: overrideSet
                                ? launchNow ?? launchWanted
                                : `Without ${launchWanted} Proton loads its own ${detail.install.filename}.`, checked: overrideSet, disabled: busy, bottomSeparator: "standard", onChange: (checked) => void applyLaunchOptions(checked ? launchWanted : "") }) })) : (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.Field, { label: SP_JSX.jsx(StepLabel, { children: "Steam launch options" }), description: `Steam did not report this game's launch options, so they cannot be
                  checked from here. Setting them again is harmless.`, onClick: () => void applyLaunchOptions(launchWanted), onActivate: () => void applyLaunchOptions(launchWanted), focusable: true, bottomSeparator: "standard", childrenLayout: "inline", childrenContainerWidth: "min", children: SP_JSX.jsx(Pill, { children: "set them" }) }) }))) : null, ref ? (SP_JSX.jsxs(SP_JSX.Fragment, { children: [ref.automatic || refPresent ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: SP_JSX.jsx(StepLabel, { done: refPresent, children: refPresent ? "REFramework installed" : "REFramework is missing" }), description: refPresent
                                        ? [
                                            detail.reframework?.revision
                                                ? `Build ${detail.reframework.revision.slice(0, 12)}`
                                                : ref.variant === "pd-upscaler"
                                                    ? "pd-upscaler build"
                                                    : "nightly build",
                                            detail.install.reframework?.managed
                                                ? "installed by this plugin"
                                                : "already in the folder",
                                            "turn off if the game stops launching",
                                        ].join(" · ")
                                        : `Without it OptiScaler loads and changes nothing on screen — this game's
                         entry says so under “${ref.source}”. ${reframeworkSummary(ref)}`, checked: refPresent, disabled: busy, bottomSeparator: "standard", onChange: (checked) => void (checked ? addReframework() : dropReframework()) }) })) : (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.Field, { label: SP_JSX.jsx(StepLabel, { done: refPresent, children: "REFramework is missing" }), description: `Without it OptiScaler loads and changes nothing on screen —
                    this game's entry says so under “${ref.source}”. ${reframeworkSummary(ref)}`, focusable: true, bottomSeparator: "standard", childrenLayout: "inline", childrenContainerWidth: "min", children: SP_JSX.jsx(Pill, { color: "#5a4a20", children: "you" }) }) })), SP_JSX.jsx(PluginStep, { wanted: ref, present: pluginPresent })] })) : null, planned && auto ? SP_JSX.jsx(HotkeyNote, { plan: planned }) : null, !planned && !loadingWiki ? (recommendation && !recommendation.list_available ? (
                    // Same distinction as before the install: a list that would not
                    // download is a fault, not a verdict on this game.
                    SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(WikiTrouble, { recommendation: recommendation, busy: busy, onRetry: () => void retryWiki() }) })) : (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.Field, { label: SP_JSX.jsx(StepLabel, { children: "未找到此游戏的 wiki 条目" }), description: "Nothing is being kept up to date for it. Pick an entry yourself under \u201CManual setup\u201D, or leave the settings to you.", onClick: onManual, onActivate: onManual, focusable: true, bottomSeparator: "standard", childrenLayout: "inline", childrenContainerWidth: "min", children: SP_JSX.jsx("span", { style: { opacity: 0.5 }, children: "\u203A" }) }) }))) : null, planned ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: SP_JSX.jsx(StepLabel, { done: auto, children: auto ? "Following the wiki entry" : "Not following the wiki entry" }), description: auto
                                ? `${settingsSummary(planned) || "无特殊设置"} — kept up to date.`
                                : "Every option is yours. Turn this on to let the wiki keep the ones this game needs.", checked: auto, disabled: busy, bottomSeparator: "standard", onChange: (checked) => void onSetAuto(checked) }) })) : null, running ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.Field, { label: SP_JSX.jsx(StepLabel, { done: Boolean(live?.attached), children: live?.attached ? "Running now" : "Running, without live control" }), description: live?.attached ? `Live control connected. ${logSummary}` : liveReason(live), onClick: onLogs, onActivate: onLogs, focusable: true, bottomSeparator: "standard", childrenLayout: "inline", childrenContainerWidth: "min", children: logPill }) })) : null] }), foldRows, SP_JSX.jsxs(DFL.PanelSection, { children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(DFL.Focusable, { style: { display: "flex", gap: "8px" }, "flow-children": "horizontal", children: [planned ? (SP_JSX.jsx(DFL.DialogButton, { disabled: busy, onClick: () => void reapply(), onOKActionDescription: "按 wiki 重新设置", style: { flex: "1 1 0", minWidth: 0, fontSize: "13px", padding: "8px 6px" }, children: "重新设置" })) : null, SP_JSX.jsx(DFL.DialogButton, { disabled: busy, onClick: () => void doReset(), onOKActionDescription: "恢复默认设置", style: { flex: "1 1 0", minWidth: 0, fontSize: "13px", padding: "8px 6px" }, children: "重置设置" }), SP_JSX.jsx(DFL.DialogButton, { disabled: busy, onClick: () => void confirmUninstall(), onOKActionDescription: "Remove OptiScaler", style: {
                                        flex: "1 1 0",
                                        minWidth: 0,
                                        fontSize: "13px",
                                        padding: "8px 6px",
                                        color: "#ff9d9d",
                                    }, children: "Remove" })] }) }), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.Focusable, { focusWithinClassName: "gpfocuswithin", style: { fontSize: "12px", opacity: 0.6, padding: "4px 0", lineHeight: 1.45 }, children: backedUp > 0
                                ? `Removing puts back the ${backedUp} file${backedUp === 1 ? "" : "s"} it set aside.`
                                : "Removing takes every file it installed back out." }) })] })] }));
}

const ADVANCED_KEY = "decky-optiscaler:advanced";
function loadAdvanced() {
    try {
        return window.localStorage.getItem(ADVANCED_KEY) === "1";
    }
    catch {
        return false;
    }
}
function saveAdvanced(value) {
    try {
        window.localStorage.setItem(ADVANCED_KEY, value ? "1" : "0");
    }
    catch {
        /* storage is unavailable in some Steam UI contexts */
    }
}
/**
 * The way back out of "Manual setup" and "Logs".
 *
 * A real button rather than a styled `Focusable`: these views open in the Setup
 * tab's place, so B is the page's own back action and cannot be the one that
 * returns here — the row *is* the only way back, and a `Focusable` that happens
 * to take activation was too easy to read as a heading and scroll straight past.
 * It is rendered at both ends of the view it heads, because the manual panel is
 * several screens long and scrolling back to the top to leave it is not a way
 * out either.
 */
function BackRow({ label, onBack, position = "top", }) {
    const top = position === "top";
    return (SP_JSX.jsx(DFL.Focusable, { style: { display: "flex", margin: top ? "2px 0 6px" : "10px 0 4px", padding: "0 2px" }, children: SP_JSX.jsxs(DFL.DialogButton, { onClick: onBack, onOKActionDescription: "返回设置", ...{ "data-back": "setup" }, style: {
                flexGrow: 1,
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 12px",
                fontSize: "14px",
                minWidth: 0,
            }, children: [SP_JSX.jsx("span", { style: { opacity: 0.7 }, children: "\u2039" }), top ? (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsx("span", { style: { opacity: 0.7 }, children: "设置" }), SP_JSX.jsx("span", { style: { opacity: 0.4 }, children: "/" }), SP_JSX.jsx("span", { style: { fontWeight: 600 }, children: label })] })) : (SP_JSX.jsx("span", { style: { fontWeight: 600 }, children: "Back to guided setup" }))] }) }));
}
/** Wraps a tab's content so it scrolls within the tab area when it can, and
 *  falls back to scrolling the page when the flex height does not resolve. */
function TabBody({ children }) {
    return (SP_JSX.jsx("div", { style: { maxHeight: "100%", overflowY: "auto", paddingBottom: "24px" }, children: children }));
}
function GameDetail({ gamePath, gameName, appid, status, runningGame, onBack, }) {
    const [detail, setDetail] = SP_REACT.useState(null);
    const [loading, setLoading] = SP_REACT.useState(true);
    const [activeTab, setActiveTab] = SP_REACT.useState("install");
    const [advanced, setAdvanced] = SP_REACT.useState(loadAdvanced);
    // The Setup tab is a checklist; the two things it links to open in its place
    // rather than as tabs of their own, because neither is a place to live.
    const [setupView, setSetupView] = SP_REACT.useState("checklist");
    const load = SP_REACT.useCallback(async () => {
        setLoading(true);
        try {
            setDetail(await getGame(gamePath, gameName));
        }
        catch (exc) {
            toaster.toast({ title: "无法读取游戏", body: String(exc) });
        }
        finally {
            setLoading(false);
        }
    }, [gamePath, gameName]);
    SP_REACT.useEffect(() => {
        void load();
    }, [load]);
    // A different game starts at the top of its own checklist.
    SP_REACT.useEffect(() => {
        setSetupView("checklist");
    }, [gamePath]);
    const installed = Boolean(detail?.install.installed);
    const targetDir = detail?.install.installed ? detail.install.path : null;
    const isRunning = runningGame !== null && appid !== null && String(runningGame.appid) === appid;
    // OptiScaler's overlay writes the ini when the user hits Save in-game, so
    // re-read it whenever this game stops running rather than trusting our copy.
    const config = useConfig(targetDir, installed, isRunning);
    const { status: liveStatus } = useLiveStatus(targetDir, isRunning);
    const { plan, recommendation, loading: loadingWiki, refreshing: refreshingWiki, auto, setAuto, reload: reloadPlan, } = useAutoPlan(gamePath, gameName);
    /**
     * Switching automatic on re-applies the wiki's settings; switching it off
     * only stops them being maintained.
     *
     * Turning it off deliberately does not undo anything. The wiki's settings are
     * the ones that make the game work at all, so reverting them on the way to
     * "let me adjust one thing myself" would break the game to grant a wish
     * nobody made — the point of the switch is that every option becomes
     * editable, not that the game goes back to stock.
     */
    const changeAuto = async (enabled) => {
        await setAuto(enabled);
        if (!enabled || !targetDir)
            return;
        const folder = gamePath.split("/").filter(Boolean).pop() ?? gameName;
        const result = await applyAutoSettings(targetDir, gamePath, gameName, [folder]);
        if (result.ok) {
            await config.reload();
            toaster.toast({ title: "Automatic settings applied", body: detailName(plan, gameName) });
        }
        else {
            toaster.toast({ title: "无法应用 wiki 设置", body: String(result.error) });
        }
    };
    // Land on the settings tab once a game is set up; Setup is only interesting
    // before that, or when changing the install.
    SP_REACT.useEffect(() => {
        if (installed)
            setActiveTab(advanced ? TABS[0].id : "basic");
    }, [installed]);
    /** Basic and advanced are the same switch, reached from two places. */
    const showAdvanced = (value) => {
        setAdvanced(value);
        saveAdvanced(value);
        setActiveTab(value ? TABS[0].id : "basic");
    };
    const isThisGameRunning = isRunning;
    if (loading && !detail)
        return SP_JSX.jsx(Centered, { children: "Reading game folder\u2026" });
    if (!detail) {
        return (SP_JSX.jsxs(Centered, { children: [SP_JSX.jsx("div", { children: "无法读取该游戏文件夹。" }), SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: onBack, children: "返回" })] }));
    }
    // Changes the running game already took need no restart, so say so instead of
    // nagging: this is the whole point of the in-game live-control plugin.
    const liveBanner = installed && !config.dirty && config.live?.sent ? (SP_JSX.jsx("div", { style: {
            display: "flex",
            alignItems: "center",
            gap: "8px",
            margin: "0 12px 4px",
            padding: "5px 9px",
            borderLeft: "3px solid #4c9b4c",
            background: "rgba(76,155,76,0.12)",
            borderRadius: "3px",
            fontSize: "12px",
            flexShrink: 0,
        }, children: SP_JSX.jsxs("span", { style: { flexGrow: 1 }, children: ["Applied in-game \u2014 no restart needed.", config.live.backend_change ? " The upscaler reloads on the next frame." : ""] }) })) : null;
    const restartBanner = installed && config.dirty ? (SP_JSX.jsxs("div", { style: {
            display: "flex",
            alignItems: "center",
            gap: "8px",
            margin: "0 12px 4px",
            padding: "5px 9px",
            borderLeft: "3px solid #e8a33d",
            background: "rgba(232,163,61,0.12)",
            borderRadius: "3px",
            fontSize: "12px",
            flexShrink: 0,
        }, children: [SP_JSX.jsx("span", { style: { flexGrow: 1 }, children: "Saved. OptiScaler reads its config at launch, so restart the game to apply." }), isThisGameRunning && runningGame ? (SP_JSX.jsx("button", { onClick: () => {
                    if (restartGame(runningGame)) {
                        config.clearDirty();
                        toaster.toast({ title: "Restarting", body: detail.name });
                    }
                    else {
                        toaster.toast({ title: "无法重启", body: "Relaunch manually." });
                    }
                }, style: {
                    background: "#e8a33d",
                    border: "none",
                    borderRadius: "3px",
                    color: "#241a08",
                    cursor: "pointer",
                    font: "inherit",
                    fontSize: "11px",
                    fontWeight: 600,
                    padding: "3px 9px",
                    whiteSpace: "nowrap",
                }, children: "立即重启" })) : null] })) : null;
    const tabs = [
        {
            id: "install",
            title: "设置",
            content: (SP_JSX.jsx(TabBody, { children: setupView === "checklist" ? (SP_JSX.jsx(SetupChecklist, { detail: detail, appid: appid, plan: plan, recommendation: recommendation, loadingWiki: loadingWiki, refreshing: refreshingWiki, auto: auto, live: liveStatus, running: isThisGameRunning, onSetAuto: (enabled) => changeAuto(enabled), onManual: () => setSetupView("manual"), onLogs: () => setSetupView("logs"), onChanged: async () => {
                        await load();
                        config.forgetLocal();
                        await config.reload();
                    }, onReloadPlan: () => reloadPlan(false), onResetConfig: async () => {
                        // Reset copies the stock ini in; the record of what we last
                        // wrote belongs to the file that just went away.
                        config.forgetLocal();
                        await config.reload();
                    } })) : (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsx(BackRow, { label: setupView === "manual" ? "Manual setup" : "Logs", onBack: () => setSetupView("checklist") }), setupView === "manual" ? (SP_JSX.jsx(InstallPanel, { detail: detail, status: status, appid: appid, live: liveStatus, onChanged: async () => {
                                await load();
                                config.forgetLocal();
                                await config.reload();
                            } })) : (SP_JSX.jsx(MonitorTab, { targetDir: targetDir ?? detail.target, live: isThisGameRunning, onNeedsRestart: () => undefined })), SP_JSX.jsx(BackRow, { label: setupView === "manual" ? "Manual setup" : "Logs", onBack: () => setSetupView("checklist"), position: "bottom" })] })) })),
        },
        ...(installed && !advanced
            ? [
                {
                    id: "basic",
                    title: "设置",
                    content: (SP_JSX.jsxs(TabBody, { children: [SP_JSX.jsx(LiveStats, { live: liveStatus }), SP_JSX.jsx(BasicPanel, { values: config.values, disabled: config.loading, gpu: detail.gpu, live: liveStatus, ffx: detail.install.fsr4?.ffx, plan: plan, auto: auto, onAutoChange: (enabled) => void changeAuto(enabled), fsr4Build: config.fsr4Build, onEnableFsr4: config.enableFsr4, onApply: config.setOptions }), SP_JSX.jsx(DFL.PanelSection, { children: SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.Field, { label: "Every OptiScaler option", description: "Frame Gen, Upscaling, HUD Fix, Image, Compatibility, Overlay.", onClick: () => showAdvanced(true), onActivate: () => showAdvanced(true), focusable: true, bottomSeparator: "standard", childrenLayout: "inline", childrenContainerWidth: "min", children: SP_JSX.jsx("span", { style: { opacity: 0.5 }, children: "\u203A" }) }) }) })] })),
                },
            ]
            : []),
        ...(installed && advanced
            ? TABS.map((tab) => ({
                id: tab.id,
                title: tab.title,
                content: (SP_JSX.jsx(TabBody, { children: SP_JSX.jsx(ConfigTab, { tabId: tab.id, sections: tab.sections, blurb: tab.blurb, values: config.values, disabled: config.loading || config.saving, onChange: config.setOption, onResetSection: config.resetSection }) })),
            }))
            : []),
    ];
    return (SP_JSX.jsxs("div", { style: {
            height: "100%",
            display: "flex",
            flexDirection: "column",
            minHeight: 0,
        }, children: [SP_JSX.jsx(DetailHeader, { title: detail.name, onBack: onBack, badges: SP_JSX.jsxs(SP_JSX.Fragment, { children: [installed ? (SP_JSX.jsx(Pill, { color: "#2f6b3f", children: detail.install.filename })) : (SP_JSX.jsx(Pill, { children: "not set up" })), detail.install.fsr4?.ffx?.version ? (SP_JSX.jsxs(Pill, { children: ["FFX ", detail.install.fsr4.ffx.version] })) : null, isThisGameRunning ? SP_JSX.jsx(Pill, { color: "#3a6ea5", children: "running" }) : null] }), action: installed ? (SP_JSX.jsx(ModeSwitch, { advanced: advanced, onChange: showAdvanced })) : null }), liveBanner, restartBanner, config.error && installed ? (SP_JSX.jsx("div", { style: {
                    margin: "0 12px 4px",
                    padding: "5px 9px",
                    borderLeft: "3px solid #e05c5c",
                    background: "rgba(224,92,92,0.12)",
                    borderRadius: "3px",
                    fontSize: "12px",
                    flexShrink: 0,
                }, children: config.error })) : null, SP_JSX.jsx("div", { style: { flexGrow: 1, minHeight: 0 }, children: SP_JSX.jsx(DFL.Tabs, { activeTab: activeTab, onShowTab: setActiveTab, tabs: tabs, autoFocusContents: true }) })] }));
}
/** The wiki entry's own name for a game, for a toast that names what was used. */
function detailName(plan, fallback) {
    return plan?.game ?? fallback;
}

/**
 * `data-*` markers so the UI harness can find and press a tab.
 *
 * They are not part of DialogButton's declared props — Steam's button forwards
 * what it does not recognise to the element it renders — so they are attached
 * through one cast rather than by widening the component's type.
 */
/**
 * `onFocus`/`onBlur` are not in `DialogButtonProps` either, for the same
 * reason: they are DOM handlers Steam's button forwards to the element it
 * renders. This strip needs them because it paints the focused tab itself.
 */
function focusHandlers(onFocus, onBlur) {
    return { onFocus, onBlur };
}
function marker(name, id, active) {
    return { [`data-${name}`]: id, "data-active": active ? "true" : "false" };
}
/**
 * A compact tab switcher for the Quick Access panel.
 *
 * `Tabs` from @decky/ui is built for a full-screen page: it wants a tall
 * container it can own, and its tab bar is sized for the library view. The QAM
 * panel is a ~310px column that scrolls as one piece, so this is a row of
 * buttons instead.
 *
 * They are `DialogButton`s rather than styled `Focusable`s. A bare `Focusable`
 * is itself a focus target in this UI — that is exactly what `Notice` relies on
 * — so a row of them nested inside another one gave the D-pad a container to
 * land on and no way to reach the tabs inside it. `DialogButton` is a real
 * button: focus goes to the buttons, and A activates the one that has it.
 *
 * Only the active tab's content is rendered by the caller, which matters here:
 * the games list and the running game's live poll should not both be running
 * because the panel is open.
 */
function TabStrip({ tabs, active, onChange, marker: markerName = "tab", }) {
    // Which tab the D-pad is on. Steam marks that with a class; this strip has to
    // know it too, because it sets the background the class expects to own.
    const [focus, setFocus] = SP_REACT.useState(null);
    return (SP_JSX.jsx(DFL.Focusable, { style: { display: "flex", gap: "4px", padding: "6px 14px 8px" }, "flow-children": "horizontal", children: tabs.map((tab) => {
            const selected = tab.id === active;
            const focused = tab.id === focus;
            return (SP_JSX.jsxs(DFL.DialogButton, { ...marker(markerName, tab.id, selected), onClick: () => onChange(tab.id), onOKActionDescription: `Show ${tab.title}`, ...focusHandlers(() => setFocus(tab.id), () => setFocus((current) => (current === tab.id ? null : current))), style: {
                    flex: "1 1 0",
                    minWidth: 0,
                    padding: "8px 4px",
                    fontSize: "12px",
                    lineHeight: 1.1,
                    fontWeight: selected ? 700 : 400,
                    // Steam's own focus class paints the button's *text* dark and
                    // expects the background to become light with it. An inline
                    // background beats that class, so a focused tab kept this
                    // translucent dark fill and became dark-on-dark. Both halves of
                    // the pair are therefore set here: focus wins over selection and
                    // brings its own foreground with it.
                    background: focused
                        ? "rgba(255,255,255,0.95)"
                        : selected
                            ? "rgba(255,255,255,0.22)"
                            : "rgba(255,255,255,0.08)",
                    color: focused ? "#1a1c20" : "#ffffff",
                    // No dimming: an unselected tab is told apart by weight and fill,
                    // never by being harder to read.
                    opacity: 1,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                }, children: [tab.title, tab.badge != null ? (SP_JSX.jsx("span", { style: { opacity: 0.7, marginLeft: "4px" }, children: tab.badge })) : null] }, tab.id));
        }) }));
}

const PAGE_SIZE = 20;
/**
 * Every detected game, across every library, as one list.
 *
 * A Deck library can run to hundreds of entries, and a single list that long is
 * miserable to walk with a D-pad, so it is paged. Moving to the next page puts
 * focus on that page's first row, which is where the thumb was heading anyway.
 *
 * Paging alone still means walking, though, and the game somebody wants is
 * nearly always one they have just played or one they have already set up. Both
 * are a filter away, and "最近玩过" is the one this opens on when Steam
 * will say — the previous "show only the ones set up" button could not help
 * with a game that is not set up yet, which is the whole reason to be here.
 */
function GamesList({ onOpenGame }) {
    const [games, setGames] = SP_REACT.useState(null);
    const [error, setError] = SP_REACT.useState(null);
    const [shown, setShown] = SP_REACT.useState(PAGE_SIZE);
    const [filter, setFilter] = SP_REACT.useState("all");
    /** The first row of the page just revealed, so it can take focus. */
    const pageAnchor = SP_REACT.useRef(null);
    const pendingFocus = SP_REACT.useRef(false);
    const load = SP_REACT.useCallback(async () => {
        setError(null);
        try {
            const found = await listAllGames();
            // Never trust the shape: a backend that failed mid-scan must not take the
            // whole page down with it.
            const list = Array.isArray(found) ? found : [];
            setGames(list);
            // Only open on Recent when there is a recency to show: games added as
            // custom folders have no Steam overview to read a last-played time from.
            if (list.some((game) => lastPlayed(game.appid) !== null))
                setFilter("recent");
        }
        catch (exc) {
            setError(String(exc));
            setGames([]);
        }
    }, []);
    SP_REACT.useEffect(() => {
        void load();
    }, [load]);
    SP_REACT.useEffect(() => {
        if (!pendingFocus.current)
            return;
        pendingFocus.current = false;
        // The rows render in the same commit that grew the page, so the anchor is
        // already mounted by the time this runs.
        const node = pageAnchor.current?.querySelector("[tabindex], button");
        (node ?? pageAnchor.current)?.focus?.();
    }, [shown]);
    // Steam is asked once per list, not once per row: this is an in-memory read
    // of the client's own app overviews, but the list can run to hundreds.
    const played = SP_REACT.useMemo(() => {
        const map = new Map();
        for (const game of games ?? [])
            map.set(game.path, lastPlayed(game.appid));
        return map;
    }, [games]);
    if (error) {
        return (SP_JSX.jsx(DFL.PanelSection, { title: "Games", children: SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: "error", title: "无法读取你的库", children: error }) }) }));
    }
    if (games === null)
        return SP_JSX.jsx(Centered, { children: "Scanning your libraries\u2026" });
    const filtered = filterGames(games, filter, played);
    const visible = filtered.slice(0, shown);
    const remaining = filtered.length - visible.length;
    const setUpCount = games.filter((game) => game.installed).length;
    const anyPlayed = Array.from(played.values()).some((value) => value !== null);
    const tabs = [
        ...(anyPlayed ? [{ id: "recent", title: "最近" }] : []),
        { id: "setup", title: "Set up", badge: setUpCount },
        { id: "all", title: "All", badge: games.length },
    ];
    /** Index of the first row of the most recently revealed page. */
    const anchorIndex = shown - PAGE_SIZE;
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsx(TabStrip, { tabs: tabs, marker: "filter", active: filter, onChange: (id) => {
                    setFilter(id);
                    setShown(PAGE_SIZE);
                } }), SP_JSX.jsxs(DFL.PanelSection, { children: [visible.length === 0 ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: "info", title: filter === "setup" ? "None set up yet" : "未找到游戏", children: filter === "setup"
                                ? "还没有游戏安装 OptiScaler。在「全部」下选择一个并设置。"
                                : "No games were detected in your Steam libraries. Add a folder under Libraries if your games live somewhere else." }) })) : (visible.map((game, index) => {
                        const row = (SP_JSX.jsx(RowButton, { label: game.name, description: game.installed
                                ? `OptiScaler · ${game.filename}`
                                : describePlayed(played.get(game.path)) ?? game.library ?? undefined, right: game.installed ? SP_JSX.jsx(Pill, { color: "#2f6b3f", children: "ON" }) : null, onClick: () => onOpenGame(game) }, game.path));
                        // Wrap only the row that should receive focus after "show more".
                        return index === anchorIndex && anchorIndex > 0 ? (SP_JSX.jsx("div", { ref: pageAnchor, children: row }, game.path)) : (row);
                    })), remaining > 0 ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(DFL.ButtonItem, { layout: "below", onClick: () => {
                                pendingFocus.current = true;
                                setShown((value) => value + PAGE_SIZE);
                            }, children: ["Show next ", Math.min(PAGE_SIZE, remaining), " of ", remaining, " more"] }) })) : null, visible.length > PAGE_SIZE ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(DFL.Focusable, { onActivate: () => setShown(PAGE_SIZE), style: { padding: "6px 0", fontSize: "12px", opacity: 0.7 }, children: ["Back to the first ", PAGE_SIZE] }) })) : null] })] }));
}
/** Newest first for Recent, and only the games that have a last-played time. */
function filterGames(games, filter, played) {
    if (filter === "setup")
        return games.filter((game) => game.installed);
    if (filter !== "recent")
        return games;
    return games
        .filter((game) => played.get(game.path) != null)
        .slice()
        .sort((a, b) => (played.get(b.path) ?? 0) - (played.get(a.path) ?? 0));
}
/** "3 days ago" for the row's second line, when Steam knows. */
function describePlayed(when) {
    if (!when)
        return undefined;
    const days = Math.floor((Date.now() / 1000 - when) / 86400);
    if (days <= 0)
        return "今天玩过";
    if (days === 1)
        return "昨天玩过";
    if (days < 30)
        return `played ${days} days ago`;
    const months = Math.floor(days / 30);
    return months === 1 ? "一个月前玩过" : `played ${months} months ago`;
}

/**
 * `FileSelectionType.FOLDER`. Spelled out rather than imported: it is a
 * `const enum`, which the bundler cannot inline across module boundaries.
 */
const SELECT_FOLDER = 1;
/**
 * Where games are looked for.
 *
 * Steam's own library folders are found automatically; this is for the rest —
 * games on a drive Steam does not know about, or non-Steam installs. Browsing
 * the games themselves lives in the games list, not here.
 */
function LibraryBrowser() {
    const [libraries, setLibraries] = SP_REACT.useState(null);
    const [busy, setBusy] = SP_REACT.useState(false);
    const loadLibraries = SP_REACT.useCallback(async () => {
        try {
            setLibraries(await listLibraries());
        }
        catch {
            setLibraries([]);
        }
    }, []);
    SP_REACT.useEffect(() => {
        void loadLibraries();
    }, [loadLibraries]);
    const addFolder = async () => {
        setBusy(true);
        try {
            // Decky's own picker: it knows about the Deck's mount points and reads
            // the filesystem from the plugin host, so the SD card is reachable.
            const picked = await openFilePicker(SELECT_FOLDER, "/home/deck", false, true);
            if (!picked?.path)
                return;
            const result = await addCustomLibrary(picked.path);
            if (result.ok) {
                toaster.toast({ title: "库已添加", body: picked.path });
                await loadLibraries();
            }
            else {
                toaster.toast({ title: "无法添加", body: String(result.error) });
            }
        }
        catch {
            /* the picker was dismissed */
        }
        finally {
            setBusy(false);
        }
    };
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsx(DFL.PanelSection, { title: "游戏库", children: libraries === null ? (SP_JSX.jsx(Centered, { children: "Looking for Steam libraries\u2026" })) : libraries.length === 0 ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: "warn", title: "未找到库", children: "No Steam library folders were detected. Add a folder manually below." }) })) : (libraries.map((library) => (SP_JSX.jsx(RowButton, { label: library.name, description: library.available ? SP_JSX.jsx(Mono, { children: library.path }) : "文件夹当前缺失", right: SP_JSX.jsxs("span", { children: [library.source === "custom" ? SP_JSX.jsx(Pill, { children: "custom" }) : null, SP_JSX.jsx(Pill, { children: library.game_count })] }), disabled: true, onClick: () => { } }, library.path)))) }), SP_JSX.jsxs(DFL.PanelSection, { title: "自定义文件夹", children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", disabled: busy, onClick: () => void addFolder(), children: "添加游戏文件夹" }) }), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: "info", children: "所选文件夹的每个子文件夹都会被视为一个游戏。" }) }), (libraries ?? [])
                        .filter((library) => library.source === "custom")
                        .map((library) => (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(DFL.ButtonItem, { layout: "below", onClick: async () => {
                                await removeCustomLibrary(library.path);
                                await loadLibraries();
                            }, children: ["Remove \u201C", library.name, "\u201D"] }) }, library.path)))] })] }));
}

/**
 * The running game's controls, first thing on the page.
 *
 * This is the tab that makes the in-game overlay unnecessary: frame generation,
 * the upscaler and the live frame rate, without leaving the Steam UI.
 */
function NowPlaying({ runningGame, onOpenGame, onBrowse, }) {
    const [detail, setDetail] = SP_REACT.useState(null);
    const [resolving, setResolving] = SP_REACT.useState(false);
    const resolve = SP_REACT.useCallback(async () => {
        if (!runningGame) {
            setDetail(null);
            return;
        }
        setResolving(true);
        try {
            const result = await resolveGame(runningGame.appid);
            setDetail(result.found && result.detail ? result.detail : null);
        }
        catch {
            setDetail(null);
        }
        finally {
            setResolving(false);
        }
    }, [runningGame]);
    SP_REACT.useEffect(() => {
        void resolve();
    }, [resolve]);
    const installed = Boolean(detail?.install.installed);
    const targetDir = installed && detail ? detail.install.path : null;
    const config = useConfig(targetDir, installed, runningGame?.appid ?? null);
    const { status: live, refresh } = useLiveStatus(targetDir, Boolean(runningGame));
    // Read-only here: whether a game is in automatic mode is decided where it is
    // set up, not mid-session over a running game.
    const { plan, auto } = useAutoPlan(detail?.path ?? null, detail?.name ?? null, installed);
    if (!runningGame) {
        return (SP_JSX.jsxs(DFL.PanelSection, { title: "无运行中游戏", children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: "info", children: "Start a game and its frame generation, upscaler and frame rate appear here. Until then, pick a game to set up." }) }), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: onBrowse, children: "浏览游戏" }) })] }));
    }
    if (resolving && !detail)
        return SP_JSX.jsxs(Centered, { children: ["Looking up ", runningGame.name, "\u2026"] });
    if (!installed) {
        return (SP_JSX.jsxs(DFL.PanelSection, { title: runningGame.name, children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: "info", children: detail
                            ? "此游戏尚未安装 OptiScaler。"
                            : "This does not look like an installed Steam game, so its folder could not be found." }) }), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: () => (detail ? onOpenGame(detail) : onBrowse()), children: detail ? "设置 OptiScaler" : "浏览游戏" }) })] }));
    }
    const ffx = detail?.install.fsr4?.ffx;
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsx(DFL.PanelSection, { title: runningGame.name, children: SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs("div", { style: { padding: "2px 0" }, children: [SP_JSX.jsxs("div", { style: { marginBottom: "4px" }, children: [SP_JSX.jsxs(Pill, { color: "#2f6b3f", children: ["OptiScaler \u00B7 ", detail.install.filename] }), live?.attached ? (SP_JSX.jsx(Pill, { color: "#2f6b3f", children: "live" })) : (SP_JSX.jsx(Pill, { color: "#5a4a20", children: "not connected" }))] }), ffx?.version ? (SP_JSX.jsx(KeyValue, { label: "FidelityFX", value: `${ffx.version}${ffx.fsr4_capable ? " · FSR 4 capable" : ""}` })) : null] }) }) }), SP_JSX.jsx(LiveStats, { live: live }), config.loading ? (SP_JSX.jsx(Centered, { children: "Reading config\u2026" })) : (SP_JSX.jsx(BasicPanel, { values: config.values, gpu: detail.gpu, live: live, targetDir: detail.install.path, plan: plan, auto: auto, onLiveChanged: () => void refresh(), fsr4Build: config.fsr4Build, onEnableFsr4: config.enableFsr4, onApply: config.setOptions })), SP_JSX.jsx(DFL.PanelSection, { children: SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: () => onOpenGame({
                            path: detail.path,
                            name: detail.name,
                            appid: String(runningGame.appid),
                        }), children: "All settings & monitoring" }) }) })] }));
}

/** How old the list is, in the terms someone would actually ask it in. */
function describeAge(age) {
    if (age === null)
        return "at an unknown time";
    const hours = age / 3600;
    if (hours < 1)
        return "in the last hour";
    if (hours < 48)
        return `${Math.round(hours)} hours ago`;
    return `${Math.round(hours / 24)} days ago`;
}
/**
 * The plugin's own settings, as opposed to one game's.
 *
 * It exists for one reason: two prompts here offer "记住我的选择", and an
 * answer that can only be given and never taken back is a trap. Whatever is
 * remembered is listed by name with what it will do, each with a way to forget
 * it, plus the switch that stops answers being kept at all.
 *
 * Deliberately not in the Quick Access panel. That panel drives the game that
 * is running; this changes how the plugin behaves for every game, which is not
 * something to be reached for mid-session by accident.
 */
function SettingsTab({ status }) {
    const [remembering, setRememberingState] = SP_REACT.useState(null);
    const [answers, setAnswers] = SP_REACT.useState({});
    const [wiki, setWiki] = SP_REACT.useState(null);
    const [busy, setBusy] = SP_REACT.useState(false);
    const [refreshing, setRefreshing] = SP_REACT.useState(false);
    const load = SP_REACT.useCallback(async () => {
        const enabled = await isRemembering();
        const stored = {};
        for (const question of REMEMBERED_QUESTIONS) {
            try {
                const { value } = await getPref(question.key);
                if (value !== null && value !== undefined)
                    stored[question.key] = value;
            }
            catch {
                /* an unreadable preference is one that is not remembered */
            }
        }
        setRememberingState(enabled);
        setAnswers(stored);
        try {
            setWiki(await getWikiStatus(false));
        }
        catch (exc) {
            setWiki({
                url: "", entry_count: 0, available: false, source: null, fetched_at: null,
                age: null, stale: true, revision: "", revalidating: false, last_attempt: null,
                error: String(exc), tls: null, cache_path: "",
            });
        }
    }, []);
    SP_REACT.useEffect(() => {
        void load();
    }, [load]);
    const changeRemembering = async (enabled) => {
        setBusy(true);
        try {
            await setRemembering(enabled);
            await load();
        }
        finally {
            setBusy(false);
        }
    };
    const refresh = async () => {
        setRefreshing(true);
        try {
            const result = await refreshWiki();
            setWiki(await getWikiStatus(false));
            toaster.toast({
                title: result.count > 0 ? "Compatibility list downloaded" : "Still could not download it",
                body: result.count > 0
                    ? `${result.count} entries.`
                    : String(result.meta?.error ?? "无法访问 wiki。"),
            });
        }
        catch (exc) {
            toaster.toast({ title: "Still could not download it", body: String(exc) });
        }
        finally {
            setRefreshing(false);
        }
    };
    const forgetOne = async (key) => {
        setBusy(true);
        try {
            await forget(key);
            await load();
        }
        finally {
            setBusy(false);
        }
    };
    if (remembering === null)
        return SP_JSX.jsx(Centered, { children: "Reading settings\u2026" });
    const stored = REMEMBERED_QUESTIONS.filter((question) => question.key in answers);
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsxs(DFL.PanelSection, { title: "Remembered answers", children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ToggleField, { label: "记住我的选择", description: remembering
                                ? "Prompts that offer “Remember my choice” can store the answer and stop asking."
                                : "Every prompt asks again, and nothing is stored.", checked: remembering, disabled: busy, bottomSeparator: "standard", onChange: (checked) => void changeRemembering(checked) }) }), stored.length === 0 ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: "info", children: remembering
                                ? "Nothing is remembered yet. The launch-options prompts are the ones that offer it."
                                : "Turning this off also cleared the answers that were stored." }) })) : (stored.map((question) => (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.Field, { label: question.title, description: question.describe(answers[question.key]), onClick: () => void forgetOne(question.key), onActivate: () => void forgetOne(question.key), focusable: !busy, bottomSeparator: "standard", childrenLayout: "inline", childrenContainerWidth: "min", ...{ "data-forget": question.key }, children: SP_JSX.jsx(Pill, { children: "ask me again" }) }) }, question.key))))] }), SP_JSX.jsxs(DFL.PanelSection, { title: "Compatibility list", children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: wiki === null ? (SP_JSX.jsx(Notice, { tone: "info", children: "Checking the OptiScaler wiki\u2026" })) : wiki.available ? (
                        // Available and *current* are different questions now that answers
                        // come from cache: a list can be perfectly usable and months old,
                        // and a refresh can be failing behind it without anything breaking.
                        SP_JSX.jsxs(Notice, { tone: wiki.error ? "warn" : "success", title: `${wiki.entry_count} games on the list`, children: [wiki.source === "bundled"
                                    ? "The copy bundled with the plugin — this Deck has not downloaded one yet."
                                    : `Downloaded ${describeAge(wiki.age)}.`, wiki.error ? (SP_JSX.jsxs(SP_JSX.Fragment, { children: [" ", "The last refresh did not go through, so this list is what is being used meanwhile. ", SP_JSX.jsx(Mono, { children: wiki.error })] })) : wiki.revalidating ? (" Checking for a newer one now.") : ("")] })) : (
                        // The sentence the rest of the plugin could never show: when the
                        // list will not download, every game reads as "not in the list",
                        // and without the actual error there is nothing to act on.
                        SP_JSX.jsxs(Notice, { tone: "error", title: "The compatibility list could not be downloaded", children: ["Automatic setup needs this list, so without it every game looks as though it has no wiki entry. ", wiki.error ? SP_JSX.jsx(Mono, { children: wiki.error }) : null] })) }), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", disabled: refreshing, onClick: () => void refresh(), children: refreshing ? "Downloading…" : "Download it again" }) }), wiki && (!wiki.available || wiki.error) ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.Field, { bottomSeparator: "none", focusable: true, children: SP_JSX.jsxs("div", { style: { width: "100%" }, children: [SP_JSX.jsx(KeyValue, { label: "Address", value: SP_JSX.jsx(Mono, { children: wiki.url }) }), SP_JSX.jsx(KeyValue, { label: "Certificates", value: wiki.tls ?? "none worked" }), SP_JSX.jsx(KeyValue, { label: "Last tried", value: wiki.last_attempt
                                            ? new Date(wiki.last_attempt * 1000).toLocaleString()
                                            : "not yet" })] }) }) })) : null] }), SP_JSX.jsx(DFL.PanelSection, { title: "About", children: SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.Field, { bottomSeparator: "none", focusable: true, children: SP_JSX.jsxs("div", { style: { width: "100%" }, children: [SP_JSX.jsx(KeyValue, { label: "内置 OptiScaler", value: status?.optiscaler_version ?? "—" }), SP_JSX.jsx(KeyValue, { label: "Release payload", value: !status?.archive_present
                                        ? "missing"
                                        : status.extracted
                                            ? "unpacked"
                                            : "not unpacked yet" }), SP_JSX.jsx(KeyValue, { label: "Default proxy", value: status?.default_proxy ?? "—" })] }) }) }) })] }));
}

/** Full-screen page: library browser, or one game's detail view. */
function ManagerPage() {
    const [status, setStatus] = SP_REACT.useState(null);
    const [selection, setSelection] = SP_REACT.useState(null);
    const [preparing, setPreparing] = SP_REACT.useState(false);
    const [resolving, setResolving] = SP_REACT.useState(false);
    const [resolveError, setResolveError] = SP_REACT.useState(null);
    const runningGame = useRunningGame();
    // Land on the running game when there is one; otherwise the games list is
    // what the page is for. The current app is read synchronously on mount, so
    // this is the real answer rather than a guess that corrects itself.
    const [tab, setTab] = SP_REACT.useState(() => (runningGame ? "now" : "games"));
    /**
     * Open at whichever game was asked for.
     *
     * The Quick Access panel knows the folder and can hand it over directly; the
     * Steam context menu only knows the app id, so that has to be looked up
     * first. A request naming neither is a request for the library list.
     */
    const openTarget = SP_REACT.useCallback((target) => {
        setResolveError(null);
        if (target.path && target.name) {
            setResolving(false);
            setSelection({ path: target.path, name: target.name, appid: target.appid ?? null });
            return;
        }
        if (!target.appid) {
            setResolving(false);
            setSelection(null);
            return;
        }
        const appid = target.appid;
        setResolving(true);
        void (async () => {
            try {
                const game = await resolveGame(appid);
                if (game.found && game.path && game.name) {
                    setSelection({ path: game.path, name: game.name, appid });
                }
                else {
                    // A Steam game with no manifest, or a non-Steam shortcut whose
                    // target has moved: the folder was worked out from the shortcut's
                    // executable and there was no executable there to work from.
                    setResolveError("Neither Steam nor this game's shortcut points at a folder that exists, " +
                        "so it cannot be opened directly. Pick it from the library list, or add " +
                        "the folder it lives in as a custom library.");
                }
            }
            catch (err) {
                setResolveError(String(err));
            }
            finally {
                setResolving(false);
            }
        })();
    }, []);
    // The request the page was opened with, plus any that arrives while it stays
    // open — the Quick Access panel can be pulled up over this page, so picking a
    // game there has to reach a component that is already mounted.
    SP_REACT.useEffect(() => {
        const initial = takePendingTarget() ?? targetFromUrl();
        if (initial)
            openTarget(initial);
        return subscribeManagerTarget(openTarget);
    }, [openTarget]);
    SP_REACT.useEffect(() => {
        void (async () => {
            try {
                const value = await getStatus();
                setStatus(value);
                if (value.archive_present && !value.extracted && value.extractor) {
                    setPreparing(true);
                    await preparePayload(false);
                    setStatus(await getStatus());
                    setPreparing(false);
                }
            }
            catch {
                /* surfaced by the banner below */
            }
        })();
    }, []);
    const blocked = status && (!status.archive_present || (!status.extracted && !status.extractor));
    return (SP_JSX.jsxs("div", { style: {
            marginTop: "40px",
            height: "calc(100% - 40px)",
            display: "flex",
            flexDirection: "column",
            minHeight: 0,
            // Only the library list scrolls as a page; the detail view lays out its
            // own header and scrolling tab body.
            overflowY: selection ? "hidden" : "auto",
            padding: selection ? "0" : "0 12px 40px",
        }, children: [blocked ? (SP_JSX.jsx(DFL.PanelSection, { title: "OptiScaler payload", children: SP_JSX.jsx(DFL.PanelSectionRow, { children: !status?.archive_present ? (SP_JSX.jsx(Notice, { tone: "error", title: "内置版本缺失", children: "The plugin was installed without its OptiScaler archive. Reinstall the plugin." })) : (SP_JSX.jsxs(Notice, { tone: "error", title: "未找到解压工具", children: ["Extracting OptiScaler needs one of ", SP_JSX.jsx("code", { children: "7z" }), ", ", SP_JSX.jsx("code", { children: "7zz" }), ",", SP_JSX.jsx("code", { children: " 7za" }), ", ", SP_JSX.jsx("code", { children: "7zr" }), " or ", SP_JSX.jsx("code", { children: "bsdtar" }), ", none of which are on this system."] })) }) })) : null, preparing ? (SP_JSX.jsx(DFL.PanelSection, { children: SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs(Notice, { tone: "info", children: ["正在解压 OptiScaler ", status?.optiscaler_version, "\u2026"] }) }) })) : null, resolving ? (SP_JSX.jsx(DFL.PanelSection, { children: SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: "info", children: "Looking up this game's install folder\u2026" }) }) })) : null, resolveError ? (SP_JSX.jsx(DFL.PanelSection, { children: SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: "error", title: "无法打开此游戏", children: resolveError }) }) })) : null, selection ? (SP_JSX.jsx(GameDetail, { gamePath: selection.path, gameName: selection.name, appid: selection.appid, status: status, runningGame: runningGame, onBack: () => setSelection(null) })) : (SP_JSX.jsx(DFL.Tabs, { activeTab: tab, onShowTab: setTab, tabs: [
                    {
                        id: "now",
                        title: "正在玩",
                        content: (SP_JSX.jsx(NowPlaying, { runningGame: runningGame, onOpenGame: (game) => setSelection({ path: game.path, name: game.name, appid: game.appid }), onBrowse: () => setTab("games") })),
                    },
                    {
                        id: "games",
                        title: "Games",
                        content: (SP_JSX.jsx(GamesList, { onOpenGame: (game) => setSelection({ path: game.path, name: game.name, appid: game.appid }) })),
                    },
                    { id: "libraries", title: "Libraries", content: SP_JSX.jsx(LibraryBrowser, {}) },
                    // Plugin-wide, so it belongs here rather than in the Quick Access
                    // panel: nothing on it is about the game currently running.
                    { id: "settings", title: "设置", content: SP_JSX.jsx(SettingsTab, { status: status }) },
                ] }))] }));
}

/**
 * The Quick Access panel: the plugin's front door, opened over a running game.
 *
 * Two tabs, because those are the two things worth doing without leaving the
 * game — change what the running game is doing, or pick a different game to set
 * up. Everything else (all the INI options, monitoring, library management)
 * lives on the full page, which this hands off to.
 *
 * It is deliberately terse. This column is ~310px wide and is read with a game
 * running behind it, so the explanations live on the full page and what is here
 * is the controls, their current state, and nothing else.
 */
function QuickPanel({ runningGame, onOpenManager, }) {
    // Land on the running game when there is one; otherwise the list is the only
    // thing this panel can usefully show.
    const [tab, setTab] = SP_REACT.useState(runningGame ? "now" : "games");
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsx(TabStrip, { tabs: [
                    { id: "now", title: "正在玩" },
                    { id: "games", title: "Games" },
                ], active: tab, onChange: setTab }), tab === "now" ? (SP_JSX.jsx(NowPlayingTab, { runningGame: runningGame, onOpenManager: onOpenManager, onBrowse: () => setTab("games") })) : (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsx(GamesList, { onOpenGame: (game) => onOpenManager(game.path, game.name, game.appid ?? undefined) }), SP_JSX.jsx(DFL.PanelSection, { children: SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: () => onOpenManager(), children: "Libraries & all settings" }) }) })] }))] }));
}
function NowPlayingTab({ runningGame, onOpenManager, onBrowse, }) {
    const [detail, setDetail] = SP_REACT.useState(null);
    const [resolving, setResolving] = SP_REACT.useState(false);
    const [notFound, setNotFound] = SP_REACT.useState(false);
    const resolve = SP_REACT.useCallback(async () => {
        if (!runningGame) {
            setDetail(null);
            setNotFound(false);
            return;
        }
        setResolving(true);
        setNotFound(false);
        try {
            const result = await resolveGame(runningGame.appid);
            if (result.found && result.detail) {
                setDetail(result.detail);
            }
            else {
                setDetail(null);
                setNotFound(true);
            }
        }
        catch {
            setNotFound(true);
        }
        finally {
            setResolving(false);
        }
    }, [runningGame]);
    SP_REACT.useEffect(() => {
        void resolve();
    }, [resolve]);
    const installed = Boolean(detail?.install.installed);
    const targetDir = installed && detail ? detail.install.path : null;
    // Re-read after the game exits so overlay-side Save is not overwritten.
    const config = useConfig(targetDir, installed, runningGame?.appid ?? null);
    // This tab is only ever shown over a running game, so the live channel is
    // always worth polling here.
    const { status: live, refresh: refreshLive } = useLiveStatus(targetDir, Boolean(runningGame));
    // Read-only over a running game: the mode is chosen on the full page, where
    // the plan it comes from can actually be read.
    const { plan, auto } = useAutoPlan(detail?.path ?? null, detail?.name ?? null, installed);
    if (!runningGame) {
        return (SP_JSX.jsx(DFL.PanelSection, { title: "无运行中游戏", children: SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: onBrowse, children: "浏览游戏" }) }) }));
    }
    // Only meaningful on the XeSS frame generator, which is the one that can do
    // more than 2X; anywhere else it would be a number that means nothing.
    const multiplier = supportsMultiplier(config.values)
        ? config.values[MULTIPLIER_SECTION]?.[MULTIPLIER_KEY]
        : null;
    const fgSub = multiplier
        ? curatedLabel(`${MULTIPLIER_SECTION}.${MULTIPLIER_KEY}`, multiplier)
        : undefined;
    return (SP_JSX.jsxs(SP_JSX.Fragment, { children: [SP_JSX.jsxs(DFL.PanelSection, { title: runningGame.name, children: [installed ? (SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(LiveTiles, { live: live, fgSub: fgSub }) })) : null, SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsxs("div", { style: { padding: "2px 0" }, children: [SP_JSX.jsx(InstallPill, { filename: detail?.install.filename, resolving: resolving }), installed ? SP_JSX.jsx(LivePill, { live: live }) : null] }) })] }), resolving ? SP_JSX.jsx(Centered, { children: "Looking up this game\u2026" }) : null, !resolving && notFound ? (SP_JSX.jsxs(DFL.PanelSection, { children: [SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: "warn", children: "Not an installed Steam game \u2014 add its folder as a library." }) }), SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: () => onOpenManager(), children: "Manage games" }) })] })) : null, !resolving && !notFound && !installed ? (SP_JSX.jsx(DFL.PanelSection, { children: SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: () => onOpenManager(detail?.path, detail?.name, String(runningGame.appid)), children: "设置 OptiScaler" }) }) })) : null, installed && detail ? (SP_JSX.jsxs(SP_JSX.Fragment, { children: [config.error ? (SP_JSX.jsx(DFL.PanelSection, { children: SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(Notice, { tone: "error", children: config.error }) }) })) : null, config.loading ? (SP_JSX.jsx(Centered, { children: "Reading config\u2026" })) : (SP_JSX.jsx(BasicPanel, { values: config.values, gpu: detail.gpu, live: live, ffx: detail.install.fsr4?.ffx, targetDir: detail.install.path, plan: plan, auto: auto, compact: true, onLiveChanged: () => void refreshLive(), fsr4Build: config.fsr4Build, onEnableFsr4: config.enableFsr4, onApply: config.setOptions })), config.dirty ? (SP_JSX.jsx(DFL.PanelSection, { children: SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: () => {
                                    if (restartGame(runningGame)) {
                                        config.clearDirty();
                                        toaster.toast({ title: "Restarting", body: runningGame.name });
                                    }
                                    else {
                                        toaster.toast({
                                            title: "无法重启",
                                            body: "请手动重新启动游戏。",
                                        });
                                    }
                                }, children: "Restart game to apply" }) }) })) : null, SP_JSX.jsx(DFL.PanelSection, { children: SP_JSX.jsx(DFL.PanelSectionRow, { children: SP_JSX.jsx(DFL.ButtonItem, { layout: "below", onClick: () => onOpenManager(detail.path, detail.name, String(runningGame.appid)), children: "All settings & logs" }) }) })] })) : null] }));
}
/** Whether OptiScaler is set up for this game, and under which name. */
function InstallPill({ filename, resolving, }) {
    if (filename)
        return SP_JSX.jsx(Pill, { color: "#2f6b3f", children: filename });
    return SP_JSX.jsx(Pill, { children: resolving ? "checking…" : "not installed" });
}
/** Whether the in-game plugin is answering, shown wherever the game is. */
function LivePill({ live }) {
    if (!live)
        return null;
    if (live.attached) {
        // An in-game plugin older than the one this build ships attaches and
        // answers normally, so the only sign of it is what it leaves out. Say so
        // here; the Setup tab's Logs page explains it and offers the reinstall.
        if (live.asi_current === false)
            return SP_JSX.jsx(Pill, { color: "#5a4a20", children: "live \u00B7 outdated" });
        return SP_JSX.jsxs(Pill, { color: "#2f6b3f", children: ["live", live.can_switch_upscaler ? "" : " · fg only"] });
    }
    if (!live.asi_installed)
        return SP_JSX.jsx(Pill, { color: "#5a4a20", children: "live control off" });
    return SP_JSX.jsx(Pill, { color: "#5a4a20", children: "not connected" });
}

function Content() {
    const runningGame = useRunningGame();
    // Deep-link straight to a game when the panel already knows which one, so
    // picking one does not dump the user back at the library list.
    const open = (gamePath, gameName, appid) => openManager({ path: gamePath, name: gameName, appid });
    return SP_JSX.jsx(QuickPanel, { runningGame: runningGame, onOpenManager: open });
}
var index = definePlugin(() => {
    routerHook.addRoute(ROUTE, ManagerPage, { exact: true });
    const unpatchContextMenu = patchLibraryContextMenu();
    return {
        name: "Decky OptiScaler",
        titleView: SP_JSX.jsx("div", { className: DFL.staticClasses.Title, children: "Decky OptiScaler" }),
        content: SP_JSX.jsx(Content, {}),
        icon: SP_JSX.jsx(FaLayerGroup, {}),
        onDismount() {
            routerHook.removeRoute(ROUTE);
            unpatchContextMenu();
        },
    };
});

export { index as default };
//# sourceMappingURL=index.js.map
