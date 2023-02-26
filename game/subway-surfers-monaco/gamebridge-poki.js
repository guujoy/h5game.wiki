(() => {
    // var e = function(e) {
    //         var n = RegExp("[?&]" + e + "=([^&]*)").exec(window.location.search);
    //         return n && decodeURIComponent(n[1].replace(/\+/g, " "))
    //     },
    //     n = "kids" === e("tag"),
    //     t = new(function() {
    //         function e() {
    //             var e = this;
    //             this.queue = [], this.init = function(n) {
    //                 return void 0 === n && (n = {}), new Promise((function(t, o) {
    //                     e.enqueue("init", n, t, o)
    //                 }))
    //             }, this.rewardedBreak = function() {
    //                 return new Promise((function(e) {
    //                     e(!1)
    //                 }))
    //             }, this.noArguments = function(n) {
    //                 return function() {
    //                     e.enqueue(n)
    //                 }
    //             }, this.oneArgument = function(n) {
    //                 return function(t) {
    //                     e.enqueue(n, t)
    //                 }
    //             }, this.handleAutoResolvePromise = function() {
    //                 return new Promise((function(e) {
    //                     e()
    //                 }))
    //             }, this.throwNotLoaded = function() {
    //                 console.debug("PokiSDK is not loaded yet. Not all methods are available.")
    //             }
    //         }
    //         return e.prototype.enqueue = function(e, t, o, i) {
    //             var r = {
    //                 fn: e,
    //                 options: t,
    //                 resolveFn: o,
    //                 rejectFn: i
    //             };
    //             n ? i && i() : this.queue.push(r)
    //         }, e.prototype.dequeue = function() {
    //             for (var e = function() {
    //                 var e = n.queue.shift(),
    //                     t = e,
    //                     o = t.fn,
    //                     i = t.options;
    //                 "function" == typeof window.PokiSDK[o] ? (null == e ? void 0 : e.resolveFn) || (null == e ? void 0 : e.rejectFn) ? window.PokiSDK[o](i).then((function() {
    //                     for (var n = [], t = 0; t < arguments.length; t++) n[t] = arguments[t];
    //                     "function" == typeof e.resolveFn && e.resolveFn.apply(e, n)
    //                 })).catch((function() {
    //                     for (var n = [], t = 0; t < arguments.length; t++) n[t] = arguments[t];
    //                     "function" == typeof e.rejectFn && e.rejectFn.apply(e, n)
    //                 })) : void 0 !== (null == e ? void 0 : e.fn) && window.PokiSDK[o](i) : console.error("Cannot execute " + e.fn)
    //             }, n = this; this.queue.length > 0;) e()
    //         }, e
    //     }());
    window.PokiSDK = {
        init: function (){
            console.log("init success")
            return new Promise((function(e, n) {
                return e()
            }))
        },
        initWithVideoHB: function (){
            console.log("initWithVideoHB")
        },
        customEvent: function (){
            console.log("customEvent")
        },
        commercialBreak: function (){
            console.log("commercialBreak")
            return new Promise((function(e) {
                return e()
            }))
        },
        rewardedBreak: function (){
            console.log("rewardedBreak")

            return new Promise((function(resolve, reject) {
                window.gamebridge.showReward(function (){
                    // e(1)
                }, function (){
                    // e(0)
                }, function (placementInfo){
                    if ("viewed"==placementInfo.breakStatus){
                        resolve(1)
                    }else {
                        resolve(1)
                    }

                })
            }))
        },
        displayAd:function (){
            console.log("displayAd")
            window.gamebridge.showPause()
        },
        destroyAd: function (){
            console.log("displayAd")
            window.gamebridge.showPause()
        },
        getLeaderboard: function (){
            console.log("displayAd")
            window.gamebridge.showPause()
        },
        getSharableURL: function() {
            return new Promise((function(e, n) {
                return n()
            }))
        },
        getURLParam: function(n) {
            return e("gd" + n) || e(n) || ""
        },
        gameLoadingStart:function (){
            console.log("gameLoadingStart")
            window.gamebridge.showPreroll(placementInfo => {
                console.log('preroll');
            })
        },
        gameLoadingFinished:function (){
            console.log("gameLoadingFinished")
        },
        gameInteractive:function (){
            console.log("gameInteractive")
            window.gamebridge.showPause()
        },
        roundStart:function (){
            console.log("roundStart")
            window.gamebridge.showBrowse()
        },
        roundEnd:function (){
            console.log("roundEnd")
            window.gamebridge.showBrowse()
        },
        muteAd:function (){
            console.log("muteAd")
            window.gamebridge.showBrowse()
        },
        setDebug:function (){
            console.log("setDebug")
        },
        gameplayStart:function (){
            console.log("gameplayStart")
            window.gamebridge.showStart()
        },
        gameplayStop:function (){
            console.log("gameplayStop")
            window.gamebridge.showPause()
        },
        gameLoadingProgress:function (){
            console.log("gameLoadingProgress")
        },
        happyTime:function (){
            console.log("happyTime")
            window.gamebridge.showNext()
        },
        setPlayerAge:function (){
            console.log("setPlayerAge")
        },
        togglePlayerAdvertisingConsent:function (){
            console.log("togglePlayerAdvertisingConsent")
        },
        toggleNonPersonalized:function (){
            console.log("toggleNonPersonalized")
        },
        setConsentString:function (){
            console.log("setConsentString")
        },
        logError:function (){
            console.log("logError")
        },
        sendHighscore:function (){
            console.log("sendHighscore")
        },
        setDebugTouchOverlayController:function (){
            console.log("setDebugTouchOverlayControllers")
        }
    };
})();
