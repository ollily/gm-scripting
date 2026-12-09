// ==UserScript==
// @name            Create with template
// @description     Removes the "Create" button from the Confuence main menu
// @description:de  Entfernt die "Create" Schaltfläche vom Confluence Hauptmenü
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
// @updateURL       https://cdn.jsdelivr.net/gh/ollily/gm-scripting/create-with-tpl/create-with-tpl.user.js
// @downloadURL     https://cdn.jsdelivr.net/gh/ollily/gm-scripting/create-with-tpl/create-with-tpl.user.js
// @source          https://github.com/ollily/gm-scripting/create-with-tpl/create-with-tpl.user.js
// @icon            https://www.smartics.eu/img/favicon.ico
// @namespace       https://www.smartics.eu/
// @run-at          document-idle
// @version         0.01.000
// @require         https://cdn.jsdelivr.net/gh/ollily/gm-common/gm_tools/jquery/jquery-3.x-git.slim.min.js
// ==/UserScript==
//
(function() {
    AJS.toInit(function() {
        const $quickCreateButton = AJS.$('#quick-create-page-button');
        if ($quickCreateButton.length) {
            $quickCreateButton.hide();
            const $createButton = AJS.$('#create-page-button');
            if ($createButton.length) {
                $createButton.text("Create ...");

                $(document).on('keydown', null, 'c', function() {
                    $createButton.click();
                });
            }
        }
    });
})();