// ==UserScript==
// @name            Validate Page Project
// @description     Verifies the Confluence page
// @description:de  Überprüft die Confluence Seite
// @tag             Atlassian
// @tag             Confluence
// @tag             Datacenter
// @tag             Page
// @tag             Smartics
// @author          smartics.eu, ollily
// @license         Smartics License
// @license         https://www.smartics.eu/license
// @homepageURL     https://www.smartics.eu
// @supportURL      https://github.com/ollily/gm-scripting/issues
// @updateURL       https://cdn.jsdelivr.net/gh/ollily/gm-scripting/hide_projectdoc_tools/hide_projectdoc_tools.user.js
// @downloadURL     https://cdn.jsdelivr.net/gh/ollily/gm-scripting/hide_projectdoc_tools/hide_projectdoc_tools.user.js
// @source          https://github.com/ollily/gm-scripting/hide_projectdoc_tools/hide_projectdoc_tools.user.js
// @icon            https://www.smartics.eu/img/favicon.ico
// @namespace       https://www.smartics.eu/
// @run-at          document-idle
// @version         0.01.000
// @require         https://cdn.jsdelivr.net/gh/ollily/gm-common/gm_tools/jquery/jquery-3.x-git.slim.min.js
// ==/UserScript==
//
(function() {
    AJS.toInit(function() {
        const logToConsole = true;

        if (logToConsole) {
            AJS.log("[validate-page-projectdoc] Start validating page in a projectdoc environment ...");
        }

        const baseUrl = AJS.Meta.get('base-url');
        const delimIndex = baseUrl.lastIndexOf("/");
        const protocolIndex = baseUrl.indexOf(":") + 2;
        const serverUrl = delimIndex > protocolIndex ? baseUrl.substring(0, delimIndex) : baseUrl;
        if (logToConsole)
            AJS.log("[validate-page-projectdoc] Calculated Server URL: " + serverUrl);

        //const i18n = PDBMLS.fetchI18n(baseUrl, ["spaceKey"]);
        const oSpace = AJS.$("#confluence-space-key");
        if (oSpace) {
            if (logToConsole)
                AJS.log("[validate-page-projectdoc] SPACE_KEY found: " + oSpace.attr("content"));
        }

        const SPACE_KEY_NAME = 'NMVS'; //i18n["spaceKey"];
        if (logToConsole)
            AJS.log("[validate-page-projectdoc] SPACE_KEY_NAME initialized: " + SPACE_KEY_NAME);

        const spaceKeyPattern = /\/display\/([^\/]+)\//i;
        const pageIdPattern = /pageId=(\d+)/;

        const invalidCss = {
            "background-color": "lightpink",
            "border": "1px darkred dashed",
            "border-radius": "5px",
            "color": "black",
            "font-weight": "bold",
            "padding": "1px 2px",
        };
        const reportCors = true;
        const corsCss = {
            "background-color": "#ffa50080",
            "border": "2px orange dashed",
            "border-radius": "5px",
            "color": "black",
            "font-weight": "bold",
            "padding": "1px 2px",
        };

        if (logToConsole)
            AJS.log("[validate-page-projectdoc] Step 9");
        const spacePropertiesCache = {
            delegateSpaceClosure: [],
            searchSpaceClosure: [],
            allowedAccess: [],
            everythingAllowed: false,

            init: function(spaceKey) {
                if (logToConsole)
                    AJS.log("[validate-page-projectdoc] Step 9.1");
                const self = this;
                const serviceUrl = baseUrl + "/rest/projectdoc/1/space/" + spaceKey + "?property-filter=" + encodeURIComponent("projectdoc.delegate-space-closure|projectdoc.search-space-closure|projectdoc.reference-space-closure|search-space|reference-space");
                if (logToConsole)
                    AJS.log("[validate-page-projectdoc] Step 9");
                AJS.$.ajax({
                    async: false,
                    url: serviceUrl,
                    dataType: 'json'
                }).success(function(data) {
                    if (logToConsole)
                        AJS.log("[validate-page-projectdoc] Step 9.1.1");
                    AJS.$.each(data.property, function(_index, property) {
                        if (property.value) {
                            if (logToConsole)
                                AJS.log("[validate-page-projectdoc] Processing property '" + property.name + "' with value '" + property.value + "' ...");
                            if ("projectdoc.delegate-space-closure" === property.name) {
                                self.delegateSpaceClosure = property.value.split(/,\s?/);
                            } else if ("projectdoc.search-space-closure" === property.name) {
                                self.searchSpaceClosure = property.value.split(/,\s?/);
                            } else if ("projectdoc.reference-space-closure" === property.name) {
                                self.allowedAccess = property.value.split(/,\s?/);
                            } else if ("search-space" === property.name || "reference-space" === property.name) {
                                if (!self.everythingAllowed) {
                                    self.everythingAllowed = true;
                                }
                            }
                        }
                    });
                    if (logToConsole)
                        AJS.log("[validate-page-projectdoc] Step 9.1.2");
                    if (logToConsole)
                        AJS.log("[validate-page-projectdoc] Configuration: " + JSON.stringify(self));
                }).error(function(jqXHR, textStatus) {
                    if (logToConsole)
                        AJS.log("[validate-page-projectdoc] Step 9.1.3");
                    const httpStatus = jqXHR.status;
                    AJS.log(AJS.format("[validate-page-projectdoc] ERROR: Cannot fetch space closure: {0} ({1}:{2}), therefore allowing everything.", serviceUrl, textStatus, httpStatus));
                    self.everythingAllowed = true;
                    if (logToConsole)
                        AJS.log("[validate-page-projectdoc] Step 9.1.4");
                });
                if (logToConsole)
                    AJS.log("[validate-page-projectdoc] Step 9.1.5");
                if (logToConsole)
                    AJS.log("[validate-page-projectdoc] Initialized\n---> delegateSpaceClosure=" + self.delegateSpaceClosure + "\n---> searchSpaceClosure=" + self.searchSpaceClosure + "\n---> allowedAccess=" + self.allowedAccess);
            },

            isSpaceAllowed(spaceKey) {
                if (logToConsole)
                    AJS.log("[validate-page-projectdoc] Step 9.3");
                if (logToConsole)
                    AJS.log("[validate-page-projectdoc] Checking if space " + spaceKey + " is allowed ...");
                if (spaceKey) {
                    if (logToConsole)
                        AJS.log("[validate-page-projectdoc] Step 9.3.1");
                    return this.everythingAllowed ||
                        this.delegateSpaceClosure.includes(spaceKey) ||
                        this.searchSpaceClosure.includes(spaceKey) ||
                        this.allowedAccess.includes(spaceKey);
                }
                if (logToConsole)
                    AJS.log("[validate-page-projectdoc] Step 9.3.2");
                return false;
            },

            isAllowed: function(url) {
                if (logToConsole)
                    AJS.log("[validate-page-projectdoc] Step 9.4");

                const self = this;
                if (self.everythingAllowed) {
                    return true;
                }
                const result = url.match(spaceKeyPattern);
                let spaceKey;
                if (!(url.startsWith("/") || url.startsWith(baseUrl))) {
                    return true;
                }
                if (logToConsole)
                    AJS.log("[validate-page-projectdoc] Step 9.4.1");
                if (result && result.length === 2) {
                    if (logToConsole)
                        AJS.log("[validate-page-projectdoc] Step 9.4.2");
                    spaceKey = result[1];
                } else {
                    if (logToConsole)
                        AJS.log("[validate-page-projectdoc] Step 9.4.3");
                    const result = url.match(pageIdPattern);
                    if (result && result.length === 2) {
                        if (logToConsole)
                            AJS.log("[validate-page-projectdoc] Step 9.4.4");
                        const pageId = result[1];
                        const serviceUrl = baseUrl + "/rest/projectdoc/1/document/" + pageId + "?expand=property&resource-mode=value&property-filter=" + encodeURIComponent(SPACE_KEY_NAME);
                        // if (logToConsole) AJS.log("[validate-page-projectdoc] Call: " + serviceUrl);
                        AJS.$.ajax({
                            async: false,
                            url: serviceUrl,
                            dataType: 'json'
                        }).success(function(data) {
                            if (logToConsole)
                                AJS.log("[validate-page-projectdoc] Step 9.4.5");
                            AJS.$.each(data.property, function(_index, property) {
                                if (property && SPACE_KEY_NAME === property.name) {
                                    spaceKey = property.value;
                                }
                            });
                        }).error(function(jqXHR, textStatus) {
                            if (logToConsole)
                                AJS.log("[validate-page-projectdoc] Step 9.4.6");
                            const httpStatus = jqXHR.status;
                            AJS.log(AJS.format("[validate-page-projectdoc] ERROR: Cannot fetch space key: {0} ({1}:{2})", serviceUrl, textStatus, httpStatus));
                        });
                    } else {
                        if (logToConsole)
                            AJS.log("[validate-page-projectdoc] Step 9.4.7");
                        // Links to Confluence pages outside spaces are allowed.
                        return true;
                    }
                }
                if (logToConsole)
                    AJS.log("[validate-page-projectdoc] Step 9.4.8");
                // AJS.log(AJS.format("[validate-page-projectdoc] Extracted space key: {0}", spaceKey));
                return self.isSpaceAllowed(spaceKey);
            }
        };

        if (logToConsole)
            AJS.log("[validate-page-projectdoc] Start validating page ...");

        const $content = AJS.$("#content");
        if (!$content.length || !$content.hasClass("page view")) {
            if (logToConsole)
                AJS.log(AJS.format("[validate-page-projectdoc] Not visiting a page. Quitting. {0} {1}", $content.length, $content.hasClass("page view")));
            return;
        }

        if (logToConsole)
            AJS.log("[validate-page-projectdoc] Step 10");

        const checkUrl = function(counter, linkTracker, url, $linkElement, label) {
            if (logToConsole)
                AJS.log("[validate-page-projectdoc] Step 10.0");
            if (logToConsole)
                AJS.log("[validate-page-projectdoc] Starting call to check " + url + " ...");
            AJS.$.ajax({
                beforeSend: function(jqXHR, settings) {
                    settings.url = url;
                },
                type: "HEAD",
                async: true,
                redirect: 'follow',
                url: url,
            }).success(function() {
                if (logToConsole)
                    AJS.log("[validate-page-projectdoc] Step 10.1");
                linkTracker.linksChecked++;

                if (!spacePropertiesCache.isAllowed(url)) {
                    if (logToConsole)
                        AJS.log("[validate-page-projectdoc] Step 10.2");
                    const ref = markElement(counter, $linkElement, invalidCss);
                    const invalidUrl = {
                        url: url,
                        label: label,
                        status: 400,
                        ref: ref
                    };
                    linkTracker.invalidUrls.push(invalidUrl);
                    //renderReport('Interims Page Validation Report');
                } else {
                    if (logToConsole)
                        AJS.log("[validate-page-projectdoc] Step 10.3");
                    if (logToConsole)
                        AJS.log(AJS.format("[validate-page-projectdoc] Valid URL: {0}", url));
                    const validUrl = {
                        url: url,
                        label: label,
                        status: 200,
                        ref: url
                    };
                    linkTracker.validUrls.push(validUrl);
                }
            }).error(function(jqXHR, textStatus) {
                if (logToConsole)
                    AJS.log("[validate-page-projectdoc] Step 10.4");
                const httpStatus = jqXHR.status;
                if (logToConsole)
                    AJS.log(AJS.format("[validate-page-projectdoc] Invalid URL: {0} ({1}:{2})", url, textStatus, httpStatus));

                if (httpStatus === 0) {
                    if (logToConsole)
                        AJS.log("[validate-page-projectdoc] CORS issue detected!");
                }
                if (httpStatus !== 0 || reportCors) {
                    const ref = markElement(counter, $linkElement, httpStatus === 0 ? corsCss : invalidCss);
                    const invalidUrl = {
                        url: url,
                        label: label,
                        status: httpStatus,
                        ref: ref
                    };
                    linkTracker.invalidUrls.push(invalidUrl);
                    //renderReport('Interims Page Validation Report');
                }
                if (logToConsole)
                    AJS.log("[validate-page-projectdoc] Step 10.5");
                linkTracker.linksChecked++;
            });
            if (logToConsole)
                AJS.log("[validate-page-projectdoc] Step 10.6");
        };

        if (logToConsole)
            AJS.log("[validate-page-projectdoc] Step 11");

        const findMessageContainer = function() {
            if (logToConsole)
                AJS.log("[validate-page-projectdoc] Step 11.0");
            let $messageContainer = AJS.$("#messageContainer");
            if (logToConsole)
                AJS.log("[validate-page-projectdoc] Step 11.0.0");
            if ($messageContainer.length) {
                if (logToConsole)
                    AJS.log("[validate-page-projectdoc] Step 11.1");
                const $li = AJS.$("<li></li>");
                $messageContainer.append($li);
                if (logToConsole)
                    AJS.log("[validate-page-projectdoc] Step 11.1.1");
                return $li;
            }

            $messageContainer = AJS.$("#action-messages");
            if ($messageContainer.length) {
                if (logToConsole)
                    AJS.log("[validate-page-projectdoc] Step 11.2");
                return $messageContainer;
            }

            $messageContainer = AJS.$("#full-height-container");
            if (logToConsole)
                AJS.log("[validate-page-projectdoc] Step 11.3");

            return $messageContainer;
        };

        if (logToConsole)
            AJS.log("[validate-page-projectdoc] Step 12");

        const markElement = function(counter, $element, css) {
            $element.css(css);

            let ref = $element.attr("id");
            if (!ref) {
                ref = "validate-page-" + counter;
                $element.attr("id", ref);
            }
            return ref;
        };

        if (logToConsole)
            AJS.log("[validate-page-projectdoc] Step 13");

        const anchorsInContent = AJS.$("#main-content").find("a");
        const linkTracker = {
            linksProcessed: 0,
            processedUrls: [],
            validUrls: [],
            invalidUrls: [],
            linksChecked: 0
        }
        if (logToConsole)
            AJS.log("[validate-page-projectdoc] Step 13.1");

        spacePropertiesCache.init(AJS.Meta.get('space-key'));

        if (logToConsole)
            AJS.log("[validate-page-projectdoc] Step 13.2");

        AJS.$.each(anchorsInContent, function() {
            linkTracker.linksProcessed++;
            const $currentAnchor = AJS.$(this);
            if (!$currentAnchor.length)
                AJS.log("[validate-page-projectdoc] Cannot access current anchor!!!!!!!!");
            const url = AJS.$.trim($currentAnchor.attr("href"));
            const label = $currentAnchor.text();
            if (label == "") {
                label = url;
            }
            if (url != "") {
                const processedUrl = {
                    url: url,
                    label: label,
                    status: 0,
                    ref: url
                };
                linkTracker.processedUrls.push(processedUrl);
            }

            if ($currentAnchor.hasClass("createlink")) {
                const invalidUrl = {
                    url: url,
                    label: label,
                    status: "create link"
                };
                linkTracker.invalidUrls.push(invalidUrl);
                linkTracker.linksChecked++;
            } else {
                if (url) {
                    if (logToConsole)
                        AJS.log("[validate-page-projectdoc] Checking " + url + " ...");

                    if (url.startsWith("#")) {
                        if (url.length > 1) {
                            const $element = AJS.$(url);
                            if (!$element.length) {
                                const invalidUrl = {
                                    url: url,
                                    label: label,
                                    status: "invalid-in-page-reference"
                                };
                                linkTracker.invalidUrls.push(invalidUrl);
                                markElement(linkCounter, $currentAnchor);
                            }
                        }
                        linkTracker.linksChecked++;
                    } else if (url.startsWith("mailto:")) {
                        linkTracker.linksChecked++;
                    } else {
                        let requestUrl;
                        if (url.startsWith("/")) {
                            requestUrl = serverUrl + url;
                            checkUrl(linkTracker.linksProcessed, linkTracker, requestUrl, $currentAnchor, label);
                        } else {
                            requestUrl = url;
                            checkUrl(linkTracker.linksProcessed, linkTracker, requestUrl, $currentAnchor, label);
                            // if (logToConsole) AJS.log("[validate-page-projectdoc] Skip accessing remote URLs (CORS) ...");
                        }
                    }
                } else {
                    linkTracker.linksChecked++;
                }
            }
        });

        if (logToConsole)
            AJS.log("[validate-page-projectdoc] Step 14");

        const renderReport = function(title) {
            if (logToConsole)
                AJS.log("[validate-page-projectdoc] Step 14.1");
            if (linkTracker.invalidUrls.length > 0) {
                if (logToConsole)
                    AJS.log("[validate-page-projectdoc] Step 14.2");
                if (logToConsole)
                    AJS.log(AJS.format("[validate-page-projectdoc] Page found {0} issues according to configured checks!"), linkTracker.invalidUrls.length);
                const $messageContainer = findMessageContainer();
                if ($messageContainer.length) {
                    if (logToConsole)
                        AJS.log("[validate-page-projectdoc] Step 14.3");

                    const $message = AJS.$('<div id="userscript-invalid-report" class="aui-message aui-message-error" style="z-index:99999">\n' +
                        '<h4 class="title">' + title + '</h4>' +
                        '<p>The page contains ' + linkTracker.invalidUrls.length + ' URLs with issues.</p>' +
                        '<h5>Invalid URLs</h5>' +
                        '<ol id="invalid-urls"></ol>\n</div>');
                    const $ol = AJS.$($message).find("#invalid-urls");
                    if ($ol.length) {
                        if (logToConsole)
                            AJS.log("[validate-page-projectdoc] Step 14.4");

                        AJS.$.each(linkTracker.invalidUrls, function(index, invalidUrl) {
                            if (logToConsole)
                                AJS.log(AJS.format("[validate-page-projectdoc] Processing invalid URL: {0} {1} ", index, JSON.stringify(invalidUrl)));
                            const $li = AJS.$('<li></li>');
                            const $reportLine = AJS.$("<div>" + invalidUrl.url + " (<a href='#" + invalidUrl.ref + "'>" + invalidUrl.label + "</a>): " + invalidUrl.status + "</div>");
                            $li.append($reportLine);
                            $ol.append($li);
                        });
                        const $oldMessage = $messageContainer.find("#userscript-invalid-report");
                        if ($oldMessage) {
                            $oldMessage.remove();
                        }
                        $messageContainer.append($message);
                    } else {
                        if (logToConsole)
                            AJS.log("[validate-page-projectdoc] Step 14.5");

                        AJS.log("[validate-page-projectdoc] Failed to locate own list by ID #invalid-urls! Skipping report ...");
                    }
                } else {
                    if (logToConsole)
                        AJS.log("[validate-page-projectdoc] Step 14.6");
                    AJS.log("[validate-page-projectdoc] Failed to locate message container on page with ID #messageContainer! Skipping report ...");
                }
            } else {}
            if (logToConsole)
                AJS.log("[validate-page-projectdoc] Step 14.7");
            const $messageContainer = findMessageContainer();
            if ($messageContainer.length) {
                if (logToConsole)
                    AJS.log("[validate-page-projectdoc] Step 14.8");

                const $message = AJS.$('<div id="userscript-valid-report" class="aui-message aui-message-info" style="z-index:99999">\n' +
                    '<h4 class="title">' + title + '</h4>' +
                    '<p>The page contains ' + linkTracker.linksProcessed + ' URLs with ' + linkTracker.validUrls.length + ' valid URLs.</p>\n' +
                    '<h5>Valid URLs</h5>' +
                    '<ol id="valid-urls"></ol>\n</div>');
                if (logToConsole)
                    AJS.log("[validate-page-projectdoc] Step 14.8.1");
                const $vl = AJS.$($message).find("#valid-urls");
                if (logToConsole)
                    AJS.log("[validate-page-projectdoc] Step 14.8.2");
                if ($vl.length) {
                    if (logToConsole)
                        AJS.log("[validate-page-projectdoc] Step 14.9");
                    AJS.$.each(linkTracker.validUrls, function(index, validUrl) {
                        if (logToConsole)
                            AJS.log(AJS.format("[validate-page-projectdoc] Processing valid URL: {0} {1} ", index, JSON.stringify(validUrl)));
                        const $li = AJS.$('<li></li>');
                        //const $reportLine = AJS.$("<div><a href='" + validUrl + "'>" + validUrl + "</a></div>");
                        const $reportLine = AJS.$("<div>" + validUrl.url + " (<a href='" + validUrl.ref + "'>" + validUrl.label + "</a>): " + validUrl.status + "</div>");
                        $li.append($reportLine);
                        $vl.append($li);
                    });
                }
                if (logToConsole)
                    AJS.log("[validate-page-projectdoc] Step 14.10");

                const $oldMessage = $messageContainer.find("#userscript-valid-report");
                if ($oldMessage) {
                    $oldMessage.remove();
                }
                $messageContainer.append($message);
                //if (logToConsole) AJS.log(AJS.format("[validate-page-projectdoc] message-valid: {0}", $message));
            }
            if (logToConsole)
                AJS.log("[validate-page-projectdoc] Step 14.11");
            if (logToConsole)
                AJS.log("[validate-page-projectdoc] Page valid according to configured checks!");
            //            }
        };

        if (logToConsole)
            AJS.log("[validate-page-projectdoc] Step 15");

        let intervalsCount = 0;
        let intervalId = setInterval(
            function() {
                if (logToConsole)
                    AJS.log("[validate-page-projectdoc] Step 15.1");
                intervalsCount++;
                if (logToConsole)
                    AJS.log("[validate-page-projectdoc] " + intervalsCount + ". interval: Status of checks: checked:" + linkTracker.linksChecked + " vs. processed:" + linkTracker.linksProcessed);
                if (linkTracker.linksChecked >= linkTracker.linksProcessed || intervalsCount > 30) {
                    if (logToConsole)
                        AJS.log("[validate-page-projectdoc] Step 15.2");
                    if (logToConsole)
                        AJS.log("[validate-page-projectdoc] Finished with checks, rendering report ...");
                    if (linkTracker.linksChecked < linkTracker.linksProcessed) {
                        if (logToConsole)
                            AJS.log("[validate-page-projectdoc] Step 15.2");
                        let consoleReport = "List of processed links (checked:" + linkTracker.linksChecked + " vs. processed:" + linkTracker.linksProcessed + ")\n";
                        AJS.$.each(linkTracker.processedUrls, function(index, processedUrl) {
                            consoleReport += "  " + index + ". " + processedUrl + "\n";
                        });
                        AJS.log(consoleReport);
                    }
                    if (logToConsole)
                        AJS.log("[validate-page-projectdoc] Step 15.3");
                    renderReport('Final Page Validation Report');
                    clearInterval(intervalId);
                    if (logToConsole)
                        AJS.log("[validate-page-projectdoc] Report rendered.");
                    if (logToConsole)
                        AJS.log("[validate-page-projectdoc] Step 15.4");
                }
                if (logToConsole)
                    AJS.log("[validate-page-projectdoc] Step 15.4");
            }, 1500);

        if (logToConsole)
            AJS.log("[validate-page-projectdoc] Step 16");

    });
})();