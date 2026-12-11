// ==UserScript==
// @name            Deprecated Confluence Macros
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
// @version         1.01.000
// @compatible      firefox > V138
// @compatible      chrome > V138
// @compatible      edge > V138
// @compatible      opera > V142
// @require         https://cdn.jsdelivr.net/gh/ollily/gm-common/gm_tools/jquery/jquery-3.x-git.slim.min.js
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
 1.00.000: First release
 1.00.001: Bugfix release
 1.01.000: Show transition method in summary
 */
(function () {
    'use strict';
    const C_APP_TITLE = 'DCM';
    const C_APP_VERSION = '1.01.000';
    // Allowed edit mode
    const C_EDITMODE_ALLOWD_ARR = [
        '^http.*?:\/\/.+\..+\/pages\/.+?\.action\?.+$'
    ];
    // Colors
    const COL_UNUSUPP = 'rgb(213,94,0)'; //'#C903B1';
    const COL_MAYBE = 'rgb(204,121,167)'; //'#FF681D';
    const COL_TRANSITION = 'rgb(0,158,115)'; // '#3AD204';
    const COL_BORDER_PRIMARY = '#0068a9';
    const COL_BACKGROUND_PRIMARY = '#F8F8F8';
    const COL_TEXT_NORMAL = '#000000';
    const COL_TEXT_INVERTED = '#F5F5F5';
    const COL_BUTTON_PRIMARY = '#657200';
    const VAL_PADDING = '2px';
    const VAL_PADDING_STRONG = '5px';
    const VAL_MARGIN = '2px';
    const VAL_MARGIN_STRONG = '5px';
    const VAL_BORDER = '3px';
    const VAL_BORDER_STRONG = '5px';
    // Confluence macros
    const MACR_UNSUPP = new Map([
        [
            'attachment-table',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'csv',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'gallery',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'unmigrated-wiki-markup',
            'WONT DO, DELETE THE MACRO'
        ],
        [
            'search',
            'DELETE THE MACRO'
        ],
        [
            'spaces',
            'DELETE THE MACRO'
        ],
        [
            'loremipsum',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-story-points',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-story-relevance',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-story-status',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-actor-type',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-communication-type',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-feature-importance',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-issue-severity',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-issue-status',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-project-constraint-type',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-project-vision-type',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-quality-scenario-type',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-technical-debt-quality',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-use-case-level',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-user-character-type',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-user-type',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'vbcp-enterprise-process-net-macro',
            'DELETE THE MACRO'
        ],
        [
            'workflow-reporter',
            'DELETE THE MACRO'
        ],
        [
            'html',
            'DELETE THE MACRO'
        ],
        [
            'html-include',
            'DELETE THE MACRO'
        ],
        [
            'rss',
            'DELETE THE MACRO'
        ],
        [
            'rss-include',
            'DELETE THE MACRO'
        ],
        [
            'um-rule-blue',
            'WONT DO, DELETE THE MACRO'
        ],
        [
            'um-iframe',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'um-css-style',
            'WONT DO, DELETE THE MACRO'
        ],
        [
            'link-to',
            'WONT DO, DELETE THE MACRO'
        ],
        [
            'child-counter',
            'DELETE THE MACRO'
        ],
        [
            'incoming-links',
            'DELETE THE MACRO'
        ],
        [
            'orphaned-links',
            'DELETE THE MACRO'
        ],
        [
            'outgoing-links',
            'DELETE THE MACRO'
        ],
        [
            'undefined-links',
            'DELETE THE MACRO'
        ],
        [
            'link-window',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-stakeholder-rating-macro',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-hide',
            'DROP THE WRAPPED MACRO, WONT DO'
        ],
        [
            'projectdoc-display-all-properties-macro',
            'WONT DO, DELETE THE MACRO'
        ],
        [
            'projectdoc-display-all-space-properties-macro',
            'WONT DO, DELETE THE MACRO'
        ],
        [
            'projectdoc-display-space-attribute-macro',
            'DELETE THE MACRO'
        ],
        [
            'projectdoc-index-entries-table-macro',
            'DELETE THE MACRO'
        ],
        [
            'projectdoc-tag-list-macro',
            'DELETE THE MACRO'
        ],
        [
            'projectdoc-action-button-macro',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-attachment-link-macro',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-box-deprecated',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-box-fault',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-box-feedback',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-box-generic',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-box-pending',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-box-question',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-box-references',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-box-version',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-changelog-macro',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-complexity',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-count-macro',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-even-rating-macro',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-hml-rating',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-level-macro',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-priority',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-property-display-as-list-macro',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-random-static-transclusion-macro',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-table-set-macro',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-transclusion-property-display-as-link-macro',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'projectdoc-transclusion-text-macro',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'excerpt-includeplus',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'ai-table',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'spreadsheet-body-table',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'spreadsheet-include',
            'REPLACE THE MACRO, WONT DO'
        ],
        [
            'spreadsheet-table',
            'REPLACE THE MACRO, WONT DO'
        ],
    ]);
    const MACR_MAYBE = new Map([
        [
            'portfolio-for-jira-plan',
            'REPLACE THE MACRO'
        ],
        [
            'jql-table',
            'REPLACE THE MACRO'
        ],
        [
            'json-table',
            'REPLACE THE MACRO'
        ],
        [
            'table-plus',
            'REPLACE THE MACRO'
        ],
        [
            'gadget',
            'REPLACE THE MACRO'
        ],
        [
            'viewdoc',
            'REPLACE THE MACRO'
        ],
        [
            'viewppt',
            'REPLACE THE MACRO'
        ],
        [
            'vbcp-macro-enterprise',
            'REPLACE THE MACRO'
        ],
        [
            'add-page',
            'REPLACE THE MACRO'
        ],
        [
            'add-page-form',
            'REPLACE THE MACRO'
        ],
        [
            'link-page',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-hide-from-anonymous-user-macro',
            'DROP THE WRAPPED MACRO'
        ],
        [
            'projectdoc-definition-list-macro',
            'DROP THE WRAPPED MACRO'
        ],
        [
            'projectdoc-aside-panel-macro',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-box-example',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-box-info',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-box-tip',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-box-warning',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-code-block-placeholder-macro',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-create-one-document-macro',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-display-template-list',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-dynamic-document-link-macro',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-in-document-link-macro',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-layout-element-macro',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-page-include-macro',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-physical-children-macro',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-properties-supplier-from-documents-macro',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-properties-supplier-macro',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-properties-supply-by-attachment-macro',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-quote',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-space-list-macro',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-space-property-display-macro',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-steps-macro',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-transclude-documents-macro',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-transclusion-ancestor-property-macro',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-transclusion-properties-display',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-transclusion-property-display-as-image-macro',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-transclusion-property-display-ref',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-transclusion-property-display-ref-concat',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-transclusion-ref-macro',
            'REPLACE THE MACRO'
        ],
        [
            'includeplus',
            'REPLACE THE MACRO'
        ],
        [
            'sv-pagetree',
            'REPLACE THE MACRO'
        ],
        [
            'table-chart',
            'REPLACE THE MACRO'
        ],
        [
            'csv-table',
            'REPLACE THE MACRO'
        ],
        [
            'json-from-table',
            'REPLACE THE MACRO'
        ],
        [
            'pivot-table',
            'REPLACE THE MACRO'
        ],
        [
            'table-excerpt',
            'REPLACE THE MACRO'
        ],
        [
            'table-excerpt-include',
            'REPLACE THE MACRO'
        ],
        [
            'table-joiner',
            'REPLACE THE MACRO'
        ],
    ]);
    const MACR_TRANSITION = new Map([
        [
            'create-from-template',
            'CHANGE THE BODY'
        ],
        [
            'projectdoc-hide-from-reader-macro',
            'DROP THE WRAPPED MACRO'
        ],
        [
            'projectdoc-table-merger-macro',
            'DROP THE WRAPPED MACRO'
        ],
        [
            'projectdoc-box-caution',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-box-note',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-content-marker',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-display-list',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-display-table',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-iteration',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-link-external',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-link-wiki',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-name-list',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-primary-page-property-display-macro',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-properties-marker',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-quote-external',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-tour-by-property-macro',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-tour-macro',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-transclusion-macro',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-transclusion-parent-property',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-transclusion-property-display',
            'REPLACE THE MACRO'
        ],
        [
            'projectdoc-section',
            'REPLACE THE MACRO'
        ],
        [
            'scroll-exportbutton',
            'CHANGE THE BODY'
        ],
        [
            'table-filter',
            'DROP THE WRAPPED MACRO'
        ],
    ]);


    /*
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
     */
    // Marking macros CSS
    const CSS_UNSUPP = 'dcm-css-unsupp';
    const STYLE_UNSUPP =
        `border:${VAL_BORDER} solid ${COL_UNUSUPP} !important;background-color: ${COL_UNUSUPP} !important;border-radius: ${VAL_BORDER_STRONG};display: block !important;visibility: visible !important;`;
    const CSS_MAYBE = 'dcm-css-maybe';
    const STYLE_MAYBE =
        `border:${VAL_BORDER} solid ${COL_MAYBE} !important;background-color: ${COL_MAYBE} !important;border-radius: ${VAL_BORDER_STRONG};display: block !important;visibility: visible !important;`;
    const CSS_TRANSITION = 'dcm-css-transition';
    const STYLE_TRANSITION =
        `border:${VAL_BORDER} solid ${COL_TRANSITION} !important;background-color: ${COL_TRANSITION} !important;border-radius: ${VAL_BORDER_STRONG};display: block !important;visibility: visible !important;`;
    // HTML tags id
    const ID_ROOT_PAGE = 'content';
    const ID_ROOT_EDITMODE = 'wysiwygTextarea_ifr';
    const ID_ROOT_PAGE_DEFAULT = 'com-atlassian-confluence';
    const ID_ROOT_EDITMODE_DEFAULT = 'tinymce';
    const ID_SUMMARY_CONTAINER = 'dcm-id-summ-container';
    const ID_SUMMARY_CONTENT = 'dcm-id-summ-content';
    const ID_SUMMARY_TITLE = 'dcm-id-summ-title';
    const ID_BTN_START = 'dcm-id-summ-btn-start';
    const ID_BTN_CLEAR = 'dcm-id-summ-btn-clear';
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
    const STYLE_CONTENT = `border:0 none transparent;margin:${VAL_MARGIN_STRONG} 0;padding:0;display:grid;row-gap:0;grid-template-columns:auto auto auto;`;
    const CSS_CONTENT_DIV_HEADER = 'dcm-css-summ-content-header';
    const STYLE_CONTENT_DIV_HEADER =
        `border:0 none transparent;margin:0;padding: ${VAL_PADDING} ${VAL_PADDING_STRONG} ${VAL_PADDING} ${VAL_PADDING};display:inline;;font-size:medium;font-weight:bold;font-style:normal;color:${COL_TEXT_INVERTED};`;
    const CSS_CONTENT_DIV_TITLE = 'dcm-css-summ-content-title';
    const STYLE_CONTENT_DIV_TITLE =
        `border:0 none transparent;margin:0;padding:0 ${VAL_PADDING_STRONG};border-radius:${VAL_BORDER};`;
    const CSS_CONTENT_DIV_ENTRY = 'dcm-css-summ-content-entry';
    const STYLE_CONTENT_DIV_ENTRY =
        `border:0 none transparent;margin:${VAL_MARGIN} 0 0 0;padding:0 ${VAL_PADDING_STRONG};font-size:medium;font-weight:normal;font-style:normal;`;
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
            CSS_CONTENT_DIV_HEADER,
            STYLE_CONTENT_DIV_HEADER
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
            App.log('start', C_APP_TITLE, 'createSummBox');
            let startPoint = App.getTag('head');
            App.createCss(startPoint, ID_STYLETAG_SUMMARY, arrStylesSummaryBox, true);
            startPoint = App.getTag('body');
            let summaryBox = Func.drawSummBox(startPoint, C_APP_TITLE, C_APP_VERSION);
            App.log('end', C_APP_TITLE, 'createSummBox');
            return summaryBox;
        },
        drawSummBox: function (parent, title, version) {
            App.log('start', C_APP_TITLE, 'drawSummBox');
            let captionTitle = `${title} [${version}]`;
            let summaryBox;
            if (parent) {
                try {
                    summaryBox = document.createElement('div');
                    Object.assign(summaryBox, {
                        id: ID_SUMMARY_CONTAINER,
                        className: CSS_CONTAINER
                    });
                    let htmlText = `<div id="${ID_SUMMARY_TITLE}" class="${CSS_TITLE}">`;
                    htmlText += `<div style="text-align:left">${captionTitle}</div>`;
                    htmlText += `<div>`
                    htmlText += `<button id="${ID_BTN_START}" alt="Start" title="Start Analysis">Start</button>`
                    htmlText += `</div>`;
                    htmlText += `<div>`
                    htmlText += `<button id="${ID_BTN_CLEAR}" alt="Clear" title="Clear">C</button>`;
                    htmlText += `<button id="${ID_BTN_EXPAND}" alt="Expand/Shrink" title="Expand&Shrink">S</button>`;
                    htmlText += `<button id="${ID_BTN_CLOSE}" alt="Close" title="Close">X</button>`;
                    htmlText += `</div>`;
                    htmlText += `</div>`;
                    htmlText += `<div id="${ID_SUMMARY_CONTENT}" class="${CSS_CONTENT}"></div>`;
                    htmlText += `</div>`;
                    summaryBox.innerHTML = htmlText;
                    parent.insertAdjacentElement('afterbegin', summaryBox);

                    document.getElementById(ID_BTN_START).addEventListener('click', function () {
                        Func.startAnalyze();
                    });
                    document.getElementById(ID_BTN_CLEAR).addEventListener('click', function () {
                        Func.clearAnalyze();
                    });
                    document.getElementById(ID_BTN_EXPAND).addEventListener('click', function () {
                        let ctl1 = document.getElementById(ID_BTN_EXPAND);
                        let ctl2 = document.getElementById(ID_SUMMARY_CONTAINER);
                        let ctl3 = document.getElementById(ID_SUMMARY_CONTENT);
                        App.toggleExpand(ctl1, ctl2, ctl3, 'grid');
                    });
                    document.getElementById(ID_BTN_CLOSE).addEventListener('click', function () {
                        Func.closeSummBox()
                    });
                } catch (error) {
                    App.err(error, C_APP_TITLE, 'analyze');
                }
            }
            App.log('end', C_APP_TITLE, 'drawSummBox');
            return summaryBox;
        },
        startAnalyze: function () {
            App.log('start ' + document.location, C_APP_TITLE, 'startAnalyze');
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
            App.log('end', C_APP_TITLE, 'startAnalyze');
        },
        analyze: function (startPoint, startPointCss, isEditMode) {
            App.log('start', C_APP_TITLE, 'analyze');
            try {
                App.cursorOn();
                // remove previous analysis
                let oldContentStyle = $(`#${ID_STYLETAG_ANALYSIS}`);
                if (oldContentStyle) {
                    oldContentStyle.remove();
                }
                // start new analysis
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
                let arrStylesDynamic = new Map();
                MACR_UNSUPP.forEach((transition, macro) => {
                    arrStylesDynamic.set(`#${startPointId} *[data-macro-name="${macro}"]`, STYLE_UNSUPP);
                });
                MACR_MAYBE.forEach((transition, macro) => {
                    arrStylesDynamic.set(`#${startPointId} *[data-macro-name="${macro}"]`, STYLE_MAYBE);
                });
                MACR_TRANSITION.forEach((transition, macro) => {
                    arrStylesDynamic.set(`#${startPointId} *[data-macro-name="${macro}"]`, STYLE_TRANSITION);
                });
                App.createCss(startPointCss.get(0), ID_STYLETAG_ANALYSIS, arrStylesDynamic, false);
            } catch (error) {
                App.err(error, C_APP_TITLE, 'analyze');
            } finally {
                App.cursorOff();
            }
            App.log('end', C_APP_TITLE, 'analyze');
        },
        analyzeSummBox: function (startPoint, isEditMode) {
            App.log('start', C_APP_TITLE, 'analyzeSummBox');
            try {
                App.cursorOn();
                // remove previous analysis
                let oldContentSummBox = $(`#${ID_SUMMARY_CONTENT} div`);
                if (oldContentSummBox) {
                    oldContentSummBox.remove();
                }
                // start new analysis
                let summaryBox = $(`#${ID_SUMMARY_CONTENT}`);
                // unsupported
                let summaryHeader = `<div class="${CSS_CONTENT_DIV_TITLE}" style="background-color:${COL_UNUSUPP}">Unsupported</div>`;
                Func.searchMacros(MACR_UNSUPP, summaryBox, summaryHeader, startPoint, isEditMode);
                // currently in discussion
                summaryHeader = `<div class="${CSS_CONTENT_DIV_TITLE}" style="background-color:${COL_MAYBE}">Maybe</div>`;
                Func.searchMacros(MACR_MAYBE, summaryBox, summaryHeader, startPoint, isEditMode);
                // transitioned
                summaryHeader = `<div class="${CSS_CONTENT_DIV_TITLE}" style="background-color:${COL_TRANSITION}">Transitioning</div>`;
                Func.searchMacros(MACR_TRANSITION, summaryBox, summaryHeader, startPoint, isEditMode);
            } catch (error) {
                App.err(error, C_APP_TITLE, 'analyzeSummBox');
            } finally {
                App.cursorOff();
            }
            App.log('end', C_APP_TITLE, 'analyzeSummBox');
        },
        searchMacros: function (macroList, summaryBox, summaryHeader, startPoint, isEditMode) {
            App.log('start', C_APP_TITLE, 'searchMacros');
            let found = false;
            summaryBox.append(`<div class="${CSS_CONTENT_DIV_HEADER}">${summaryHeader}</div><div></div><div></div>`);
            macroList.forEach((transition, macro, arr) => {
                let macroSelector = $(startPoint).find(`*[data-macro-name="${macro}"]`);
                let foundMacros = $(macroSelector);
                if (foundMacros) {
                    App.dbg(`${macro}: ${foundMacros.length}`, C_APP_TITLE, 'searchMacros', (foundMacros.length < 1 ? 5 : 0));
                    if (foundMacros.length > 0) {
                        found = true;
                        summaryBox.append(
                            `<div class="${CSS_CONTENT_DIV_ENTRY}">${macro}</div><div class="${CSS_CONTENT_DIV_ENTRY}">${transition}</div><div class="${CSS_CONTENT_DIV_ENTRY}">${foundMacros.length}</div>`
                            )
                        if (!isEditMode) {
                            foundMacros.attr('title', macro);
                        }
                    }
                }
            });
            if (!found) {
                summaryBox.append(`<div class="${CSS_CONTENT_DIV_ENTRY}">-</div><div></div><div></div>`);
            }
            App.log('end', C_APP_TITLE, 'searchMacros');
        },
        clearAnalyze: function () {
            App.log('start', C_APP_TITLE, 'clearAnalyze');
            try {
                let oldContentSummBox = $(`#${ID_SUMMARY_CONTENT} div`);
                if (oldContentSummBox) {
                    oldContentSummBox.remove();
                }
                let [
                    startPoint,
                    isEditMode
                ] = Func.getPageRoot(document.location);
                if (isEditMode) {
                    let startPointCss = startPoint.find('head');
                    if (startPointCss) {
                        startPointCss.find(`#${ID_STYLETAG_ANALYSIS}`).remove();
                    }
                } else {
                    $(`#${ID_STYLETAG_ANALYSIS}`).remove();
                }
            } catch (error) {
                App.err(error, C_APP_TITLE, 'clearAnalyze');
            } finally {
                App.cursorOff();
            }
            App.log('end', C_APP_TITLE, 'clearAnalyze');
        },
        closeSummBox: function () {
            App.log('start', C_APP_TITLE, 'closeSummBox');
            try {
                Func.clearAnalyze();
                $(`#${ID_STYLETAG_SUMMARY}`).remove();
                $(`#${ID_SUMMARY_CONTAINER}`).remove();
            } catch (error) {
                App.err(error, C_APP_TITLE, 'closeSummBox');
            } finally {
                App.cursorOff();
            }
            App.log('end', C_APP_TITLE, 'closeSummBox');
        }
    };
    // Starting app
    const App = {
        A_DBG: false,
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
        getTag: function (tagName) {
            let found = document.getElementsByTagName(tagName);
            if (found && found.length > 0) {
                found = found[0];
            } else {
                found = null;
            }
            return found;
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
            if (App.A_DBG && window.console) {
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
            App.getTag('body').style.cursor = 'progress';
        },
        cursorOff: function () {
            App.getTag('body').style.cursor = 'default';
        },
        toggleExpand: function (btnPressed, target, targetChild, targetChildShrinkDisplay) {
            try {
                if (btnPressed && target) {
                    let newMaxHeight;
                    let newHeight;
                    let newCaption;
                    let newDisplay;
                    if (btnPressed.innerHTML === App.A_EXPAND_BTN_CAPTION) {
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
                    target.style.maxHeight = newMaxHeight;
                    target.style.height = newHeight;
                    if (targetChild) {
                        targetChild.style.display = newDisplay;
                    }
                    btnPressed.innerHTML = newCaption;
                }
            } catch (error) {
                App.err(error, C_APP_TITLE, 'toggleExpand');
            }
        },
        createCss: function (startPointCss, tagId, cssStyles, isCssClazz) {
            App.dbg('start', C_APP_TITLE, 'createCss');
            if (!startPointCss instanceof Element) {
                startPointCss = startPointCss.get(0);
            }
            if (startPointCss) {
                try {
                    let styleTag = document.createElement('style');
                    Object.assign(styleTag, {
                        id: tagId
                    });
                    if (styleTag) {
                        let stylePrefix = isCssClazz ? '.' : '';
                        App.dbg(`stylePrefix "${stylePrefix}"`, C_APP_TITLE, 'createCss');
                        cssStyles.forEach((styleText, cssStyle) => {
                            App.dbg(`cssStyle "${cssStyle}"`, C_APP_TITLE, 'createCss');
                            let styleEntry = `${stylePrefix}${cssStyle} {${styleText}}\n`;
                            App.dbg(`styleEntry ` + App.toString(styleEntry), C_APP_TITLE, 'createCss');
                            styleTag.innerText += styleEntry;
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
    };
    // Init App
    const Init = {
        start: function () {
            App.start();
        }
    };
    Init.start();
})();