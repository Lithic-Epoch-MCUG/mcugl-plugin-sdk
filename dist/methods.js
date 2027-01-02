// --- State / settings -------------------------------------------------------
export const getOverview = (kernel) => kernel.call("get_overview");
export const getSettings = (kernel) => kernel.call("get_settings");
export const saveSettings = (kernel, args) => kernel.call("save_settings", args);
export const removeGameRoot = (kernel, args) => kernel.call("remove_game_root", args);
// --- Accounts ---------------------------------------------------------------
export const listAccounts = (kernel) => kernel.call("list_accounts");
export const addOfflineAccount = (kernel, args) => kernel.call("add_offline_account", args);
export const selectAccount = (kernel, args) => kernel.call("select_account", args);
export const forgetAccount = (kernel, args) => kernel.call("forget_account", args);
export const readAvatar = (kernel, args) => kernel.call("read_avatar", args);
export const readCape = (kernel, args) => kernel.call("read_cape", args);
export const exportSkin = (kernel, args) => kernel.call("export_skin", args);
export const uploadMicrosoftSkin = (kernel, args) => kernel.call("upload_microsoft_skin", args);
export const resetMicrosoftSkin = (kernel, args) => kernel.call("reset_microsoft_skin", args);
export const setOfflineSkin = (kernel, args) => kernel.call("set_offline_skin", args);
export const startThirdPartyLogin = (kernel, args) => kernel.call("start_third_party_login", args);
export const listLoginSources = (kernel) => kernel.call("list_login_sources");
export const addLoginSource = (kernel, args) => kernel.call("add_login_source", args);
export const updateLoginSource = (kernel, args) => kernel.call("update_login_source", args);
export const removeLoginSource = (kernel, args) => kernel.call("remove_login_source", args);
export const startLogin = (kernel, args) => kernel.call("start_login", args);
export const getLoginSession = (kernel, args) => kernel.call("get_login_session", args);
export const selectLoginProfile = (kernel, args) => kernel.call("select_login_profile", args);
export const cancelLogin = (kernel, args) => kernel.call("cancel_login", args);
// --- Instances --------------------------------------------------------------
export const listInstances = (kernel) => kernel.call("list_instances");
export const listAllInstances = (kernel) => kernel.call("list_all_instances");
export const listInstanceMods = (kernel, args) => kernel.call("list_instance_mods", args);
export const analyzeInstanceDependencies = (kernel, args) => kernel.call("analyze_instance_dependencies", args);
export const selectInstance = (kernel, args) => kernel.call("select_instance", args);
export const cloneInstance = (kernel, args) => kernel.call("clone_instance", args);
export const exportInstance = (kernel, args) => kernel.call("export_instance", args);
export const importInstance = (kernel, args) => kernel.call("import_instance", args);
export const migrateInstance = (kernel, args) => kernel.call("migrate_instance", args);
export const cleanGameDirectory = (kernel, args) => kernel.call("clean_game_directory", args);
// --- Launch -----------------------------------------------------------------
export const launchGame = (kernel, args) => kernel.call("launch_game", args);
export const launchToServer = (kernel, args) => kernel.call("launch_to_server", args);
export const openFolder = (kernel, args) => kernel.call("open_folder", args);
export const readLaunchOptions = (kernel, args) => kernel.call("read_launch_options", args);
export const saveLaunchOptions = (kernel, args) => kernel.call("save_launch_options", args);
// --- Servers / bookmarks ----------------------------------------------------
export const listServers = (kernel) => kernel.call("list_servers");
export const saveServer = (kernel, args) => kernel.call("save_server", args);
export const deleteServer = (kernel, args) => kernel.call("delete_server", args);
export const pingServer = (kernel, args) => kernel.call("ping_server", args);
export const listBookmarks = (kernel) => kernel.call("list_bookmarks");
export const toggleBookmark = (kernel, args) => kernel.call("toggle_bookmark", args);
// --- Tasks / sessions -------------------------------------------------------
export const listTasks = (kernel) => kernel.call("list_tasks");
export const taskAction = (kernel, args) => kernel.call("task_action", args);
export const listGameSessions = (kernel) => kernel.call("list_game_sessions");
export const stopGame = (kernel, args) => kernel.call("stop_game", args);
// --- Content ----------------------------------------------------------------
export const searchContent = (kernel, args) => kernel.call("search_content", args);
export const getContentDetail = (kernel, args) => kernel.call("get_content_detail", args);
export const listContentVersions = (kernel, args) => kernel.call("list_content_versions", args);
export const queueContentVersion = (kernel, args) => kernel.call("queue_content_version", args);
export const listVanillaVersions = (kernel) => kernel.call("list_vanilla_versions");
export const listVanillaThemes = (kernel, args) => kernel.call("list_vanilla_themes", args);
export const installVanilla = (kernel, args) => kernel.call("install_vanilla", args);
export const listLoaders = (kernel, args) => kernel.call("list_loaders", args);
export const installLoader = (kernel, args) => kernel.call("install_loader", args);
export const checkUpdates = (kernel, args) => kernel.call("check_updates", args);
export const previewUpdates = (kernel, args) => kernel.call("preview_updates", args);
export const applyUpdates = (kernel, args) => kernel.call("apply_updates", args);
export const toggleMod = (kernel, args) => kernel.call("toggle_mod", args);
export const deleteMod = (kernel, args) => kernel.call("delete_mod", args);
// --- Packaging / uninstall --------------------------------------------------
export const previewPack = (kernel, args) => kernel.call("preview_pack", args);
export const confirmPack = (kernel, args) => kernel.call("confirm_pack", args);
export const previewUninstall = (kernel, args) => kernel.call("preview_uninstall", args);
export const applyUninstall = (kernel, args) => kernel.call("apply_uninstall", args);
// --- Saves / system ---------------------------------------------------------
export const listInstanceSaves = (kernel, args) => kernel.call("list_instance_saves", args);
export const listSaveBackups = (kernel) => kernel.call("list_save_backups");
export const backupSaves = (kernel) => kernel.call("backup_saves");
export const restoreSave = (kernel, args) => kernel.call("restore_save", args);
export const readLog = (kernel) => kernel.call("read_log");
export const getSystemInfo = (kernel) => kernel.call("get_system_info");
export const scanJava = (kernel, args) => kernel.call("scan_java", args);
export const getJavaVersions = (kernel) => kernel.call("get_java_versions");
export const setJavaVersion = (kernel, args) => kernel.call("set_java_version", args);
export const detectJavaRuntime = (kernel, args) => kernel.call("detect_java_runtime", args);
export const installJavaRuntime = (kernel, args) => kernel.call("install_java_runtime", args);
export const verifyKey = (kernel, args) => kernel.call("verify_key", args);
export const resetWindow = (kernel) => kernel.call("reset_window");
export const pickFile = (kernel, args) => kernel.call("pick_file", args);
export const pickFolder = (kernel, args) => kernel.call("pick_folder", args);
export const pickSave = (kernel, args) => kernel.call("pick_save", args);
// --- Data sources -----------------------------------------------------------
export const saveCustomSources = (kernel, args) => kernel.call("save_custom_sources", args);
export const useDataSources = (kernel, args) => kernel.call("use_data_sources", args);
export const testDataSource = (kernel, args) => kernel.call("test_data_source", args);
// --- Community --------------------------------------------------------------
export const getCommunity = (kernel) => kernel.call("get_community");
export const refreshCommunity = (kernel) => kernel.call("refresh_community");
export const saveRecommendations = (kernel, args) => kernel.call("save_recommendations", args);
// --- MCUG Club Account ------------------------------------------------------
export const getMcugAccount = (kernel, args) => kernel.call("get_mcug_account", args);
export const startMcugLogin = (kernel) => kernel.call("start_mcug_login");
export const exchangeMcugCode = (kernel, args) => kernel.call("exchange_mcug_code", args);
export const cancelMcugLogin = (kernel) => kernel.call("cancel_mcug_login");
export const logoutMcugAccount = (kernel) => kernel.call("logout_mcug_account");
export const reportMcugPresence = (kernel, args) => kernel.call("report_mcug_presence", args);
export const updateMcugProfile = (kernel, args) => kernel.call("update_mcug_profile", args);
export const uploadMcugAvatar = (kernel, args) => kernel.call("upload_mcug_avatar", args);
export const listMcugFriends = (kernel) => kernel.call("list_mcug_friends");
export const searchMcugUsers = (kernel, args) => kernel.call("search_mcug_users", args);
export const sendMcugFriendRequest = (kernel, args) => kernel.call("send_mcug_friend_request", args);
export const actMcugFriend = (kernel, args) => kernel.call("act_mcug_friend", args);
export const deleteMcugFriend = (kernel, args) => kernel.call("delete_mcug_friend", args);
export const submitMcugAnnouncement = (kernel, args) => kernel.call("submit_mcug_announcement", args);
export const submitMcugServer = (kernel, args) => kernel.call("submit_mcug_server", args);
export const submitMcugRecommendation = (kernel, args) => kernel.call("submit_mcug_recommendation", args);
export const submitMcugQuote = (kernel, args) => kernel.call("submit_mcug_quote", args);
/**
 * Wire command name → method name on `Kernel`.
 *
 * Kept explicit (not derived from `Function.name`) so minifiers and bundlers
 * cannot change what `kernel.getOverview()` is called.
 */
export const METHOD_NAMES = {
    get_overview: "getOverview",
    get_settings: "getSettings",
    list_accounts: "listAccounts",
    list_instances: "listInstances",
    list_all_instances: "listAllInstances",
    list_instance_mods: "listInstanceMods",
    analyze_instance_dependencies: "analyzeInstanceDependencies",
    list_servers: "listServers",
    list_bookmarks: "listBookmarks",
    select_instance: "selectInstance",
    launch_game: "launchGame",
    launch_to_server: "launchToServer",
    save_server: "saveServer",
    delete_server: "deleteServer",
    ping_server: "pingServer",
    read_avatar: "readAvatar",
    read_cape: "readCape",
    export_skin: "exportSkin",
    start_login: "startLogin",
    start_third_party_login: "startThirdPartyLogin",
    list_login_sources: "listLoginSources",
    add_login_source: "addLoginSource",
    update_login_source: "updateLoginSource",
    remove_login_source: "removeLoginSource",
    get_login_session: "getLoginSession",
    select_login_profile: "selectLoginProfile",
    cancel_login: "cancelLogin",
    add_offline_account: "addOfflineAccount",
    select_account: "selectAccount",
    forget_account: "forgetAccount",
    upload_microsoft_skin: "uploadMicrosoftSkin",
    reset_microsoft_skin: "resetMicrosoftSkin",
    set_offline_skin: "setOfflineSkin",
    save_settings: "saveSettings",
    remove_game_root: "removeGameRoot",
    scan_java: "scanJava",
    get_java_versions: "getJavaVersions",
    set_java_version: "setJavaVersion",
    detect_java_runtime: "detectJavaRuntime",
    install_java_runtime: "installJavaRuntime",
    save_custom_sources: "saveCustomSources",
    use_data_sources: "useDataSources",
    test_data_source: "testDataSource",
    reset_window: "resetWindow",
    open_folder: "openFolder",
    read_log: "readLog",
    get_system_info: "getSystemInfo",
    verify_key: "verifyKey",
    pick_file: "pickFile",
    pick_folder: "pickFolder",
    pick_save: "pickSave",
    list_instance_saves: "listInstanceSaves",
    list_save_backups: "listSaveBackups",
    backup_saves: "backupSaves",
    restore_save: "restoreSave",
    list_tasks: "listTasks",
    task_action: "taskAction",
    list_game_sessions: "listGameSessions",
    stop_game: "stopGame",
    search_content: "searchContent",
    get_content_detail: "getContentDetail",
    list_content_versions: "listContentVersions",
    queue_content_version: "queueContentVersion",
    toggle_bookmark: "toggleBookmark",
    list_vanilla_versions: "listVanillaVersions",
    list_vanilla_themes: "listVanillaThemes",
    install_vanilla: "installVanilla",
    list_loaders: "listLoaders",
    install_loader: "installLoader",
    preview_pack: "previewPack",
    confirm_pack: "confirmPack",
    preview_uninstall: "previewUninstall",
    apply_uninstall: "applyUninstall",
    clone_instance: "cloneInstance",
    export_instance: "exportInstance",
    import_instance: "importInstance",
    migrate_instance: "migrateInstance",
    clean_game_directory: "cleanGameDirectory",
    check_updates: "checkUpdates",
    preview_updates: "previewUpdates",
    apply_updates: "applyUpdates",
    toggle_mod: "toggleMod",
    delete_mod: "deleteMod",
    read_launch_options: "readLaunchOptions",
    save_launch_options: "saveLaunchOptions",
    get_community: "getCommunity",
    refresh_community: "refreshCommunity",
    save_recommendations: "saveRecommendations",
    get_mcug_account: "getMcugAccount",
    start_mcug_login: "startMcugLogin",
    exchange_mcug_code: "exchangeMcugCode",
    cancel_mcug_login: "cancelMcugLogin",
    logout_mcug_account: "logoutMcugAccount",
    report_mcug_presence: "reportMcugPresence",
    update_mcug_profile: "updateMcugProfile",
    upload_mcug_avatar: "uploadMcugAvatar",
    list_mcug_friends: "listMcugFriends",
    search_mcug_users: "searchMcugUsers",
    send_mcug_friend_request: "sendMcugFriendRequest",
    act_mcug_friend: "actMcugFriend",
    delete_mcug_friend: "deleteMcugFriend",
    submit_mcug_announcement: "submitMcugAnnouncement",
    submit_mcug_server: "submitMcugServer",
    submit_mcug_recommendation: "submitMcugRecommendation",
    submit_mcug_quote: "submitMcugQuote",
};
/**
 * All wrappers keyed by their wire command name.
 *
 * Handy for generic UIs and as a drift guard: the runtime check asserts these
 * keys are exactly `KERNEL_METHODS`.
 */
export const METHOD_FUNCTIONS = {
    get_overview: getOverview,
    get_settings: getSettings,
    list_accounts: listAccounts,
    list_instances: listInstances,
    list_all_instances: listAllInstances,
    list_instance_mods: listInstanceMods,
    analyze_instance_dependencies: analyzeInstanceDependencies,
    list_servers: listServers,
    list_bookmarks: listBookmarks,
    select_instance: selectInstance,
    launch_game: launchGame,
    launch_to_server: launchToServer,
    save_server: saveServer,
    delete_server: deleteServer,
    ping_server: pingServer,
    read_avatar: readAvatar,
    read_cape: readCape,
    export_skin: exportSkin,
    start_login: startLogin,
    start_third_party_login: startThirdPartyLogin,
    list_login_sources: listLoginSources,
    add_login_source: addLoginSource,
    update_login_source: updateLoginSource,
    remove_login_source: removeLoginSource,
    get_login_session: getLoginSession,
    select_login_profile: selectLoginProfile,
    cancel_login: cancelLogin,
    add_offline_account: addOfflineAccount,
    select_account: selectAccount,
    forget_account: forgetAccount,
    upload_microsoft_skin: uploadMicrosoftSkin,
    reset_microsoft_skin: resetMicrosoftSkin,
    set_offline_skin: setOfflineSkin,
    save_settings: saveSettings,
    remove_game_root: removeGameRoot,
    scan_java: scanJava,
    get_java_versions: getJavaVersions,
    set_java_version: setJavaVersion,
    detect_java_runtime: detectJavaRuntime,
    install_java_runtime: installJavaRuntime,
    save_custom_sources: saveCustomSources,
    use_data_sources: useDataSources,
    test_data_source: testDataSource,
    reset_window: resetWindow,
    open_folder: openFolder,
    read_log: readLog,
    get_system_info: getSystemInfo,
    verify_key: verifyKey,
    pick_file: pickFile,
    pick_folder: pickFolder,
    pick_save: pickSave,
    list_instance_saves: listInstanceSaves,
    list_save_backups: listSaveBackups,
    backup_saves: backupSaves,
    restore_save: restoreSave,
    list_tasks: listTasks,
    task_action: taskAction,
    list_game_sessions: listGameSessions,
    stop_game: stopGame,
    search_content: searchContent,
    get_content_detail: getContentDetail,
    list_content_versions: listContentVersions,
    queue_content_version: queueContentVersion,
    toggle_bookmark: toggleBookmark,
    list_vanilla_versions: listVanillaVersions,
    list_vanilla_themes: listVanillaThemes,
    install_vanilla: installVanilla,
    list_loaders: listLoaders,
    install_loader: installLoader,
    preview_pack: previewPack,
    confirm_pack: confirmPack,
    preview_uninstall: previewUninstall,
    apply_uninstall: applyUninstall,
    clone_instance: cloneInstance,
    export_instance: exportInstance,
    import_instance: importInstance,
    migrate_instance: migrateInstance,
    clean_game_directory: cleanGameDirectory,
    check_updates: checkUpdates,
    preview_updates: previewUpdates,
    apply_updates: applyUpdates,
    toggle_mod: toggleMod,
    delete_mod: deleteMod,
    read_launch_options: readLaunchOptions,
    save_launch_options: saveLaunchOptions,
    get_community: getCommunity,
    refresh_community: refreshCommunity,
    save_recommendations: saveRecommendations,
    get_mcug_account: getMcugAccount,
    start_mcug_login: startMcugLogin,
    exchange_mcug_code: exchangeMcugCode,
    cancel_mcug_login: cancelMcugLogin,
    logout_mcug_account: logoutMcugAccount,
    report_mcug_presence: reportMcugPresence,
    update_mcug_profile: updateMcugProfile,
    upload_mcug_avatar: uploadMcugAvatar,
    list_mcug_friends: listMcugFriends,
    search_mcug_users: searchMcugUsers,
    send_mcug_friend_request: sendMcugFriendRequest,
    act_mcug_friend: actMcugFriend,
    delete_mcug_friend: deleteMcugFriend,
    submit_mcug_announcement: submitMcugAnnouncement,
    submit_mcug_server: submitMcugServer,
    submit_mcug_recommendation: submitMcugRecommendation,
    submit_mcug_quote: submitMcugQuote,
};
