// ==UserScript==
// @name            Hide Projectdoc Toolbox
// @description     Removes the Projectdoc Toolbox templates from the "Create.." menu
// @description:de  Entfernt die Vorlagen der Projectdoc Toolbox aus dem "Create.." menu
// @tag             Atlassian
// @tag             Confluence
// @tag             Datacenter
// @tag             Layout-Modification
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
                        function hideElements($element) {
                            if ($element) {
                                $element.css("display", "none");
                            }
                        }

                        function hideSpaceBlueprints() {
                            const $templateElements = AJS.$('#create-dialog .templates .template[data-blueprint-module-complete-key*="projectdoc"][data-create-result="space"]');
                            hideElements($templateElements);
                        }

                        function hidePageBlueprints() {
                            const $templateElements = AJS.$('#create-dialog .templates .template[data-blueprint-module-complete-key*="projectdoc"]:not([data-create-result="space"])');
                            hideElements($templateElements);
                        }

                        function hideMacros() {
                            const $macroElements = AJS.$('#select-macro-page .dialog-page-body .macro-list-item[id*="projectdoc"]');
                            hideElements($macroElements);
                        }

                        function hideAutocompleteMacros() {
                            const $macroElements = AJS.$('li>a[class*="autocomplete-macro-projectdoc"]');
                            if ($macroElements) {
                                $macroElements.parent().css("display", "none");
                            }
                        }

                        hideSpaceBlueprints();
                        hidePageBlueprints();
                        hideMacros();
                        hideAutocompleteMacros();
                    });
                } else {
                    AJS.log("WARN: AJS not found in context, therefore no adjustment due to modifications.");
                }
            };
            const observer = new MutationObserver(callback);
            observer.observe(targetNode, config);
        } else {
            AJS.log("WARN: No body element found, modifications on this document are not tracked.");
        }
    });
})();