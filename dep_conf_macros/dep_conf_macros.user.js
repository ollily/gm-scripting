// ==UserScript==
// @name            Deprecated Confluence Macros-DEV
// @name:de         Veraltete Confluence Makros-DEV
// @description     Marks all confluence macros, which will not be available on the cloud
// @description:de  Markiert alle Confluence Makros, welche in der Cloud nicht mehr zur Verfügung stehen
// @tag             Atlassian
// @tag             Confluence
// @tag             Macros
// @tag             Datacenter
// @tag             Cloud
// @author          ollily
// @license         Apache License, Version 2.0
// @license         https://www.apache.org/licenses/LICENSE-2.0.txt
// @homepageURL     https://ollily.github.io/gm-scripting/
// @supportURL      https://github.com/ollily/gm-scripting/issues
// @updateURL       https://cdn.jsdelivr.net/gh/ollily/gm-scripting/dep_conf_macros/dep_conf_macros.user.js
// @downloadURL     https://cdn.jsdelivr.net/gh/ollily/gm-scripting/dep_conf_macros/dep_conf_macros.user.js
// @source          https://github.com/ollily/gm-scripting/dep_conf_macros/dep_conf_macros.user.js
// @icon            https://cdn.jsdelivr.net/gh/ollily/gm-scripting/dep_conf_macros/resource/logo.png
// @namespace       http://coding.glowa-net.com
// @run-at          document-idle
// @version         9.99.999
// @require         https://releases.jquery.com/git/jquery-3.x-git.slim.min.js
// @include         /^https://.*\..*/spaces/.+$/
// @include         /^https://.*\..*/pages/resumedraft\.action.+$/
// @include         /^https://.*\..*/pages/editpage\.action.+$/
// @include         /^https://.*\..*/pages/createpage\.action.+$/
// ==/UserScript==

/*
 History
 0.01.001: Initial Version
 0.02.001: Optimizing code
 0.02.002: Macrolist updated (24.11.26)
 0.03.001: Analyze editable content
 0.05.001: Rewrite macro tagging
 0.06.001: Rewrite macro tagging in edit mode
 */

(function () {
    'use strict';
    const appTitle = 'DCM';
    const appVersion = '9.99.999';
    // Allowed edit mode
    const arrEditModeAllowed = [
        '^http.*?:\/\/.+\..+\/pages\/.+?\.action\?.+$'
    ];

    // Colors
    const colUnsupp = "#C903B1"; // "#e90f40";
    const colMaybe = "#FF681D"; // "#7bcef6";
    const colTransition = "#3AD204"; // "#b0c800";
    const colBorderPrimary = "#0068a9";
    const colBackgroundPrimary = "#F8F8F8"; // "hsl(203,100%,96%)";
    const colTextNormal = "#000000";
    const colTextInvert = "#F5F5F5";
    const colButtonPrimary = "#657200";
    const valPadding = "2px";
    const valPaddingStrong = "5px";
    const valMargin = "2px";
    const valMarginStrong = "5px";
    const valBorder = "2px";
    const valBorderStrong = "5px";
    // Confluence macros
    const macrUnsupp = [
        "attachment-table",
        "csv",
        "gallery",
        "unmigrated-wiki-markup",
        "search",
        "spaces",
        "loremipsum",
        "projectdoc-story-points",
        "projectdoc-story-relevance",
        "projectdoc-story-status",
        "projectdoc-actor-type",
        "projectdoc-communication-type",
        "projectdoc-feature-importance",
        "projectdoc-issue-severity",
        "projectdoc-issue-status",
        "projectdoc-project-constraint-type",
        "projectdoc-project-vision-type",
        "projectdoc-quality-scenario-type",
        "projectdoc-technical-debt-quality",
        "projectdoc-use-case-level",
        "projectdoc-user-character-type",
        "projectdoc-user-type",
        "vbcp-enterprise-process-net-macro",
        "workflow-reporter",
        "html",
        "html-include",
        "rss",
        "rss-include",
        "um-rule-blue",
        "um-iframe",
        "um-css-style",
        "link-to",
        "child-counter",
        "incoming-links",
        "orphaned-links",
        "outgoing-links",
        "undefined-links",
        "link-window",
        "projectdoc-stakeholder-rating-macro",
        "projectdoc-hide",
        "projectdoc-display-all-properties-macro",
        "projectdoc-display-all-space-properties-macro",
        "projectdoc-display-space-attribute-macro",
        "projectdoc-index-entries-table-macro",
        "projectdoc-tag-list-macro",
        "projectdoc-action-button-macro",
        "projectdoc-attachment-link-macro",
        "projectdoc-box-deprecated",
        "projectdoc-box-fault",
        "projectdoc-box-feedback",
        "projectdoc-box-generic",
        "projectdoc-box-pending",
        "projectdoc-box-question",
        "projectdoc-box-references",
        "projectdoc-box-version",
        "projectdoc-changelog-macro",
        "projectdoc-complexity",
        "projectdoc-count-macro",
        "projectdoc-even-rating-macro",
        "projectdoc-hml-rating",
        "projectdoc-level-macro",
        "projectdoc-priority",
        "projectdoc-property-display-as-list-macro",
        "projectdoc-random-static-transclusion-macro",
        "projectdoc-table-set-macro",
        "projectdoc-transclusion-property-display-as-link-macro",
        "projectdoc-transclusion-text-macro",
        "excerpt-includeplus",
        "ai-table",
        "spreadsheet-body-table",
        "spreadsheet-include",
        "spreadsheet-table",
    ];
    const macrMaybe = [
        "portfolio-for-jira-plan",
        "jql-table",
        "json-table",
        "table-plus",
        "gadget",
        "viewdoc",
        "viewppt",
        "vbcp-macro-enterprise",
        "add-page",
        "add-page-form",
        "link-page",
        "projectdoc-hide-from-anonymous-user-macro",
        "projectdoc-definition-list-macro",
        "projectdoc-aside-panel-macro",
        "projectdoc-box-example",
        "projectdoc-box-info",
        "projectdoc-box-tip",
        "projectdoc-box-warning",
        "projectdoc-code-block-placeholder-macro",
        "projectdoc-content-marker",
        "projectdoc-create-one-document-macro",
        "projectdoc-display-template-list",
        "projectdoc-dynamic-document-link-macro",
        "projectdoc-in-document-link-macro",
        "projectdoc-layout-element-macro",
        "projectdoc-page-include-macro",
        "projectdoc-physical-children-macro",
        "projectdoc-properties-supplier-from-documents-macro",
        "projectdoc-properties-supplier-macro",
        "projectdoc-properties-supply-by-attachment-macro",
        "projectdoc-quote",
        "projectdoc-space-list-macro",
        "projectdoc-space-property-display-macro",
        "projectdoc-steps-macro",
        "projectdoc-tour-by-property-macro",
        "projectdoc-transclusion-macro",
        "projectdoc-section",
        "projectdoc-transclude-documents-macro",
        "projectdoc-transclusion-ancestor-property-macro",
        "projectdoc-transclusion-properties-display",
        "projectdoc-transclusion-property-display-as-image-macro",
        "projectdoc-transclusion-property-display-ref",
        "projectdoc-transclusion-property-display-ref-concat",
        "projectdoc-transclusion-ref-macro",
        "includeplus",
        "sv-pagetree",
        "table-chart",
        "table-filter",
        "csv-table",
        "json-from-table",
        "pivot-table",
        "table-excerpt",
        "table-excerpt-include",
        "table-joiner",
    ];
    const macrTransition = [
        "create-from-template",
        "projectdoc-hide-from-reader-macro",
        "projectdoc-table-merger-macro",
        "projectdoc-box-caution",
        "projectdoc-box-note",
        "projectdoc-display-list",
        "projectdoc-display-table",
        "projectdoc-iteration",
        "projectdoc-link-external",
        "projectdoc-link-wiki",
        "projectdoc-name-list",
        "projectdoc-primary-page-property-display-macro",
        "projectdoc-properties-marker",
        "projectdoc-quote-external",
        "projectdoc-tour-macro",
        "projectdoc-transclusion-parent-property",
        "projectdoc-transclusion-property-display",
        "scroll-exportbutton",
    ];
    // Marking macros CSS
    const cssUnsupp = "dcm-css-unsupp";
    const styleUnsupp = `border:${valBorderStrong} solid ${colUnsupp} !important;background-color: ${colUnsupp} !important;border-radius: ${valBorderStrong}; display: block !important; visibility: visible !important;`;
    const cssMaybe = "dcm-css-maybe";
    const styleMaybe = `border:${valBorderStrong} solid ${colMaybe} !important;background-color: ${colMaybe} !important;border-radius: ${valBorderStrong}; display: block !important; visibility: visible !important;`;
    const cssTransition = "dcm-css-transition";
    const styleTransition = `border:${valBorderStrong} solid ${colTransition} !important;background-color: ${colTransition} !important;border-radius: ${valBorderStrong}; display: block !important; visibility: visible !important;`;
    // HTML tags id
    const idSummaryBox = "dcm-id-summ-container";
    const idSummaryContent = "dcm-id-summ-content";
    const idSummaryTitle = "dcm-id-summ-title";
    const idButtStart = "dcm-id-summ-btn-start";
    const idButtSize = "dcm-id-summ-btn-size";
    const idButtClose = "dcm-id-summ-btn-close";
    const idStyleTagAnalysis = "dcm-id-styletag-analysis";
    const idStyleTagSummBox = "dcm-id-styletag-summbox";
    // Controlbox CSS
    const cssContainer = "dcm-css-summ-container";
    const styleContainer = `position:fixed;right:200px;bottom:35px;min-width:100px;max-width:50%;min-height:30px;max-height:95%;border:${valBorder} solid ${colBorderPrimary};border-radius:${valBorderStrong};padding:0;margin:0 ${valMarginStrong} ${valMarginStrong} 0;background-color:${colBackgroundPrimary};color:${colTextNormal};display:grid;grid-template-columns:auto;visibility:visible;z-index:65536;font-family:"Droid Sans","Lucida Sans",Arial,sans-serif;`;
    const cssTitle = "dcm-css-summ-title";
    const styleTitle = `border:0 none transparent;margin:0;padding:${valPadding} 0 0 0;font-weight:bold;color:${colTextInvert};background-color:${colBorderPrimary};display:grid;row-gap:0;grid-template-columns:auto auto auto;`;
    const cssTitleDiv = "dcm-css-summ-title div";
    const styleTitleDiv = `border:0 none transparent;margin:0;padding:0 0 0 ${valPadding};text-align:right;`;
    const cssTitleButton = "dcm-css-summ-title button";
    const styleTitleButton = `border:${valBorder} solid ${colButtonPrimary};border-radius:${valBorderStrong};color:${colButtonPrimary};margin:0 0 0 ${valMargin};padding:${valPadding} ${valPaddingStrong};font-weight:bold;cursor:pointer;`;
    const cssContent = "dcm-css-summ-content";
    const styleContent = `border:0 none transparent;margin:${valBorderStrong} 0;padding:0;display:grid;row-gap:0;grid-template-columns:auto auto;`;
    const cssContentDivTitle = "dcm-css-summ-content-title";
    const styleContentDivTitle = `border:0 none transparent;margin:0;padding:0 ${valPaddingStrong};font-size:medium;font-weight:bold;font-style:normal;`;
    const cssContentDivEntry = "dcm-css-summ-content-entry";
    const styleContentDivEntry = `border:0 none transparent;margin:0;padding:0 ${valPaddingStrong};font-size:smaller;font-weight:normal;font-style:normal;`;
    // CSS collections
    const arrStylesAnalysis = new Map([
        [
            cssUnsupp,
            styleUnsupp
        ],
        [
            cssMaybe,
            styleMaybe
        ],
        [
            cssTransition,
            styleTransition
        ],
    ]);
    const arrStylesSummaryBox = new Map([
        [
            cssContainer,
            styleContainer
        ],
        [
            cssTitle,
            styleTitle
        ],
        [
            cssTitleDiv,
            styleTitleDiv
        ],
        [
            cssTitleButton,
            styleTitleButton
        ],
        [
            cssContent,
            styleContent
        ],
        [
            cssContentDivEntry,
            styleContentDivEntry
        ],
        [
            cssContentDivTitle,
            styleContentDivTitle
        ]
    ]);
    // Application functions
    const Func = {
        getPageRoot: function (referUrl) {
            let editMode = false;
            let pageRoot;
            for (const checkUrl of arrEditModeAllowed) {
                let regexp = new RegExp(checkUrl, "g");
                if (`${referUrl}`.match(regexp)) {
                    editMode = true;
                    break;
                }
            }
            ;
            alert(editMode);
            if (editMode) {
                pageRoot = $("#wysiwygTextarea_ifr").prop("contentDocument");
            } else {
                pageRoot = $("#content");
            }
            //alert(JSON.stringify(pageRoot));
            alert(pageRoot);
            try {
                if (pageRoot instanceof HTMLDocument) {
                    let newText = pageRoot.createTextNode('XXXX');
                    let body = pageRoot.getElementById("tinymce");
                    body.appendChild(newText);
                } else {
                    pageRoot.text("XXXX");
                }
            } catch (err) {
                alert(err);
            }
            alert("end");
            exit;
            return [
                pageRoot,
                editMode
            ];
        },
        createSummBox: function () {
            let startPoint = $("head");
            App.createCss(startPoint, idStyleTagSummBox, arrStylesSummaryBox, true);
            startPoint = $("body");
            let summaryBox = Func.drawSummBox(startPoint, appTitle, appVersion);
            return summaryBox;
        },
        drawSummBox: function (parent, title, version) {
            let appTitle = `${title}-${version}`;
            let summaryBox;
            if (parent) {
                summaryBox = `<div id="${idSummaryBox}" class="${cssContainer}">`;
                summaryBox += `<div id="${idSummaryTitle}" class="${cssTitle}">`;
                summaryBox += `<div style="text-align:left">${appTitle}</div>`;
                summaryBox += `<div>`
                summaryBox += `<button id="${idButtStart}" alt="Start" title="Start Analysis">Start</button>`
                summaryBox += `<button id="${idButtSize}" alt="Expand/Shrink" title="Expand&Shrink">S</button>`;
                summaryBox += `<button id="${idButtClose}" alt="Close" title="Close">X</button>`;
                summaryBox += `</div>`;
                summaryBox += `</div>`;
                summaryBox += `<div id="${idSummaryContent}" class="${cssContent}"></div>`;
                summaryBox += `</div>`;
                parent.prepend(summaryBox);
                $(`#${idButtStart}`).on("click", function () {
                    Func.startAnalyze();
                });
                $(`#${idButtSize}`).on("click", function () {
                    App.toggleExpand($(`#${idButtSize}`), $(`#${idSummaryBox}`), $(`#${idSummaryContent}`), 'grid');
                });
                $(`#${idButtClose}`).on("click", function () {
                    Func.closeSummBox()
                });
            }
            return summaryBox;
        },
        startAnalyze: function () {
            App.log('DCM: Analyze URL: ' + document.location);
            let [
                startPoint,
                isEditMode
            ] = Func.getPageRoot(document.location);
            let startPointCss = $("head");
            if (isEditMode) {
                startPointCss = startPoint;
            }
            if (startPoint && startPointCss) {
                Func.analyze(startPoint, startPointCss, isEditMode);
            }
        },
        analyze: function (startPoint, startPointCss, isEditMode) {
            try {
                App.cursorOn();

                // remove previous analysis
                let oldContentStyle = $(`#${idStyleTagAnalysis}`);
                if (oldContentStyle) {
                    oldContentStyle.remove();
                }

                // start new analysis
                let startPointId = startPoint.id;
                let arrStylesDynamic = new Map();
                macrUnsupp.forEach((macro) => {
                    arrStylesDynamic.set(`#${startPointId} *[data-macro-name="${macro}"]`, styleUnsupp);
                });
                macrMaybe.forEach((macro) => {
                    arrStylesDynamic.set(`#${startPointId} *[data-macro-name="${macro}"]`, styleMaybe);
                });
                macrTransition.forEach((macro) => {
                    arrStylesDynamic.set(`#${startPointId} *[data-macro-name="${macro}"]`, styleTransition);
                });
                App.createCss(startPointCss, idStyleTagAnalysis, arrStylesDynamic, false);

                // remove previous analysis
                let oldContentSummBox = $(`#${idSummaryContent} div`);
                if (oldContentSummBox) {
                    oldContentSummBox.remove();
                }
                // start new analysis
                let summaryBox = $(`#${idSummaryContent}`);
                // unsupported
                let summaryHeader = `<span style="color:${colUnsupp}">Unsupported</span>`;
                Func.searchMacros(macrUnsupp, summaryBox, summaryHeader, startPoint, isEditMode);
                // currently in discussion
                summaryHeader = `<span style="color:${colMaybe}">Maybe</span>`;
                Func.searchMacros(macrMaybe, summaryBox, summaryHeader, startPoint, isEditMode);
                // transitioned
                summaryHeader = `<span style="color:${colTransition}">Transitioning</span>`;
                Func.searchMacros(macrTransition, summaryBox, summaryHeader, startPoint, isEditMode);

            } catch (err) {
                alert(err);
            } finally {
                App.cursorOff();
            }

        },
        searchMacros: function (macroList, summaryBox, summaryHeader, startPoint, isEditMode) {
            let found = false;
            summaryBox.append(`<div class="${cssContentDivTitle}">${summaryHeader}</div><div/>`);
            macroList.forEach((macro) => {
                let macroSelector = $(startPoint).find(`*[data-macro-name="${macro}"]`);
                let foundMacros = $(macroSelector);
                if (foundMacros) {
                    App.log(`DCM: ${macro}: ${foundMacros.length}`, (foundMacros.length < 1 ? 5 : 0));
                    if (foundMacros.length > 0) {
                        found = true;
                        summaryBox.append(`<div class="${cssContentDivEntry}">${macro}</div><div class="${cssContentDivEntry}">${foundMacros.length}</div>`)
                        if (!isEditMode) {
                            foundMacros.attr("title", macro);
                        }
                    }
                }
            });
            if (!found) {
                summaryBox.append(`<div class="${cssContentDivEntry}">-</div><div/>`);
            }
        },
        startAnalyzeOld: function () {
            App.log('DCM: Analyze URL: ' + document.location);
            let startPoint = Func.getPageRoot(document.location);
            if (startPoint) {
                let startPointCss = $("head");
                App.createCss(startPointCss, idStyleTagAnalysis, arrStylesAnalysis, true);
                Func.analyze(startPoint);
            }
        },
        analyzeOld: function (startPoint) {
            try {
                App.cursorOn();
                // remove previous analysis
                let oldContent = $(`#${idSummaryContent} div`);
                oldContent.remove();
                // start new analysis
                let summaryBox = $(`#${idSummaryContent}`);
                // unsupported
                let summaryHeader = `<span style="color:${colUnsupp}">Unsupported</span>`;
                Func.searchMacros(macrUnsupp, cssUnsupp, summaryBox, summaryHeader, startPoint);
                // currently in discussion
                summaryHeader = `<span style="color:${colMaybe}">Maybe</span>`;
                Func.searchMacros(macrMaybe, cssMaybe, summaryBox, summaryHeader, startPoint);
                // transitioned
                summaryHeader = `<span style="color:${colTransition}">Transitioning</span>`;
                Func.searchMacros(macrTransition, cssTransition, summaryBox, summaryHeader, startPoint);
            } catch (err) {
                // ignore
            } finally {
                App.cursorOff();
            }
        },
        searchMacrosOld: function (macroList, cssClazz, summaryBox, summaryHeader, startPoint) {
            let found = false;
            summaryBox.append(`<div class="${cssContentDivTitle}">${summaryHeader}</div><div/>`);
            macroList.forEach((macro) => {
                let macroSelector = $(startPoint).find(`*[data-macro-name="${macro}"]`);
                let foundMacros = $(macroSelector);
                if (foundMacros) {
                    App.log(`DCM: ${macro}: ${foundMacros.length}`, (foundMacros.length < 1 ? 5 : 0));
                    if (foundMacros.length > 0) {
                        found = true;
                        summaryBox.append(`<div class="${cssContentDivEntry}">${macro}</div><div class="${cssContentDivEntry}">${foundMacros.length}</div>`)
                        foundMacros.addClass(cssClazz);
                        foundMacros.attr("title", macro);
                    }
                }
            });
            if (!found) {
                summaryBox.append(`<div class="${cssContentDivEntry}">-</div><div/>`);
            }
        },
        closeSummBox: function () {
            $(`#${idSummaryBox}`).remove();
            $(`#${idStyleTagAnalysis}`).remove();
            $(`#${idStyleTagSummBox}`).remove();
            App.cursorOff();
        }
    };
    // Starting app
    const App = {
        btnCaptExpand: 'E',
        expandMaxHeight: '30px',
        expandHeight: '30px',
        expandDisplay: 'none',
        btnCaptShrink: 'S',
        shrinkMaxHeight: '95%',
        shrinkHeight: 'auto',
        shrinkDisplay: 'inline',
        start: function () {
            App.log('DCM: Init URL: ' + document.location);
            Func.createSummBox();
        },
        log: function (msg, indent) {
            if (!indent) {
                indent = 0;
            }
            if (window.console) {
                window.console.log("  ".repeat(indent) + msg);
            }
        },
        cursorOn: function () {
            $("body").css("cursor", "progress");
        },
        cursorOff: function () {
            $("body").css("cursor", "default");
        },
        toggleExpand: function (btnPressed, target, targetChild, targetChildShrinkDisplay) {
            try {
                if (btnPressed && target) {
                    let newMaxHeight;
                    let newHeight;
                    let newCaption;
                    let newDisplay;
                    if (btnPressed.text() === App.btnCaptExpand) {
                        newCaption = App.btnCaptShrink;
                        newMaxHeight = App.shrinkMaxHeight;
                        newHeight = App.shrinkHeight;
                        newDisplay = targetChildShrinkDisplay;
                    } else {
                        newCaption = App.btnCaptExpand;
                        newMaxHeight = App.expandMaxHeight;
                        newHeight = App.expandHeight;
                        newDisplay = App.expandDisplay;
                    }
                    target.css('max-height', newMaxHeight);
                    target.height(newHeight);
                    if (targetChild) {
                        targetChild.css('display', newDisplay);
                    }
                    btnPressed.text(newCaption);
                }
            } catch (exc) {
                // ignore
            }
        },
        createCss: function (startPoint, tagId, cssStyles, isCssClazz) {
            if (startPoint) {
                startPoint.append(`<style id="${tagId}"/>`);
                let styleTag = $(`#${tagId}`);
                if (styleTag) {
                    let stylePrefix = isCssClazz ? '.' : '';
                    cssStyles.forEach((styleText, cssStyle) => {
                        let styleEntry = `${stylePrefix}${cssStyle} {${styleText}}`;
                        styleTag.append(styleEntry);
                    });
                }
                ;
            }
        }
    };
    // Init App
    const Init = {
        start: function () {
            App.start();
        }
    };
    Init.start();
})();