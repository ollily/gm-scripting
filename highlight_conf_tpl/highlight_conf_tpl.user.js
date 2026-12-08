// ==UserScript==
// @name            Highlight Confluence Templates
// @description     Colorize templates in the "Create.."- menu by addon 
// @description:de  Hinterlegt die Vorlagen im "Create.."-Menu mit einer Farbe, abhängig vom Addon
// @tag             Atlassian
// @tag             Confluence
// @tag             Template
// @tag             Datacenter
// @tag             Cloud
// @author          ollily
// @license         Apache License, Version 2.0
// @license         https://www.apache.org/licenses/LICENSE-2.0.txt
// @homepageURL     https://ollily.github.io/gm-scripting/
// @supportURL      https://github.com/ollily/gm-scripting/issues
// @updateURL       https://cdn.jsdelivr.net/gh/ollily/gm-scripting/dep_conf_macros/highlight_conf_tpl.user.js
// @downloadURL     https://cdn.jsdelivr.net/gh/ollily/gm-scripting/dep_conf_macros/highlight_conf_tpl.user.js
// @source          https://github.com/ollily/gm-scripting/dep_conf_macros/highlight_conf_tpl.user.js
// @icon            https://glowa-net.de/favicon.ico
// @namespace       http://coding.glowa-net.com
// @run-at          document-idle
// @version         0.01.000
// @require         https://releases.jquery.com/git/jquery-3.x-git.slim.min.js
// @include         /^https://.*\..*/spaces/.+$/
// @include         /^https://.*\..*/pages/resumedraft\.action.+$/
// @include         /^https://.*\..*/pages/editpage\.action.+$/
// @include         /^https://.*\..*/pages/createpage\.action.+$/
// ==/UserScript==
//
AJS.toInit(function() {
    const bodyNodes = document.getElementsByTagName('body');
    if (bodyNodes.length > 0) {
        const targetNode = bodyNodes[0];
        const config = {
            attributes: true,
            childList: true,
            subtree: true
        };
        const callback = function(_mutationsList, _observer) {
            if (AJS) {
                AJS.toInit(function() {
                    function markElements($elementSel, $color) {
                        const $element = AJS.$($elementSel);
                        if ($element && $element.size() > 0) {
                            $element.css("background-color", $color);
                            $element.css("border-radius", "5px");
                            $element.css("padding", "2px 3px");
                        }
                    }

                    function addLogo($elementSel) {
                        const $element = AJS.$($elementSel);
                        if ($element && $element.size() > 0) {
                            $element.addClass("asys-logo-64-bg");
                            $element.css("border-radius", "5px");
                            $element.css("border", "1px solid var(--asys-blue-1st)");
                            $element.css("padding", "2px 3px");
                        }
                    }

                    function markCoreBlueprints() {
                        const $templateElements = '#create-dialog .templates .template[data-blueprint-module-complete-key*="de.smartics.atlassian.confluence.smartics-projectdoc-confluence-space-core"]:not([data-create-result="space"]) img';
                        const $textColor = "darkorange";
                        markElements($templateElements, $textColor);
                    }

                    function markPMBlueprints() {
                        const $templateElements = '#create-dialog .templates .template[data-blueprint-module-complete-key*="de.smartics.atlassian.confluence.smartics-projectdoc-confluence-space-prjmgmt"]:not([data-create-result="space"]) img';
                        const $textColor = "darkgreen";
                        markElements($templateElements, $textColor);
                    }

                    function markSoftwareBlueprints() {
                        const $templateElements = '#create-dialog .templates .template[data-blueprint-module-complete-key*="de.smartics.atlassian.confluence.smartics-projectdoc-confluence-space-swdev"]:not([data-create-result="space"]) img';
                        const $textColor = "indigo";
                        markElements($templateElements, $textColor);
                    }

                    function markCustomTemplates() {
                        const $templateElements = '#create-dialog .templates label.template span.icon-content-template-large';
                        addLogo($templateElements);
                    }
                    if (AJS.$("#create-dialog").size() > 0) {
                        markCoreBlueprints();
                        markPMBlueprints();
                        markSoftwareBlueprints();
                        markCustomTemplates();
                    }
                });
            }
        }
        const observer = new MutationObserver(callback);
        observer.observe(targetNode, config);
    }
});