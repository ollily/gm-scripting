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
    const C_APP_TITLE = 'DCM';
    const C_APP_VERSION = '9.99.999';
    // Allowed edit mode
    const C_EDITMODE_ALLOWD_ARR = [
        '^http.*?:\/\/.+\..+\/pages\/.+?\.action\?.+$'
    ];
    // Colors
    const COL_UNUSUPP = '#C903B1'; // '#e90f40';
    const COL_MAYBE = '#FF681D'; // '#7bcef6';
    const COL_TRANSITION = '#3AD204'; // '#b0c800';
    const COL_BORDER_PRIMARY = '#0068a9';
    const COL_BACKGROUND_PRIMARY = '#F8F8F8'; // 'hsl(203,100%,96%)';
    const COL_TEXT_NORMAL = '#000000';
    const COL_TEXT_INVERTED = '#F5F5F5';
    const COL_BUTTON_PRIMARY = '#657200';
    const VAL_PADDING = '2px';
    const VAL_PADDING_STRONG = '5px';
    const VAL_MARGIN = '2px';
    const VAL_MARGIN_STRONG = '5px';
    const VAL_BORDER = '2px';
    const VAL_BORDER_STRONG = '5px';
    // Confluence macros
    const MACR_UNSUPP = [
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
    const MACR_MAYBE = [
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
    const MACR_TRANSITION = [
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
    const CSS_UNSUPP = 'dcm-css-unsupp';
    const STYLE_UNSUPP =
        `border:${VAL_BORDER_STRONG} solid ${COL_UNUSUPP} !important;background-color: ${COL_UNUSUPP} !important;border-radius: ${VAL_BORDER_STRONG}; display: block !important; visibility: visible !important;`;
    const CSS_MAYBE = 'dcm-css-maybe';
    const STYLE_MAYBE =
        `border:${VAL_BORDER_STRONG} solid ${COL_MAYBE} !important;background-color: ${COL_MAYBE} !important;border-radius: ${VAL_BORDER_STRONG}; display: block !important; visibility: visible !important;`;
    const CSS_TRANSITION = 'dcm-css-transition';
    const STYLE_TRANSITION =
        `border:${VAL_BORDER_STRONG} solid ${COL_TRANSITION} !important;background-color: ${COL_TRANSITION} !important;border-radius: ${VAL_BORDER_STRONG}; display: block !important; visibility: visible !important;`;
    // HTML tags id
    const ID_ROOT_PAGE = 'content';
    const ID_ROOT_EDITMODE = 'wysiwygTextarea_ifr';
    const ID_ROOT_PAGE_DEFAULT = 'com-atlassian-confluence';
    const ID_ROOT_EDITMODE_DEFAULT = 'tinymce';
    const ID_SUMMARY_CONTAINER = 'dcm-id-summ-container';
    const ID_SUMMARY_CONTENT = 'dcm-id-summ-content';
    const ID_SUMMARY_TITLE = 'dcm-id-summ-title';
    const ID_BTN_START = 'dcm-id-summ-btn-start';
    const ID_BTN_EXPAND = 'dcm-id-summ-btn-expand';
    const ID_BTN_CLOSE = 'dcm-id-summ-btn-close';
    const ID_STYLETAG_ANALYSIS = 'dcm-id-styletag-analysis';
    const ID_STYLETAG_SUMMARY = 'dcm-id-styletag-summbox';
    // JS types
    const TYP_HTML_DOC = 'HTMLDocument';
    const TYP_JQUERY = 'jQuery';
    // Controlbox CSS
    const CSS_CONTAINER = 'dcm-css-summ-container';
    const STYLE_CONTAINER =
        `position:fixed;right:200px;bottom:35px;min-width:100px;max-width:50%;min-height:30px;max-height:95%;border:${VAL_BORDER} solid ${COL_BORDER_PRIMARY};border-radius:${VAL_BORDER_STRONG};padding:0;margin:0 ${VAL_MARGIN_STRONG} ${VAL_MARGIN_STRONG} 0;background-color:${COL_BACKGROUND_PRIMARY};color:${COL_TEXT_NORMAL};display:grid;grid-template-columns:auto;visibility:visible;z-index:65536;font-family:"Droid Sans","Lucida Sans",Arial,sans-serif;`;
    const CSS_TITLE = 'dcm-css-summ-title';
    const STYLE_TITLE =
        `border:0 none transparent;margin:0;padding:${VAL_PADDING} 0 0 0;font-weight:bold;color:${COL_TEXT_INVERTED};background-color:${COL_BORDER_PRIMARY};display:grid;row-gap:0;grid-template-columns:auto auto auto;`;
    const CSS_TITLE_DIV = 'dcm-css-summ-title div';
    const STYLE_TITLE_DIV = `border:0 none transparent;margin:0;padding:0 0 0 ${VAL_PADDING};text-align:right;`;
    const CSS_TITLE_BUTTON = 'dcm-css-summ-title button';
    const STYLE_TITLE_BUTTON =
        `border:${VAL_BORDER} solid ${COL_BUTTON_PRIMARY};border-radius:${VAL_BORDER_STRONG};color:${COL_BUTTON_PRIMARY};margin:0 0 0 ${VAL_MARGIN};padding:${VAL_PADDING} ${VAL_PADDING_STRONG};font-weight:bold;cursor:pointer;`;
    const CSS_CONTENT = 'dcm-css-summ-content';
    const STYLE_CONTENT = `border:0 none transparent;margin:${VAL_BORDER_STRONG} 0;padding:0;display:grid;row-gap:0;grid-template-columns:auto auto;`;
    const CSS_CONTENT_DIV_TITLE = 'dcm-css-summ-content-title';
    const STYLE_CONTENT_DIV_TITLE =
        `border:0 none transparent;margin:0;padding:0 ${VAL_PADDING_STRONG};font-size:medium;font-weight:bold;font-style:normal;`;
    const CSS_CONTENT_DIV_ENTRY = 'dcm-css-summ-content-entry';
    const STYLE_CONTENT_DIV_ENTRY =
        `border:0 none transparent;margin:0;padding:0 ${VAL_PADDING_STRONG};font-size:smaller;font-weight:normal;font-style:normal;`;
    // CSS collections
    const arrStylesAnalysis = new Map([
        [
            CSS_UNSUPP,
            STYLE_UNSUPP
        ],
        [
            CSS_MAYBE,
            STYLE_MAYBE
        ],
        [
            CSS_TRANSITION,
            STYLE_TRANSITION
        ],
    ]);
    const arrStylesSummaryBox = new Map([
        [
            CSS_CONTAINER,
            STYLE_CONTAINER
        ],
        [
            CSS_TITLE,
            STYLE_TITLE
        ],
        [
            CSS_TITLE_DIV,
            STYLE_TITLE_DIV
        ],
        [
            CSS_TITLE_BUTTON,
            STYLE_TITLE_BUTTON
        ],
        [
            CSS_CONTENT,
            STYLE_CONTENT
        ],
        [
            CSS_CONTENT_DIV_ENTRY,
            STYLE_CONTENT_DIV_ENTRY
        ],
        [
            CSS_CONTENT_DIV_TITLE,
            STYLE_CONTENT_DIV_TITLE
        ]
    ]);
    // Application functions
    const Func = {
        getPageRoot: function (referUrl) {
            App.dbg('start ' + referUrl, C_APP_TITLE, 'getPageRoot');
            let editMode = false;
            let pageRoot;
            // Check for editable page
            for (const checkUrl of C_EDITMODE_ALLOWD_ARR) {
                let regexp = new RegExp(checkUrl, 'g');
                if (`${referUrl}`.match(regexp)) {
                    editMode = true;
                    break;
                }
            }
            ;
            // Choose entry point
            if (editMode) {
                pageRoot = $(`#${ID_ROOT_EDITMODE}`).prop('contentDocument');
            } else {
                pageRoot = $(`#${ID_ROOT_PAGE}`);
            }
            try {
                // Fix, if not a jQuery object
                if (App.instanceOf(TYP_HTML_DOC, pageRoot)) {
                    pageRoot = $(pageRoot);
                }
            } catch (error) {
                App.err(error, C_APP_TITLE, 'getPageRoot');
            }
            App.dbg(`end editMode="${editMode}"`, C_APP_TITLE, 'getPageRoot');
            return [
                pageRoot,
                editMode
            ];
        },
        createSummBox: function () {
            App.dbg('start', C_APP_TITLE, 'createSummBox');
            let startPoint = document.getElementsByTagName('head')[0];
            App.createCss(startPoint, ID_STYLETAG_SUMMARY, arrStylesSummaryBox, true);
            startPoint = $('body');
            let summaryBox = Func.drawSummBox(startPoint, C_APP_TITLE, C_APP_VERSION);
            App.dbg('end', C_APP_TITLE, 'createSummBox');
            return summaryBox;
        },
        drawSummBox: function (parent, title, version) {
            App.dbg('start', C_APP_TITLE, 'drawSummBox');
            let captionTitle = `${title}-${version}`;
            let summaryBox;
            if (parent) {
                summaryBox = `<div id="${ID_SUMMARY_CONTAINER}" class="${CSS_CONTAINER}">`;
                summaryBox += `<div id="${ID_SUMMARY_TITLE}" class="${CSS_TITLE}">`;
                summaryBox += `<div style="text-align:left">${captionTitle}</div>`;
                summaryBox += `<div>`
                summaryBox += `<button id="${ID_BTN_START}" alt="Start" title="Start Analysis">Start</button>`
                summaryBox += `<button id="${ID_BTN_EXPAND}" alt="Expand/Shrink" title="Expand&Shrink">S</button>`;
                summaryBox += `</div>`;
                summaryBox += `<div>`
                summaryBox += `<button id="${ID_BTN_CLOSE}" alt="Close" title="Close">X</button>`;
                summaryBox += `</div>`;
                summaryBox += `</div>`;
                summaryBox += `<div id="${ID_SUMMARY_CONTENT}" class="${CSS_CONTENT}"></div>`;
                summaryBox += `</div>`;
                parent.prepend(summaryBox);
                $(`#${ID_BTN_START}`).on("click", function () {
                    Func.startAnalyze();
                });
                $(`#${ID_BTN_EXPAND}`).on('click', function () {
                    App.toggleExpand($(`#${ID_BTN_EXPAND}`), $(`#${ID_SUMMARY_CONTAINER}`), $(`#${ID_SUMMARY_CONTENT}`), 'grid');
                });
                $(`#${ID_BTN_CLOSE}`).on('click', function () {
                    Func.closeSummBox()
                });
            }
            App.dbg('end', captionTitle, 'drawSummBox');
            return summaryBox;
        },
        startAnalyze: function () {
            App.dbg('start ' + document.location, C_APP_TITLE, 'startAnalyze');
            try {
                let [
                    startPoint,
                    isEditMode
                ] = Func.getPageRoot(document.location);
                let startPointCss = $('head');
                if (isEditMode) {
                    startPointCss = startPoint.find('head');
                }
                App.dbg('startPointCss ' + App.toString(startPointCss), C_APP_TITLE, 'startAnalyze');
                if (startPoint && startPointCss) {
                    Func.analyzeSummBox(startPoint, isEditMode);
                    Func.analyze(startPoint, startPointCss, isEditMode);
                }
            } catch (error) {
                App.err(error, C_APP_TITLE, 'startAnalyze');
            }
            App.dbg('end', C_APP_TITLE, 'startAnalyze');
        },
        analyze: function (startPoint, startPointCss, isEditMode) {
            App.dbg('start', C_APP_TITLE, 'analyze');
            try {
                App.cursorOn();
                // remove previous analysis
                let oldContentStyle = $(`#${ID_STYLETAG_ANALYSIS}`);
                if (oldContentStyle) {
                    oldContentStyle.remove();
                }
                App.dbg('01', C_APP_TITLE, 'analyze');
                // start new analysis
                App.dbg('02-startPoint ' + App.toString(startPoint), C_APP_TITLE, 'analyze');
                let startPointId;
                if (App.instanceOf(TYP_JQUERY, startPoint)) {
                    startPointId = startPoint.prop('id');
                }
                if (!startPointId) {
                    if (isEditMode) {
                        startPointId = ID_ROOT_EDITMODE_DEFAULT;
                    } else {
                        startPointId = ID_ROOT_PAGE_DEFAULT;
                    }
                }
                App.dbg(`03-startPointId "${startPointId}"`, C_APP_TITLE, 'analyze');
                let arrStylesDynamic = new Map();
                MACR_UNSUPP.forEach((macro) => {
                    arrStylesDynamic.set(`#${startPointId} *[data-macro-name="${macro}"]`, STYLE_UNSUPP);
                });
                MACR_MAYBE.forEach((macro) => {
                    arrStylesDynamic.set(`#${startPointId} *[data-macro-name="${macro}"]`, STYLE_MAYBE);
                });
                MACR_TRANSITION.forEach((macro) => {
                    arrStylesDynamic.set(`#${startPointId} *[data-macro-name="${macro}"]`, STYLE_TRANSITION);
                });
                App.createCss(startPointCss.get(0), ID_STYLETAG_ANALYSIS, arrStylesDynamic, false);
                App.dbg('04', C_APP_TITLE, 'analyze');
            } catch (error) {
                App.err(error, C_APP_TITLE, 'analyze');
            } finally {
                App.cursorOff();
            }
            App.dbg('end', C_APP_TITLE, 'analyze');
        },
        analyzeSummBox: function (startPoint, isEditMode) {
            App.dbg('start', C_APP_TITLE, 'analyzeSummBox');
            try {
                App.cursorOn();
                // remove previous analysis
                let oldContentSummBox = $(`#${ID_SUMMARY_CONTENT} div`);
                if (oldContentSummBox) {
                    oldContentSummBox.remove();
                }
                App.dbg('01', C_APP_TITLE, 'analyzeSummBox');
                // start new analysis
                let summaryBox = $(`#${ID_SUMMARY_CONTENT}`);
                // unsupported
                let summaryHeader = `<span style="color:${COL_UNUSUPP}">Unsupported</span>`;
                Func.searchMacros(MACR_UNSUPP, summaryBox, summaryHeader, startPoint, isEditMode);
                App.dbg('02', C_APP_TITLE, 'analyzeSummBox');
                // currently in discussion
                summaryHeader = `<span style="color:${COL_MAYBE}">Maybe</span>`;
                Func.searchMacros(MACR_MAYBE, summaryBox, summaryHeader, startPoint, isEditMode);
                App.dbg('03', C_APP_TITLE, 'analyzeSummBox');
                // transitioned
                summaryHeader = `<span style="color:${COL_TRANSITION}">Transitioning</span>`;
                Func.searchMacros(MACR_TRANSITION, summaryBox, summaryHeader, startPoint, isEditMode);
                App.dbg('04', C_APP_TITLE, 'analyzeSummBox');
            } catch (error) {
                App.err(error, C_APP_TITLE, 'analyzeSummBox');
            } finally {
                App.cursorOff();
            }
            App.dbg('end', C_APP_TITLE, 'analyzeSummBox');
        },
        searchMacros: function (macroList, summaryBox, summaryHeader, startPoint, isEditMode) {
            App.dbg('start', C_APP_TITLE, 'searchMacros');
            let found = false;
            summaryBox.append(`<div class="${CSS_CONTENT_DIV_TITLE}">${summaryHeader}</div><div/>`);
            macroList.forEach((macro) => {
                let macroSelector = $(startPoint).find(`*[data-macro-name="${macro}"]`);
                let foundMacros = $(macroSelector);
                if (foundMacros) {
                    //                  App.dbg(`${macro}: ${foundMacros.length}`, appTitle, 'searchMacros', (foundMacros.length < 1 ? 5 : 0));
                    if (foundMacros.length > 0) {
                        found = true;
                        summaryBox.append(
                            `<div class="${CSS_CONTENT_DIV_ENTRY}">${macro}</div><div class="${CSS_CONTENT_DIV_ENTRY}">${foundMacros.length}</div>`
                            )
                        if (!isEditMode) {
                            foundMacros.attr('title', macro);
                        }
                    }
                }
            });
            if (!found) {
                summaryBox.append(`<div class="${CSS_CONTENT_DIV_ENTRY}">-</div><div/>`);
            }
            App.dbg('end', C_APP_TITLE, 'searchMacros');
        },
        startAnalyzeOld: function () {
            App.log('Analyze URL: ' + document.location, C_APP_TITLE, 'startAnalyzeOld');
            let startPoint = Func.getPageRoot(document.location);
            if (startPoint) {
                let startPointCss = $('head');
                App.createCss(startPointCss, ID_STYLETAG_ANALYSIS, arrStylesAnalysis, true);
                Func.analyze(startPoint);
            }
        },
        analyzeOld: function (startPoint) {
            try {
                App.cursorOn();
                // remove previous analysis
                let oldContent = $(`#${ID_SUMMARY_CONTENT} div`);
                oldContent.remove();
                // start new analysis
                let summaryBox = $(`#${ID_SUMMARY_CONTENT}`);
                // unsupported
                let summaryHeader = `<span style="color:${COL_UNUSUPP}">Unsupported</span>`;
                Func.searchMacros(MACR_UNSUPP, CSS_UNSUPP, summaryBox, summaryHeader, startPoint);
                // currently in discussion
                summaryHeader = `<span style="color:${COL_MAYBE}">Maybe</span>`;
                Func.searchMacros(MACR_MAYBE, CSS_MAYBE, summaryBox, summaryHeader, startPoint);
                // transitioned
                summaryHeader = `<span style="color:${COL_TRANSITION}">Transitioning</span>`;
                Func.searchMacros(MACR_TRANSITION, CSS_TRANSITION, summaryBox, summaryHeader, startPoint);
            } catch (error) {
                App.err(error, C_APP_TITLE, 'analyzeOld');
            } finally {
                App.cursorOff();
            }
        },
        searchMacrosOld: function (macroList, cssClazz, summaryBox, summaryHeader, startPoint) {
            let found = false;
            summaryBox.append(`<div class="${CSS_CONTENT_DIV_TITLE}">${summaryHeader}</div><div/>`);
            macroList.forEach((macro) => {
                let macroSelector = $(startPoint).find(`*[data-macro-name="${macro}"]`);
                let foundMacros = $(macroSelector);
                if (foundMacros) {
                    App.log(`${macro}: ${foundMacros.length}`, C_APP_TITLE, 'searchMacrosOld', (foundMacros.length < 1 ? 5 : 0));
                    if (foundMacros.length > 0) {
                        found = true;
                        summaryBox.append(
                            `<div class="${CSS_CONTENT_DIV_ENTRY}">${macro}</div><div class="${CSS_CONTENT_DIV_ENTRY}">${foundMacros.length}</div>`
                            )
                        foundMacros.addClass(cssClazz);
                        foundMacros.attr("title", macro);
                    }
                }
            });
            if (!found) {
                summaryBox.append(`<div class="${CSS_CONTENT_DIV_ENTRY}">-</div><div/>`);
            }
        },
        closeSummBox: function () {
            $(`#${ID_SUMMARY_CONTAINER}`).remove();
            $(`#${ID_STYLETAG_ANALYSIS}`).remove();
            $(`#${ID_STYLETAG_SUMMARY}`).remove();
            App.cursorOff();
        }
    };
    // Starting app
    const App = {
        A_EXPAND_BTN_CAPTION: 'E',
        A_EXPAND_MAX_HEIGHT: '30px',
        A_EXPAND_HEIGHT: '30px',
        A_EXPAND_DISPLAY: 'none',
        A_SHRING_BTN_CATION: 'S',
        A_SHRINK_MAX_HEIGHT: '95%',
        A_SHRINK_HEIGHT: 'auto',
        A_SHRINK_DISPLAY: 'inline',
        A_MSG_MAX_LEN: 65535,
        start: function () {
            App.log('start ' + document.location, C_APP_TITLE, 'start');
            Func.createSummBox();
            App.log('end ' + document.location, C_APP_TITLE, 'start');
        },
        prepLog: function (msg, caller, callFunc, indent) {
            indent = !indent ? 0 : indent;
            caller = !caller ? ' ' : `[${caller}]`;
            callFunc = !callFunc ? '' : `[${callFunc}()]`;
            msg = (`${caller}${callFunc}-` + '  '.repeat(indent) + msg).slice(0, App.A_MSG_MAX_LEN);
            return msg;
        },
        log: function (msg, caller, callFunc, indent) {
            if (window.console) {
                window.console.log(App.prepLog(msg, caller, callFunc, indent));
            }
        },
        dbg: function (msg, caller, callFunc, indent) {
            if (window.console) {
                window.console.debug(App.prepLog(msg, caller, callFunc, indent));
            }
        },
        err: function (msg, caller, callFunc, indent) {
            if (window.console) {
                window.console.error(App.prepLog(msg, caller, callFunc, indent));
            }
        },
        toString: function (object) {
            let result = '{}';
            if (object) {
                try {
                    result = JSON.stringify(object);
                } catch (error) {
                    App.err(error, C_APP_TITLE, 'toString');
                }
            } else {
                result = 'NULL';
            }
            return result;
        },
        instanceOf: function (checkType, instance) {
            let equal = false;
            if (instance && checkType) {
                if (TYP_JQUERY == checkType) {
                    let protoObj = $(instance);
                    if (protoObj.length > 0) {
                        let firstObj = protoObj.get(0);
                        equal = App.toString(firstObj).includes(`"${TYP_JQUERY}`);
                    }
                    App.dbg(`(${protoObj}).includes("\"${TYP_JQUERY}") =>`, C_APP_TITLE, 'instanceOf');
                } else {
                    let protoObj = Object.getPrototypeOf(instance);
                    equal = protoObj.toString().includes(` ${checkType}]`)
                    App.dbg(`(${protoObj}).includes(" ${checkType}]") =>`, C_APP_TITLE, 'instanceOf');
                }
            }
            App.dbg(`=> ${equal}`, C_APP_TITLE, 'instanceOf');
            return equal;
        },
        cursorOn: function () {
            $('body').css('cursor', 'progress');
        },
        cursorOff: function () {
            $('body').css('cursor', 'default');
        },
        toggleExpand: function (btnPressed, target, targetChild, targetChildShrinkDisplay) {
            try {
                if (btnPressed && target) {
                    let newMaxHeight;
                    let newHeight;
                    let newCaption;
                    let newDisplay;
                    if (btnPressed.text() === App.A_EXPAND_BTN_CAPTION) {
                        newCaption = App.A_SHRING_BTN_CATION;
                        newMaxHeight = App.A_SHRINK_MAX_HEIGHT;
                        newHeight = App.A_SHRINK_HEIGHT;
                        newDisplay = targetChildShrinkDisplay;
                    } else {
                        newCaption = App.A_EXPAND_BTN_CAPTION;
                        newMaxHeight = App.A_EXPAND_MAX_HEIGHT;
                        newHeight = App.A_EXPAND_HEIGHT;
                        newDisplay = App.A_EXPAND_DISPLAY;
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
        createCss: function (startPointCss, tagId, cssStyles, isCssClazz) {
            App.dbg('start', C_APP_TITLE, 'createCss');
            if (!startPointCss instanceof Element) {
                startPointCss = startPointCss.get(0);
            }
            if (startPointCss) {
                App.dbg(`startPoint ` + App.toString(startPointCss), C_APP_TITLE, 'createCss');
                try {
                    let styleTag = document.createElement('style');
                    styleTag.setAttribute('id', tagId);
                    App.dbg(`styleTag ` + App.toString(styleTag), C_APP_TITLE, 'createCss');
                    if (styleTag) {
                        let stylePrefix = isCssClazz ? '.' : '';
                        App.dbg(`stylePrefix "${stylePrefix}"`, C_APP_TITLE, 'createCss');
                        cssStyles.forEach((styleText, cssStyle) => {
                            App.dbg(`cssStyle "${cssStyle}"`, C_APP_TITLE, 'createCss');
                            let styleEntry = `${stylePrefix}${cssStyle} {${styleText}}`;
                            App.dbg(`styleEntry ` + App.toString(styleEntry), C_APP_TITLE, 'createCss');
                            styleTag.innerHTML += styleEntry;
                        });
                        startPointCss.append(styleTag);
                    }
                    ;
                } catch (error) {
                    App.err(error, C_APP_TITLE, 'createCss');
                }
            }
            App.dbg('end', C_APP_TITLE, 'createCss');
        },
        createCssOld: function (startPointCss, tagId, cssStyles, isCssClazz) {
            App.dbg('start', C_APP_TITLE, 'createCss');
            if (startPointCss) {
                App.dbg(`startPoint ` + App.toString(startPointCss), C_APP_TITLE, 'createCss');
                try {
                    startPointCss.append(`<style id="${tagId}"/>`);
                    App.dbg(`startPoint ` + App.toString(startPointCss), C_APP_TITLE, 'createCss');
                    let styleTag = $(`#${tagId}`);
                    App.dbg(`styleTag ` + App.toString(styleTag), C_APP_TITLE, 'createCss');
                    if (styleTag) {
                        let stylePrefix = isCssClazz ? '.' : '';
                        App.dbg(`stylePrefix "${stylePrefix}"`, C_APP_TITLE, 'createCss');
                        cssStyles.forEach((styleText, cssStyle) => {
                            App.dbg(`cssStyle "${cssStyle}"`, C_APP_TITLE, 'createCss');
                            let styleEntry = `${stylePrefix}${cssStyle} {${styleText}}`;
                            //                            App.dbg(`styleEntry ` + App.toString(styleEntry), C_APP_TITLE, 'createCss');
                            styleTag.append(styleEntry);
                        });
                    }
                    ;
                } catch (error) {
                    App.err(error, C_APP_TITLE, 'createCss');
                }
            }
            App.dbg('end', C_APP_TITLE, 'createCss');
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
