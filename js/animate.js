 /*!
    * ANIMATE
 */
(function () {

    var Util,
        WeakMapPolyfill,
        MutationObserverPolyfill,
        getStyle,
        cssRegex,
        bind = function (fn, context) {
            return function () {
                return fn.apply(context, arguments);
            };
        },
        indexOf = [].indexOf || function (item) {
            for (var i = 0, l = this.length; i < l; i++) {
                if (i in this && this[i] === item) return i;
            }
            return -1;
        };

    /* ---------------- UTIL CLASS ---------------- */

    Util = function () { };

    Util.prototype.extend = function (target, source) {
        var key;
        for (key in source) {
            if (target[key] == null) {
                target[key] = source[key];
            }
        }
        return target;
    };

    Util.prototype.isMobile = function (agent) {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(agent);
    };

    Util.prototype.createEvent = function (name, bubble, cancel, detail) {

        if (bubble == null) bubble = false;
        if (cancel == null) cancel = false;
        if (detail == null) detail = null;

        var event;

        if (document.createEvent) {
            event = document.createEvent("CustomEvent");
            event.initCustomEvent(name, bubble, cancel, detail);
        }
        else if (document.createEventObject) {
            event = document.createEventObject();
            event.eventType = name;
        }
        else {
            event.eventName = name;
        }

        return event;
    };

    Util.prototype.emitEvent = function (element, event) {
        if (element.dispatchEvent) {
            return element.dispatchEvent(event);
        }
    };

    Util.prototype.addEvent = function (element, type, handler) {

        if (element.addEventListener) {
            element.addEventListener(type, handler, false);
        }
        else if (element.attachEvent) {
            element.attachEvent("on" + type, handler);
        }
        else {
            element[type] = handler;
        }
    };

    Util.prototype.removeEvent = function (element, type, handler) {

        if (element.removeEventListener) {
            element.removeEventListener(type, handler, false);
        }
        else if (element.detachEvent) {
            element.detachEvent("on" + type, handler);
        }
        else {
            delete element[type];
        }
    };

    Util.prototype.innerHeight = function () {
        return "innerHeight" in window
            ? window.innerHeight
            : document.documentElement.clientHeight;
    };

    /* ---------------- WEAKMAP POLYFILL ---------------- */

    WeakMapPolyfill =
        this.WeakMap ||
        this.MozWeakMap ||
        function () {

            function WeakMapPolyfill() {
                this.keys = [];
                this.values = [];
            }

            WeakMapPolyfill.prototype.get = function (key) {
                var i;
                for (i = 0; i < this.keys.length; i++) {
                    if (this.keys[i] === key) {
                        return this.values[i];
                    }
                }
            };

            WeakMapPolyfill.prototype.set = function (key, value) {

                var i;

                for (i = 0; i < this.keys.length; i++) {
                    if (this.keys[i] === key) {
                        this.values[i] = value;
                        return;
                    }
                }

                this.keys.push(key);
                this.values.push(value);
            };

            return WeakMapPolyfill;

        };

    /* ---------------- MUTATION OBSERVER POLYFILL ---------------- */

    MutationObserverPolyfill =
        this.MutationObserver ||
        this.WebkitMutationObserver ||
        this.MozMutationObserver ||
        function () {

            function MutationObserverPolyfill() {

                if (console) {
                    console.warn("MutationObserver is not supported by your browser.");
                    console.warn("WOW.js cannot detect DOM mutations.");
                }

            }

            MutationObserverPolyfill.notSupported = true;

            MutationObserverPolyfill.prototype.observe = function () { };

            return MutationObserverPolyfill;

        };

    /* ---------------- STYLE FALLBACK ---------------- */

    getStyle =
        this.getComputedStyle ||
        function (element) {

            this.getPropertyValue = function (prop) {
                var value;

                if (prop === "float") prop = "styleFloat";

                value = element.currentStyle
                    ? element.currentStyle[prop]
                    : undefined;

                return value;
            };

            return this;
        };

    cssRegex = /(\-([a-z]){1})/g;

    /* ---------------- WOW CLASS ---------------- */

    this.WOW = function () {

        function WOW(options) {

            if (options == null) options = {};

            this.scrollCallback = bind(this.scrollCallback, this);
            this.scrollHandler = bind(this.scrollHandler, this);
            this.resetAnimation = bind(this.resetAnimation, this);
            this.start = bind(this.start, this);

            this.scrolled = true;

            this.config = this.util().extend(options, this.defaults);

            if (options.scrollContainer) {
                this.config.scrollContainer =
                    document.querySelector(options.scrollContainer);
            }

            this.animationNameCache = new WeakMapPolyfill();

            this.wowEvent = this.util().createEvent(this.config.boxClass);
        }

        WOW.prototype.defaults = {
            boxClass: "wow"}

var wow = new WOW(
  {
    boxClass:     'wow',      // animated element css class (default is wow)
    animateClass: 'animated', // animation css class (default is animated)
    offset:       0,          // distance to the element when triggering the animation (default is 0)
    mobile:       false,       // trigger animations on mobile devices (default is true)
    live:         true,       // act on asynchronously loaded content (default is true)
    callback:     function(box) {
      // the callback is fired every time an animation is started
      // the argument that is passed in is the DOM node being animated
    },
    scrollContainer: null // optional scroll container selector, otherwise use window
  }
);
wow.init();
