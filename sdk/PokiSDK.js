PokiSDK = {};
window.PokiSDK = PokiSDK;
window.parent.PokiSDK = PokiSDK;
PokiSDK.init = function (callback, fail) {
    console.log("PokiSDK", "init", arguments)
    return new Promise((callback, _0x5cbfe7) => callback && callback());
};
PokiSDK.initWithVideoHB = function (callback, fail) {
    console.log("PokiSDK", "initWithVideoHB", arguments)
    callback && callback();
};
PokiSDK._skipVideo = function (callback, fail) {
    return true;
};
PokiSDK.customEvent = function (func) {
    console.log("PokiSDK", "customEvent", arguments)
};
PokiSDK.commercialBreak = function (callback, fail) {
    console.log("PokiSDK", "commercialBreak", arguments)
    return new Promise((callback, _0x5cbfe7) => callback && callback(1, null));
};
PokiSDK.rewardedBreak = function (callback, fail) {
    console.log("PokiSDK", "rewardedBreak", arguments)
    return new Promise((callback, _0x5cbfe7) => callback && callback(1, null));

};
PokiSDK.displayAd = function (callback, fail) {
    console.log("PokiSDK", "displayAd", arguments)
};
PokiSDK.destroyAd = function (func) {
    console.log("PokiSDK", "destroyAd", arguments)
};
PokiSDK.getLeaderboard = function () {
    console.log("PokiSDK", "getLeaderboard", arguments)
};
PokiSDK.getSharableURL = function () {
    console.log("PokiSDK", "getSharableURL", arguments)
};
PokiSDK.gameLoadingStart = function () {
    console.log("PokiSDK", "gameLoadingStart", arguments)
};
PokiSDK.gameLoadingFinished = function () {
    console.log("PokiSDK", "gameLoadingFinished", arguments)
};
PokiSDK.gameInteractive = function () {
    console.log("PokiSDK", "gameInteractive", arguments)
};
PokiSDK.roundStart = function () {
    console.log("PokiSDK", "roundStart", arguments)
};
PokiSDK.roundEnd = function () {
    console.log("PokiSDK", "roundEnd", arguments)
};
PokiSDK.setDebug = function () {
    console.log("PokiSDK", "setDebug", arguments)
};
PokiSDK.gameplayStart = function () {
    console.log("PokiSDK", "gameplayStart", arguments)
};
PokiSDK.gameplayStop = function () {
    console.log("PokiSDK", "gameplayStop", arguments)
};
PokiSDK.gameLoadingProgress = function () {
    console.log("PokiSDK", "gameLoadingProgress", arguments)
};
PokiSDK.happyTime = function () {
    console.log("PokiSDK", "happyTime", arguments)
};
PokiSDK.setPlayerAge = function () {
    console.log("PokiSDK", "setPlayerAge", arguments)
};
PokiSDK.togglePlayerAdvertisingConsent = function () {
    console.log("PokiSDK", "togglePlayerAdvertisingConsent", arguments)
};
PokiSDK.toggleNonPersonalized = function () {
    console.log("PokiSDK", "toggleNonPersonalized", arguments)
};
PokiSDK.setConsentString = function () {
    console.log("PokiSDK", "setConsentString", arguments)
};
PokiSDK.logError = function () {
    console.log("PokiSDK", "logError", arguments)
};
PokiSDK.sendHighscore = function () {
    console.log("PokiSDK", "sendHighscore", arguments)
};
PokiSDK.setDebugTouchOverlayController = function () {
    console.log("PokiSDK", "setDebugTouchOverlayController", arguments)
};

//---------------------------------------------gameapi-----------------------------------------------------
window.gameapi = function () {
};
window.parent.gameapi = window.gameapi;
//添加视频播放
window.gameapi.playReward = function (callback) {
    console.log("playReward");
    callback(1, null)
};
window.gameapi.playInterstitial = function () {
    console.log("playInterstitial")
};


//---------------------------------------------gamebridge-----------------------------------------------------
window.gamebridge = {};
window.gamebridge.showPreroll = function () {
    console.log("gamebridge", "showPreroll", arguments)
};
window.gamebridge.showStart = function () {
    console.log("gamebridge", "showStart", arguments)
};
window.gamebridge.showBrowse = function () {
    console.log("gamebridge", "showBrowse", arguments)
};
window.gamebridge.showPause = function () {
    console.log("gamebridge", "showPause", arguments)
}
window.gamebridge.showAd = function () {
    console.log("gamebridge", "showAd", arguments)
};
window.gamebridge.showNext = function () {
    console.log("gamebridge", "showNext", arguments)
};
window.gamebridge.showReward = function () {
    console.log("gamebridge", "showReward", arguments)
};


//---------------------------------------------gtag-----------------------------------------------------
window.gtag = function (id, key, value) {
    console.log("gtag", "id", key, value)
};


//---------------------------------------------GameAnalytics -----------------------------------------------------
window.GameAnalytics = function (id, key, value) {
    console.log("gtag", "id", key, value)
};


//---------------------------------------------PokiAnalytics -----------------------------------------------------
window.PokiAnalytics = function (args) {
    console.log("PokiAnalytics", "args", args)
};
