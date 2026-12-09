// modules are defined as an array
// [ module function, map of requires ]
//
// map of requires is short require name -> numeric require
//
// anything defined in a previous bundle is accessed via the
// orig method which is the require for previous bundles

(function (modules, entry, mainEntry, parcelRequireName, globalName) {
  /* eslint-disable no-undef */
  var globalObject =
    typeof globalThis !== 'undefined'
      ? globalThis
      : typeof self !== 'undefined'
      ? self
      : typeof window !== 'undefined'
      ? window
      : typeof global !== 'undefined'
      ? global
      : {};
  /* eslint-enable no-undef */

  // Save the require from previous bundle to this closure if any
  var previousRequire =
    typeof globalObject[parcelRequireName] === 'function' &&
    globalObject[parcelRequireName];

  var cache = previousRequire.cache || {};
  // Do not use `require` to prevent Webpack from trying to bundle this call
  var nodeRequire =
    typeof module !== 'undefined' &&
    typeof module.require === 'function' &&
    module.require.bind(module);

  function newRequire(name, jumped) {
    if (!cache[name]) {
      if (!modules[name]) {
        // if we cannot find the module within our internal map or
        // cache jump to the current global require ie. the last bundle
        // that was added to the page.
        var currentRequire =
          typeof globalObject[parcelRequireName] === 'function' &&
          globalObject[parcelRequireName];
        if (!jumped && currentRequire) {
          return currentRequire(name, true);
        }

        // If there are other bundles on this page the require from the
        // previous one is saved to 'previousRequire'. Repeat this as
        // many times as there are bundles until the module is found or
        // we exhaust the require chain.
        if (previousRequire) {
          return previousRequire(name, true);
        }

        // Try the node require function if it exists.
        if (nodeRequire && typeof name === 'string') {
          return nodeRequire(name);
        }

        var err = new Error("Cannot find module '" + name + "'");
        err.code = 'MODULE_NOT_FOUND';
        throw err;
      }

      localRequire.resolve = resolve;
      localRequire.cache = {};

      var module = (cache[name] = new newRequire.Module(name));

      modules[name][0].call(
        module.exports,
        localRequire,
        module,
        module.exports,
        globalObject
      );
    }

    return cache[name].exports;

    function localRequire(x) {
      var res = localRequire.resolve(x);
      return res === false ? {} : newRequire(res);
    }

    function resolve(x) {
      var id = modules[name][1][x];
      return id != null ? id : x;
    }
  }

  function Module(moduleName) {
    this.id = moduleName;
    this.bundle = newRequire;
    this.exports = {};
  }

  newRequire.isParcelRequire = true;
  newRequire.Module = Module;
  newRequire.modules = modules;
  newRequire.cache = cache;
  newRequire.parent = previousRequire;
  newRequire.register = function (id, exports) {
    modules[id] = [
      function (require, module) {
        module.exports = exports;
      },
      {},
    ];
  };

  Object.defineProperty(newRequire, 'root', {
    get: function () {
      return globalObject[parcelRequireName];
    },
  });

  globalObject[parcelRequireName] = newRequire;

  for (var i = 0; i < entry.length; i++) {
    newRequire(entry[i]);
  }

  if (mainEntry) {
    // Expose entry point to Node, AMD or browser globals
    // Based on https://github.com/ForbesLindesay/umd/blob/master/template.js
    var mainExports = newRequire(mainEntry);

    // CommonJS
    if (typeof exports === 'object' && typeof module !== 'undefined') {
      module.exports = mainExports;

      // RequireJS
    } else if (typeof define === 'function' && define.amd) {
      define(function () {
        return mainExports;
      });

      // <script>
    } else if (globalName) {
      this[globalName] = mainExports;
    }
  }
})({"65cWI":[function(require,module,exports,__globalThis) {
var _buttons = require("./buttons");
var _panels = require("./vue/panels");
var _dialogs = require("./vue/dialogs");
console.log("Bacnet manager plugin loaded 11111111111");

},{"./buttons":"5bko2","./vue/panels":"gA4J1","./vue/dialogs":"7BlnD"}],"5bko2":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "discoverNetworkBtn", ()=>(0, _discoverBtnDefault.default));
parcelHelpers.export(exports, "createNetworkContext", ()=>(0, _createNetworkContextDefault.default));
parcelHelpers.export(exports, "createSubNetworkBtn", ()=>(0, _createSubNetworkDefault.default));
parcelHelpers.export(exports, "addOrganBtn", ()=>// startBtn,
    // stopBtn,
    // editTimeIntervalBtn,
    (0, _addOrganDefault.default));
parcelHelpers.export(exports, "linkProfilToBmsDevice", ()=>(0, _linkProfilDefault.default));
parcelHelpers.export(exports, "unLinkProfilToBmsDevice", ()=>(0, _unLinkProfilDefault.default));
parcelHelpers.export(exports, "locateBimObject", ()=>// linkDeviceToBim,
    (0, _locateBimObjectDefault.default));
parcelHelpers.export(exports, "createBacnetValue", ()=>(0, _createBacnetValueDefault.default));
parcelHelpers.export(exports, "createDeviceBtn", ()=>(0, _createDeviceDefault.default));
parcelHelpers.export(exports, "generateTreeFromProfileBtn", ()=>(0, _generateTreeFromProfileDefault.default));
parcelHelpers.export(exports, "manageMonitoring", ()=>(0, _monitoringDefault.default));
parcelHelpers.export(exports, "indicatorDetails", ()=>(0, _indicatorDetailsDefault.default));
parcelHelpers.export(exports, "organBacnetMonitor", ()=>(0, _organBacnetMonitorDefault.default));
var _discoverBtn = require("./bacnet/discoverBtn");
var _discoverBtnDefault = parcelHelpers.interopDefault(_discoverBtn);
// import startBtn from "./bacnet/resume";
// import stopBtn from "./bacnet/stop";
// import editTimeIntervalBtn from "./bacnet/editTimeInterval";
// import linkDeviceToBim from "./viewer/linkDeviceToBim";
var _locateBimObject = require("./bacnet/locateBimObject");
var _locateBimObjectDefault = parcelHelpers.interopDefault(_locateBimObject);
var _createNetworkContext = require("./viewer/createNetworkContext");
var _createNetworkContextDefault = parcelHelpers.interopDefault(_createNetworkContext);
var _addOrgan = require("./viewer/addOrgan");
var _addOrganDefault = parcelHelpers.interopDefault(_addOrgan);
var _linkProfil = require("./viewer/linkProfil");
var _linkProfilDefault = parcelHelpers.interopDefault(_linkProfil);
var _unLinkProfil = require("./viewer/unLinkProfil");
var _unLinkProfilDefault = parcelHelpers.interopDefault(_unLinkProfil);
var _createBacnetValue = require("./bacnet/createBacnetValue");
var _createBacnetValueDefault = parcelHelpers.interopDefault(_createBacnetValue);
var _createDevice = require("./bacnet/createDevice");
var _createDeviceDefault = parcelHelpers.interopDefault(_createDevice);
var _generateTreeFromProfile = require("./bacnet/generateTreeFromProfile");
var _generateTreeFromProfileDefault = parcelHelpers.interopDefault(_generateTreeFromProfile);
var _monitoring = require("./bacnet/monitoring");
var _monitoringDefault = parcelHelpers.interopDefault(_monitoring);
var _indicatorDetails = require("./bacnet/indicatorDetails");
var _indicatorDetailsDefault = parcelHelpers.interopDefault(_indicatorDetails);
var _organBacnetMonitor = require("./bacnet/organBacnetMonitor");
var _organBacnetMonitorDefault = parcelHelpers.interopDefault(_organBacnetMonitor);
var _createSubNetwork = require("./bacnet/createSubNetwork");
var _createSubNetworkDefault = parcelHelpers.interopDefault(_createSubNetwork);

},{"./bacnet/discoverBtn":"2iu5s","./bacnet/locateBimObject":"azeLT","./viewer/createNetworkContext":"bok8O","./viewer/addOrgan":"h1fi4","./viewer/linkProfil":"eQe0O","./viewer/unLinkProfil":"2tUaO","./bacnet/createBacnetValue":"4qO1F","./bacnet/createDevice":"79cQv","./bacnet/generateTreeFromProfile":"evC8i","./bacnet/monitoring":"lKeHH","./bacnet/indicatorDetails":"lY1fd","./bacnet/organBacnetMonitor":"bRcL8","./bacnet/createSubNetwork":"2UsDB","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"2iu5s":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _spinalEnvViewerContextMenuService = require("spinal-env-viewer-context-menu-service");
var _spinalEnvViewerGraphService = require("spinal-env-viewer-graph-service");
var _spinalModelBacnet = require("spinal-model-bacnet");
var _spinalModelBmsnetwork = require("spinal-model-bmsnetwork");
var _constants = require("../constants");
var _utilities = require("../../js/utilities");
var _utilitiesDefault = parcelHelpers.interopDefault(_utilities);
const { spinalPanelManagerService } = require("9094fddb5aafaaaf");
class DiscoverNetworkBtn extends (0, _spinalEnvViewerContextMenuService.SpinalContextApp) {
    constructor(){
        super("Discover and Create BMS subnetwork", "This button allows to discover network and create", {
            icon: "network_check",
            icon_type: "in",
            backgroundColor: "#FF0000",
            fontColor: "#FFFFFF"
        });
    }
    async isShown(option) {
        const typeSelected = option.selectedNode.type.get();
        if (typeSelected === (0, _spinalModelBacnet.BACNET_ORGAN_TYPE)) return true;
        if (typeSelected !== (0, _spinalModelBmsnetwork.SpinalBmsNetwork).nodeTypeName) return -1;
        const id = option.selectedNode.id.get();
        const contextId = option.context.id.get();
        const node = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(id);
        const context = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(contextId);
        const organ = await (0, _utilitiesDefault.default).getOrgan(node, context);
        return organ && organ.getType().get() == (0, _spinalModelBacnet.BACNET_ORGAN_TYPE) ? true : -1;
    }
    async action(option) {
        const selectedNode = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(option.selectedNode.id.get());
        const context = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(option.context.id.get());
        const organ = await (0, _utilitiesDefault.default).getOrgan(selectedNode, context);
        let networkInfo = null;
        if (selectedNode.getType().get() === (0, _spinalModelBmsnetwork.SpinalBmsNetwork).nodeTypeName) networkInfo = selectedNode.info.get();
        const params = {
            graph: (0, _spinalEnvViewerGraphService.SpinalGraphService).getGraph(),
            context,
            organ,
            networkInfo
        };
        spinalPanelManagerService.openPanel("discoverNetworkPanel", params);
    }
}
const discoverNetworkBtn = new DiscoverNetworkBtn();
(0, _spinalEnvViewerContextMenuService.spinalContextMenuService).registerApp((0, _constants.SIDEBAR), discoverNetworkBtn, [
    3
]);
exports.default = discoverNetworkBtn;

},{"spinal-env-viewer-context-menu-service":"kHlxv","spinal-env-viewer-graph-service":"9n7zp","9094fddb5aafaaaf":"7Uw4d","spinal-model-bacnet":"fxyeC","spinal-model-bmsnetwork":"gzkbg","../constants":"9IV3g","../../js/utilities":"3JXbK","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"7Uw4d":[function(require,module,exports,__globalThis) {
/*
 * Copyright 2018 SpinalCom - www.spinalcom.com
 *
 * This file is part of SpinalCore.
 *
 * Please read all of the following terms and conditions
 * of the Free Software license Agreement ("Agreement")
 * carefully.
 *
 * This Agreement is a legally binding contract between
 * the Licensee (as defined below) and SpinalCom that
 * sets forth the terms and conditions that govern your
 * use of the Program. By installing and/or using the
 * Program, you agree to abide by all the terms and
 * conditions stated or referenced herein.
 *
 * If you do not agree to abide by these terms and
 * conditions, do not demonstrate your acceptance and do
 * not install or use the Program.
 * You should have received a copy of the license along
 * with this file. If not, see
 * <http://resources.spinalcom.com/licenses.pdf>.
 */ var global = arguments[3];
const G_root = typeof window == "undefined" ? global : window;
const SpinalPanelManagerService = require("8b71a79dcc12420e");
const SpinalPanelApp = require("e47c36529e942a76");
if (typeof G_root.spinal === "undefined") G_root.spinal = {};
if (typeof G_root.spinal.spinalPanelManagerService === "undefined") G_root.spinal.spinalPanelManagerService = new SpinalPanelManagerService();
const SpinalMountExtention = require("cfd4c6200ba55765")(G_root.spinal.spinalPanelManagerService, SpinalPanelApp);
module.exports = {
    spinalPanelManagerService: G_root.spinal.spinalPanelManagerService,
    SpinalPanelApp,
    SpinalMountExtention,
    install (Vue) {
        Vue.prototype.$spinalPanelManagerService = G_root.spinal.spinalPanelManagerService;
    }
};

},{"8b71a79dcc12420e":"h7sS1","e47c36529e942a76":"cvBJ6","cfd4c6200ba55765":"9SKSV"}],"h7sS1":[function(require,module,exports,__globalThis) {
/*
 * Copyright 2018 SpinalCom - www.spinalcom.com
 *
 * This file is part of SpinalCore.
 *
 * Please read all of the following terms and conditions
 * of the Free Software license Agreement ("Agreement")
 * carefully.
 *
 * This Agreement is a legally binding contract between
 * the Licensee (as defined below) and SpinalCom that
 * sets forth the terms and conditions that govern your
 * use of the Program. By installing and/or using the
 * Program, you agree to abide by all the terms and
 * conditions stated or referenced herein.
 *
 * If you do not agree to abide by these terms and
 * conditions, do not demonstrate your acceptance and do
 * not install or use the Program.
 * You should have received a copy of the license along
 * with this file. If not, see
 * <http://resources.spinalcom.com/licenses.pdf>.
 */ /**
 *  Containter like service to register and get applications relative to a hookname
 *
 * @property {object} panels key = panelName, value = an instance of SpinalPanelApp
 * @class SpinalPanelManagerService
 */ class SpinalPanelManagerService {
    /**
   *Creates an instance of SpinalPanelManagerService.
   * @memberof SpinalPanelManagerService
   */ constructor(){
        this.panels = {};
    }
    /**
   * method to register an Panel Application
   *
   * @param {string} panelName the name of the panel
   * @param {SpinalPanelApp} spinalPanelApp the application
   * @memberof SpinalPanelManagerService
   */ registerPanel(panelName, spinalPanelApp) {
        this.panels[panelName] = spinalPanelApp;
    }
    /**
   *
   *
   * @param {*} panelName
   * @param {*} option
   * @returns {bool}
   * @memberof SpinalPanelManagerService
   */ openPanel(panelName, option) {
        if (typeof this.panels[panelName] !== "undefined") return this.panels[panelName].openPanel(option);
        return false;
    }
    /**
   *
   *
   * @param {*} panelName
   * @param {*} option
   * @returns {bool}
   * @memberof SpinalPanelManagerService
   */ closePanel(panelName, option) {
        if (typeof this.panels[panelName] !== "undefined") return this.panels[panelName].closePanel(option);
        return false;
    }
    /**
   *
   *
   * @param {*} panelName
   * @param {*} option
   * @returns {bool}
   * @memberof SpinalPanelManagerService
   */ tooglePanel(panelName, option) {
        if (typeof this.panels[panelName] !== "undefined") return this.panels[panelName].tooglePanel(option);
        return false;
    }
}
module.exports = SpinalPanelManagerService;

},{}],"cvBJ6":[function(require,module,exports,__globalThis) {
/*
 * Copyright 2018 SpinalCom - www.spinalcom.com
 *
 * This file is part of SpinalCore.
 *
 * Please read all of the following terms and conditions
 * of the Free Software license Agreement ("Agreement")
 * carefully.
 *
 * This Agreement is a legally binding contract between
 * the Licensee (as defined below) and SpinalCom that
 * sets forth the terms and conditions that govern your
 * use of the Program. By installing and/or using the
 * Program, you agree to abide by all the terms and
 * conditions stated or referenced herein.
 *
 * If you do not agree to abide by these terms and
 * conditions, do not demonstrate your acceptance and do
 * not install or use the Program.
 * You should have received a copy of the license along
 * with this file. If not, see
 * <http://resources.spinalcom.com/licenses.pdf>.
 */ /**
 * Base interface like class of a panel
 *
 * @class SpinalPanelApp
 */ class SpinalPanelApp {
    constructor(){}
    openPanel(option) {}
    closePanel(option) {}
    tooglePanel(option) {}
}
module.exports = SpinalPanelApp;

},{}],"9SKSV":[function(require,module,exports,__globalThis) {
/*
 * Copyright 2018 SpinalCom - www.spinalcom.com
 *
 * This file is part of SpinalCore.
 *
 * Please read all of the following terms and conditions
 * of the Free Software license Agreement ("Agreement")
 * carefully.
 *
 * This Agreement is a legally binding contract between
 * the Licensee (as defined below) and SpinalCom that
 * sets forth the terms and conditions that govern your
 * use of the Program. By installing and/or using the
 * Program, you agree to abide by all the terms and
 * conditions stated or referenced herein.
 *
 * If you do not agree to abide by these terms and
 * conditions, do not demonstrate your acceptance and do
 * not install or use the Program.
 * You should have received a copy of the license along
 * with this file. If not, see
 * <http://resources.spinalcom.com/licenses.pdf>.
 */ function configInit(option) {
    const cfg = {};
    if (!option.vueMountComponent) throw new Error("mount : missing option vueMountComponent");
    cfg.name = option.name || "SpinalMount";
    cfg.vueMountComponent = option.vueMountComponent;
    cfg.parentContainer = option.parentContainer || document.body;
    return cfg;
}
function getDialog() {
    if (!this.dialog) {
        this.dialog = document.createElement("div");
        const _compo = document.createElement("div");
        this.dialog.className = "spinal-modal-container";
        this.cfg.parentContainer.appendChild(this.dialog);
        this.dialog.appendChild(_compo);
        this.compoment = new this.cfg.vueMountComponent({
            propsData: {
                onFinised: this.onFinised.bind(this)
            }
        }).$mount(_compo);
    }
    return this.dialog;
}
/**
 *
 * @param {*} spinalPanelManagerService
 * @param {*} SpinalPanelApp
 * @returns {object} { mount }
 */ module.exports = function(spinalPanelManagerService, SpinalPanelApp) {
    return {
        /**
```js
{
  name: "myCustomDialogName",
  vueMountComponent: Vue.extend(aVueCompomentDialog),
  parentContainer: document.body
}```
     *
     * @param {*} option
     */ mount (option) {
            let cfg = configInit(option);
            const SpinalMount = class extends SpinalPanelApp {
                constructor(){
                    super();
                    this.cfg = cfg;
                    this.dialog = null;
                    this.compoment = null;
                }
                openPanel(opt) {
                    getDialog.call(this);
                    this.compoment.opened(opt);
                }
                closePanel(opt) {
                    if (this.dialog !== null) {
                        this.compoment.removed(opt);
                        this.dialog.remove();
                        this.dialog = null;
                        this.compoment = null;
                    }
                }
                tooglePanel(opt) {
                    if (this.dialog !== null) this.closePanel(opt);
                    else this.openPanel(opt);
                }
                /**
         * called when dialog closed by the dialog itself
         */ onFinised(closeResult) {
                    this.closePanel(closeResult);
                }
            };
            let SpinalMountInstance = new SpinalMount();
            spinalPanelManagerService.registerPanel(cfg.name, SpinalMountInstance);
        }
    };
};

},{}],"9IV3g":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "SIDEBAR", ()=>SIDEBAR);
parcelHelpers.export(exports, "HEADERBAR", ()=>HEADERBAR);
const SIDEBAR = "GraphManagerSideBar";
const HEADERBAR = "GraphManagerTopBar";

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"3JXbK":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _spinalModelBmsnetwork = require("spinal-model-bmsnetwork");
var _spinalEnvViewerGraphService = require("spinal-env-viewer-graph-service");
var _spinalEnvViewerPluginDocumentationService = require("spinal-env-viewer-plugin-documentation-service");
var _spinalModelBacnet = require("spinal-model-bacnet");
var _spinalModelGraph = require("spinal-model-graph");
var _spinalEnvViewerPluginNetworkTreeService = require("spinal-env-viewer-plugin-network-tree-service");
var _spinalCoreConnectorjs = require("spinal-core-connectorjs");
const bacnet = require("40db74c829e45c23");
class Utils {
    static async getBmsDevices(context, selectedNode) {
        const type = selectedNode.getType().get();
        // if it's a device we return it directly
        if (type === (0, _spinalModelBmsnetwork.SpinalBmsDevice).nodeTypeName) return [
            selectedNode
        ];
        // if it's a network we return its children
        if (type === (0, _spinalModelBmsnetwork.SpinalBmsNetwork).nodeTypeName) return selectedNode.getChildren([
            (0, _spinalModelBmsnetwork.SpinalBmsDevice).relationName
        ]);
        // else we try to find the device in the context
        return selectedNode.findInContext(context, (node)=>{
            if (node.getType().get() === (0, _spinalModelBmsnetwork.SpinalBmsDevice).nodeTypeName) {
                (0, _spinalEnvViewerGraphService.SpinalGraphService)._addNode(node);
                return true;
            }
            return false;
        });
    }
    static async getNetwork(node, context) {
        const nodeType = node.getType().get();
        // if it's a network we return it directly
        if (nodeType === (0, _spinalModelBmsnetwork.SpinalBmsNetwork).nodeTypeName) return node;
        // if it's a device we try to find its parent network in the context
        return node.getParents([
            (0, _spinalModelBmsnetwork.SpinalBmsDevice).relationName
        ]).then((parents)=>{
            const networkFound = parents.find((el)=>{
                if (el && el.contextIds) return el.contextIds[context.getId().get()];
                return false;
            });
            if (networkFound) (0, _spinalEnvViewerGraphService.SpinalGraphService)._addNode(networkFound);
            return networkFound;
        });
    }
    static getOrgan(network, context) {
        return network.getParents([
            (0, _spinalModelBmsnetwork.SpinalBmsNetwork).relationName
        ]).then((parents)=>{
            const contextId = context.getId().get();
            return parents.find((parent)=>!!(parent && parent.contextIds && parent.contextIds[contextId]));
        });
    }
    static getListenerModel(device) {
        if (!device) return Promise.resolve(-1);
        return new Promise((resolve)=>{
            if (device.info.listener) return device.info.listener.load((data)=>resolve(data));
            resolve(-1);
        });
    }
    static async stopMonitoring(deviceId, argModel) {
        try {
            if (!this.hasProfilLinked(deviceId)) return -1;
            const model = argModel && argModel !== -1 ? argModel : await this.getModel(deviceId);
            if (model != -1) model.monitored.set(false);
        } catch (error) {
            console.error(error);
        }
    }
    static async getModel(deviceId) {
        const device = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(deviceId);
        if (!device) return -1;
        return this.getListenerModel(device);
    }
    static async getProfilIntervals(profilId) {
        const intervalsNodes = await (0, _spinalEnvViewerPluginNetworkTreeService.DeviceProfileUtilities).getIntervalNodes(profilId);
        if (!intervalsNodes) return [];
        return Promise.all(intervalsNodes.map(async (interval)=>({
                name: interval.name.get(),
                monitoring: await this.getSharedAttribute(interval),
                children: await this.getEndpointsObjectIds(interval)
            })));
    }
    static async getSharedAttribute(intervalNode) {
        const realNode = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(intervalNode.id.get());
        const attrs = await (0, _spinalEnvViewerPluginDocumentationService.serviceDocumentation).getAttributesByCategory(realNode, "Supervision");
        const obj = {};
        for(let i = 0; i < attrs.length; i++){
            const element = attrs[i];
            obj[element.label.get()] = element.value.get();
        }
        return obj;
    }
    static async getEndpointsObjectIds(intervalNode) {
        const nodeId = intervalNode.id.get();
        const profilItems = await (0, _spinalEnvViewerGraphService.SpinalGraphService).getChildren(nodeId, "hasIntervalTime");
        const promises = profilItems.map(async (profilItem)=>{
            return {
                name: profilItem.name.get(),
                instance: await this.getIDX(profilItem.id.get()),
                type: this._getBacnetObjectType(profilItem.type.get())
            };
        });
        return Promise.all(promises).then((result)=>{
            return result.flat();
        });
    }
    static _getBacnetObjectType(type) {
        const objectName = ("object_" + type.replace(/[A-Z]/g, (letter)=>`_${letter.toLowerCase()}`)).toUpperCase();
        return bacnet.enum.ObjectTypes[objectName];
    }
    static async getIDX(nodeId) {
        const realNode = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(nodeId);
        const attrs = await (0, _spinalEnvViewerPluginDocumentationService.serviceDocumentation).getAttributesByCategory(realNode, "default");
        const found = attrs.find((attr)=>attr.label.get() === "IDX");
        if (found) return parseInt(found.value.get()) + 1;
    // const cat = await serviceDocumentation.getCategoryByName(
    // realNode,
    // "default"
    // );
    // if (cat.element != undefined) {
    //   for (let i = 0; i < cat.element.length; i++) {
    //     const element = cat.element[i];
    //     if (element.label.get() === "IDX")
    //       return parseInt(element.value.get()) + 1;
    //   }
    // }
    }
    static hasProfilLinked(nodeId) {
        const realNode = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(nodeId);
        if (realNode.hasRelation("hasBacnetProfile", (0, _spinalModelGraph.SPINAL_RELATION_PTR_LST_TYPE))) return true;
        if (realNode.hasRelation("hasBacnetProfile", (0, _spinalModelGraph.SPINAL_RELATION_LST_PTR_TYPE))) return true;
        return false;
    }
    static async getProfilLinkedToDevice(device) {
        const profiles = await device.getChildren([
            "hasBacnetProfile"
        ]);
        if (profiles.length === 0) return;
        return profiles[0];
    // return SpinalGraphService.getChildren(device.id.get(), ["hasBacnetProfile"]).then((profils) => {
    //   const profil = profils[0];
    //   if (profil) {
    //     const profilId = profil.id.get();
    //     return SpinalGraphService.getRealNode(profilId);
    //   }
    //   // return result.map((el) => el.get());
    // });
    }
    static async createOrModifyListenerModel(graph, context, network, listenerModel, profile, organNode, deviceNode) {
        console.log("createOrModifyListenerModel", {
            listenerModel
        });
        if (listenerModel && listenerModel != -1) return this._modListenerModel(listenerModel, profile);
        return this._createListenerModel(graph, context, network, organNode, deviceNode, profile);
    }
    static _modListenerModel(listenerModel, newProfile) {
        if (!newProfile) return;
        if (listenerModel.profile) listenerModel.rem_attr("profile");
        listenerModel.add_attr({
            profile: new (0, _spinalCoreConnectorjs.Pbr)(newProfile)
        });
        return listenerModel;
    // if (!monitoringInfo) {
    //   listenerModel.monitored.set(false);
    //   return -1;
    // }
    // if (listenerModel.monitor)
    //   listenerModel.mod_attr("monitor", monitoringInfo);
    // else {
    //   listenerModel.add_attr({
    //     monitor: monitoringInfo,
    //   });
    // }
    // listenerModel.monitored.set(true);
    // return listenerModel;
    }
    static async _createListenerModel(graph, context, network, organ, deviceNode, profile) {
        if (!graph || !context || !organ || !network || !deviceNode || !profile) {
            console.error("Missing parameters to create listener model", {
                graph,
                context,
                organ,
                network,
                deviceNode,
                profile
            });
            return -1;
        }
        const spinalListener = new (0, _spinalModelBacnet.SpinalListenerModel)(graph, context, organ, network, deviceNode, profile);
        console.log("spinalListener", spinalListener);
        await spinalListener.addToGraph();
        return spinalListener;
    }
    static waitModelReady(model) {
        const globalThis = window;
        return new Promise((resolve, reject)=>{
            const timeId = setInterval(()=>{
                const isInvalid = !globalThis || !globalThis.FileSystem || !globalThis.FileSystem._objects || !model || !model._server_id;
                if (isInvalid) {
                    clearInterval(timeId);
                    resolve(model);
                    return;
                }
                if (globalThis.FileSystem._objects[model._server_id] === model) {
                    console.log("model ready", globalThis.FileSystem._objects[model._server_id]);
                    clearInterval(timeId);
                    resolve(model);
                }
            }, 300);
        });
    }
    static async consumeBatch(promises, batchSize = 10) {
        let index = 0;
        const result = [];
        while(index < promises.length){
            let endIndex = index + batchSize;
            if (promises.length <= endIndex) endIndex = promises.length;
            const slice = promises.slice(index, endIndex);
            const resProm = await Promise.all(slice.map((e)=>e()));
            result.push(...resProm);
            index = endIndex;
        }
        return result;
    }
}
exports.default = Utils;

},{"spinal-model-bmsnetwork":"gzkbg","spinal-env-viewer-graph-service":"9n7zp","spinal-env-viewer-plugin-documentation-service":"5rYVR","spinal-model-bacnet":"fxyeC","spinal-model-graph":"fkEXw","40db74c829e45c23":"38qYF","spinal-env-viewer-plugin-network-tree-service":"7oQhf","spinal-core-connectorjs":"2uyD7","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"azeLT":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _spinalEnvViewerContextMenuService = require("spinal-env-viewer-context-menu-service");
var _spinalEnvViewerGraphService = require("spinal-env-viewer-graph-service");
var _spinalModelBmsnetwork = require("spinal-model-bmsnetwork");
var _constants = require("spinal-env-viewer-plugin-forge/dist/Constants");
var _utilities = require("spinal-env-viewer-plugin-standard_button/js/utilities");
var _constants1 = require("../constants");
const { spinalPanelManagerService } = require("2f54b98bb861b8b7");
class LocateBimObjectBtn extends (0, _spinalEnvViewerContextMenuService.SpinalContextApp) {
    constructor(){
        super("Locate object linked in 3D model", "Locate object linked in 3D model", {
            icon: "pageview",
            icon_type: "in",
            backgroundColor: "#FF0000",
            fontColor: "#FFFFFF"
        });
    }
    async isShown(option) {
        const type = option.selectedNode.type.get();
        if (type === (0, _spinalModelBmsnetwork.SpinalBmsDevice).nodeTypeName || type === (0, _spinalModelBmsnetwork.SpinalBmsEndpoint).nodeTypeName) return true;
        return -1;
    }
    async action(option) {
        const id = option.selectedNode.id.get();
        const contextId = option.context.id.get();
        const parents = await (0, _spinalEnvViewerGraphService.SpinalGraphService).getParents(id, [
            (0, _spinalModelBmsnetwork.SpinalBmsDevice).relationName,
            (0, _spinalModelBmsnetwork.SpinalBmsEndpoint).relationName
        ]);
        const founds = parents.filter((el)=>el.type.get() === (0, _constants.BIM_OBJECT_TYPE)).map((el)=>(0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(el.id.get()));
        if (founds.length === 0) {
            window.alert("No bim object linked");
            return;
        }
        const viewer = window.spinal.ForgeViewer.viewer;
        (0, _utilities.utilities).sortBIMObjectByModel(founds).then((lstByModel)=>{
            let arrayToFit = [];
            for(let i = 0; i < lstByModel.length; i++){
                const element = lstByModel[i];
                for(let j = 0; j < element.model.modelScene.length; j++){
                    const scene = element.model.modelScene[j];
                    scene.model.selector.setSelection(element.dbid, scene.model, "selectOnly");
                    arrayToFit.push({
                        model: scene.model,
                        selection: element.dbid
                    });
                }
            }
            viewer.fitToView(arrayToFit);
        }).catch((err)=>{
            console.error(err);
        });
    }
}
const locateBimObjectBtn = new LocateBimObjectBtn();
(0, _spinalEnvViewerContextMenuService.spinalContextMenuService).registerApp((0, _constants1.SIDEBAR), locateBimObjectBtn, [
    3
]);
exports.default = locateBimObjectBtn;

},{"spinal-env-viewer-context-menu-service":"kHlxv","spinal-env-viewer-graph-service":"9n7zp","spinal-model-bmsnetwork":"gzkbg","spinal-env-viewer-plugin-forge/dist/Constants":"f3Ny6","spinal-env-viewer-plugin-standard_button/js/utilities":"ktewa","../constants":"9IV3g","2f54b98bb861b8b7":"7Uw4d","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"ktewa":[function(require,module,exports,__globalThis) {
/*
 * Copyright 2021 SpinalCom - www.spinalcom.com
 *
 * This file is part of SpinalCore.
 *
 * Please read all of the following terms and conditions
 * of the Free Software license Agreement ("Agreement")
 * carefully.
 *
 * This Agreement is a legally binding contract between
 * the Licensee (as defined below) and SpinalCom that
 * sets forth the terms and conditions that govern your
 * use of the Program. By installing and/or using the
 * Program, you agree to abide by all the terms and
 * conditions stated or referenced herein.
 *
 * If you do not agree to abide by these terms and
 * conditions, do not demonstrate your acceptance and do
 * not install or use the Program.
 * You should have received a copy of the license along
 * with this file. If not, see
 * <http://resources.spinalcom.com/licenses.pdf>.
 */ var _spinalEnvViewerGraphService = require("spinal-env-viewer-graph-service");
// import {
//   // ROOMS_CATEGORY_RELATION,
//   // ROOMS_TO_ELEMENT_RELATION,
//   // ROOMS_GROUP_RELATION,
//   // EQUIPMENTS_CATEGORY_RELATION,
//   // EQUIPMENTS_TO_ELEMENT_RELATION,
//   // EQUIPMENTS_GROUP_RELATION,
//   // ROOMS_GROUP_CONTEXT,
//   // ROOMS_GROUP,
//   // ROOMS_CATEGORY,
//   // EQUIPMENTS_GROUP_CONTEXT,
//   // EQUIPMENTS_CATEGORY,
//   // EQUIPMENTS_GROUP
//   groupService
// } from 'spinal-env-viewer-room-manager/services/service';
var _spinalEnvViewerPluginGroupManagerService = require("spinal-env-viewer-plugin-group-manager-service");
var _constants = require("spinal-env-viewer-context-geographic-service/build/constants");
var _spinalModelBmsnetwork = require("spinal-model-bmsnetwork");
var _spinalEnvViewerPluginNetworkTreeService = require("spinal-env-viewer-plugin-network-tree-service");
const SELECTrelationList = [
    (0, _constants.SITE_RELATION),
    (0, _constants.BUILDING_RELATION),
    (0, _constants.FLOOR_RELATION),
    (0, _constants.ZONE_RELATION),
    (0, _constants.ROOM_RELATION),
    (0, _constants.EQUIPMENT_RELATION),
    (0, _constants.REFERENCE_RELATION),
    `${(0, _constants.REFERENCE_RELATION)}.ROOM`,
    "hasBIMObject",
    // groupService.constants.CONTEXT_TO_CATEGORY_RELATION,
    // groupService.constants.CATEGORY_TO_GROUP_RELATION,
    // groupService.constants.GROUP_TO_ROOMS_RELATION,
    // groupService.constants.GROUP_TO_EQUIPMENTS_RELATION,
    // groupService.constants.GROUP_TO_ENDPOINT_RELATION,
    (0, _spinalEnvViewerPluginGroupManagerService.groupManagerService).constants.CONTEXT_TO_CATEGORY_RELATION,
    (0, _spinalEnvViewerPluginGroupManagerService.groupManagerService).constants.CATEGORY_TO_GROUP_RELATION,
    ...Object.values((0, _spinalEnvViewerPluginGroupManagerService.groupManagerService).constants.OLD_RELATIONS_TYPES),
    `groupHas${(0, _constants.ROOM_TYPE)}`,
    `groupHas${(0, _constants.EQUIPMENT_TYPE)}`,
    `groupHas${(0, _constants.SITE_TYPE)}`,
    `groupHas${(0, _constants.BUILDING_TYPE)}`,
    `groupHas${(0, _constants.FLOOR_TYPE)}`,
    `groupHas${(0, _constants.ZONE_TYPE)}`,
    `groupHas${(0, _spinalModelBmsnetwork.SpinalBmsEndpoint).nodeTypeName}`
];
const isShownParam = [
    (0, _constants.SITE_TYPE),
    (0, _constants.BUILDING_TYPE),
    (0, _constants.FLOOR_TYPE),
    (0, _constants.ZONE_TYPE),
    (0, _constants.ROOM_TYPE),
    (0, _constants.EQUIPMENT_TYPE),
    // ...groupService.constants.CONTEXTS_TYPES,
    // ...groupService.constants.GROUPS_TYPES,
    // groupService.constants.CATEGORY_TYPE
    ...Object.values((0, _spinalEnvViewerPluginGroupManagerService.groupManagerService).constants.OLD_CONTEXTS_TYPES),
    ...Object.values((0, _spinalEnvViewerPluginGroupManagerService.groupManagerService).constants.OLD_GROUPS_TYPES),
    (0, _spinalEnvViewerPluginGroupManagerService.groupManagerService).constants.CATEGORY_TYPE,
    `${(0, _constants.ROOM_TYPE)}Group`,
    `${(0, _constants.EQUIPMENT_TYPE)}Group`,
    `${(0, _constants.SITE_TYPE)}Group`,
    `${(0, _constants.BUILDING_TYPE)}Group`,
    `${(0, _constants.FLOOR_TYPE)}Group`,
    `${(0, _constants.ZONE_TYPE)}Group`,
    `${(0, _constants.ROOM_TYPE)}GroupContext`,
    `${(0, _constants.EQUIPMENT_TYPE)}GroupContext`,
    `${(0, _constants.SITE_TYPE)}GroupContext`,
    `${(0, _constants.BUILDING_TYPE)}GroupContext`,
    `${(0, _constants.FLOOR_TYPE)}GroupContext`,
    `${(0, _constants.ZONE_TYPE)}GroupContext`
];
const utilities = {
    async sortBIMObjectByModel (arrayOfBIMObject) {
        let arrayModel = [];
        for(const key in spinal.BimObjectService.mappingBimFileIdModelId)if (spinal.BimObjectService.mappingBimFileIdModelId.hasOwnProperty(key)) {
            const element = spinal.BimObjectService.mappingBimFileIdModelId[key];
            let obj = {
                dbid: [],
                model: element
            };
            arrayModel.push(obj);
        }
        for(let i = 0; i < arrayOfBIMObject.length; i++){
            (0, _spinalEnvViewerGraphService.SpinalGraphService)._addNode(arrayOfBIMObject[i]);
            let bim = (0, _spinalEnvViewerGraphService.SpinalGraphService).getNode(arrayOfBIMObject[i].info.id.get());
            try {
                let spinalModel = window.spinal.BimObjectService.mappingBimFileIdModelId[bim.bimFileId.get()];
                if (spinalModel) for(let j = 0; j < arrayModel.length; j++){
                    const element = arrayModel[j];
                    if (element.model.modelId === spinalModel.modelId) element.dbid.push(bim.dbid.get());
                }
            } catch (error) {
                console.error("skip node because bimFileId is not defined", error);
            }
        }
        return arrayModel;
    },
    organizeBimObjectForAggregateViewer (bimObjects, name_of_key) {
        const aggregate = bimObjects.reduce((res, el)=>{
            if (el.dbid && el.dbid.length > 0) for (const { model } of el.model.modelScene){
                let found = false;
                for (const item of res)if (item.model === model) {
                    item[name_of_key].push(...el.dbid);
                    found = true;
                }
                if (!found) res.push({
                    model,
                    [name_of_key]: Array.from(el.dbid)
                });
            }
            return res;
        }, []);
        return aggregate;
    }
};
module.exports = {
    SELECTrelationList,
    isShownParam,
    utilities
};

},{"spinal-env-viewer-graph-service":"9n7zp","spinal-env-viewer-plugin-group-manager-service":"tSLpq","spinal-env-viewer-context-geographic-service/build/constants":"eV0id","spinal-model-bmsnetwork":"gzkbg","spinal-env-viewer-plugin-network-tree-service":"7oQhf"}],"bok8O":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _spinalEnvViewerContextMenuService = require("spinal-env-viewer-context-menu-service");
var _constants = require("../constants");
const { spinalPanelManagerService } = require("c170226d89c4fd0b");
class CreateNetworkContextBtn extends (0, _spinalEnvViewerContextMenuService.SpinalContextApp) {
    constructor(){
        super("Create BMS network context", "This button allows to create network context", {
            icon: "network_check",
            icon_type: "in",
            backgroundColor: "#FF0000",
            fontColor: "#FFFFFF"
        });
    }
    isShown(option) {
        return Promise.resolve(true);
    }
    action(option) {
        spinalPanelManagerService.openPanel("createGTBNetworkContextDialog", option);
    }
}
const createNetworkContextBtn = new CreateNetworkContextBtn();
(0, _spinalEnvViewerContextMenuService.spinalContextMenuService).registerApp((0, _constants.HEADERBAR), createNetworkContextBtn, [
    3
]);
exports.default = createNetworkContextBtn;

},{"spinal-env-viewer-context-menu-service":"kHlxv","c170226d89c4fd0b":"7Uw4d","../constants":"9IV3g","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"h1fi4":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _spinalEnvViewerContextMenuService = require("spinal-env-viewer-context-menu-service");
var _constants = require("../../js/constants");
var _constants1 = require("../constants");
const { spinalPanelManagerService } = require("ad74e104cb543e4");
class AddOrganButton extends (0, _spinalEnvViewerContextMenuService.SpinalContextApp) {
    constructor(){
        super("Add Organ", "Add Organ", {
            icon: "add",
            icon_type: "in",
            backgroundColor: "#FF0000",
            fontColor: "#FFFFFF"
        });
    }
    isShown(option) {
        const selectedType = option.selectedNode.type.get();
        return Promise.resolve(selectedType === (0, _constants.CONTEXT_TYPE) ? true : -1);
    }
    action(option) {
        spinalPanelManagerService.openPanel("addOrganDialogDialog", option);
    }
}
const addOrganButton = new AddOrganButton();
(0, _spinalEnvViewerContextMenuService.spinalContextMenuService).registerApp((0, _constants1.SIDEBAR), addOrganButton, [
    3
]);
exports.default = addOrganButton;

},{"spinal-env-viewer-context-menu-service":"kHlxv","ad74e104cb543e4":"7Uw4d","../../js/constants":"b57yW","../constants":"9IV3g","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"b57yW":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "ObjectTypesCodeToName", ()=>ObjectTypesCodeToName);
parcelHelpers.export(exports, "NETWORK_TYPE", ()=>NETWORK_TYPE);
parcelHelpers.export(exports, "CONTEXT_TYPE", ()=>CONTEXT_TYPE);
parcelHelpers.export(exports, "MESSAGES", ()=>MESSAGES);
parcelHelpers.export(exports, "SENSOR_TYPES", ()=>SENSOR_TYPES);
const bacnet = require("e8b6adb8d4030a89");
const ObjectTypes = bacnet.enum.ObjectTypes;
const ObjectTypesCodeToName = Object.fromEntries(Object.entries(ObjectTypes).map(([key, value])=>[
        value,
        key
    ]));
const NETWORK_TYPE = "GTBNetwork";
const CONTEXT_TYPE = "Network";
const MESSAGES = {
    wait: {
        text: "waiting...",
        id: "waiting"
    },
    recover: {
        text: "recovering...",
        id: "recover"
    },
    success: {
        text: "success",
        id: "success"
    },
    error: {
        text: "fail",
        id: "error"
    }
};
const SENSOR_TYPES = [
    {
        name: "ANALOG INPUT",
        checked: true,
        value: ObjectTypes.OBJECT_ANALOG_INPUT,
        id: ObjectTypes.OBJECT_ANALOG_INPUT
    },
    {
        name: "ANALOG OUTPUT",
        checked: true,
        value: ObjectTypes.OBJECT_ANALOG_OUTPUT,
        id: ObjectTypes.OBJECT_ANALOG_OUTPUT
    },
    {
        name: "ANALOG VALUE",
        checked: true,
        value: ObjectTypes.OBJECT_ANALOG_VALUE,
        id: ObjectTypes.OBJECT_ANALOG_VALUE
    },
    {
        name: "BINARY INPUT",
        checked: true,
        value: ObjectTypes.OBJECT_BINARY_INPUT,
        id: ObjectTypes.OBJECT_BINARY_INPUT
    },
    {
        name: "BINARY OUTPUT",
        checked: true,
        value: ObjectTypes.OBJECT_BINARY_OUTPUT,
        id: ObjectTypes.OBJECT_BINARY_OUTPUT
    },
    {
        name: "BINARY VALUE",
        checked: true,
        value: ObjectTypes.OBJECT_BINARY_VALUE,
        id: ObjectTypes.OBJECT_BINARY_VALUE
    },
    {
        name: "BINARY LIGHTING OUTPUT",
        checked: true,
        value: ObjectTypes.OBJECT_BINARY_LIGHTING_OUTPUT,
        id: ObjectTypes.OBJECT_BINARY_LIGHTING_OUTPUT
    },
    {
        name: "MULTI STATE INPUT",
        checked: true,
        value: ObjectTypes.OBJECT_MULTI_STATE_INPUT,
        id: ObjectTypes.OBJECT_MULTI_STATE_INPUT
    },
    {
        name: "MULTI STATE OUTPUT",
        checked: true,
        value: ObjectTypes.OBJECT_MULTI_STATE_OUTPUT,
        id: ObjectTypes.OBJECT_MULTI_STATE_OUTPUT
    },
    {
        name: "MULTI STATE VALUE",
        checked: true,
        value: ObjectTypes.OBJECT_MULTI_STATE_VALUE,
        id: ObjectTypes.OBJECT_MULTI_STATE_VALUE
    },
    {
        name: "BITSTRING VALUE",
        checked: true,
        value: ObjectTypes.OBJECT_BITSTRING_VALUE,
        id: ObjectTypes.OBJECT_BITSTRING_VALUE
    },
    {
        name: "LOOP",
        checked: true,
        value: ObjectTypes.OBJECT_LOOP,
        id: ObjectTypes.OBJECT_LOOP
    }
];

},{"e8b6adb8d4030a89":"38qYF","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"eQe0O":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _spinalEnvViewerContextMenuService = require("spinal-env-viewer-context-menu-service");
var _spinalModelBmsnetwork = require("spinal-model-bmsnetwork");
var _spinalEnvViewerPanelManagerService = require("spinal-env-viewer-panel-manager-service");
var _spinalEnvViewerGraphService = require("spinal-env-viewer-graph-service");
var _spinalModelBacnet = require("spinal-model-bacnet");
var _utilities = require("../../js/utilities");
var _utilitiesDefault = parcelHelpers.interopDefault(_utilities);
var _constants = require("../constants");
class LinkProfilToBmsDevice extends (0, _spinalEnvViewerContextMenuService.SpinalContextApp) {
    constructor(){
        super("Link Bms device to Profil", "Link Bms device to Profil", {
            icon: "add_link",
            icon_type: "in",
            backgroundColor: "#FF0000",
            fontColor: "#FFFFFF"
        });
    }
    async isShown(option) {
        const type = option.selectedNode.type.get();
        if (type === (0, _spinalModelBacnet.BACNET_ORGAN_TYPE)) return true;
        if (type !== (0, _spinalModelBmsnetwork.SpinalBmsDevice).nodeTypeName && type !== (0, _spinalModelBmsnetwork.SpinalBmsNetwork).nodeTypeName) return -1;
        const id = option.selectedNode.id.get();
        const contextId = option.context.id.get();
        const node = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(id);
        const context = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(contextId);
        let network = await (0, _utilitiesDefault.default).getNetwork(node, context);
        if (!network) return -1;
        const organ = await (0, _utilitiesDefault.default).getOrgan(network, context);
        return organ && organ.getType().get() === (0, _spinalModelBacnet.BACNET_ORGAN_TYPE) ? true : -1;
    }
    async action(option) {
        const bmsContextId = option.context.id.get();
        const nodeId = option.selectedNode.id.get();
        // const bmsDevices = await getAllDevices(bmsContextId, nodeId);
        (0, _spinalEnvViewerPanelManagerService.spinalPanelManagerService).openPanel("linkProfilToBmsDeviceDialog", {
            bmsContextId,
            nodeId
        });
    }
}
const linkProfilToBmsDevice = new LinkProfilToBmsDevice();
(0, _spinalEnvViewerContextMenuService.spinalContextMenuService).registerApp((0, _constants.SIDEBAR), linkProfilToBmsDevice, [
    3
]);
exports.default = linkProfilToBmsDevice;

},{"spinal-env-viewer-context-menu-service":"kHlxv","spinal-model-bmsnetwork":"gzkbg","spinal-env-viewer-panel-manager-service":"7Uw4d","spinal-env-viewer-graph-service":"9n7zp","spinal-model-bacnet":"fxyeC","../../js/utilities":"3JXbK","../constants":"9IV3g","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"2tUaO":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _spinalEnvViewerContextMenuService = require("spinal-env-viewer-context-menu-service");
var _spinalModelBmsnetwork = require("spinal-model-bmsnetwork");
var _spinalEnvViewerPanelManagerService = require("spinal-env-viewer-panel-manager-service");
var _spinalModelBacnet = require("spinal-model-bacnet");
var _spinalEnvViewerGraphService = require("spinal-env-viewer-graph-service");
var _constants = require("../constants");
var _utilities = require("../../js/utilities");
var _utilitiesDefault = parcelHelpers.interopDefault(_utilities);
class UnLinkProfilToBmsDevice extends (0, _spinalEnvViewerContextMenuService.SpinalContextApp) {
    constructor(){
        super("unlink Bms device to Profil", "unlink Bms device to Profil", {
            icon: "link_off",
            icon_type: "in",
            backgroundColor: "#FF0000",
            fontColor: "#FFFFFF"
        });
    }
    async isShown(option) {
        const type = option.selectedNode.type.get();
        if (type === (0, _spinalModelBacnet.BACNET_ORGAN_TYPE)) return true;
        if (type !== (0, _spinalModelBmsnetwork.SpinalBmsDevice).nodeTypeName && type !== (0, _spinalModelBmsnetwork.SpinalBmsNetwork).nodeTypeName) return -1;
        const id = option.selectedNode.id.get();
        const contextId = option.context.id.get();
        const node = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(id);
        const context = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(contextId);
        let network = await (0, _utilitiesDefault.default).getNetwork(node, context);
        if (!network) return -1;
        const organ = await (0, _utilitiesDefault.default).getOrgan(network, context);
        return organ && organ.getType().get() === (0, _spinalModelBacnet.BACNET_ORGAN_TYPE) ? true : -1;
    }
    async action(option) {
        const bmsContextId = option.context.id.get();
        const nodeId = option.selectedNode.id.get();
        // const bmsDevices = await getAllDevices(bmsContextId, nodeId);
        (0, _spinalEnvViewerPanelManagerService.spinalPanelManagerService).openPanel("unLinkProfilToBmsDeviceDialog", {
            bmsContextId,
            nodeId
        });
    }
}
const unLinkProfilToBmsDevice = new UnLinkProfilToBmsDevice();
(0, _spinalEnvViewerContextMenuService.spinalContextMenuService).registerApp((0, _constants.SIDEBAR), unLinkProfilToBmsDevice, [
    3
]);
exports.default = unLinkProfilToBmsDevice;

},{"spinal-env-viewer-context-menu-service":"kHlxv","spinal-model-bmsnetwork":"gzkbg","spinal-env-viewer-panel-manager-service":"7Uw4d","spinal-model-bacnet":"fxyeC","spinal-env-viewer-graph-service":"9n7zp","../constants":"9IV3g","../../js/utilities":"3JXbK","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"4qO1F":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _spinalEnvViewerContextMenuService = require("spinal-env-viewer-context-menu-service");
var _spinalEnvViewerGraphService = require("spinal-env-viewer-graph-service");
var _spinalModelBmsnetwork = require("spinal-model-bmsnetwork");
var _spinalModelBacnet = require("spinal-model-bacnet");
var _constants = require("../constants");
var _utilities = require("../../js/utilities");
var _utilitiesDefault = parcelHelpers.interopDefault(_utilities);
const { spinalPanelManagerService } = require("7d93c25f002e9a41");
const icon = require("9b80ad328241b0ca");
class CreateBacnetValue extends (0, _spinalEnvViewerContextMenuService.SpinalContextApp) {
    constructor(){
        super("Get all bacnet values", "This button allows to get all bacnet values", {
            // icon: icon,
            icon: "all_inbox",
            icon_type: "in",
            backgroundColor: "#FF0000",
            fontColor: "#FFFFFF"
        });
    }
    async isShown(option) {
        const type = option.selectedNode.type.get();
        if (type !== (0, _spinalModelBmsnetwork.SpinalBmsDevice).nodeTypeName && type !== (0, _spinalModelBmsnetwork.SpinalBmsNetwork).nodeTypeName) return -1;
        const nodeId = option.selectedNode.id.get();
        const contextId = option.context.id.get();
        const node = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(nodeId);
        const context = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(contextId);
        let network = await (0, _utilitiesDefault.default).getNetwork(node, context);
        if (network) {
            const organ = await (0, _utilitiesDefault.default).getOrgan(network, context);
            return organ && organ.getType().get() === (0, _spinalModelBacnet.BACNET_ORGAN_TYPE) ? true : -1;
        }
        return -1;
    }
    async action(option) {
        const nodeId = option.selectedNode.id.get();
        const contextId = option.context.id.get();
        spinalPanelManagerService.openPanel("getBacnetValueDialog", {
            selectedNode: (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(nodeId),
            context: (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(contextId),
            graph: option.graph
        });
    }
}
// const  getNetwork = async (id, contextId) => {
//    const realNode = SpinalGraphService.getRealNode(id);
//    return realNode.getParents([SpinalBmsDevice.relationName]).then((parents) => {
//       const found = parents.find(el => {
//          if (el && el.contextIds) {
//             return el.contextIds[contextId];
//          }
//       });
//       SpinalGraphService._addNode(found)
//       return found;
//    })
// }
// const getOrgan = async (networkId, contextId) => {
//    const realNode = SpinalGraphService.getRealNode(networkId);
//    console.log("realNode",realNode);
//    const parents = await realNode.getParents([SpinalBmsNetwork.relationName]);
//    console.log("parents",parents, BACNET_ORGAN_TYPE)
//    const found = parents.find(el => {
//       console.log(el, el.getType.get());
//       return el.getType.get() == ""
//    });
//    if(found) console.log("found",found)
//    else console.log("not found");
// }
const createBacnetValue = new CreateBacnetValue();
(0, _spinalEnvViewerContextMenuService.spinalContextMenuService).registerApp((0, _constants.SIDEBAR), createBacnetValue, [
    3
]);
exports.default = createBacnetValue;

},{"spinal-env-viewer-context-menu-service":"kHlxv","spinal-env-viewer-graph-service":"9n7zp","spinal-model-bmsnetwork":"gzkbg","spinal-model-bacnet":"fxyeC","../constants":"9IV3g","../../js/utilities":"3JXbK","7d93c25f002e9a41":"7Uw4d","9b80ad328241b0ca":"40I8H","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"40I8H":[function(require,module,exports,__globalThis) {
module.exports = require("ac04b4bd32462ebc").getBundleURL('kdcfB') + "add.1f6a38a1.svg";

},{"ac04b4bd32462ebc":"lgJ39"}],"79cQv":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _spinalEnvViewerContextMenuService = require("spinal-env-viewer-context-menu-service");
var _spinalEnvViewerGraphService = require("spinal-env-viewer-graph-service");
var _spinalModelBacnet = require("spinal-model-bacnet");
var _spinalModelBmsnetwork = require("spinal-model-bmsnetwork");
var _constants = require("../constants");
var _utilities = require("../../js/utilities");
var _utilitiesDefault = parcelHelpers.interopDefault(_utilities);
const { spinalPanelManagerService } = require("37caf657d0d27d12");
class CreateDeviceBtn extends (0, _spinalEnvViewerContextMenuService.SpinalContextApp) {
    constructor(){
        super("Generate Bacnet device", "Create a BACnet device", {
            icon: "add_circle",
            icon_type: "in",
            backgroundColor: "#FF0000",
            fontColor: "#FFFFFF"
        });
    }
    async isShown(option) {
        const typeSelected = option.selectedNode.type.get();
        if (typeSelected !== (0, _spinalModelBmsnetwork.SpinalBmsNetwork).nodeTypeName) return -1;
        const node = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(option.selectedNode.id.get());
        const context = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(option.context.id.get());
        const organ = await (0, _utilitiesDefault.default).getOrgan(node, context);
        return organ && organ.getType().get() === (0, _spinalModelBacnet.BACNET_ORGAN_TYPE) ? true : -1;
    }
    action(option) {
        spinalPanelManagerService.openPanel("createBmsDeviceDialog", option);
    }
}
const createDeviceBtn = new CreateDeviceBtn();
(0, _spinalEnvViewerContextMenuService.spinalContextMenuService).registerApp((0, _constants.SIDEBAR), createDeviceBtn, [
    3
]);
exports.default = createDeviceBtn;

},{"spinal-env-viewer-context-menu-service":"kHlxv","spinal-env-viewer-graph-service":"9n7zp","spinal-model-bacnet":"fxyeC","spinal-model-bmsnetwork":"gzkbg","../constants":"9IV3g","37caf657d0d27d12":"7Uw4d","../../js/utilities":"3JXbK","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"evC8i":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _spinalEnvViewerContextMenuService = require("spinal-env-viewer-context-menu-service");
var _spinalEnvViewerGraphService = require("spinal-env-viewer-graph-service");
var _spinalModelBacnet = require("spinal-model-bacnet");
var _spinalModelBmsnetwork = require("spinal-model-bmsnetwork");
var _constants = require("../constants");
var _utilities = require("../../js/utilities");
var _utilitiesDefault = parcelHelpers.interopDefault(_utilities);
const { spinalPanelManagerService } = require("81f699e46960b916");
class GenerateTreeFromProfileBtn extends (0, _spinalEnvViewerContextMenuService.SpinalContextApp) {
    constructor(){
        super("Generate tree from profile", "Generate BACnet tree from linked profile", {
            icon: "settings_input_component",
            icon_type: "in",
            backgroundColor: "#FF0000",
            fontColor: "#FFFFFF"
        });
    }
    async isShown(option) {
        const type = option.selectedNode.type.get();
        if (type !== (0, _spinalModelBmsnetwork.SpinalBmsDevice).nodeTypeName && type !== (0, _spinalModelBmsnetwork.SpinalBmsNetwork).nodeTypeName) return -1;
        const nodeId = option.selectedNode.id.get();
        const contextId = option.context.id.get();
        const node = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(nodeId);
        const context = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(contextId);
        const network = await (0, _utilitiesDefault.default).getNetwork(node, context);
        if (!network) return -1;
        const organ = await (0, _utilitiesDefault.default).getOrgan(network, context);
        if (!organ || organ.getType().get() !== (0, _spinalModelBacnet.BACNET_ORGAN_TYPE)) return -1;
        return true;
    // return utilities.hasProfilLinked(nodeId) ? true : -1;
    }
    async action(option) {
        const realNode = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(option.selectedNode.id.get());
        const contextNode = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(option.context.id.get());
        const devices = await (0, _utilitiesDefault.default).getBmsDevices(contextNode, realNode);
        spinalPanelManagerService.openPanel("generateTreeFromProfileDialog", {
            devices: devices,
            context: contextNode
        });
    }
}
const generateTreeFromProfileBtn = new GenerateTreeFromProfileBtn();
(0, _spinalEnvViewerContextMenuService.spinalContextMenuService).registerApp((0, _constants.SIDEBAR), generateTreeFromProfileBtn, [
    3
]);
exports.default = generateTreeFromProfileBtn;

},{"spinal-env-viewer-context-menu-service":"kHlxv","spinal-env-viewer-graph-service":"9n7zp","spinal-model-bacnet":"fxyeC","spinal-model-bmsnetwork":"gzkbg","../constants":"9IV3g","../../js/utilities":"3JXbK","81f699e46960b916":"7Uw4d","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"lKeHH":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _spinalEnvViewerContextMenuService = require("spinal-env-viewer-context-menu-service");
var _spinalModelBmsnetwork = require("spinal-model-bmsnetwork");
var _spinalEnvViewerGraphService = require("spinal-env-viewer-graph-service");
var _spinalModelBacnet = require("spinal-model-bacnet");
var _constants = require("../constants");
var _utilities = require("../../js/utilities");
var _utilitiesDefault = parcelHelpers.interopDefault(_utilities);
const { spinalPanelManagerService } = require("43fd88ad311906b2");
class ManageMonitoring extends (0, _spinalEnvViewerContextMenuService.SpinalContextApp) {
    constructor(){
        super("Manage devices monitoring", "Manage devices monitoring", {
            icon: "personal_video",
            icon_type: "in",
            backgroundColor: "#FF0000",
            fontColor: "#FFFFFF"
        });
    }
    async isShown(option) {
        const type = option.selectedNode.type.get();
        if (type !== (0, _spinalModelBmsnetwork.SpinalBmsDevice).nodeTypeName && type !== (0, _spinalModelBmsnetwork.SpinalBmsNetwork).nodeTypeName) return -1;
        const id = option.selectedNode.id.get();
        const contextId = option.context.id.get();
        const node = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(id);
        const context = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(contextId);
        let network = await (0, _utilitiesDefault.default).getNetwork(node, context);
        if (!network) return -1;
        const organ = await (0, _utilitiesDefault.default).getOrgan(network, context);
        return organ && organ.getType().get() == (0, _spinalModelBacnet.BACNET_ORGAN_TYPE) ? true : -1;
    }
    async action(option) {
        const nodeId = option.selectedNode.id.get();
        const contextId = option.context.id.get();
        spinalPanelManagerService.openPanel("manageDevicesPanel", {
            selectedNode: (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(nodeId),
            context: (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(contextId),
            graph: option.graph
        });
    }
}
const manageMonitoring = new ManageMonitoring();
(0, _spinalEnvViewerContextMenuService.spinalContextMenuService).registerApp((0, _constants.SIDEBAR), manageMonitoring, [
    3
]);
exports.default = manageMonitoring;

},{"spinal-env-viewer-context-menu-service":"kHlxv","spinal-model-bmsnetwork":"gzkbg","43fd88ad311906b2":"7Uw4d","spinal-env-viewer-graph-service":"9n7zp","spinal-model-bacnet":"fxyeC","../constants":"9IV3g","../../js/utilities":"3JXbK","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"lY1fd":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _spinalEnvViewerContextMenuService = require("spinal-env-viewer-context-menu-service");
var _spinalEnvViewerGraphService = require("spinal-env-viewer-graph-service");
var _spinalModelBacnet = require("spinal-model-bacnet");
var _spinalModelBmsnetwork = require("spinal-model-bmsnetwork");
var _constants = require("../constants");
var _utilities = require("../../js/utilities");
var _utilitiesDefault = parcelHelpers.interopDefault(_utilities);
const { spinalPanelManagerService } = require("2646a668a1f7b061");
class IndicatorDetailsBtn extends (0, _spinalEnvViewerContextMenuService.SpinalContextApp) {
    constructor(){
        super("Indicator details", "Open indicator details", {
            icon: "info",
            icon_type: "in",
            backgroundColor: "#FF0000",
            fontColor: "#FFFFFF"
        });
    }
    async isShown(option) {
        const type = option.selectedNode.type.get();
        if (type !== (0, _spinalModelBmsnetwork.SpinalBmsDevice).nodeTypeName && type !== (0, _spinalModelBmsnetwork.SpinalBmsNetwork).nodeTypeName) return -1;
        const node = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(option.selectedNode.id.get());
        const context = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(option.context.id.get());
        const network = await (0, _utilitiesDefault.default).getNetwork(node, context);
        if (!network) return -1;
        const organ = await (0, _utilitiesDefault.default).getOrgan(network, context);
        return organ && organ.getType().get() === (0, _spinalModelBacnet.BACNET_ORGAN_TYPE) ? true : -1;
    }
    async action(option) {
        const selectedNode = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(option.selectedNode.id.get());
        const context = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(option.context.id.get());
        const network = await (0, _utilitiesDefault.default).getNetwork(selectedNode, context);
        const organ = await (0, _utilitiesDefault.default).getOrgan(network, context);
        if (!organ) return;
        spinalPanelManagerService.openPanel("indicator_details", {
            graph: option.graph,
            context,
            organ,
            selectedNode,
            devices: await (0, _utilitiesDefault.default).getBmsDevices(context, selectedNode)
        });
    }
}
const indicatorDetails = new IndicatorDetailsBtn();
(0, _spinalEnvViewerContextMenuService.spinalContextMenuService).registerApp((0, _constants.SIDEBAR), indicatorDetails, [
    3
]);
exports.default = indicatorDetails;

},{"spinal-env-viewer-context-menu-service":"kHlxv","spinal-env-viewer-graph-service":"9n7zp","spinal-model-bacnet":"fxyeC","spinal-model-bmsnetwork":"gzkbg","../constants":"9IV3g","2646a668a1f7b061":"7Uw4d","../../js/utilities":"3JXbK","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"bRcL8":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _spinalEnvViewerContextMenuService = require("spinal-env-viewer-context-menu-service");
var _spinalModelBacnet = require("spinal-model-bacnet");
var _constants = require("../constants");
const { spinalPanelManagerService } = require("cfd9eb86170d935a");
class MonitorConnectorBtn extends (0, _spinalEnvViewerContextMenuService.SpinalContextApp) {
    constructor(){
        super("Monitor connector", "This button allows to monitor a connector", {
            icon: "reset_tv",
            icon_type: "in",
            backgroundColor: "#FF0000",
            fontColor: "#FFFFFF"
        });
    }
    isShown(option) {
        let typeSelected = option.selectedNode.type.get();
        return Promise.resolve(typeSelected === (0, _spinalModelBacnet.BACNET_ORGAN_TYPE) ? true : -1);
    }
    action(option) {
        spinalPanelManagerService.openPanel("monitorConnectorPanel", {
            contextId: option.context.id.get(),
            nodeId: option.selectedNode.id.get()
        });
    }
}
const monitorConnectorBtn = new MonitorConnectorBtn();
(0, _spinalEnvViewerContextMenuService.spinalContextMenuService).registerApp((0, _constants.SIDEBAR), monitorConnectorBtn, [
    3
]);
exports.default = monitorConnectorBtn;

},{"spinal-env-viewer-context-menu-service":"kHlxv","cfd9eb86170d935a":"7Uw4d","spinal-model-bacnet":"fxyeC","../constants":"9IV3g","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"2UsDB":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _spinalEnvViewerContextMenuService = require("spinal-env-viewer-context-menu-service");
var _spinalEnvViewerGraphService = require("spinal-env-viewer-graph-service");
var _spinalModelBacnet = require("spinal-model-bacnet");
var _spinalModelBmsnetwork = require("spinal-model-bmsnetwork");
var _constants = require("../constants");
var _utilities = require("../../js/utilities");
var _utilitiesDefault = parcelHelpers.interopDefault(_utilities);
const { spinalPanelManagerService } = require("92fb1aee902993f8");
class CreateSubNetworkBtn extends (0, _spinalEnvViewerContextMenuService.SpinalContextApp) {
    constructor(){
        super("Create BMS subnetwork", "This button allows to create new sub network", {
            icon: "add",
            icon_type: "in",
            backgroundColor: "#FF0000",
            fontColor: "#FFFFFF"
        });
    }
    async isShown(option) {
        const typeSelected = option.selectedNode.type.get();
        const result = typeSelected === (0, _spinalModelBacnet.BACNET_ORGAN_TYPE) ? true : -1;
        return Promise.resolve(result);
    }
    action(option) {
        spinalPanelManagerService.openPanel("createSubNetworkDialog", option);
    }
}
const createSubNetworkBtn = new CreateSubNetworkBtn();
(0, _spinalEnvViewerContextMenuService.spinalContextMenuService).registerApp((0, _constants.SIDEBAR), createSubNetworkBtn, [
    3
]);
exports.default = createSubNetworkBtn;

},{"spinal-env-viewer-context-menu-service":"kHlxv","spinal-env-viewer-graph-service":"9n7zp","92fb1aee902993f8":"7Uw4d","spinal-model-bacnet":"fxyeC","spinal-model-bmsnetwork":"gzkbg","../constants":"9IV3g","../../js/utilities":"3JXbK","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"gA4J1":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
var _vue = require("vue");
var _vueDefault = parcelHelpers.interopDefault(_vue);
var _spinalEnvViewerPanelManagerServiceSpinalforgeextention = require("spinal-env-viewer-panel-manager-service_spinalforgeextention");
var _discoverNetworkPanelVue = require("./discoverNetworkPanel.vue");
var _discoverNetworkPanelVueDefault = parcelHelpers.interopDefault(_discoverNetworkPanelVue);
var _manageDevicesPanelVue = require("./manageDevicesPanel.vue");
var _manageDevicesPanelVueDefault = parcelHelpers.interopDefault(_manageDevicesPanelVue);
var _monitorConnectorPanelVue = require("./monitorConnectorPanel.vue");
var _monitorConnectorPanelVueDefault = parcelHelpers.interopDefault(_monitorConnectorPanelVue);
var _indicatorDetailsVue = require("./indicator_details.vue");
var _indicatorDetailsVueDefault = parcelHelpers.interopDefault(_indicatorDetailsVue);
const panels = [
    {
        name: "discoverNetworkPanel",
        vueMountComponent: (0, _vueDefault.default).extend((0, _discoverNetworkPanelVueDefault.default)),
        panel: {
            title: "Discover network",
            closeBehaviour: "hide"
        },
        style: {
            minWidth: '600px',
            height: "670px",
            left: "400px"
        }
    },
    {
        name: "manageDevicesPanel",
        vueMountComponent: (0, _vueDefault.default).extend((0, _manageDevicesPanelVueDefault.default)),
        panel: {
            title: "Manage devices monitoring",
            closeBehaviour: "hide"
        },
        style: {
            minWidth: '620px',
            height: "670px",
            left: "400px"
        }
    },
    {
        name: "monitorConnectorPanel",
        vueMountComponent: (0, _vueDefault.default).extend((0, _monitorConnectorPanelVueDefault.default)),
        panel: {
            title: "Manage connector",
            closeBehaviour: "hide"
        },
        style: {
            minWidth: '620px',
            height: "670px",
            left: "400px"
        }
    },
    {
        name: "indicator_details",
        vueMountComponent: (0, _vueDefault.default).extend((0, _indicatorDetailsVueDefault.default)),
        panel: {
            title: "Indicator details",
            closeBehaviour: "hide"
        },
        style: {
            minWidth: "620px",
            height: "670px",
            left: "400px"
        }
    }
];
for (const element of panels){
    const panelExtension = (0, _spinalEnvViewerPanelManagerServiceSpinalforgeextention.SpinalForgeExtention).createExtention(element);
    (0, _spinalEnvViewerPanelManagerServiceSpinalforgeextention.SpinalForgeExtention).registerExtention(element.name, panelExtension);
}

},{"vue":"gt5MM","spinal-env-viewer-panel-manager-service_spinalforgeextention":"1mGHd","./discoverNetworkPanel.vue":"geUYr","./manageDevicesPanel.vue":"axFA3","./monitorConnectorPanel.vue":"2lrEs","./indicator_details.vue":"dFcYW","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"1mGHd":[function(require,module,exports,__globalThis) {
/*
 * Copyright 2018 SpinalCom - www.spinalcom.com
 *
 * This file is part of SpinalCore.
 *
 * Please read all of the following terms and conditions
 * of the Free Software license Agreement ("Agreement")
 * carefully.
 *
 * This Agreement is a legally binding contract between
 * the Licensee (as defined below) and SpinalCom that
 * sets forth the terms and conditions that govern your
 * use of the Program. By installing and/or using the
 * Program, you agree to abide by all the terms and
 * conditions stated or referenced herein.
 *
 * If you do not agree to abide by these terms and
 * conditions, do not demonstrate your acceptance and do
 * not install or use the Program.
 * You should have received a copy of the license along
 * with this file. If not, see
 * <http://resources.spinalcom.com/licenses.pdf>.
 */ const { spinalPanelManagerService, SpinalPanelApp } = require("bf7edd8450503e22");
const SpinalForgeExtention = require("64bd1569b4ded066")(spinalPanelManagerService, SpinalPanelApp);
module.exports = {
    SpinalForgeExtention
};

},{"bf7edd8450503e22":"7Uw4d","64bd1569b4ded066":"gsEky"}],"gsEky":[function(require,module,exports,__globalThis) {
/*
 * Copyright 2023 SpinalCom - www.spinalcom.com
 * 
 * This file is part of SpinalCore.
 * 
 * Please read all of the following terms and conditions
 * of the Free Software license Agreement ("Agreement")
 * carefully.
 * 
 * This Agreement is a legally binding contract between
 * the Licensee (as defined below) and SpinalCom that
 * sets forth the terms and conditions that govern your
 * use of the Program. By installing and/or using the
 * Program, you agree to abide by all the terms and
 * conditions stated or referenced herein.
 * 
 * If you do not agree to abide by these terms and
 * conditions, do not demonstrate your acceptance and do
 * not install or use the Program.
 * You should have received a copy of the license along
 * with this file. If not, see
 * <http://resources.spinalcom.com/licenses.pdf>.
 */ function configInit(option) {
    const cfg = {};
    if (typeof option.toolbar !== "undefined") {
        cfg.toolbar = {
            icon: option.toolbar.icon || "done",
            label: option.toolbar.label || "label",
            subToolbarName: option.toolbar.subToolbarName || "spinalcom",
            styleBtn: {},
            styleIcon: {}
        };
        Object.assign(cfg.toolbar.styleBtn, option.toolbar.styleBtn);
        Object.assign(cfg.toolbar.styleIcon, option.toolbar.styleIcon);
    }
    if (typeof option.panel !== "undefined") {
        cfg.panel = {
            title: option.panel.title || "Spinalcom Panel",
            classname: option.panel.classname || "spinal-pannel",
            closeBehaviour: option.panel.closeBehaviour || "hide"
        };
        if (typeof option.style !== "undefined") {
            cfg.style = {};
            Object.assign(cfg.style, option.style);
        }
    }
    cfg.name = option.name || "spinalExtention";
    cfg.vueMountComponent = option.vueMountComponent;
    cfg.onLoad = option.onLoad;
    cfg.onUnLoad = option.onUnLoad;
    return cfg;
}
function onToolbarCreated() {
    this.viewer.removeEventListener(window.Autodesk.Viewing.TOOLBAR_CREATED_EVENT, this.onToolbarCreatedBinded);
    this.onToolbarCreatedBinded = null;
    createToolbar.call(this);
}
function createToolbar() {
    this.toolbarButton = new window.Autodesk.Viewing.UI.Button(this.cfg.toolbar.label);
    this.toolbarButton.onClick = ()=>{
        this.tooglePanel(this.cfg);
    };
    var icon = this.toolbarButton.container.firstChild;
    icon.className = "adsk-button-icon md-icon md-icon-font md-theme-default";
    icon.innerHTML = this.cfg.toolbar.icon;
    for(var key in this.cfg.toolbar.styleIcon)if (this.cfg.toolbar.styleIcon.hasOwnProperty(key)) icon.style[key] = this.cfg.toolbar.styleIcon[key];
    for(var key in this.cfg.toolbar.styleBtn)if (this.cfg.toolbar.styleBtn.hasOwnProperty(key)) this.toolbarButton.container.style[key] = this.cfg.toolbar.styleBtn[key];
    this.toolbarButton.setToolTip(this.cfg.toolbar.label);
    this.subToolbar = this.viewer.toolbar.getControl(this.cfg.toolbar.subToolbarName);
    if (!this.subToolbar) {
        this.subToolbar = new window.Autodesk.Viewing.UI.ControlGroup(this.cfg.toolbar.subToolbarName);
        this.viewer.toolbar.addControl(this.subToolbar);
    }
    this.subToolbar.addControl(this.toolbarButton);
}
function closeComponent() {
    if (this.cfg.panel.closeBehaviour !== "hide") {
        try {
            this.component.removed.call(this.component);
        } catch (e) {
            console.error(e);
        }
        this.panel.container.remove();
        this.panel = null;
    } else try {
        this.component.closed.call(this.component);
    } catch (e) {
        console.error(e);
    }
}
function getPanel() {
    if (this.panel === null) {
        this.panel = new window.PanelClass(this.viewer, this.cfg.panel.title);
        var _container = document.createElement("div");
        var _scrollContainer = this.panel.createScrollContainer();
        _container.className += this.panel.container.id + "-panelcontainer " + this.cfg.panel.classname;
        for(var key in this.cfg.style)if (this.cfg.style.hasOwnProperty(key)) this.panel.container.style[key] = this.cfg.style[key];
        if (this.panel.container.style.left) this.panel.container.style.left = "0";
        this.panel.container.appendChild(_scrollContainer);
        _scrollContainer.style.height = "calc(100% - 52px)";
        _scrollContainer.appendChild(_container);
        var _footer = this.panel.createFooter();
        this.panel.container.appendChild(_footer);
        if (this.cfg.vueMountComponent) this.component = new this.cfg.vueMountComponent().$mount(_container);
        const _this = this;
        this.panel.addVisibilityListener((open)=>{
            if (!open) closeComponent.call(_this);
        });
    }
    return this.panel;
}
/**
 *
 *
 * @param {*} spinalPanelManagerService
 * @param {*} SpinalPanelApp
 * @returns {object} { createExtention, registerExtention }
 */ module.exports = function(spinalPanelManagerService, SpinalPanelApp) {
    return {
        /**
     * factory function to create a dynamic class that extends the `SpinalPanelApp` class
     *```js
{
  name: "extention_name",
  vueMountComponent: Vue.extend(aVueCompoment),
  onLoad: () => {console.log("onLoad");},
  onUnLoad: () => {console.log("onUnLoad");},
  toolbar: {
    icon: "done",
    label: "testLabel",
    subToolbarName: "spinalcom"
  },
  panel: {
    title: "Spinalcom Panel",
    classname: "spinal-pannel",
    closeBehaviour: "hide"
  },
  style: {}
}
```
     * @param {object} option see description
     * @returns SpinalForgeExtention
     */ createExtention (option) {
            const cfg = configInit(option);
            /**
       * class returned by createExtention
       * this extention is also registered in autodesk viweer
       * @extends SpinalPanelApp
       * @property {AutodeskViewer} viewer the autodesk view
       * @property {AutodeskPanel} panel the panel
       * @property {Vue.component} component the component mounted
       * @property {Object} cfg the option given on creation
       */ const SpinalForgeExtention = class extends SpinalPanelApp {
                constructor(viewer, options){
                    super();
                    window.Autodesk.Viewing.Extension.call(this, viewer, options);
                    this.viewer = viewer;
                    this.panel = null;
                    this.cfg = cfg;
                    spinalPanelManagerService.registerPanel(cfg.name, this);
                }
                /**
         * method called on load of the extention (managed by the autodesk viewer)
         * the method create a button in the toolbar if put in the option of `createExtention`.
         */ load() {
                    if (typeof cfg.toolbar !== "undefined") {
                        // add toolbar
                        if (this.viewer.toolbar) createToolbar.call(this);
                        else {
                            this.onToolbarCreatedBinded = onToolbarCreated.bind(this);
                            this.viewer.addEventListener(window.Autodesk.Viewing.TOOLBAR_CREATED_EVENT, this.onToolbarCreatedBinded);
                        }
                    }
                    if (typeof cfg.onLoad !== "undefined") cfg.onLoad.call(this);
                    return true;
                }
                /**
         * method called when the viewer unload of the extention
         * (managed by the autodesk viewer)
         */ unload() {
                    if (typeof cfg.toolbar !== "undefined") this.viewer.subToolbar.removeControl(this.toolbarButton);
                    if (typeof cfg.onUnLoad !== "undefined") cfg.onUnLoad.call(this);
                    return true;
                }
                activate() {
                    return this.load();
                }
                deactivate() {
                    return this.unload();
                }
                /**
         *
         * @param {*} option
         */ openPanel(option) {
                    const panel = getPanel.call(this);
                    panel.setVisible(true);
                    try {
                        this.component.opened.call(this.component, option, this.viewer);
                    } catch (e) {
                        console.error(e);
                    }
                }
                /**
         *
         *
         * @param {*} option
         */ closePanel(option) {
                    const panel = getPanel.call(this);
                    panel.setVisible(false);
                }
                /**
         *
         *
         * @param {*} option
         */ tooglePanel(option) {
                    if (this.panel === null || this.panel.isVisible() === false) this.openPanel.call(this, option);
                    else this.closePanel.call(this, option);
                }
            };
            return SpinalForgeExtention;
        },
        /**
     * Method to register an extention to the viewer and the forge viewer
     * @param {string} name name of the extention
     * @param {*} classExtention an extention created by `createExtention`
     */ registerExtention (name, classExtention) {
            // register to forge
            window.Autodesk.Viewing.theExtensionManager.registerExtension(name, classExtention);
            // register to viewer
            window.spinal.ForgeExtentionManager.addExtention(name);
        }
    };
};

},{}],"geUYr":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let script;
let initialize = ()=>{
    script = require("15ded77d7426b038");
    if (script.__esModule) script = script.default;
    script.render = require("e2263ce344eab292").render;
    script.staticRenderFns = require("e2263ce344eab292").staticRenderFns;
    script._scopeId = "data-v-34ecc0";
    script.__cssModules = require("372f8adcd6d836c0").default;
    require("f23cc47c9b65abad").default(script);
    script.__scopeId = 'data-v-34ecc0';
    script.__file = "discoverNetworkPanel.vue";
};
initialize();
exports.default = script;

},{"15ded77d7426b038":"eQQVt","e2263ce344eab292":"5TBz1","372f8adcd6d836c0":"jrd1j","f23cc47c9b65abad":"f3cLz","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"eQQVt":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _spinalModelBacnet = require("spinal-model-bacnet");
var _constants = require("../../js/constants");
var _discoverTableVue = require("../components/discoverTable.vue");
var _discoverTableVueDefault = parcelHelpers.interopDefault(_discoverTableVue);
var _spinalConnectorService = require("spinal-connector-service");
// import { STATES } from "../../js/stateEnum";
var _broadcastTemplateVue = require("../components/broadcastTemplate.vue");
var _broadcastTemplateVueDefault = parcelHelpers.interopDefault(_broadcastTemplateVue);
var _unicastTemplateVue = require("../components/unicastTemplate.vue");
var _unicastTemplateVueDefault = parcelHelpers.interopDefault(_unicastTemplateVue);
var scriptExports = {
    name: "discoverNetworkPanel",
    components: {
        "discover-table": (0, _discoverTableVueDefault.default),
        "broadcast-template": (0, _broadcastTemplateVueDefault.default),
        "unicast-template": (0, _unicastTemplateVueDefault.default)
    },
    data () {
        this.DEVICE_STATES = (0, _spinalConnectorService.STATES);
        this.spinalDiscover;
        this.context;
        this.graph;
        this.organ;
        this.devicesBindProcess;
        return {
            state: (0, _spinalConnectorService.STATES).initial,
            devices: [],
            selected: [],
            network: {
                useBroadcast: true,
                discoveryMode: "broadcast",
                interface: "",
                apduTimeout: "3000",
                address: "255.255.255.255",
                port: "47808",
                name: "",
                type: (0, _constants.NETWORK_TYPE),
                ips: [
                    {
                        id: 0,
                        process: "unicast",
                        address: "",
                        deviceId: ""
                    }
                ]
            }
        };
    },
    methods: {
        async opened ({ graph, context, organ, networkInfo }) {
            this.graph = graph;
            this.context = context;
            this.organ = organ;
            if (networkInfo) this.network.name = networkInfo.name;
            if (typeof this.spinalDiscover !== "undefined") this.reInitDevice();
        },
        closed () {},
        reInitDevice () {
            this.spinalDiscover = undefined;
            this.state = (0, _spinalConnectorService.STATES).initial;
        },
        // Discover the network and get the devices found
        async discover () {
            const network = this.getDiscoveryNetworkConfig();
            if (!this.spinalDiscover) {
                this.spinalDiscover = new (0, _spinalModelBacnet.SpinalDiscoverModel)(this.graph, this.context, this.organ, network);
                await this.spinalDiscover.addToGraph();
                this._bindDevice();
            } else if (this.spinalDiscover.network) this.spinalDiscover.network.mod_attr(network);
            this.spinalDiscover.setDiscoveringState();
        },
        getDiscoveryNetworkConfig () {
            const mode = this.network.discoveryMode === "broadcast" ? "broadcast" : "unicast";
            const useBroadcast = mode === "broadcast";
            const ips = (this.network.ips || []).reduce((list, target, index)=>{
                if (!target || typeof target.address !== "string") return list;
                const address = target.address.trim();
                if (!address) return list;
                if (mode === "broadcast") return list;
                list.push({
                    id: index,
                    process: (target.process || "unicast").toLowerCase() === "bbmd" ? "bbmd" : "unicast",
                    address,
                    deviceId: target.deviceId === undefined || target.deviceId === null ? "" : String(target.deviceId).trim()
                });
                return list;
            }, []);
            return {
                ...this.network,
                discoveryMode: mode,
                useBroadcast,
                interface: typeof this.network.interface === "string" ? this.network.interface.trim() : "",
                apduTimeout: String(this.network.apduTimeout || "").trim().length > 0 ? String(this.network.apduTimeout).trim() : "3000",
                address: typeof this.network.address === "string" && this.network.address.trim().length > 0 ? this.network.address.trim() : "255.255.255.255",
                port: String(this.network.port || "").trim().length > 0 ? String(this.network.port).trim() : "47808",
                ips
            };
        },
        async createNodes () {
            console.log("creating...");
            await this.spinalDiscover.setTreeToCreate(this.selected);
            this.spinalDiscover.setCreatingState();
        },
        async resetProcess () {
            if (this.spinalDiscover) try {
                await this.spinalDiscover.removeFromGraph();
            } catch (error) {
                console.error("Failed to remove discovery model from graph", error);
            }
            this.spinalDiscover = undefined;
            this.devices = [];
            this.selected = [];
            this.state = (0, _spinalConnectorService.STATES).initial;
        },
        _bindDevice () {
            this.devicesBindProcess = this.spinalDiscover.state.bind(async ()=>{
                if (!this.spinalDiscover.state) return;
                this.state = this.spinalDiscover.state.get();
            // if (this.state === DEVICE_DISCOVER_STATES.discovered) {
            //   // getDevices found in server
            //   this.devices = await this.spinalDiscover.getTreeDiscovered();
            // } else if (this.state === DEVICE_DISCOVER_STATES.created) {
            //   // reset all data
            //   this.spinalDiscover = undefined;
            // }
            });
        },
        // getOrganModel(nodeId) {
        //   return realNode.getElement();
        // },
        ModContextAttr (context) {
            if (context.name) context.name.set(this.context.name);
            else context.add_attr({
                name: this.context.name
            });
            if (context.type) context.type.set(this.context.type);
            else context.add_attr({
                type: this.context.type
            });
        },
        ModNetworkAttr (network) {
            if (network.name) network.name.set(this.network.name);
            else network.add_attr({
                name: this.network.name
            });
            if (network.type) network.type.set(this.network.type);
            else network.add_attr({
                type: this.network.type
            });
        },
        selectDevice (devices) {
            this.selected = devices;
        },
        async stopDiscovering () {
            if (!this.spinalDiscover) {
                this.state = (0, _spinalConnectorService.STATES).initial;
                return;
            }
            this.spinalDiscover.changeState((0, _spinalConnectorService.STATES).cancelled);
        // await this.spinalDiscover.removeFromGraph();
        }
    },
    watch: {
        "network.discoveryMode": function() {
            this.stopDiscovering();
        },
        "network.name": function() {
            this.stopDiscovering();
        },
        "network.interface": function() {
            this.stopDiscovering();
        },
        "network.apduTimeout": function() {
            this.stopDiscovering();
        },
        "network.address": function() {
            this.stopDiscovering();
        },
        "network.port": function() {
            this.stopDiscovering();
        },
        "network.ips": function() {
            this.stopDiscovering();
        },
        state: async function(value) {
            switch(value){
                case (0, _spinalConnectorService.STATES).discovered:
                    if (!this.spinalDiscover) break;
                    this.devices = await this.spinalDiscover.getTreeDiscovered();
                    break;
                case (0, _spinalConnectorService.STATES).created:
                    this.spinalDiscover = undefined;
                    break;
                case (0, _spinalConnectorService.STATES).cancelled:
                    this.reInitDevice();
                    break;
            }
        // Removed old if-else block as it is replaced by the switch statement above.
        }
    },
    beforeDestroy () {
        if (this.spinalDiscover) this.spinalDiscover.removeFromGraph();
    }
};
var options = typeof scriptExports === 'function' ? scriptExports.options : scriptExports;
exports.default = options; // parcel transformer vue2 compiler hack

},{"spinal-model-bacnet":"fxyeC","../../js/constants":"b57yW","../components/discoverTable.vue":"2V6rm","spinal-connector-service":"ffL4j","../components/broadcastTemplate.vue":"jLtbi","../components/unicastTemplate.vue":"1Tkcm","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"2V6rm":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let script;
let initialize = ()=>{
    script = require("e23bc7d970f53e56");
    if (script.__esModule) script = script.default;
    script.render = require("a75c31bffdc133ff").render;
    script.staticRenderFns = require("a75c31bffdc133ff").staticRenderFns;
    script._scopeId = "data-v-96003c";
    script.__cssModules = require("811dadbef7f09b1f").default;
    require("3ee63649eb8d7e2a").default(script);
    script.__scopeId = 'data-v-96003c';
    script.__file = "discoverTable.vue";
};
initialize();
exports.default = script;

},{"e23bc7d970f53e56":"eQC5L","a75c31bffdc133ff":"jPZCm","811dadbef7f09b1f":"cRfiB","3ee63649eb8d7e2a":"g1k74","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"eQC5L":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _stateEnum = require("../../js/stateEnum");
var scriptExports = {
    name: "discoverTable",
    props: {
        devices: {},
        state: {},
        selected: {},
        network: {}
    },
    data () {
        this.STATES = (0, _stateEnum.STATES);
        return {
            label: (0, _stateEnum.DISCOVER_MESSAGES)[(0, _stateEnum.STATES).initial],
            show: (0, _stateEnum.STATES).initial
        };
    },
    methods: {
        disabledBtn () {
            // if the name is empty
            if (String(this.network.name || "").trim().length === 0) return true;
            if (String(this.network.port || "").trim().length === 0) return true;
            if (String(this.network.apduTimeout || "").trim().length === 0) return true;
            const mode = this.network.discoveryMode || (this.network.useBroadcast ? "broadcast" : "unicast");
            const validTargets = (this.network.ips || []).filter((el)=>{
                if (!el || typeof el.address !== "string") return false;
                return el.address.trim().length > 0;
            });
            if (![
                "broadcast",
                "unicast"
            ].includes(mode)) return true;
            if (mode === "unicast" && validTargets.length === 0) return true;
            // else
            return false;
        },
        onSelect (items) {
            this.$emit("select", items);
        },
        discover () {
            this.$emit("discover");
        },
        stop () {
            this.$emit("stop");
        }
    },
    watch: {
        state () {
            this.show = this.state;
            switch(this.state){
                case (0, _stateEnum.STATES).discovering:
                    this.label = (0, _stateEnum.DISCOVER_MESSAGES)[(0, _stateEnum.STATES).discovering];
                    break;
                case (0, _stateEnum.STATES).timeout:
                    this.label = (0, _stateEnum.DISCOVER_MESSAGES)[(0, _stateEnum.STATES).timeout];
                    break;
                case (0, _stateEnum.STATES).error:
                    this.label = (0, _stateEnum.DISCOVER_MESSAGES)[(0, _stateEnum.STATES).error];
                    break;
                default:
                    break;
            }
        // this.$forceUpdate();
        }
    }
};
var options = typeof scriptExports === 'function' ? scriptExports.options : scriptExports;
exports.default = options; // parcel transformer vue2 compiler hack

},{"../../js/stateEnum":"9mC59","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"9mC59":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "STATES", ()=>STATES);
parcelHelpers.export(exports, "DISCOVER_MESSAGES", ()=>DISCOVER_MESSAGES);
const STATES = Object.freeze({
    initial: "initial",
    readyToDiscover: "readyToDiscover",
    discovering: "discovering",
    discovered: "discovered",
    readyToCreate: "readyToCreate",
    creating: "creating",
    created: "created",
    error: "error",
    timeout: "timeout",
    cancelled: "cancelled",
    pending: "pending",
    stopped: "stopped"
});
const DISCOVER_MESSAGES = Object.freeze({
    [STATES.initial]: "Discover network to find devices",
    [STATES.readyToDiscover]: "Discover network to find devices",
    [STATES.discovering]: "Discovering devices on the network...",
    [STATES.discovered]: "Devices discovered successfully.",
    [STATES.readyToCreate]: "Ready to create devices in SpinalHub.",
    [STATES.creating]: "Creating devices in SpinalHub...",
    [STATES.created]: "Devices created successfully in SpinalHub.",
    [STATES.error]: "An error occurred during the discovery process.",
    [STATES.timeout]: "Discovery timed out. Please try again.",
    [STATES.cancelled]: "Discovery cancelled.",
    [STATES.pending]: "Discovery pending...",
    [STATES.stopped]: "Discovery stopped."
});

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"jPZCm":[function(require,module,exports,__globalThis) {
var render = function() {
    var _vm = this;
    var _h = _vm.$createElement;
    var _c = _vm._self._c || _h;
    return _vm.show === _vm.STATES.discovered ? _c('div', {
        staticClass: "devices_table"
    }, [
        _c('div', {
            staticClass: "header"
        }, [
            _c('div', [
                _vm._v(_vm._s(_vm.selected.length) + " selected / " + _vm._s(_vm.devices.length) + " found")
            ])
        ]),
        _vm._v(" "),
        _c('md-table', {
            staticClass: "tablecontent",
            on: {
                "md-selected": _vm.onSelect
            },
            scopedSlots: _vm._u([
                {
                    key: "md-table-row",
                    fn: function(ref) {
                        var item = ref.item;
                        return _c('md-table-row', {
                            attrs: {
                                "md-selectable": "multiple",
                                "md-auto-select": ""
                            }
                        }, [
                            _c('md-table-cell', {
                                attrs: {
                                    "md-label": "Name",
                                    "md-sort-by": "name"
                                }
                            }, [
                                _vm._v(_vm._s(item.name))
                            ]),
                            _vm._v(" "),
                            _c('md-table-cell', {
                                attrs: {
                                    "md-label": "deviceId"
                                }
                            }, [
                                _vm._v(_vm._s(item.deviceId))
                            ]),
                            _vm._v(" "),
                            _c('md-table-cell', {
                                attrs: {
                                    "md-label": "address"
                                }
                            }, [
                                _vm._v(_vm._s(item.address))
                            ])
                        ], 1);
                    }
                }
            ], null, false, 3074942187),
            model: {
                value: _vm.devices,
                callback: function($$v) {
                    _vm.devices = $$v;
                },
                expression: "devices"
            }
        })
    ], 1) : _c('div', {
        staticClass: "discover_container"
    }, [
        _c('div', {
            staticClass: "description"
        }, [
            _vm._v(_vm._s(_vm.label))
        ]),
        _vm._v(" "),
        _c('div', {
            staticClass: "buttons"
        }, [
            _vm.show === _vm.STATES.initial ? _c('md-button', {
                staticClass: "md-primary md-raised",
                attrs: {
                    "disabled": _vm.disabledBtn()
                },
                on: {
                    "click": _vm.discover
                }
            }, [
                _vm._v("Discover")
            ]) : _vm.show === _vm.STATES.timeout ? _c('md-button', {
                staticClass: "md-primary md-raised",
                on: {
                    "click": _vm.discover
                }
            }, [
                _vm._v("Retry ")
            ]) : _vm.show === _vm.STATES.discovering ? _c('div', {
                staticClass: "loading"
            }, [
                _c('div', [
                    _c('md-progress-spinner', {
                        attrs: {
                            "md-mode": "indeterminate"
                        }
                    })
                ], 1),
                _vm._v(" "),
                _c('div', [
                    _c('md-button', {
                        staticClass: "md-accent md-raised",
                        on: {
                            "click": _vm.stop
                        }
                    }, [
                        _vm._v("Stop")
                    ])
                ], 1)
            ]) : _vm._e()
        ], 1)
    ]);
};
var staticRenderFns = [];
exports.render = render;
exports.staticRenderFns = staticRenderFns;

},{}],"cRfiB":[function() {},{}],"g1k74":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let NOOP = ()=>{};
exports.default = (script)=>{};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"jLtbi":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let script;
let initialize = ()=>{
    script = require("b42583eb9c2cc44d");
    if (script.__esModule) script = script.default;
    script.render = require("413bfea7c12fbf64").render;
    script.staticRenderFns = require("413bfea7c12fbf64").staticRenderFns;
    script._scopeId = "data-v-50c49b";
    script.__cssModules = require("db6a92b4d2fd51fe").default;
    require("72a7abf8a785774c").default(script);
    script.__scopeId = 'data-v-50c49b';
    script.__file = "broadcastTemplate.vue";
};
initialize();
exports.default = script;

},{"b42583eb9c2cc44d":"9Fnwo","413bfea7c12fbf64":"aQyqm","db6a92b4d2fd51fe":"15B8f","72a7abf8a785774c":"eMa6T","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"9Fnwo":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var scriptExports = {
    name: "broadcastTemplate",
    props: {
        network: {}
    },
    data () {
        return {};
    }
};
var options = typeof scriptExports === 'function' ? scriptExports.options : scriptExports;
exports.default = options; // parcel transformer vue2 compiler hack

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"aQyqm":[function(require,module,exports,__globalThis) {
var render = function() {
    var _vm = this;
    var _h = _vm.$createElement;
    var _c = _vm._self._c || _h;
    return _c('div', {
        staticClass: "broadcast_container"
    }, [
        _c('div', [
            _c('md-field', {
                staticClass: "contextInput"
            }, [
                _c('label', [
                    _vm._v("broadcast network IP address")
                ]),
                _vm._v(" "),
                _c('md-input', {
                    model: {
                        value: _vm.network.address,
                        callback: function($$v) {
                            _vm.$set(_vm.network, "address", $$v);
                        },
                        expression: "network.address"
                    }
                }),
                _vm._v(" "),
                _c('span', {
                    staticClass: "md-helper-text"
                }, [
                    _vm._v("\n            To use the default(255.255.255.255) leave this field empty\n         ")
                ])
            ], 1)
        ], 1)
    ]);
};
var staticRenderFns = [];
exports.render = render;
exports.staticRenderFns = staticRenderFns;

},{}],"15B8f":[function() {},{}],"eMa6T":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let NOOP = ()=>{};
exports.default = (script)=>{};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"1Tkcm":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let script;
let initialize = ()=>{
    script = require("48423f12671bcf98");
    if (script.__esModule) script = script.default;
    script.render = require("48aaebf7f305c6cc").render;
    script.staticRenderFns = require("48aaebf7f305c6cc").staticRenderFns;
    script._scopeId = "data-v-64522d";
    script.__cssModules = require("d49f9fd48ec05e0a").default;
    require("49f8ff11f7301386").default(script);
    script.__scopeId = 'data-v-64522d';
    script.__file = "unicastTemplate.vue";
};
initialize();
exports.default = script;

},{"48423f12671bcf98":"j2Ird","48aaebf7f305c6cc":"916FR","d49f9fd48ec05e0a":"j1y6I","49f8ff11f7301386":"8qjVn","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"j2Ird":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _inputDataVue = require("./inputData.vue");
var _inputDataVueDefault = parcelHelpers.interopDefault(_inputDataVue);
var _spinalEnvViewerPluginExcelManagerService = require("spinal-env-viewer-plugin-excel-manager-service");
var _spinalEnvViewerPluginExcelManagerServiceDefault = parcelHelpers.interopDefault(_spinalEnvViewerPluginExcelManagerService);
var scriptExports = {
    name: "UnicastTemplate",
    props: {
        network: {}
    },
    components: {
        "input-data-template": (0, _inputDataVueDefault.default)
    },
    data () {
        return {
            isLoading: false
        };
    },
    methods: {
        addRow () {
            const id = this.network.ips.length;
            this.network.ips = [
                ...this.network.ips,
                {
                    id: id,
                    process: "unicast",
                    address: "",
                    deviceId: ""
                }
            ];
        },
        reset () {
            this.network.ips = [
                {
                    id: 0,
                    process: "unicast",
                    address: "",
                    deviceId: ""
                }
            ];
        },
        removeItem (id) {
            this.network.ips = this.network.ips.filter((el)=>el.id !== id);
        },
        uploadFile () {
            let input = document.createElement("input");
            input.type = "file";
            input.accept = ".xlsx, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel";
            input.click();
            input.addEventListener("change", async (event)=>{
                this.isLoading = true;
                try {
                    const file = event.target.files[0];
                    const dataJson = await (0, _spinalEnvViewerPluginExcelManagerServiceDefault.default).convertExcelToJson(file);
                    const ips = [];
                    for(const key in dataJson)if (Object.hasOwnProperty.call(dataJson, key)) {
                        const data = dataJson[key].map((element)=>{
                            return {
                                process: "unicast",
                                address: this.getElementAddress(element),
                                deviceId: this.getElementDeviceId(element)
                            };
                        });
                        ips.push(...data);
                    }
                    this.network.ips = ips.map((el, index)=>{
                        el.id = index;
                        return el;
                    });
                    this.isLoading = false;
                } catch (error) {
                    this.isLoading = false;
                }
            }, false);
        },
        getElementAddress (element) {
            const address = "address";
            const key = Object.keys(element).find((el)=>{
                return el.toLowerCase() === address;
            });
            if (key) return element[key];
        // for (const key of list) {
        //    if (element[key]) return element[key];
        // }
        },
        getElementDeviceId (element) {
            const deviceId = "deviceid";
            const key = Object.keys(element).find((el)=>{
                return el.replace(" ", "").toLowerCase() === deviceId;
            });
            if (key) return element[key];
        // const list = [
        //    "Device ID",
        //    "DeviceID",
        //    "deviceID",
        //    "device ID",
        //    "deviceId",
        //    "device Id",
        // ];
        // for (const key of list) {
        //    if (element[key]) return element[key];
        // }
        }
    }
};
var options = typeof scriptExports === 'function' ? scriptExports.options : scriptExports;
exports.default = options; // parcel transformer vue2 compiler hack

},{"./inputData.vue":"5EuVH","spinal-env-viewer-plugin-excel-manager-service":"d1IEa","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"5EuVH":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let script;
let initialize = ()=>{
    script = require("fc1861f2a461eadf");
    if (script.__esModule) script = script.default;
    script.render = require("38362424ce08389d").render;
    script.staticRenderFns = require("38362424ce08389d").staticRenderFns;
    script._scopeId = "data-v-30cb96";
    script.__cssModules = require("735bf0f4d25649bc").default;
    require("459d2290f0fd3879").default(script);
    script.__scopeId = 'data-v-30cb96';
    script.__file = "inputData.vue";
};
initialize();
exports.default = script;

},{"fc1861f2a461eadf":"4mHbU","38362424ce08389d":"g8lPB","735bf0f4d25649bc":"an5er","459d2290f0fd3879":"ihCFC","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"4mHbU":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var scriptExports = {
    name: "inputDataTemplate",
    props: {
        item: {}
    },
    data () {
        return {};
    },
    methods: {
        removeItem () {
            this.$emit("remove", this.item.id);
        }
    }
};
var options = typeof scriptExports === 'function' ? scriptExports.options : scriptExports;
exports.default = options; // parcel transformer vue2 compiler hack

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"g8lPB":[function(require,module,exports,__globalThis) {
var render = function() {
    var _vm = this;
    var _h = _vm.$createElement;
    var _c = _vm._self._c || _h;
    return _c('div', {
        staticClass: "input_container"
    }, [
        _c('div', {
            staticClass: "input"
        }, [
            _c('md-field', {
                staticClass: "contextInput"
            }, [
                _c('label', [
                    _vm._v("Process")
                ]),
                _vm._v(" "),
                _c('md-select', {
                    model: {
                        value: _vm.item.process,
                        callback: function($$v) {
                            _vm.$set(_vm.item, "process", $$v);
                        },
                        expression: "item.process"
                    }
                }, [
                    _c('md-option', {
                        attrs: {
                            "value": "unicast"
                        }
                    }, [
                        _vm._v("Unicast")
                    ]),
                    _vm._v(" "),
                    _c('md-option', {
                        attrs: {
                            "value": "bbmd"
                        }
                    }, [
                        _vm._v("BBMD")
                    ])
                ], 1)
            ], 1)
        ], 1),
        _vm._v(" "),
        _c('div', {
            staticClass: "input"
        }, [
            _c('md-field', {
                staticClass: "contextInput"
            }, [
                _c('label', [
                    _vm._v("Address")
                ]),
                _vm._v(" "),
                _c('md-input', {
                    model: {
                        value: _vm.item.address,
                        callback: function($$v) {
                            _vm.$set(_vm.item, "address", $$v);
                        },
                        expression: "item.address"
                    }
                })
            ], 1)
        ], 1),
        _vm._v(" "),
        _c('div', {
            staticClass: "input"
        }, [
            _c('md-field', {
                staticClass: "contextInput"
            }, [
                _c('label', [
                    _vm._v("Device ID")
                ]),
                _vm._v(" "),
                _c('md-input', {
                    model: {
                        value: _vm.item.deviceId,
                        callback: function($$v) {
                            _vm.$set(_vm.item, "deviceId", $$v);
                        },
                        expression: "item.deviceId"
                    }
                })
            ], 1)
        ], 1),
        _vm._v(" "),
        _c('div', {
            staticClass: "remove"
        }, [
            _vm.item.id ? _c('md-button', {
                directives: [
                    {
                        name: "tooltip",
                        rawName: "v-tooltip",
                        value: 'remove',
                        expression: "'remove'"
                    }
                ],
                staticClass: "md-icon-button md-accent",
                on: {
                    "click": _vm.removeItem
                }
            }, [
                _c('md-icon', [
                    _vm._v("remove_circle_outline")
                ])
            ], 1) : _vm._e()
        ], 1)
    ]);
};
var staticRenderFns = [];
exports.render = render;
exports.staticRenderFns = staticRenderFns;

},{}],"an5er":[function() {},{}],"ihCFC":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let NOOP = ()=>{};
exports.default = (script)=>{};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"916FR":[function(require,module,exports,__globalThis) {
var render = function() {
    var _vm = this;
    var _h = _vm.$createElement;
    var _c = _vm._self._c || _h;
    return !_vm.isLoading ? _c('div', {
        staticClass: "unicast_container"
    }, [
        _c('div', {
            staticClass: "header"
        }, [
            _c('div', {
                staticClass: "button_div addRow",
                on: {
                    "click": _vm.addRow
                }
            }, [
                _vm._v("add row")
            ]),
            _vm._v(" "),
            _c('div', {
                staticClass: "button_div resetRow",
                on: {
                    "click": _vm.reset
                }
            }, [
                _vm._v("reset")
            ]),
            _vm._v(" "),
            _c('div', {
                staticClass: "button_div upload_div",
                on: {
                    "click": _vm.uploadFile
                }
            }, [
                _vm._v("\n      click to upload file\n    ")
            ])
        ]),
        _vm._v(" "),
        _c('md-content', {
            staticClass: "content md-scrollbar"
        }, _vm._l(_vm.network.ips, function(item) {
            return _c('input-data-template', {
                key: item.id,
                attrs: {
                    "item": item
                },
                on: {
                    "remove": _vm.removeItem
                }
            });
        }), 1)
    ], 1) : _c('div', {
        staticClass: "loading"
    }, [
        _c('md-progress-spinner', {
            attrs: {
                "md-mode": "indeterminate"
            }
        })
    ], 1);
};
var staticRenderFns = [];
exports.render = render;
exports.staticRenderFns = staticRenderFns;

},{}],"j1y6I":[function() {},{}],"8qjVn":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let NOOP = ()=>{};
exports.default = (script)=>{};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"5TBz1":[function(require,module,exports,__globalThis) {
var render = function() {
    var _vm = this;
    var _h = _vm.$createElement;
    var _c = _vm._self._c || _h;
    return _c('div', {
        staticClass: "discover_container"
    }, [
        _c('md-steppers', {
            attrs: {
                "md-vertical": ""
            }
        }, [
            _c('md-step', {
                attrs: {
                    "id": "first",
                    "md-label": "BACnet client options",
                    "md-description": "BACnet client options"
                }
            }, [
                _c('div', {
                    staticClass: "stepContainer"
                }, [
                    _c('div', {
                        staticClass: "network-settings"
                    }, [
                        _c('md-field', {
                            staticClass: "contextInput"
                        }, [
                            _c('label', [
                                _vm._v("Network Name")
                            ]),
                            _vm._v(" "),
                            _c('md-input', {
                                model: {
                                    value: _vm.network.name,
                                    callback: function($$v) {
                                        _vm.$set(_vm.network, "name", $$v);
                                    },
                                    expression: "network.name"
                                }
                            })
                        ], 1),
                        _vm._v(" "),
                        _c('md-field', {
                            staticClass: "contextInput"
                        }, [
                            _c('label', [
                                _vm._v("Interface")
                            ]),
                            _vm._v(" "),
                            _c('md-input', {
                                model: {
                                    value: _vm.network.interface,
                                    callback: function($$v) {
                                        _vm.$set(_vm.network, "interface", $$v);
                                    },
                                    expression: "network.interface"
                                }
                            }),
                            _vm._v(" "),
                            _c('span', {
                                staticClass: "md-helper-text"
                            }, [
                                _vm._v("interface used for network communication")
                            ])
                        ], 1),
                        _vm._v(" "),
                        _c('md-field', {
                            staticClass: "contextInput"
                        }, [
                            _c('label', [
                                _vm._v("Port")
                            ]),
                            _vm._v(" "),
                            _c('md-input', {
                                attrs: {
                                    "type": "number"
                                },
                                model: {
                                    value: _vm.network.port,
                                    callback: function($$v) {
                                        _vm.$set(_vm.network, "port", $$v);
                                    },
                                    expression: "network.port"
                                }
                            }),
                            _vm._v(" "),
                            _c('span', {
                                staticClass: "md-helper-text"
                            }, [
                                _vm._v("Port used to communicate on the network. Default: 47808")
                            ])
                        ], 1),
                        _vm._v(" "),
                        _c('md-field', {
                            staticClass: "contextInput"
                        }, [
                            _c('label', [
                                _vm._v("APDU Timeout (ms)")
                            ]),
                            _vm._v(" "),
                            _c('md-input', {
                                attrs: {
                                    "type": "number"
                                },
                                model: {
                                    value: _vm.network.apduTimeout,
                                    callback: function($$v) {
                                        _vm.$set(_vm.network, "apduTimeout", $$v);
                                    },
                                    expression: "network.apduTimeout"
                                }
                            }),
                            _vm._v(" "),
                            _c('span', {
                                staticClass: "md-helper-text"
                            }, [
                                _vm._v("Default: 3000, time to wait for APDU response")
                            ])
                        ], 1)
                    ], 1)
                ])
            ]),
            _vm._v(" "),
            _c('md-step', {
                attrs: {
                    "id": "second",
                    "md-label": "Discovery process",
                    "md-description": "Discovery process"
                }
            }, [
                _c('div', {
                    staticClass: "stepContainer"
                }, [
                    _c('div', {
                        staticClass: "header"
                    }, [
                        _c('div', {
                            staticClass: "radio",
                            class: {
                                isActive: _vm.network.discoveryMode === 'broadcast'
                            }
                        }, [
                            _c('md-radio', {
                                staticClass: "md-primary",
                                attrs: {
                                    "value": "broadcast"
                                },
                                model: {
                                    value: _vm.network.discoveryMode,
                                    callback: function($$v) {
                                        _vm.$set(_vm.network, "discoveryMode", $$v);
                                    },
                                    expression: "network.discoveryMode"
                                }
                            }, [
                                _vm._v("Broadcast")
                            ])
                        ], 1),
                        _vm._v(" "),
                        _c('div', {
                            staticClass: "radio",
                            class: {
                                isActive: _vm.network.discoveryMode === 'unicast'
                            }
                        }, [
                            _c('md-radio', {
                                staticClass: "md-primary",
                                attrs: {
                                    "value": "unicast"
                                },
                                model: {
                                    value: _vm.network.discoveryMode,
                                    callback: function($$v) {
                                        _vm.$set(_vm.network, "discoveryMode", $$v);
                                    },
                                    expression: "network.discoveryMode"
                                }
                            }, [
                                _vm._v("Unicast")
                            ])
                        ], 1)
                    ]),
                    _vm._v(" "),
                    _c('div', {
                        staticClass: "content"
                    }, [
                        _vm.network.discoveryMode === 'broadcast' ? _c('broadcast-template', {
                            attrs: {
                                "network": _vm.network
                            }
                        }) : _vm._e(),
                        _vm._v(" "),
                        _vm.network.discoveryMode === 'unicast' ? _c('unicast-template', {
                            attrs: {
                                "network": _vm.network
                            }
                        }) : _vm._e()
                    ], 1)
                ])
            ]),
            _vm._v(" "),
            _c('md-step', {
                attrs: {
                    "id": "third",
                    "md-label": "Discover network",
                    "md-description": "Discover"
                }
            }, [
                _c('div', {
                    staticClass: "stepContainer"
                }, [
                    _c('discover-table', {
                        attrs: {
                            "devices": _vm.devices,
                            "state": _vm.state,
                            "selected": _vm.selected,
                            "network": _vm.network
                        },
                        on: {
                            "discover": _vm.discover,
                            "select": _vm.selectDevice,
                            "stop": _vm.stopDiscovering
                        }
                    }),
                    _vm._v(" "),
                    _vm.state === _vm.DEVICE_STATES.discovered ? _c('div', {
                        staticClass: "actions"
                    }, [
                        _c('md-button', {
                            staticClass: "md-dense md-primary",
                            on: {
                                "click": _vm.resetProcess
                            }
                        }, [
                            _vm._v("Reset process")
                        ])
                    ], 1) : _vm._e()
                ], 1)
            ]),
            _vm._v(" "),
            _c('md-step', {
                attrs: {
                    "id": "fourth",
                    "md-label": "Create network",
                    "md-description": "Create"
                }
            }, [
                _c('div', {
                    staticClass: "stepContainer"
                }, [
                    _c('div', {
                        staticClass: "loading"
                    }, [
                        _vm.state === _vm.DEVICE_STATES.creating ? _c('md-progress-spinner', {
                            attrs: {
                                "md-mode": "indeterminate"
                            }
                        }) : _vm.state === _vm.DEVICE_STATES.created ? _c('div', {
                            staticClass: "creation-success"
                        }, [
                            _c('md-icon', {
                                staticClass: "md-size-5x"
                            }, [
                                _vm._v("check")
                            ]),
                            _vm._v(" "),
                            _c('md-button', {
                                staticClass: "md-dense md-primary",
                                on: {
                                    "click": _vm.resetProcess
                                }
                            }, [
                                _vm._v("Reset process")
                            ])
                        ], 1) : _vm.state === _vm.DEVICE_STATES.error ? _c('div', [
                            _vm._v("\n            Something went wrong during the creation of the network, please\n            "),
                            _c('md-button', {
                                staticClass: "md-dense md-primary",
                                on: {
                                    "click": _vm.createNodes
                                }
                            }, [
                                _vm._v("\n              try again\n            ")
                            ])
                        ], 1) : _c('md-button', {
                            attrs: {
                                "disabled": _vm.selected.length === 0
                            },
                            on: {
                                "click": _vm.createNodes
                            }
                        }, [
                            _vm._v("\n            Create Network\n          ")
                        ])
                    ], 1)
                ])
            ])
        ], 1)
    ], 1);
};
var staticRenderFns = [];
exports.render = render;
exports.staticRenderFns = staticRenderFns;

},{}],"jrd1j":[function() {},{}],"f3cLz":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let NOOP = ()=>{};
exports.default = (script)=>{};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"axFA3":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let script;
let initialize = ()=>{
    script = require("579059f80c632e45");
    if (script.__esModule) script = script.default;
    script.render = require("bcae731aec7df64").render;
    script.staticRenderFns = require("bcae731aec7df64").staticRenderFns;
    script._scopeId = "data-v-635ab8";
    script.__cssModules = require("955b23c6bb66b669").default;
    require("d22ce6fd9ba531").default(script);
    script.__scopeId = 'data-v-635ab8';
    script.__file = "manageDevicesPanel.vue";
};
initialize();
exports.default = script;

},{"579059f80c632e45":"hAE3v","bcae731aec7df64":"3jpRj","955b23c6bb66b669":"h9n7o","d22ce6fd9ba531":"PN5Zj","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"hAE3v":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _devicemonitorVue = require("../components/monitoring/devicemonitor.vue");
var _devicemonitorVueDefault = parcelHelpers.interopDefault(_devicemonitorVue);
var _spinalEnvViewerPluginEventEmitter = require("spinal-env-viewer-plugin-event-emitter");
var _utilities = require("../../js/utilities");
var _utilitiesDefault = parcelHelpers.interopDefault(_utilities);
var _timeSeriesModes = require("../../js/timeSeriesModes");
const { spinalPanelManagerService } = require("523bb7fb2f4660c3");
var scriptExports = {
    name: "manageDevicesPanel",
    components: {
        "device-monitoring": (0, _devicemonitorVueDefault.default)
    },
    data () {
        this.PAGES = {
            selection: 0,
            loading: 1,
            creation: 2,
            success: 3,
            error: 4
        };
        this.context;
        this.graph;
        this.selectedNode;
        this.network;
        this.organ;
        this.TIME_SERIES_OPTIONS = (0, _timeSeriesModes.TIME_SERIES_OPTIONS);
        return {
            devices: [],
            pageSelected: this.PAGES.creation,
            allDevicesTimeSeriesMode: null
        };
    },
    created () {
        (0, _spinalEnvViewerPluginEventEmitter.spinalEventEmitter).on("deviceProfileContext-ChangeSupervision", ()=>{});
    },
    methods: {
        async opened ({ context, graph, selectedNode }) {
            this.pageSelected = this.PAGES.loading;
            this.allDevicesTimeSeriesMode = null;
            this.setPanelTitle(selectedNode.getName().get()); // change panel title
            try {
                this.context = context;
                this.graph = graph;
                this.selectedNode = selectedNode;
                this.network = await (0, _utilitiesDefault.default).getNetwork(this.selectedNode, this.context);
                this.organ = await (0, _utilitiesDefault.default).getOrgan(this.network, this.context);
                this.devices = await this.getBmsDevices(context, selectedNode);
                this.pageSelected = this.PAGES.selection;
            } catch (error) {
                console.error(error);
                this.pageSelected = this.PAGES.error;
            }
        },
        closed () {},
        async getBmsDevices (context, selectedNode) {
            const devices = await (0, _utilitiesDefault.default).getBmsDevices(context, selectedNode);
            const promises = devices.map(async (device)=>{
                const profile = await (0, _utilitiesDefault.default).getProfilLinkedToDevice(device);
                return {
                    device,
                    profile
                };
            });
            return Promise.all(promises);
        },
        getReferences () {
            return this.devices.reduce((acc, { device })=>{
                const deviceId = device.getId().get();
                const reference = this.$refs[deviceId] ? this.$refs[deviceId][0] : null;
                if (reference) acc.push(reference);
                return acc;
            }, []);
        },
        async startAllMonitoring () {
            const references = this.getReferences();
            const promisesFunc = [];
            // we create an array of functions to execute them in batch to avoid freezing the UI
            for (const ref of references){
                const func = async ()=>{
                    const model = await ref.startMonitoring();
                    await (0, _utilitiesDefault.default).waitModelReady(model);
                };
                promisesFunc.push(func);
            }
            // execute them in batch to avoid freezing the UI
            await (0, _utilitiesDefault.default).consumeBatch(promisesFunc, 30);
        },
        async restartAllMonitoring () {
            const references = this.getReferences();
            const promisesFunc = [];
            for (const ref of references){
                const func = async ()=>{
                    const model = await ref.restartMonitoring();
                    await (0, _utilitiesDefault.default).waitModelReady(model);
                };
                promisesFunc.push(func);
            }
            await (0, _utilitiesDefault.default).consumeBatch(promisesFunc, 30);
        },
        async stopAllMonitoring () {
            const references = this.getReferences();
            const promisesFunc = [];
            for (const ref of references){
                const func = async ()=>{
                    const model = await ref.stopMonitoring();
                    await (0, _utilitiesDefault.default).waitModelReady(model);
                };
                promisesFunc.push(func);
            }
            await (0, _utilitiesDefault.default).consumeBatch(promisesFunc, 30);
        },
        changeTimeSeries (mode) {
            for (const reference of this.getReferences())reference.updateTimeSeries(mode);
        },
        clearGlobalTimeSeriesMode () {
            this.allDevicesTimeSeriesMode = null;
        },
        setPanelTitle (title) {
            const titlePrefix = "Manage devices monitoring";
            spinalPanelManagerService.panels.manageDevicesPanel.panel.setTitle(`${titlePrefix} : ${title}`);
        },
        execFunction (array, callback) {
            const promises = array.map((el)=>callback(el));
            return Promise.all(promises);
        }
    },
    watch: {
        allDevicesTimeSeriesMode (mode) {
            if (mode === null) return;
            this.changeTimeSeries(mode);
        }
    }
};
var options = typeof scriptExports === 'function' ? scriptExports.options : scriptExports;
exports.default = options; // parcel transformer vue2 compiler hack

},{"../components/monitoring/devicemonitor.vue":"7AqZs","spinal-env-viewer-plugin-event-emitter":"8hvTd","../../js/utilities":"3JXbK","../../js/timeSeriesModes":"30Kks","523bb7fb2f4660c3":"7Uw4d","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"7AqZs":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let script;
let initialize = ()=>{
    script = require("d061ba1b1d6bc1da");
    if (script.__esModule) script = script.default;
    script.render = require("bbbc21ee7c85d8cb").render;
    script.staticRenderFns = require("bbbc21ee7c85d8cb").staticRenderFns;
    script._scopeId = "data-v-64b275";
    script.__cssModules = require("6c32ba0c29ff1e91").default;
    require("76225a832cfcf91a").default(script);
    script.__scopeId = 'data-v-64b275';
    script.__file = "devicemonitor.vue";
};
initialize();
exports.default = script;

},{"d061ba1b1d6bc1da":"ayRgo","bbbc21ee7c85d8cb":"88bB8","6c32ba0c29ff1e91":"gsWiT","76225a832cfcf91a":"8WsSw","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"ayRgo":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _utilities = require("../../../js/utilities");
var _utilitiesDefault = parcelHelpers.interopDefault(_utilities);
var _timeSeriesModes = require("../../../js/timeSeriesModes");
var _monitoringActionState = require("../../../js/monitoringActionState");
var scriptExports = {
    name: "deviceMonitoring",
    props: {
        device: {
            required: true
        },
        context: {
            required: true
        },
        graph: {
            required: true
        },
        profile: {
            required: true
        },
        network: {
            required: true
        },
        organ: {
            required: true
        }
    },
    data () {
        this.TIME_SERIES_OPTIONS = (0, _timeSeriesModes.TIME_SERIES_OPTIONS);
        return {
            timeSeriesMode: (0, _timeSeriesModes.TIME_SERIES_MODES).none,
            listenerModel: undefined,
            activeProfile: this.profile
        };
    },
    async created () {
        this.listenerModel = await (0, _utilitiesDefault.default).getListenerModel(this.device);
        // Monitoring without a profile is invalid: stop any existing listener and
        // keep the missing-profile state visible instead of using a stale pointer.
        if (this.profileMissing) this.stopMonitoring();
        if (this.listenerModel && this.listenerModel.saveTimeSeries) this.timeSeriesMode = (0, _timeSeriesModes.getTimeSeriesMode)(this.listenerModel.saveTimeSeries.get());
    },
    methods: {
        async startMonitoring () {
            if (this.profileMissing) {
                this.stopMonitoring();
                return this.listenerModel;
            }
            const model = await (0, _utilitiesDefault.default).createOrModifyListenerModel(this.graph, this.context, this.network, this.listenerModel, this.activeProfile, this.organ, this.device);
            this.listenerModel = model;
            this.saveTimeSeriesMode();
            this.listenerModel.monitored.set(true);
            this.$forceUpdate();
            return this.listenerModel;
        },
        stopMonitoring () {
            if (this.listenerModel && this.listenerModel.monitored) {
                this.listenerModel.monitored.set(false);
                this.$forceUpdate();
            }
            return this.listenerModel;
        },
        async restartMonitoring () {
            if (this.profileMissing) {
                this.stopMonitoring();
                return this.listenerModel;
            }
            // stop the listener
            await this.stopMonitoring();
            // wait for the listener to stop and clean the model
            await this.wait(1500);
            // start the listener
            this.listenerModel = await this.startMonitoring();
            return this.listenerModel;
        },
        updateTimeSeries (value) {
            this.timeSeriesMode = (0, _timeSeriesModes.getTimeSeriesMode)(value);
        },
        onTimeSeriesInput () {
            this.$emit("time-series-change");
        },
        saveTimeSeriesMode () {
            if (!this.listenerModel || this.listenerModel === -1) return;
            const value = (0, _timeSeriesModes.TIME_SERIES_VALUES)[this.timeSeriesMode];
            if (this.listenerModel.saveTimeSeries) {
                this.listenerModel.saveTimeSeries.set(value);
                return;
            }
            this.listenerModel.add_attr({
                saveTimeSeries: value
            });
        },
        wait (ms) {
            return new Promise((resolve)=>setTimeout(resolve, ms));
        },
        disabledRestart () {
            return (0, _monitoringActionState.getMonitoringActionState)(this.listenerModel, this.activeProfile).restartDisabled;
        },
        disabledStart () {
            return (0, _monitoringActionState.getMonitoringActionState)(this.listenerModel, this.activeProfile).startDisabled;
        },
        disabledStop () {
            return (0, _monitoringActionState.getMonitoringActionState)(this.listenerModel, this.activeProfile).stopDisabled;
        }
    },
    computed: {
        profileMissing () {
            return !this.profile || this.profile === -1;
        },
        state () {
            if (this.profileMissing) return "Profile missing";
            return (0, _monitoringActionState.isListenerMonitored)(this.listenerModel) ? "Running" : "Stopped";
        },
        stateClass () {
            if (this.profileMissing) return "profile-missing";
            return (0, _monitoringActionState.isListenerMonitored)(this.listenerModel) ? "running" : "stopped";
        }
    },
    watch: {
        profile (value) {
            if (!value || value === -1) {
                this.activeProfile = undefined;
                this.stopMonitoring();
                return;
            }
            this.activeProfile = value;
        },
        timeSeriesMode () {
            this.saveTimeSeriesMode();
        }
    }
};
var options = typeof scriptExports === 'function' ? scriptExports.options : scriptExports;
exports.default = options; // parcel transformer vue2 compiler hack

},{"../../../js/utilities":"3JXbK","../../../js/timeSeriesModes":"30Kks","../../../js/monitoringActionState":"11RPI","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"30Kks":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "TIME_SERIES_MODES", ()=>TIME_SERIES_MODES);
parcelHelpers.export(exports, "TIME_SERIES_VALUES", ()=>TIME_SERIES_VALUES);
parcelHelpers.export(exports, "TIME_SERIES_OPTIONS", ()=>TIME_SERIES_OPTIONS);
parcelHelpers.export(exports, "getTimeSeriesMode", ()=>getTimeSeriesMode);
const TIME_SERIES_MODES = Object.freeze({
    all: "all",
    onChange: "onChange",
    none: "none"
});
const TIME_SERIES_VALUES = Object.freeze({
    [TIME_SERIES_MODES.all]: true,
    [TIME_SERIES_MODES.onChange]: "onChange",
    [TIME_SERIES_MODES.none]: false
});
const TIME_SERIES_OPTIONS = Object.freeze([
    {
        value: TIME_SERIES_MODES.all,
        label: "Save all"
    },
    {
        value: TIME_SERIES_MODES.onChange,
        label: "On value change"
    },
    {
        value: TIME_SERIES_MODES.none,
        label: "Do not save"
    }
]);
function getTimeSeriesMode(value) {
    if (value === true || value === TIME_SERIES_MODES.all) return TIME_SERIES_MODES.all;
    if (value === TIME_SERIES_MODES.onChange) return TIME_SERIES_MODES.onChange;
    return TIME_SERIES_MODES.none;
}

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"11RPI":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "isListenerMonitored", ()=>isListenerMonitored);
parcelHelpers.export(exports, "getMonitoringActionState", ()=>getMonitoringActionState);
function isListenerMonitored(listenerModel) {
    return Boolean(listenerModel && listenerModel !== -1 && listenerModel.monitored && listenerModel.monitored.get());
}
function getMonitoringActionState(listenerModel, profile) {
    const monitored = isListenerMonitored(listenerModel);
    const hasProfile = Boolean(profile && profile !== -1);
    return {
        startDisabled: !hasProfile || monitored,
        restartDisabled: !hasProfile || !monitored,
        // Stopping an existing listener does not require its profile.
        stopDisabled: !monitored
    };
}

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"88bB8":[function(require,module,exports,__globalThis) {
var render = function() {
    var _vm = this;
    var _h = _vm.$createElement;
    var _c = _vm._self._c || _h;
    return _c('div', {
        staticClass: "device",
        class: _vm.stateClass
    }, [
        _c('div', {
            directives: [
                {
                    name: "tooltip",
                    rawName: "v-tooltip",
                    value: _vm.device.getName().get(),
                    expression: "device.getName().get()"
                }
            ],
            staticClass: "device-name"
        }, [
            _vm._v("\n    " + _vm._s(_vm.device.getName().get()) + "\n  ")
        ]),
        _vm._v(" "),
        _c('div', {
            staticClass: "device-state",
            class: _vm.stateClass,
            attrs: {
                "role": "status",
                "aria-live": "polite"
            }
        }, [
            _c('span', {
                staticClass: "status-dot",
                attrs: {
                    "aria-hidden": "true"
                }
            }),
            _vm._v(" "),
            _c('span', [
                _vm._v(_vm._s(_vm.state))
            ])
        ]),
        _vm._v(" "),
        _c('div', {
            staticClass: "device-actions"
        }, [
            _c('md-button', {
                directives: [
                    {
                        name: "tooltip",
                        rawName: "v-tooltip",
                        value: 'Start monitoring',
                        expression: "'Start monitoring'"
                    }
                ],
                staticClass: "md-icon-button md-dense md-primary",
                attrs: {
                    "aria-label": "Start monitoring",
                    "disabled": _vm.disabledStart()
                },
                on: {
                    "click": _vm.startMonitoring
                }
            }, [
                _c('md-icon', [
                    _vm._v("play_arrow")
                ])
            ], 1),
            _vm._v(" "),
            _c('md-button', {
                directives: [
                    {
                        name: "tooltip",
                        rawName: "v-tooltip",
                        value: 'Restart monitoring',
                        expression: "'Restart monitoring'"
                    }
                ],
                staticClass: "md-icon-button md-dense",
                attrs: {
                    "aria-label": "Restart monitoring",
                    "disabled": _vm.disabledRestart()
                },
                on: {
                    "click": _vm.restartMonitoring
                }
            }, [
                _c('md-icon', [
                    _vm._v("replay")
                ])
            ], 1),
            _vm._v(" "),
            _c('md-button', {
                directives: [
                    {
                        name: "tooltip",
                        rawName: "v-tooltip",
                        value: 'Stop monitoring',
                        expression: "'Stop monitoring'"
                    }
                ],
                staticClass: "md-icon-button md-dense md-accent",
                attrs: {
                    "aria-label": "Stop monitoring",
                    "disabled": _vm.disabledStop()
                },
                on: {
                    "click": _vm.stopMonitoring
                }
            }, [
                _c('md-icon', [
                    _vm._v("stop")
                ])
            ], 1)
        ], 1),
        _vm._v(" "),
        _c('md-field', {
            staticClass: "time-series-select",
            attrs: {
                "md-inline": ""
            }
        }, [
            _c('label', [
                _vm._v("Time series mode")
            ]),
            _vm._v(" "),
            _c('md-select', {
                attrs: {
                    "aria-label": "Time series mode"
                },
                on: {
                    "input": _vm.onTimeSeriesInput
                },
                model: {
                    value: _vm.timeSeriesMode,
                    callback: function($$v) {
                        _vm.timeSeriesMode = $$v;
                    },
                    expression: "timeSeriesMode"
                }
            }, _vm._l(_vm.TIME_SERIES_OPTIONS, function(option) {
                return _c('md-option', {
                    key: option.value,
                    attrs: {
                        "value": option.value
                    }
                }, [
                    _vm._v("\n        " + _vm._s(option.label) + "\n      ")
                ]);
            }), 1)
        ], 1)
    ], 1);
};
var staticRenderFns = [];
exports.render = render;
exports.staticRenderFns = staticRenderFns;

},{}],"gsWiT":[function() {},{}],"8WsSw":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let NOOP = ()=>{};
exports.default = (script)=>{};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"3jpRj":[function(require,module,exports,__globalThis) {
var render = function() {
    var _vm = this;
    var _h = _vm.$createElement;
    var _c = _vm._self._c || _h;
    return _c('div', {
        staticClass: "manage_panel_container"
    }, [
        _vm.pageSelected === _vm.PAGES.selection ? _c('div', {
            staticClass: "manage_container"
        }, [
            _c('div', {
                staticClass: "bulk-toolbar"
            }, [
                _c('div', {
                    staticClass: "bulk-monitoring"
                }, [
                    _c('span', {
                        staticClass: "bulk-title"
                    }, [
                        _vm._v("All devices")
                    ]),
                    _vm._v(" "),
                    _c('div', {
                        staticClass: "monitoring-actions"
                    }, [
                        _c('md-button', {
                            directives: [
                                {
                                    name: "tooltip",
                                    rawName: "v-tooltip",
                                    value: 'Start all devices',
                                    expression: "'Start all devices'"
                                }
                            ],
                            staticClass: "md-icon-button md-dense md-primary",
                            attrs: {
                                "aria-label": "Start all devices"
                            },
                            on: {
                                "click": _vm.startAllMonitoring
                            }
                        }, [
                            _c('md-icon', [
                                _vm._v("play_arrow")
                            ])
                        ], 1),
                        _vm._v(" "),
                        _c('md-button', {
                            directives: [
                                {
                                    name: "tooltip",
                                    rawName: "v-tooltip",
                                    value: 'Restart all devices',
                                    expression: "'Restart all devices'"
                                }
                            ],
                            staticClass: "md-icon-button md-dense",
                            attrs: {
                                "aria-label": "Restart all devices"
                            },
                            on: {
                                "click": _vm.restartAllMonitoring
                            }
                        }, [
                            _c('md-icon', [
                                _vm._v("replay")
                            ])
                        ], 1),
                        _vm._v(" "),
                        _c('md-button', {
                            directives: [
                                {
                                    name: "tooltip",
                                    rawName: "v-tooltip",
                                    value: 'Stop all devices',
                                    expression: "'Stop all devices'"
                                }
                            ],
                            staticClass: "md-icon-button md-dense md-accent",
                            attrs: {
                                "aria-label": "Stop all devices"
                            },
                            on: {
                                "click": _vm.stopAllMonitoring
                            }
                        }, [
                            _c('md-icon', [
                                _vm._v("stop")
                            ])
                        ], 1)
                    ], 1)
                ]),
                _vm._v(" "),
                _c('div', {
                    staticClass: "bulk-time-series"
                }, [
                    _c('span', {
                        staticClass: "bulk-label"
                    }, [
                        _vm._v("Time series")
                    ]),
                    _vm._v(" "),
                    _c('md-field', {
                        staticClass: "all-devices-time-series-select",
                        attrs: {
                            "md-inline": ""
                        }
                    }, [
                        _c('label', [
                            _vm._v("Apply to all\u2026")
                        ]),
                        _vm._v(" "),
                        _c('md-select', {
                            model: {
                                value: _vm.allDevicesTimeSeriesMode,
                                callback: function($$v) {
                                    _vm.allDevicesTimeSeriesMode = $$v;
                                },
                                expression: "allDevicesTimeSeriesMode"
                            }
                        }, [
                            _c('md-option', {
                                attrs: {
                                    "value": null,
                                    "disabled": ""
                                }
                            }, [
                                _vm._v("Apply to all\u2026")
                            ]),
                            _vm._v(" "),
                            _vm._l(_vm.TIME_SERIES_OPTIONS, function(option) {
                                return _c('md-option', {
                                    key: option.value,
                                    attrs: {
                                        "value": option.value
                                    }
                                }, [
                                    _vm._v("\n              " + _vm._s(option.label) + "\n            ")
                                ]);
                            })
                        ], 2)
                    ], 1)
                ], 1)
            ]),
            _vm._v(" "),
            _vm._m(0),
            _vm._v(" "),
            _c('div', {
                staticClass: "devices_list"
            }, _vm._l(_vm.devices, function(item) {
                return _c('device-monitoring', {
                    key: item.device.getId().get(),
                    ref: item.device.getId().get(),
                    refInFor: true,
                    attrs: {
                        "device": item.device,
                        "profile": item.profile,
                        "context": _vm.context,
                        "graph": _vm.graph,
                        "network": _vm.network,
                        "organ": _vm.organ
                    },
                    on: {
                        "time-series-change": _vm.clearGlobalTimeSeriesMode
                    }
                });
            }), 1)
        ]) : _vm.pageSelected === _vm.PAGES.loading ? _c('div', {
            staticClass: "state"
        }, [
            _c('md-progress-spinner', {
                attrs: {
                    "md-mode": "indeterminate"
                }
            })
        ], 1) : _vm.pageSelected === _vm.PAGES.error ? _c('div', {
            staticClass: "state"
        }, [
            _c('md-icon', {
                staticClass: "md-size-5x"
            }, [
                _vm._v("close")
            ])
        ], 1) : _vm._e()
    ]);
};
var staticRenderFns = [
    function() {
        var _vm = this;
        var _h = _vm.$createElement;
        var _c = _vm._self._c || _h;
        return _c('div', {
            staticClass: "devices-header",
            attrs: {
                "aria-hidden": "true"
            }
        }, [
            _c('span', [
                _vm._v("Device")
            ]),
            _vm._v(" "),
            _c('span', [
                _vm._v("Status")
            ]),
            _vm._v(" "),
            _c('span', [
                _vm._v("Actions")
            ]),
            _vm._v(" "),
            _c('span', [
                _vm._v("Time series")
            ])
        ]);
    }
];
exports.render = render;
exports.staticRenderFns = staticRenderFns;

},{}],"h9n7o":[function() {},{}],"PN5Zj":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let NOOP = ()=>{};
exports.default = (script)=>{};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"2lrEs":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let script;
let initialize = ()=>{
    script = require("1c6e290ccdd5c149");
    if (script.__esModule) script = script.default;
    script.render = require("90372c007399affc").render;
    script.staticRenderFns = require("90372c007399affc").staticRenderFns;
    script._scopeId = "data-v-84d3bd";
    script.__cssModules = require("995961c387093d46").default;
    require("d3ce8c39d9b0a1af").default(script);
    script.__scopeId = 'data-v-84d3bd';
    script.__file = "monitorConnectorPanel.vue";
};
initialize();
exports.default = script;

},{"1c6e290ccdd5c149":"bpIk2","90372c007399affc":"3O7AK","995961c387093d46":"lShp6","d3ce8c39d9b0a1af":"ju4Qt","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"bpIk2":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _spinalEnvViewerGraphService = require("spinal-env-viewer-graph-service");
var scriptExports = {
    name: "monitorConnectorPanel",
    components: {},
    data () {
        this.contextId;
        return {
            nodeId: null,
            organs: undefined
        };
    },
    methods: {
        async opened ({ contextId, nodeId }) {
            this.contextId = contextId;
            this.nodeId = nodeId;
            this.organs = await this.getOrganModel(nodeId);
        },
        closed () {},
        getOrganModel (nodeIds) {
            if (!Array.isArray(nodeIds)) nodeIds = [
                nodeIds
            ];
            const promises = nodeIds.map((nodeId)=>{
                const realNode = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(nodeId);
                return realNode.getElement(true);
            });
            return Promise.all(promises).then((result)=>result.filter((el)=>!!el));
        },
        restartOrgan (organ) {
            console.log(`Restarting organ ${organ.name.get()}...`);
            organ.restart.set(true);
        }
    }
};
var options = typeof scriptExports === 'function' ? scriptExports.options : scriptExports;
exports.default = options; // parcel transformer vue2 compiler hack

},{"spinal-env-viewer-graph-service":"9n7zp","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"3O7AK":[function(require,module,exports,__globalThis) {
var render = function() {
    var _vm = this;
    var _h = _vm.$createElement;
    var _c = _vm._self._c || _h;
    return _c('div', {
        staticClass: "connector_monitor_container"
    }, _vm._l(_vm.organs, function(organ) {
        return _c('div', {
            key: organ.id.get(),
            staticClass: "organ_section"
        }, [
            _c('div', {
                staticClass: "name"
            }, [
                _vm._v(_vm._s(organ.name.get()))
            ]),
            _vm._v(" "),
            _c('div', {
                staticClass: "actions"
            }, [
                _c('md-button', {
                    staticClass: "md-dense md-primary",
                    on: {
                        "click": function($event) {
                            return _vm.restartOrgan(organ);
                        }
                    }
                }, [
                    _vm._v("Restart")
                ])
            ], 1)
        ]);
    }), 0);
};
var staticRenderFns = [];
exports.render = render;
exports.staticRenderFns = staticRenderFns;

},{}],"lShp6":[function() {},{}],"ju4Qt":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let NOOP = ()=>{};
exports.default = (script)=>{};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"dFcYW":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let script;
let initialize = ()=>{
    script = require("b9262ec1ff3031ff");
    if (script.__esModule) script = script.default;
    script.render = require("f87ca9f2b8f6edb5").render;
    script.staticRenderFns = require("f87ca9f2b8f6edb5").staticRenderFns;
    script._scopeId = "data-v-b67be3";
    script.__cssModules = require("77cedb5db10711da").default;
    require("5cddfd4ffbe4dc59").default(script);
    script.__scopeId = 'data-v-b67be3';
    script.__file = "indicator_details.vue";
};
initialize();
exports.default = script;

},{"b9262ec1ff3031ff":"dKN9K","f87ca9f2b8f6edb5":"bp16R","77cedb5db10711da":"3mxWF","5cddfd4ffbe4dc59":"6rVYh","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"dKN9K":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _lodashDebounce = require("lodash.debounce");
var _lodashDebounceDefault = parcelHelpers.interopDefault(_lodashDebounce);
var _spinalEnvViewerGraphService = require("spinal-env-viewer-graph-service");
var _spinalEnvViewerPluginDocumentationService = require("spinal-env-viewer-plugin-documentation-service");
var _timeseriesServiceInstance = require("spinal-env-viewer-plugin-endpoint_chart_viewer/src/timeseriesServiceInstance");
const { spinalPanelManagerService } = require("447127a8592599b0");
var scriptExports = {
    name: "indicatorDetailsPanel",
    data () {
        return {
            deviceSummaries: [],
            loading: true,
            error: null,
            filterForm: {
                name: "",
                bacnet: "all",
                ping: "all"
            },
            appliedFilters: {
                name: "",
                bacnet: "all",
                ping: "all"
            },
            page: "devices",
            selectedDevice: null,
            historyDays: "7",
            historyTypeFilter: "all",
            historyStateFilter: "all",
            historyLoading: false,
            historyError: null,
            bacnetLogs: [],
            pingLogs: [],
            historyRequestId: 0
        };
    },
    created () {
        this.debouncedApplyNameFilter = (0, _lodashDebounceDefault.default)((name)=>{
            this.appliedFilters.name = name;
        }, 300);
    },
    watch: {
        "filterForm.name" (value) {
            this.debouncedApplyNameFilter(value);
        },
        "filterForm.bacnet" (value) {
            this.appliedFilters.bacnet = value;
        },
        "filterForm.ping" (value) {
            this.appliedFilters.ping = value;
        },
        historyDays () {
            if (this.page === "history" && this.selectedDevice) this.loadHistory();
        }
    },
    computed: {
        filteredDevices () {
            const nameQuery = this.appliedFilters.name.trim().toLocaleLowerCase();
            return this.deviceSummaries.filter((device)=>{
                if (!device.name.toLocaleLowerCase().includes(nameQuery)) return false;
                return [
                    "bacnet",
                    "ping"
                ].every((kind)=>{
                    const filter = this.appliedFilters[kind];
                    if (filter === "all") return true;
                    const health = device.health.find((item)=>item.id === kind);
                    return (health ? health.state : "unknown") === filter;
                });
            });
        },
        allHistoryLogs () {
            return [
                ...this.bacnetLogs,
                ...this.pingLogs
            ].sort((a, b)=>b.timestamp - a.timestamp);
        },
        historyLogs () {
            return this.allHistoryLogs.filter((log)=>{
                const matchesType = this.historyTypeFilter === "all" || log.kind === this.historyTypeFilter;
                const matchesState = this.historyStateFilter === "all" || log.state === this.historyStateFilter;
                return matchesType && matchesState;
            });
        }
    },
    methods: {
        openDashboard (device) {
            const selectedNode = (0, _spinalEnvViewerGraphService.SpinalGraphService).getInfo(device.id);
            spinalPanelManagerService.openPanel("spinal_dashboard_panel", selectedNode);
        },
        async openHistory (device) {
            this.selectedDevice = device;
            this.page = "history";
            await this.loadHistory();
        },
        showDeviceList () {
            this.historyRequestId += 1;
            this.historyLoading = false;
            this.page = "devices";
        },
        async loadHistory () {
            if (!this.selectedDevice) return;
            const requestId = ++this.historyRequestId;
            this.historyLoading = true;
            this.historyError = null;
            this.bacnetLogs = [];
            this.pingLogs = [];
            try {
                const interval = (0, _timeseriesServiceInstance.spinalServiceTimeseries).getDateFromLastDays(Number(this.historyDays));
                const history = await Promise.all((this.selectedDevice.historyTargets || []).map(async (target)=>{
                    if (!await (0, _timeseriesServiceInstance.spinalServiceTimeseries).hasTimeSeries(target.id)) return [];
                    const points = await (0, _timeseriesServiceInstance.spinalServiceTimeseries).getData(target.id, interval);
                    return points.map((point)=>({
                            kind: target.kind,
                            metric: target.metric,
                            endpointId: target.id,
                            timestamp: Number(point.date),
                            rawValue: point.value,
                            legend: target.legend
                        }));
                }));
                if (requestId === this.historyRequestId) {
                    const logsBySecond = new Map();
                    history.flat().forEach((point)=>{
                        if (!Number.isFinite(point.timestamp)) return;
                        const second = Math.floor(point.timestamp / 1000);
                        const key = `${point.kind}-${second}`;
                        if (!logsBySecond.has(key)) logsBySecond.set(key, {
                            id: key,
                            kind: point.kind,
                            timestamp: point.timestamp,
                            date: this.formatDate(point.timestamp),
                            successfulPoints: null,
                            failedPoints: null,
                            responseTime: null,
                            pingStatus: null
                        });
                        const log = logsBySecond.get(key);
                        if (point.timestamp < log.timestamp) {
                            log.timestamp = point.timestamp;
                            log.date = this.formatDate(point.timestamp);
                        }
                        const value = point.metric === "status" ? this.getLegendValue(point.rawValue, point.legend) : Number.isFinite(Number(point.rawValue)) ? Number(point.rawValue) : point.rawValue;
                        if (point.metric === "successfulPoints") log.successfulPoints = value;
                        if (point.metric === "failedPoints") log.failedPoints = value;
                        if (point.metric === "responseTime") log.responseTime = value;
                        if (point.metric === "status") log.pingStatus = value;
                    });
                    const logs = [
                        ...logsBySecond.values()
                    ];
                    this.bacnetLogs = logs.filter((log)=>log.kind === "bacnet").map((log)=>({
                            ...log,
                            ...this.getBacnetResult(log)
                        })).sort((a, b)=>b.timestamp - a.timestamp);
                    this.pingLogs = logs.filter((log)=>log.kind === "ping").map((log)=>({
                            ...log,
                            ...this.getPingResult(log)
                        })).sort((a, b)=>b.timestamp - a.timestamp);
                }
            } catch (error) {
                console.error(`Failed to load status history for ${this.selectedDevice.name}`, error);
                if (requestId === this.historyRequestId) this.historyError = "Impossible de charger l'historique.";
            } finally{
                if (requestId === this.historyRequestId) this.historyLoading = false;
            }
        },
        clearFilters () {
            this.debouncedApplyNameFilter.cancel();
            this.filterForm = {
                name: "",
                bacnet: "all",
                ping: "all"
            };
            this.appliedFilters = {
                ...this.filterForm
            };
        },
        async opened ({ devices = [] }) {
            this.devicesToRefresh = devices;
            await this.refreshData();
        },
        async refreshData () {
            this.loading = true;
            this.error = null;
            try {
                this.deviceSummaries = await Promise.all((this.devicesToRefresh || []).map((device)=>this.getDeviceSummary(device)));
            } catch (error) {
                console.error("Failed to load BACnet indicator details", error);
                this.error = "Impossible de charger les indicateurs BACnet.";
            } finally{
                this.loading = false;
            }
        },
        async getDeviceSummary (device) {
            (0, _spinalEnvViewerGraphService.SpinalGraphService)._addNode(device);
            const summary = {
                id: device.getId().get(),
                name: device.getName().get(),
                controlPointCount: 0,
                health: [],
                historyTargets: [],
                error: null
            };
            try {
                const controlPoints = await device.getChildren([
                    "hasControlPoints"
                ]);
                summary.controlPointCount = controlPoints.length;
                const endpointSummaries = (await Promise.all(controlPoints.map(async (controlPoint)=>{
                    const endpoints = await controlPoint.getChildren([
                        "hasBmsEndpoint"
                    ]);
                    return Promise.all(endpoints.map(async (endpoint)=>{
                        const element = await endpoint.getElement(true);
                        const endpointName = this.getModelValue(element, "name") || endpoint.getName().get();
                        const controlPointName = controlPoint.getName().get();
                        const metric = this.getEndpointMetric(endpointName);
                        const kind = this.getHealthKind(`${controlPointName} ${endpointName}`);
                        if (!metric || !kind) return null;
                        (0, _spinalEnvViewerGraphService.SpinalGraphService)._addNode(endpoint);
                        const currentValue = this.getModelValue(element, "currentValue");
                        let value = currentValue;
                        let legend = [];
                        if (metric === "status") {
                            try {
                                legend = await (0, _spinalEnvViewerPluginDocumentationService.serviceDocumentation).getAttributesByCategory(endpoint, "value legend");
                            } catch (error) {
                                console.warn(`Failed to load status legend for ${endpointName}`, error);
                            }
                            legend = legend.map((attribute)=>({
                                    label: this.getModelValue(attribute, "label"),
                                    value: this.getModelValue(attribute, "value")
                                }));
                            value = this.getLegendValue(currentValue, legend);
                        } else if (metric === "lastPing" || metric === "lastResponse") value = this.formatDate(currentValue);
                        else value = currentValue;
                        return {
                            id: endpoint.getId().get(),
                            kind,
                            metric,
                            legend,
                            value: value === undefined || value === null || value === "" ? null : String(value)
                        };
                    }));
                }))).flat().filter(Boolean);
                summary.historyTargets = endpointSummaries.filter((endpoint)=>endpoint.kind === "bacnet" && [
                        "successfulPoints",
                        "failedPoints",
                        "responseTime"
                    ].includes(endpoint.metric) || endpoint.kind === "ping" && [
                        "status",
                        "responseTime"
                    ].includes(endpoint.metric)).map((endpoint)=>({
                        id: endpoint.id,
                        kind: endpoint.kind,
                        metric: endpoint.metric,
                        name: endpoint.kind === "bacnet" ? "Communication BACnet" : "Ping",
                        legend: endpoint.legend
                    }));
                summary.health = [
                    "bacnet",
                    "ping"
                ].map((kind)=>{
                    const status = endpointSummaries.find((endpoint)=>endpoint.kind === kind && endpoint.metric === "status");
                    const dateMetric = kind === "ping" ? "lastPing" : "lastResponse";
                    const date = endpointSummaries.find((endpoint)=>endpoint.kind === kind && endpoint.metric === dateMetric);
                    const label = status && status.value ? status.value : "Statut indisponible";
                    return {
                        id: kind,
                        name: kind === "bacnet" ? "Communication BACnet" : "Ping",
                        state: this.getHealthState(status && status.value),
                        label,
                        dateLabel: kind === "bacnet" ? "Derni\xe8re r\xe9ponse" : "Dernier ping",
                        date: date && date.value
                    };
                });
            } catch (error) {
                console.error(`Failed to load BACnet indicators for device ${summary.name}`, error);
                summary.error = "Impossible de charger les indicateurs de ce device.";
            }
            return summary;
        },
        getModelValue (model, key) {
            if (!model || model[key] === undefined || model[key] === null) return undefined;
            const value = model[key];
            return typeof value.get === "function" ? value.get() : value;
        },
        getLegendValue (currentValue, legend) {
            if (currentValue === undefined || currentValue === null || currentValue === "") return "\u2014";
            const current = String(currentValue).trim().toLocaleLowerCase();
            const match = legend.find((attribute)=>{
                const label = this.getModelValue(attribute, "label");
                const value = this.getModelValue(attribute, "value");
                return [
                    label,
                    value
                ].some((candidate)=>candidate !== undefined && String(candidate).trim().toLocaleLowerCase() === current);
            });
            if (!match) return String(currentValue);
            const label = this.getModelValue(match, "label");
            const value = this.getModelValue(match, "value");
            return String(label).trim().toLocaleLowerCase() === current ? String(value) : String(label);
        },
        getEndpointMetric (name) {
            const normalized = this.normalizeName(name);
            if (normalized.includes("status")) return "status";
            if (normalized.includes("successful points")) return "successfulPoints";
            if (normalized.includes("failed points")) return "failedPoints";
            if (normalized.includes("response time")) return "responseTime";
            if (normalized.includes("last ping") || normalized.includes("lastping")) return "lastPing";
            if (normalized.includes("last successful response") || normalized.includes("last response")) return "lastResponse";
            return null;
        },
        getHealthKind (name) {
            const normalized = this.normalizeName(name);
            if (normalized.includes("ping")) return "ping";
            if (normalized.includes("bacnet") || normalized.includes("response") || normalized.includes("successful points") || normalized.includes("failed points")) return "bacnet";
            return null;
        },
        getBacnetResult (log) {
            if (log.successfulPoints === null && log.failedPoints === null) return {
                state: "unknown"
            };
            const successful = Number(log.successfulPoints || 0);
            const failed = Number(log.failedPoints || 0);
            if (failed >= 0 && successful === 0) return {
                state: "ko"
            };
            if (failed > 0 && successful > 0) return {
                state: "degraded"
            };
            return {
                state: "ok"
            };
        },
        getPingResult (log) {
            const rawStatus = log.pingStatus;
            let success = null;
            if (rawStatus !== undefined && rawStatus !== null && rawStatus !== "") {
                if (typeof rawStatus === "boolean") success = rawStatus;
                else if (Number(rawStatus) === 1) success = true;
                else if (Number(rawStatus) === 0) success = false;
                else {
                    const state = this.getHealthState(rawStatus);
                    if (state === "ok") success = true;
                    if (state === "ko") success = false;
                }
            }
            return {
                status: success === true ? "Succ\xe8s" : success === false ? "\xc9chec" : "Inconnu",
                state: success === true ? "ok" : success === false ? "ko" : "unknown"
            };
        },
        normalizeName (value) {
            return String(value || "").replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLocaleLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
        },
        getHealthState (value) {
            if (value === undefined || value === null || value === "") return "unknown";
            const normalized = this.normalizeName(value);
            if (/\b(ko|fail|failed|failure|error|disconnected|offline|down|inactive|false|not ok|deconnecte|arret)\b/.test(normalized)) return "ko";
            if (/\b(ok|running|connected|online|success|successful|up|active|true|fonctionnel|connecte|marche)\b/.test(normalized)) return "ok";
            if (/\b(degraded|degradation|partial|degrade|partiel|degradee)\b/.test(normalized)) return "degraded";
            return "unknown";
        },
        formatDate (value) {
            if (value === undefined || value === null || value === "") return null;
            const numericValue = Number(value);
            const dateValue = Number.isFinite(numericValue) && numericValue > 0 ? new Date(numericValue < 100000000000 ? numericValue * 1000 : numericValue) : new Date(value);
            if (Number.isNaN(dateValue.getTime())) return String(value);
            const pad = (part)=>String(part).padStart(2, "0");
            const date = `${pad(dateValue.getDate())}/${pad(dateValue.getMonth() + 1)}/${dateValue.getFullYear()}`;
            const time = `${pad(dateValue.getHours())}:${pad(dateValue.getMinutes())}:${pad(dateValue.getSeconds())}`;
            return `${date} at ${time}`;
        },
        formatResponseTime (value) {
            if (value === undefined || value === null || value === "") return "\u2014";
            const numericValue = Number(value);
            return Number.isFinite(numericValue) ? numericValue.toFixed(2) : String(value);
        },
        closed () {
            this.debouncedApplyNameFilter.cancel();
        },
        getStatus (healthState) {
            return (healthState || "unknown").toUpperCase();
        }
    },
    beforeDestroy () {
        this.debouncedApplyNameFilter.cancel();
    }
};
var options = typeof scriptExports === 'function' ? scriptExports.options : scriptExports;
exports.default = options; // parcel transformer vue2 compiler hack

},{"lodash.debounce":"3JP5n","spinal-env-viewer-graph-service":"9n7zp","spinal-env-viewer-plugin-documentation-service":"5rYVR","spinal-env-viewer-plugin-endpoint_chart_viewer/src/timeseriesServiceInstance":"kfv6x","447127a8592599b0":"7Uw4d","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"kfv6x":[function(require,module,exports,__globalThis) {
/*
 * Copyright 2018 SpinalCom - www.spinalcom.com
 *
 * This file is part of SpinalCore.
 *
 * Please read all of the following terms and conditions
 * of the Free Software license Agreement ("Agreement")
 * carefully.
 *
 * This Agreement is a legally binding contract between
 * the Licensee (as defined below) and SpinalCom that
 * sets forth the terms and conditions that govern your
 * use of the Program. By installing and/or using the
 * Program, you agree to abide by all the terms and
 * conditions stated or referenced herein.
 *
 * If you do not agree to abide by these terms and
 * conditions, do not demonstrate your acceptance and do
 * not install or use the Program.
 * You should have received a copy of the license along
 * with this file. If not, see
 * <http://resources.spinalcom.com/licenses.pdf>.
 */ var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "spinalServiceTimeseries", ()=>spinalServiceTimeseries);
var _spinalModelTimeseries = require("spinal-model-timeseries");
const spinalServiceTimeseries = new (0, _spinalModelTimeseries.SpinalServiceTimeseries)();
exports.default = spinalServiceTimeseries;

},{"spinal-model-timeseries":"hIcty","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"bp16R":[function(require,module,exports,__globalThis) {
var render = function() {
    var _vm = this;
    var _h = _vm.$createElement;
    var _c = _vm._self._c || _h;
    return _c('div', {
        staticClass: "indicator-details-panel",
        class: {
            'history-open': _vm.page === 'history',
            'devices-open': _vm.page !== 'history'
        }
    }, [
        _vm.page === 'history' ? _c('div', {
            staticClass: "panel-content history-page"
        }, [
            _c('header', {
                staticClass: "history-header"
            }, [
                _c('md-button', {
                    directives: [
                        {
                            name: "tooltip",
                            rawName: "v-tooltip",
                            value: 'Retour',
                            expression: "'Retour'"
                        }
                    ],
                    staticClass: "md-icon-button",
                    attrs: {
                        "aria-label": "Retour \xe0 la liste des devices"
                    },
                    on: {
                        "click": _vm.showDeviceList
                    }
                }, [
                    _c('md-icon', [
                        _vm._v("arrow_back")
                    ])
                ], 1),
                _vm._v(" "),
                _c('h2', [
                    _vm._v(_vm._s(_vm.selectedDevice ? _vm.selectedDevice.name : "Historique"))
                ]),
                _vm._v(" "),
                _c('md-field', {
                    staticClass: "history-period"
                }, [
                    _c('label', [
                        _vm._v("P\xe9riode")
                    ]),
                    _vm._v(" "),
                    _c('md-select', {
                        attrs: {
                            "aria-label": "P\xe9riode de l'historique"
                        },
                        model: {
                            value: _vm.historyDays,
                            callback: function($$v) {
                                _vm.historyDays = $$v;
                            },
                            expression: "historyDays"
                        }
                    }, [
                        _c('md-option', {
                            attrs: {
                                "value": "1"
                            }
                        }, [
                            _vm._v("24 heures")
                        ]),
                        _vm._v(" "),
                        _c('md-option', {
                            attrs: {
                                "value": "7"
                            }
                        }, [
                            _vm._v("7 jours")
                        ]),
                        _vm._v(" "),
                        _c('md-option', {
                            attrs: {
                                "value": "30"
                            }
                        }, [
                            _vm._v("30 jours")
                        ])
                    ], 1)
                ], 1),
                _vm._v(" "),
                _c('md-button', {
                    directives: [
                        {
                            name: "tooltip",
                            rawName: "v-tooltip",
                            value: "Actualiser l\u2019historique",
                            expression: "'Actualiser l\u2019historique'"
                        }
                    ],
                    staticClass: "md-icon-button",
                    attrs: {
                        "disabled": _vm.historyLoading,
                        "aria-label": "Actualiser l'historique"
                    },
                    on: {
                        "click": _vm.loadHistory
                    }
                }, [
                    _c('md-icon', [
                        _vm._v("refresh")
                    ])
                ], 1)
            ], 1),
            _vm._v(" "),
            _vm.historyLoading ? _c('div', {
                staticClass: "panel-state"
            }, [
                _c('md-progress-spinner', {
                    attrs: {
                        "md-mode": "indeterminate"
                    }
                })
            ], 1) : _vm.historyError ? _c('div', {
                staticClass: "panel-state error"
            }, [
                _vm._v(_vm._s(_vm.historyError))
            ]) : _c('div', {
                staticClass: "history-content"
            }, [
                _c('div', {
                    staticClass: "history-filters"
                }, [
                    _c('md-field', [
                        _c('label', [
                            _vm._v("Type")
                        ]),
                        _vm._v(" "),
                        _c('md-select', {
                            attrs: {
                                "aria-label": "Filtrer l'historique par type"
                            },
                            model: {
                                value: _vm.historyTypeFilter,
                                callback: function($$v) {
                                    _vm.historyTypeFilter = $$v;
                                },
                                expression: "historyTypeFilter"
                            }
                        }, [
                            _c('md-option', {
                                attrs: {
                                    "value": "all"
                                }
                            }, [
                                _vm._v("Tous")
                            ]),
                            _vm._v(" "),
                            _c('md-option', {
                                attrs: {
                                    "value": "bacnet"
                                }
                            }, [
                                _vm._v("BACnet")
                            ]),
                            _vm._v(" "),
                            _c('md-option', {
                                attrs: {
                                    "value": "ping"
                                }
                            }, [
                                _vm._v("Ping")
                            ])
                        ], 1)
                    ], 1),
                    _vm._v(" "),
                    _c('md-field', [
                        _c('label', [
                            _vm._v("R\xe9sultat")
                        ]),
                        _vm._v(" "),
                        _c('md-select', {
                            attrs: {
                                "aria-label": "Filtrer l'historique par r\xe9sultat"
                            },
                            model: {
                                value: _vm.historyStateFilter,
                                callback: function($$v) {
                                    _vm.historyStateFilter = $$v;
                                },
                                expression: "historyStateFilter"
                            }
                        }, [
                            _c('md-option', {
                                attrs: {
                                    "value": "all"
                                }
                            }, [
                                _vm._v("Tous")
                            ]),
                            _vm._v(" "),
                            _c('md-option', {
                                attrs: {
                                    "value": "ok"
                                }
                            }, [
                                _vm._v("Succ\xe8s")
                            ]),
                            _vm._v(" "),
                            _c('md-option', {
                                attrs: {
                                    "value": "degraded"
                                }
                            }, [
                                _vm._v("D\xe9grad\xe9")
                            ]),
                            _vm._v(" "),
                            _c('md-option', {
                                attrs: {
                                    "value": "ko"
                                }
                            }, [
                                _vm._v("\xc9chec")
                            ]),
                            _vm._v(" "),
                            _c('md-option', {
                                attrs: {
                                    "value": "unknown"
                                }
                            }, [
                                _vm._v("Inconnu")
                            ])
                        ], 1)
                    ], 1)
                ], 1),
                _vm._v(" "),
                _vm.allHistoryLogs.length === 0 ? _c('div', {
                    staticClass: "panel-state"
                }, [
                    _vm._v("\n        Aucun historique disponible pour cette p\xe9riode.\n      ")
                ]) : _vm.historyLogs.length === 0 ? _c('div', {
                    staticClass: "panel-state"
                }, [
                    _vm._v("\n        Aucun \xe9v\xe9nement ne correspond \xe0 ces filtres.\n      ")
                ]) : _c('div', {
                    staticClass: "history-table-wrap"
                }, [
                    _c('table', {
                        staticClass: "history-table"
                    }, [
                        _vm._m(0),
                        _vm._v(" "),
                        _c('tbody', _vm._l(_vm.historyLogs, function(log) {
                            return _c('tr', {
                                key: log.id,
                                staticClass: "history-log-row",
                                class: log.state
                            }, [
                                _c('td', [
                                    _vm._v(_vm._s(log.date))
                                ]),
                                _vm._v(" "),
                                _c('td', [
                                    _vm._v(_vm._s(log.kind === "bacnet" ? "BACnet" : "Ping"))
                                ]),
                                _vm._v(" "),
                                _c('td', [
                                    _vm._v(_vm._s(log.kind === "bacnet" && log.successfulPoints !== null ? log.successfulPoints : "\u2014"))
                                ]),
                                _vm._v(" "),
                                _c('td', [
                                    _vm._v(_vm._s(log.kind === "bacnet" && log.failedPoints !== null ? log.failedPoints : "\u2014"))
                                ]),
                                _vm._v(" "),
                                _c('td', [
                                    _vm._v(_vm._s(log.kind === "bacnet" || log.state === "ok" ? _vm.formatResponseTime(log.responseTime) : "\u2014"))
                                ]),
                                _vm._v(" "),
                                _c('td', [
                                    _vm._v(_vm._s(log.kind === "ping" ? log.status : "\u2014"))
                                ])
                            ]);
                        }), 0)
                    ])
                ])
            ])
        ]) : _vm.loading ? _c('div', {
            staticClass: "panel-state"
        }, [
            _c('md-progress-spinner', {
                attrs: {
                    "md-mode": "indeterminate"
                }
            })
        ], 1) : _vm.error ? _c('div', {
            staticClass: "panel-state error"
        }, [
            _vm._v(_vm._s(_vm.error))
        ]) : _vm.deviceSummaries.length === 0 ? _c('div', {
            staticClass: "panel-state"
        }, [
            _vm._v("\n    Aucun device \xe0 afficher.\n  ")
        ]) : _c('div', {
            staticClass: "panel-content devices-page"
        }, [
            _c('div', {
                staticClass: "refreshDiv"
            }, [
                _c('md-button', {
                    attrs: {
                        "disabled": _vm.loading
                    },
                    on: {
                        "click": _vm.refreshData
                    }
                }, [
                    _c('md-icon', [
                        _vm._v("refresh")
                    ]),
                    _vm._v("\n        Actualiser\n      ")
                ], 1)
            ], 1),
            _vm._v(" "),
            _c('div', {
                staticClass: "filters"
            }, [
                _c('md-field', {
                    staticClass: "filter-name"
                }, [
                    _c('label', [
                        _vm._v("Nom du device")
                    ]),
                    _vm._v(" "),
                    _c('md-input', {
                        attrs: {
                            "type": "search",
                            "aria-label": "Filtrer par nom du device"
                        },
                        model: {
                            value: _vm.filterForm.name,
                            callback: function($$v) {
                                _vm.$set(_vm.filterForm, "name", $$v);
                            },
                            expression: "filterForm.name"
                        }
                    })
                ], 1),
                _vm._v(" "),
                _c('md-field', {
                    staticClass: "filter-status"
                }, [
                    _c('label', [
                        _vm._v("Statut BACnet")
                    ]),
                    _vm._v(" "),
                    _c('md-select', {
                        attrs: {
                            "aria-label": "Filtrer par statut BACnet"
                        },
                        model: {
                            value: _vm.filterForm.bacnet,
                            callback: function($$v) {
                                _vm.$set(_vm.filterForm, "bacnet", $$v);
                            },
                            expression: "filterForm.bacnet"
                        }
                    }, [
                        _c('md-option', {
                            attrs: {
                                "value": "all"
                            }
                        }, [
                            _vm._v("Tous")
                        ]),
                        _vm._v(" "),
                        _c('md-option', {
                            attrs: {
                                "value": "ok"
                            }
                        }, [
                            _vm._v("OK")
                        ]),
                        _vm._v(" "),
                        _c('md-option', {
                            attrs: {
                                "value": "ko"
                            }
                        }, [
                            _vm._v("KO")
                        ]),
                        _vm._v(" "),
                        _c('md-option', {
                            attrs: {
                                "value": "unknown"
                            }
                        }, [
                            _vm._v("Inconnu")
                        ])
                    ], 1)
                ], 1),
                _vm._v(" "),
                _c('md-field', {
                    staticClass: "filter-status"
                }, [
                    _c('label', [
                        _vm._v("Statut ping")
                    ]),
                    _vm._v(" "),
                    _c('md-select', {
                        attrs: {
                            "aria-label": "Filtrer par statut ping"
                        },
                        model: {
                            value: _vm.filterForm.ping,
                            callback: function($$v) {
                                _vm.$set(_vm.filterForm, "ping", $$v);
                            },
                            expression: "filterForm.ping"
                        }
                    }, [
                        _c('md-option', {
                            attrs: {
                                "value": "all"
                            }
                        }, [
                            _vm._v("Tous")
                        ]),
                        _vm._v(" "),
                        _c('md-option', {
                            attrs: {
                                "value": "ok"
                            }
                        }, [
                            _vm._v("OK")
                        ]),
                        _vm._v(" "),
                        _c('md-option', {
                            attrs: {
                                "value": "ko"
                            }
                        }, [
                            _vm._v("KO")
                        ]),
                        _vm._v(" "),
                        _c('md-option', {
                            attrs: {
                                "value": "unknown"
                            }
                        }, [
                            _vm._v("Inconnu")
                        ])
                    ], 1)
                ], 1),
                _vm._v(" "),
                _c('div', {
                    staticClass: "filter-actions"
                }, [
                    _c('md-button', {
                        on: {
                            "click": _vm.clearFilters
                        }
                    }, [
                        _c('md-icon', [
                            _vm._v("close")
                        ]),
                        _vm._v("\n          Effacer\n        ")
                    ], 1)
                ], 1)
            ], 1),
            _vm._v(" "),
            _c('div', {
                staticClass: "result-count"
            }, [
                _vm._v(_vm._s(_vm.filteredDevices.length) + " device(s) affich\xe9(s) sur " + _vm._s(_vm.deviceSummaries.length))
            ]),
            _vm._v(" "),
            _vm.filteredDevices.length === 0 ? _c('div', {
                staticClass: "panel-state"
            }, [
                _vm._v("\n      Aucun device ne correspond \xe0 ces filtres.\n    ")
            ]) : _c('div', {
                staticClass: "devices-list"
            }, _vm._l(_vm.filteredDevices, function(device) {
                return _c('section', {
                    key: device.id,
                    staticClass: "device"
                }, [
                    _c('header', {
                        staticClass: "device-header"
                    }, [
                        _c('div', {
                            staticClass: "device-title"
                        }, [
                            _c('md-icon', [
                                _vm._v("router")
                            ]),
                            _vm._v(" "),
                            _c('strong', [
                                _vm._v(_vm._s(device.name))
                            ])
                        ], 1),
                        _vm._v(" "),
                        _c('div', {
                            staticClass: "device-actions"
                        }, [
                            _c('md-button', {
                                staticClass: "md-dense",
                                on: {
                                    "click": function($event) {
                                        $event.stopPropagation();
                                        return _vm.openHistory(device);
                                    }
                                }
                            }, [
                                _c('md-icon', [
                                    _vm._v("history")
                                ]),
                                _vm._v("\n              D\xe9tail\n            ")
                            ], 1),
                            _vm._v(" "),
                            _c('md-button', {
                                directives: [
                                    {
                                        name: "tooltip",
                                        rawName: "v-tooltip",
                                        value: "Ouvrir le dashboard de " + device.name,
                                        expression: "`Ouvrir le dashboard de ${device.name}`"
                                    }
                                ],
                                staticClass: "md-icon-button",
                                attrs: {
                                    "aria-label": "Ouvrir le dashboard de " + device.name
                                },
                                on: {
                                    "click": function($event) {
                                        $event.stopPropagation();
                                        return _vm.openDashboard(device);
                                    }
                                }
                            }, [
                                _c('md-icon', [
                                    _vm._v("dashboard")
                                ])
                            ], 1)
                        ], 1)
                    ]),
                    _vm._v(" "),
                    device.error ? _c('div', {
                        staticClass: "device-message error"
                    }, [
                        _vm._v(_vm._s(device.error))
                    ]) : device.controlPointCount === 0 ? _c('div', {
                        staticClass: "device-message"
                    }, [
                        _vm._v("\n          Aucun controlpoint.\n        ")
                    ]) : _c('div', {
                        staticClass: "health-list"
                    }, [
                        _vm._l(device.health, function(health) {
                            return _c('div', {
                                key: health.id,
                                staticClass: "health-row"
                            }, [
                                _c('div', {
                                    staticClass: "health-name"
                                }, [
                                    _vm._v(_vm._s(health.name))
                                ]),
                                _vm._v(" "),
                                _c('div', {
                                    staticClass: "health-status"
                                }, [
                                    _c('span', {
                                        staticClass: "health-badge",
                                        class: health.state
                                    }, [
                                        _vm._v("\n                " + _vm._s(_vm.getStatus(health.state)) + "\n              ")
                                    ]),
                                    _vm._v(" "),
                                    _c('span', {
                                        staticClass: "health-label"
                                    }, [
                                        _vm._v(_vm._s(health.label))
                                    ])
                                ]),
                                _vm._v(" "),
                                _c('div', {
                                    staticClass: "health-date"
                                }, [
                                    _vm._v(_vm._s(health.dateLabel) + " : " + _vm._s(health.date || "Inconnue"))
                                ])
                            ]);
                        }),
                        _vm._v(" "),
                        device.controlPointCount === 0 ? _c('div', {
                            staticClass: "device-message"
                        }, [
                            _vm._v("\n            Aucun controlpoint.\n          ")
                        ]) : device.health.every(function(health) {
                            return health.state === 'unknown';
                        }) ? _c('div', {
                            staticClass: "device-message"
                        }, [
                            _vm._v("\n            Statut BACnet ou ping indisponible.\n          ")
                        ]) : _vm._e()
                    ], 2)
                ]);
            }), 0)
        ])
    ]);
};
var staticRenderFns = [
    function() {
        var _vm = this;
        var _h = _vm.$createElement;
        var _c = _vm._self._c || _h;
        return _c('thead', [
            _c('tr', [
                _c('th', [
                    _vm._v("Date")
                ]),
                _vm._v(" "),
                _c('th', [
                    _vm._v("Type")
                ]),
                _vm._v(" "),
                _c('th', [
                    _vm._v("Points r\xe9ussis")
                ]),
                _vm._v(" "),
                _c('th', [
                    _vm._v("Points \xe9chou\xe9s")
                ]),
                _vm._v(" "),
                _c('th', [
                    _vm._v("Temps de r\xe9ponse")
                ]),
                _vm._v(" "),
                _c('th', [
                    _vm._v("Statut ping")
                ])
            ])
        ]);
    }
];
exports.render = render;
exports.staticRenderFns = staticRenderFns;

},{}],"3mxWF":[function() {},{}],"6rVYh":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let NOOP = ()=>{};
exports.default = (script)=>{};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"7BlnD":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
var _vue = require("vue");
var _vueDefault = parcelHelpers.interopDefault(_vue);
var _createContextVue = require("./createContext.vue");
var _createContextVueDefault = parcelHelpers.interopDefault(_createContextVue);
var _modifyTimeIntervalVue = require("./modifyTimeInterval.vue");
var _modifyTimeIntervalVueDefault = parcelHelpers.interopDefault(_modifyTimeIntervalVue);
var _addOrganVue = require("./addOrgan.vue");
var _addOrganVueDefault = parcelHelpers.interopDefault(_addOrganVue);
var _linkToProfilDialogVue = require("./linkToProfilDialog.vue");
var _linkToProfilDialogVueDefault = parcelHelpers.interopDefault(_linkToProfilDialogVue);
var _unLinkToProfilDialogVue = require("./unLinkToProfilDialog.vue");
var _unLinkToProfilDialogVueDefault = parcelHelpers.interopDefault(_unLinkToProfilDialogVue);
var _linkToBimAutomateVue = require("./linkToBimAutomate.vue");
var _linkToBimAutomateVueDefault = parcelHelpers.interopDefault(_linkToBimAutomateVue);
var _getBacnetValueVue = require("./getBacnetValue.vue");
var _getBacnetValueVueDefault = parcelHelpers.interopDefault(_getBacnetValueVue);
var _createSubNetworkVue = require("./createSubNetwork.vue");
var _createSubNetworkVueDefault = parcelHelpers.interopDefault(_createSubNetworkVue);
var _createDeviceVue = require("./createDevice.vue");
var _createDeviceVueDefault = parcelHelpers.interopDefault(_createDeviceVue);
var _generateTreeFromProfileVue = require("./generateTreeFromProfile.vue");
var _generateTreeFromProfileVueDefault = parcelHelpers.interopDefault(_generateTreeFromProfileVue);
const { SpinalMountExtention } = require("76d5c96468647d9e");
const dialogs = [
    {
        name: "createSubNetworkDialog",
        vueMountComponent: (0, _vueDefault.default).extend((0, _createSubNetworkVueDefault.default)),
        parentContainer: document.body
    },
    {
        name: "createBmsDeviceDialog",
        vueMountComponent: (0, _vueDefault.default).extend((0, _createDeviceVueDefault.default)),
        parentContainer: document.body
    },
    {
        name: "generateTreeFromProfileDialog",
        vueMountComponent: (0, _vueDefault.default).extend((0, _generateTreeFromProfileVueDefault.default)),
        parentContainer: document.body
    },
    {
        name: "createGTBNetworkContextDialog",
        vueMountComponent: (0, _vueDefault.default).extend((0, _createContextVueDefault.default)),
        parentContainer: document.body
    },
    {
        name: "modifyTimeIntervalDialog",
        vueMountComponent: (0, _vueDefault.default).extend((0, _modifyTimeIntervalVueDefault.default)),
        parentContainer: document.body
    },
    {
        name: "addOrganDialogDialog",
        vueMountComponent: (0, _vueDefault.default).extend((0, _addOrganVueDefault.default)),
        parentContainer: document.body
    },
    {
        name: "linkProfilToBmsDeviceDialog",
        vueMountComponent: (0, _vueDefault.default).extend((0, _linkToProfilDialogVueDefault.default)),
        parentContainer: document.body
    },
    {
        name: "linkToBimAutomateDialog",
        vueMountComponent: (0, _vueDefault.default).extend((0, _linkToBimAutomateVueDefault.default)),
        parentContainer: document.body
    },
    {
        name: "unLinkProfilToBmsDeviceDialog",
        vueMountComponent: (0, _vueDefault.default).extend((0, _unLinkToProfilDialogVueDefault.default)),
        parentContainer: document.body
    },
    {
        name: "getBacnetValueDialog",
        vueMountComponent: (0, _vueDefault.default).extend((0, _getBacnetValueVueDefault.default)),
        parentContainer: document.body
    }
];
for(let index = 0; index < dialogs.length; index++)SpinalMountExtention.mount(dialogs[index]);

},{"vue":"gt5MM","./createContext.vue":"j21a8","./modifyTimeInterval.vue":"14OZX","./addOrgan.vue":"6rvSj","./linkToProfilDialog.vue":"bSmyW","./unLinkToProfilDialog.vue":"ivlsP","./linkToBimAutomate.vue":"ewGJz","./getBacnetValue.vue":"efzs6","./createSubNetwork.vue":"8tDGt","./createDevice.vue":"l8ooA","./generateTreeFromProfile.vue":"dGOfE","76d5c96468647d9e":"7Uw4d","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"j21a8":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let script;
let initialize = ()=>{
    script = require("4931fbd757808767");
    if (script.__esModule) script = script.default;
    script.render = require("7d256a1c33e857ba").render;
    script.staticRenderFns = require("7d256a1c33e857ba").staticRenderFns;
    script._scopeId = "data-v-0e03dc";
    require("7c2776adf2f3798").default(script);
    script.__scopeId = 'data-v-0e03dc';
    script.__file = "createContext.vue";
};
initialize();
exports.default = script;

},{"4931fbd757808767":"65SKm","7d256a1c33e857ba":"8Ylvu","7c2776adf2f3798":"8A2WA","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"65SKm":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _spinalEnvViewerGraphService = require("spinal-env-viewer-graph-service");
var _constants = require("../../js/constants");
var scriptExports = {
    name: "createNetworkContextDialog",
    props: [
        "onFinised"
    ],
    data () {
        return {
            showDialog: true,
            inputValue: "",
            title: "",
            label: "",
            createContext: "",
            selectedNode: null,
            context: null
        };
    },
    methods: {
        opened (option) {
        // console.log(option);
        },
        removed (option) {
            if (option.closeResult && option.inputValue.length > 0) (0, _spinalEnvViewerGraphService.SpinalGraphService).addContext(option.inputValue.trim(), (0, _constants.CONTEXT_TYPE));
            this.showDialog = false;
        },
        closeDialog (closeResult) {
            if (typeof this.onFinised === "function") this.onFinised({
                closeResult,
                inputValue: this.inputValue.trim()
            });
        }
    }
};
var options = typeof scriptExports === 'function' ? scriptExports.options : scriptExports;
exports.default = options; // parcel transformer vue2 compiler hack

},{"spinal-env-viewer-graph-service":"9n7zp","../../js/constants":"b57yW","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"8Ylvu":[function(require,module,exports,__globalThis) {
var render = function() {
    var _vm = this;
    var _h = _vm.$createElement;
    var _c = _vm._self._c || _h;
    return _c('md-dialog', {
        attrs: {
            "md-active": _vm.showDialog
        },
        on: {
            "update:mdActive": function($event) {
                _vm.showDialog = $event;
            },
            "update:md-active": function($event) {
                _vm.showDialog = $event;
            },
            "md-closed": function($event) {
                return _vm.closeDialog(false);
            }
        }
    }, [
        _c('md-dialog-title', [
            _vm._v("Create BMS network context")
        ]),
        _vm._v(" "),
        _c('md-dialog-content', [
            _c('md-field', [
                _c('label', [
                    _vm._v("Context Name")
                ]),
                _vm._v(" "),
                _c('md-input', {
                    model: {
                        value: _vm.inputValue,
                        callback: function($$v) {
                            _vm.inputValue = $$v;
                        },
                        expression: "inputValue"
                    }
                })
            ], 1)
        ], 1),
        _vm._v(" "),
        _c('md-dialog-actions', [
            _c('md-button', {
                staticClass: "md-primary",
                on: {
                    "click": function($event) {
                        return _vm.closeDialog(false);
                    }
                }
            }, [
                _vm._v("Close")
            ]),
            _vm._v(" "),
            _c('md-button', {
                staticClass: "md-primary",
                attrs: {
                    "disabled": !(_vm.inputValue.trim().length > 0)
                },
                on: {
                    "click": function($event) {
                        return _vm.closeDialog(true);
                    }
                }
            }, [
                _vm._v("Save")
            ])
        ], 1)
    ], 1);
};
var staticRenderFns = [];
exports.render = render;
exports.staticRenderFns = staticRenderFns;

},{}],"8A2WA":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let NOOP = ()=>{};
exports.default = (script)=>{};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"14OZX":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let script;
let initialize = ()=>{
    script = require("a4445692fa22c932");
    if (script.__esModule) script = script.default;
    script.render = require("5a48dc79ff8855ce").render;
    script.staticRenderFns = require("5a48dc79ff8855ce").staticRenderFns;
    script._scopeId = "data-v-137dc8";
    require("e7a9e02b7beb91e0").default(script);
    script.__scopeId = 'data-v-137dc8';
    script.__file = "modifyTimeInterval.vue";
};
initialize();
exports.default = script;

},{"a4445692fa22c932":"b449q","5a48dc79ff8855ce":"fKUlu","e7a9e02b7beb91e0":"c1kvP","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"b449q":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var scriptExports = {
    name: "modifyTimeInterval",
    props: [
        "onFinised"
    ],
    data () {
        return {
            callback: undefined,
            showDialog: true,
            inputValue: 5000
        };
    },
    methods: {
        opened (option) {
            if (option.editMode && option.currentTime) this.inputValue = option.currentTime;
            this.callback = option.callback;
        },
        removed (option) {
            if (option.closeResult && option.inputValue >= 1000 && typeof this.callback === "function") this.callback(option.inputValue);
            this.showDialog = false;
        },
        closeDialog (closeResult) {
            if (typeof this.onFinised === "function") this.onFinised({
                closeResult,
                inputValue: this.inputValue
            });
        },
        disabledBtn () {
            return this.inputValue < 1000;
        }
    }
};
var options = typeof scriptExports === 'function' ? scriptExports.options : scriptExports;
exports.default = options; // parcel transformer vue2 compiler hack

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"fKUlu":[function(require,module,exports,__globalThis) {
var render = function() {
    var _vm = this;
    var _h = _vm.$createElement;
    var _c = _vm._self._c || _h;
    return _c('md-dialog', {
        attrs: {
            "md-active": _vm.showDialog
        },
        on: {
            "update:mdActive": function($event) {
                _vm.showDialog = $event;
            },
            "update:md-active": function($event) {
                _vm.showDialog = $event;
            },
            "md-closed": function($event) {
                return _vm.closeDialog(false);
            }
        }
    }, [
        _c('md-dialog-title', [
            _vm._v("Time interval")
        ]),
        _vm._v(" "),
        _c('md-dialog-content', [
            _c('md-field', [
                _c('label', [
                    _vm._v("time interval")
                ]),
                _vm._v(" "),
                _c('md-input', {
                    attrs: {
                        "type": "number"
                    },
                    model: {
                        value: _vm.inputValue,
                        callback: function($$v) {
                            _vm.inputValue = $$v;
                        },
                        expression: "inputValue"
                    }
                })
            ], 1)
        ], 1),
        _vm._v(" "),
        _c('md-dialog-actions', [
            _c('md-button', {
                staticClass: "md-primary",
                on: {
                    "click": function($event) {
                        return _vm.closeDialog(false);
                    }
                }
            }, [
                _vm._v("Close")
            ]),
            _vm._v(" "),
            _c('md-button', {
                staticClass: "md-primary",
                attrs: {
                    "disabled": _vm.disabledBtn()
                },
                on: {
                    "click": function($event) {
                        return _vm.closeDialog(true);
                    }
                }
            }, [
                _vm._v("Save")
            ])
        ], 1)
    ], 1);
};
var staticRenderFns = [];
exports.render = render;
exports.staticRenderFns = staticRenderFns;

},{}],"c1kvP":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let NOOP = ()=>{};
exports.default = (script)=>{};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"6rvSj":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let script;
let initialize = ()=>{
    script = require("e2e8430d92f73546");
    if (script.__esModule) script = script.default;
    script.render = require("3290696c40eba60a").render;
    script.staticRenderFns = require("3290696c40eba60a").staticRenderFns;
    script._scopeId = "data-v-bc9ba1";
    script.__cssModules = require("aaef6c94ebf77e79").default;
    require("cc861b6fd94e552e").default(script);
    script.__scopeId = 'data-v-bc9ba1';
    script.__file = "addOrgan.vue";
};
initialize();
exports.default = script;

},{"e2e8430d92f73546":"gCHVy","3290696c40eba60a":"fh5i1","aaef6c94ebf77e79":"Vo9xZ","cc861b6fd94e552e":"95W78","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"gCHVy":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _service = require("../../../service");
var _addOrganBtnVue = require("../components/addOrganBtn.vue");
var _addOrganBtnVueDefault = parcelHelpers.interopDefault(_addOrganBtnVue);
var scriptExports = {
    name: "addOrganDialog",
    props: [
        "onFinised"
    ],
    components: {
        "organ-button": (0, _addOrganBtnVueDefault.default)
    },
    data () {
        // this.organs = new Lst();
        return {
            contextId: undefined,
            organsDisplayed: [],
            showDialog: true
        };
    },
    methods: {
        opened (option) {
            // this.organs.bind(() => {
            //    this.organsDisplayed = this.organs.get();
            // });
            this.contextId = option.context.id.get();
            this.getOrgans();
        },
        removed (option) {
            option.closeResult;
            this.showDialog = false;
        },
        closeDialog (closeResult) {
            if (typeof this.onFinised === "function") this.onFinised({
                closeResult
            });
        },
        async getOrgans () {
            // const organs = [];
            const connection = spinal.spinalSystem.conn;
            this.organsDisplayed = await (0, _service.SpinalBacnetPluginService).getOrgans(connection);
        // // spinalCore.load(connection,);
        // spinalCore.load_type(connection, "SpinalOrganConfigModel", (file) => {
        //    // const obj = {
        //    //    name: file.name.get(),
        //    //    type: file.type.get(),
        //    //    server_id: file._server_id,
        //    // };
        //    this.organsDisplayed.push(file);
        // });
        },
        createAndLinkNode (server_id) {
            (0, _service.SpinalBacnetPluginService).addToReference(server_id, this.contextId).then((result)=>{
                this.$refs[server_id].isLinked = true;
            }).catch(()=>{
                this.$refs[server_id].isLinked = false;
            });
        },
        removeAndUnlinkNode (server_id) {
            (0, _service.SpinalBacnetPluginService).removeToReference(server_id, this.contextId).then(()=>{
                this.$refs[server_id].isLinked = false;
            }).catch((err)=>{
                this.$refs[server_id].isLinked = false;
            });
        },
        existeInReference (server_id) {
            return (0, _service.SpinalBacnetPluginService).isReferencedInContext(server_id, this.contextId);
        }
    }
};
var options = typeof scriptExports === 'function' ? scriptExports.options : scriptExports;
exports.default = options; // parcel transformer vue2 compiler hack

},{"../../../service":"12qa3","../components/addOrganBtn.vue":"j829i","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"12qa3":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "SpinalBacnetPluginService", ()=>SpinalBacnetPluginService);
var _spinalCoreConnectorjsType = require("spinal-core-connectorjs_type");
var _spinalEnvViewerGraphService = require("spinal-env-viewer-graph-service");
var _spinalModelBacnet = require("spinal-model-bacnet");
var _spinalModelBmsnetwork = require("spinal-model-bmsnetwork");
var _spinalModelOpcua = require("spinal-model-opcua");
var _spinalModelSnmp = require("spinal-model-snmp");
class SpinalBacnetPluginService {
    constructor(){}
    static getOrgans(connection) {
        const path = "/__users__/admin/organs";
        return new Promise((resolve, reject)=>{
            connection.load_or_make_dir(`${path}`, (directory)=>{
                const promises = [];
                for(let index = 0; index < directory.length; index++){
                    const element = directory[index];
                    promises.push(this.getFileModel(element));
                }
                return Promise.all(promises).then((result)=>{
                    resolve(result.map((organ)=>{
                        const id = organ._server_id;
                        const obj = organ.get();
                        obj._server_id = id;
                        return obj;
                    }));
                });
            });
        });
    }
    static addToReference(organServerId, contextId) {
        const organModel = (0, _spinalCoreConnectorjsType.FileSystem)._objects[organServerId];
        const context = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(contextId);
        if (organModel && context) return organModel.linkOrganToContext(context);
        return Promise.reject("No model found for this server_id");
    }
    static removeToReference(organServerId, contextId) {
        const organModel = (0, _spinalCoreConnectorjsType.FileSystem)._objects[organServerId];
        const context = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(contextId);
        if (organModel && context) return organModel.unlinkOrganFromContext(context);
        throw new Error("No model found for this server_id");
    }
    static isReferencedInContext(organServerId, contextId) {
        const organModel = (0, _spinalCoreConnectorjsType.FileSystem)._objects[organServerId];
        if (organModel) return organModel.isReferencedInContext(contextId);
        throw new Error("No model found for this server_id");
    }
    static getFileModel(file) {
        return new Promise((resolve, reject)=>{
            file.load(async (x)=>{
                // if the model is already loaded
                if (x instanceof (0, _spinalModelBacnet.SpinalOrganConfigModel) || x instanceof (0, _spinalModelOpcua.SpinalOrganOPCUA) || x instanceof (0, _spinalModelSnmp.SpinalOrganSNMP)) return resolve(x);
                // 
                const types = [
                    (0, _spinalModelBacnet.SpinalOrganConfigModel).TYPE,
                    (0, _spinalModelOpcua.SpinalOrganOPCUA).TYPE,
                    (0, _spinalModelSnmp.SpinalOrganSNMP).TYPE
                ];
                if (x.type && types.includes(x.type.get())) return resolve(x);
                x.element.ptr.load((el)=>resolve(el));
            //   const element = await x.getElement();
            //   resolve(element);
            });
        });
    }
    /**
   * Listen Model
   */ /**
   * Link Profil to BMS Device
   */ static linkProfilToDevice(bmsContextId, bmsDeviceId, profilId) {
        return Promise.all([
            this.getEndpointsMap(bmsContextId, bmsDeviceId),
            this.getProfilItemsMap(profilId)
        ]).then((result)=>{});
    }
    static getEndpointsMap(bmsContextId, bmsDeviceId) {
        return (0, _spinalEnvViewerGraphService.SpinalGraphService).findInContext(bmsDeviceId, bmsContextId, (node)=>{
            if (node.getType().get() === (0, _spinalModelBmsnetwork.SpinalBmsEndpoint).nodeTypeName) {
                (0, _spinalEnvViewerGraphService.SpinalGraphService)._addNode(node);
                return true;
            }
            return false;
        }).then((nodes)=>{
            const bmsDeviceMap = new Map();
            const promises = nodes.map(async (el)=>{
                // const realNode = SpinalGraphService.getRealNode(el.id.get());
                // const element = await realNode.getElement();
                // const networkId = element.get()
                // _temp.nodeId = el.id.get();
                // bmsDeviceMap.set(_temp.id, _temp);
                // return _temp;
                bmsDeviceMap.set(el.idNetwork.get(), el);
            });
            return Promise.all(promises).then(()=>{
                return bmsDeviceMap;
            });
        });
    }
    static getProfilItemsMap(profilId) {
        return this.getItemsList(profilId).then((items)=>{});
    }
    static getItemsList(virtualDeviceId) {
        const ITEM_LIST_RELATION = "hasItemList";
        return (0, _spinalEnvViewerGraphService.SpinalGraphService).getChildren(virtualDeviceId, [
            ITEM_LIST_RELATION
        ]).then((itemList)=>{
            const promises = itemList.map((el)=>(0, _spinalEnvViewerGraphService.SpinalGraphService).getChildren(el.id.get(), [
                    this.ITEM_LIST_TO_ITEMS_RELATION
                ]));
            return Promise.all(promises).then((items)=>{
                return items.flat().map((el)=>el.get());
            });
        }).catch((err)=>{
            return [];
        });
    }
}

},{"spinal-core-connectorjs_type":"fRH70","spinal-env-viewer-graph-service":"9n7zp","spinal-model-bacnet":"fxyeC","spinal-model-bmsnetwork":"gzkbg","spinal-model-opcua":"i5yd2","spinal-model-snmp":"aP54r","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"j829i":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let script;
let initialize = ()=>{
    script = require("d187bc6b81b0ccaa");
    if (script.__esModule) script = script.default;
    script.render = require("803429d367b8aa4e").render;
    script.staticRenderFns = require("803429d367b8aa4e").staticRenderFns;
    script._scopeId = "data-v-9b3fee";
    script.__cssModules = require("40daf4825fb4d2a0").default;
    require("e11be307a172863e").default(script);
    script.__scopeId = 'data-v-9b3fee';
    script.__file = "addOrganBtn.vue";
};
initialize();
exports.default = script;

},{"d187bc6b81b0ccaa":"8dBoD","803429d367b8aa4e":"8Qskr","40daf4825fb4d2a0":"eyaL0","e11be307a172863e":"gi581","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"8dBoD":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _service = require("../../../service");
var scriptExports = {
    name: "addOrganBtn",
    props: {
        server_id: {},
        contextId: {}
    },
    data () {
        return {
            isFound: false,
            isLinked: false
        };
    },
    async mounted () {
        const isLinked = await (0, _service.SpinalBacnetPluginService).isReferencedInContext(this.server_id, this.contextId);
        this.isFound = true; // if no error occurs, set isFound to true
        this.isLinked = isLinked;
    },
    methods: {
        createAndLinkNode () {
            this.$emit("add", this.server_id);
        },
        removeAndUnlinkNode () {
            this.$emit("remove", this.server_id);
        }
    }
};
var options = typeof scriptExports === 'function' ? scriptExports.options : scriptExports;
exports.default = options; // parcel transformer vue2 compiler hack

},{"../../../service":"12qa3","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"8Qskr":[function(require,module,exports,__globalThis) {
var render = function() {
    var _vm = this;
    var _h = _vm.$createElement;
    var _c = _vm._self._c || _h;
    return _vm.isFound && !_vm.isLinked ? _c('md-button', {
        directives: [
            {
                name: "tooltip",
                rawName: "v-tooltip",
                value: 'create and Link Node',
                expression: "'create and Link Node'"
            }
        ],
        staticClass: "md-icon-button md-primary",
        on: {
            "click": _vm.createAndLinkNode
        }
    }, [
        _c('md-icon', [
            _vm._v("drive_file_rename_outline")
        ])
    ], 1) : _vm.isFound && _vm.isLinked ? _c('md-button', {
        directives: [
            {
                name: "tooltip",
                rawName: "v-tooltip",
                value: 'Remove and unlink Node',
                expression: "'Remove and unlink Node'"
            }
        ],
        staticClass: "md-icon-button md-accent",
        on: {
            "click": _vm.removeAndUnlinkNode
        }
    }, [
        _c('md-icon', [
            _vm._v("delete")
        ])
    ], 1) : _c('md-button', [
        _c('md-progress-spinner', {
            attrs: {
                "md-diameter": 30,
                "md-stroke": 3,
                "md-mode": "indeterminate"
            }
        })
    ], 1);
};
var staticRenderFns = [];
exports.render = render;
exports.staticRenderFns = staticRenderFns;

},{}],"eyaL0":[function() {},{}],"gi581":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let NOOP = ()=>{};
exports.default = (script)=>{};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"fh5i1":[function(require,module,exports,__globalThis) {
var render = function() {
    var _vm = this;
    var _h = _vm.$createElement;
    var _c = _vm._self._c || _h;
    return _c('md-dialog', {
        staticClass: "selectOrganDialog",
        attrs: {
            "md-active": _vm.showDialog
        },
        on: {
            "update:mdActive": function($event) {
                _vm.showDialog = $event;
            },
            "update:md-active": function($event) {
                _vm.showDialog = $event;
            },
            "md-closed": function($event) {
                return _vm.closeDialog(false);
            }
        }
    }, [
        _c('md-dialog-title', {
            staticClass: "title"
        }, [
            _vm._v("Add BMS organ")
        ]),
        _vm._v(" "),
        _c('md-dialog-content', [
            _c('md-table', {
                attrs: {
                    "md-sort": "name",
                    "md-sort-order": "asc",
                    "md-fixed-header": ""
                },
                scopedSlots: _vm._u([
                    {
                        key: "md-table-row",
                        fn: function(ref) {
                            var item = ref.item;
                            return _c('md-table-row', {}, [
                                _c('md-table-cell', {
                                    attrs: {
                                        "md-label": "Name"
                                    }
                                }, [
                                    _vm._v(_vm._s(item.name))
                                ]),
                                _vm._v(" "),
                                _c('md-table-cell', {
                                    attrs: {
                                        "md-label": "Type"
                                    }
                                }, [
                                    _vm._v(_vm._s(item.type))
                                ]),
                                _vm._v(" "),
                                _c('md-table-cell', {
                                    attrs: {
                                        "md-label": "Action"
                                    }
                                }, [
                                    _c('organ-button', {
                                        ref: item._server_id,
                                        attrs: {
                                            "server_id": item._server_id,
                                            "contextId": _vm.contextId
                                        },
                                        on: {
                                            "add": _vm.createAndLinkNode,
                                            "remove": _vm.removeAndUnlinkNode
                                        }
                                    })
                                ], 1)
                            ], 1);
                        }
                    }
                ]),
                model: {
                    value: _vm.organsDisplayed,
                    callback: function($$v) {
                        _vm.organsDisplayed = $$v;
                    },
                    expression: "organsDisplayed"
                }
            }, [
                _c('md-table-toolbar', [
                    _c('h1', {
                        staticClass: "md-title"
                    }, [
                        _vm._v("Organs")
                    ])
                ]),
                _vm._v(" "),
                _c('md-table-empty-state', {
                    attrs: {
                        "md-label": "No organ found"
                    }
                })
            ], 1)
        ], 1),
        _vm._v(" "),
        _c('md-dialog-actions', [
            _c('md-button', {
                staticClass: "md-primary",
                on: {
                    "click": function($event) {
                        return _vm.closeDialog(false);
                    }
                }
            }, [
                _vm._v("Close")
            ])
        ], 1)
    ], 1);
};
var staticRenderFns = [];
exports.render = render;
exports.staticRenderFns = staticRenderFns;

},{}],"Vo9xZ":[function() {},{}],"95W78":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let NOOP = ()=>{};
exports.default = (script)=>{};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"bSmyW":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let script;
let initialize = ()=>{
    script = require("229fb7ac5d11d84d");
    if (script.__esModule) script = script.default;
    script.render = require("54e520255fb227c").render;
    script.staticRenderFns = require("54e520255fb227c").staticRenderFns;
    script._scopeId = "data-v-9c2821";
    script.__cssModules = require("591634ea586ff87f").default;
    require("ab78e55ba16dab66").default(script);
    script.__scopeId = 'data-v-9c2821';
    script.__file = "linkToProfilDialog.vue";
};
initialize();
exports.default = script;

},{"229fb7ac5d11d84d":"iEuYy","54e520255fb227c":"jXayh","591634ea586ff87f":"1j1Uj","ab78e55ba16dab66":"eWVes","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"iEuYy":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _spinalEnvViewerGraphService = require("spinal-env-viewer-graph-service");
var _spinalModelBmsnetwork = require("spinal-model-bmsnetwork");
// import { SpinalBacnetPluginService } from "../../../service";
// import deviceProfilService from "../../js/devices_profil_services";
var _spinalEnvViewerPluginNetworkTreeService = require("spinal-env-viewer-plugin-network-tree-service");
var _linkComponentVue = require("../components/links/LinkComponent.vue");
var _linkComponentVueDefault = parcelHelpers.interopDefault(_linkComponentVue);
var scriptExports = {
    name: "dialogComponent",
    components: {
        "link-component": (0, _linkComponentVueDefault.default)
    },
    props: [
        "onFinised"
    ],
    data () {
        this.bmsDevices;
        this.bmsContextId;
        this.PAGES = {
            selection: 0,
            result: 1,
            loading: 2,
            success: 3,
            error: 4,
            creation: 5
        };
        // this.validMaps = new Map();
        // this.invalidMaps = new Map();
        return {
            resultMaps: new Map(),
            showDialog: true,
            pageSelected: this.PAGES.selection,
            percent: 0,
            data: [],
            profils: [],
            devices: [],
            contextSelected: undefined,
            profilSelected: undefined,
            deviceSelected: undefined
        };
    },
    mounted () {
    // EventBus.$on("itemCreated", (id) => {
    //    this.pageSelected = this.PAGES.loading;
    //    this.getAllData().then(() => {
    //       this.pageSelected = this.PAGES.selection;
    //    });
    // });
    },
    methods: {
        async opened (option) {
            this.pageSelected = this.PAGES.loading;
            this.bmsContextId = option.bmsContextId;
            this.bmsDevices = await this.getAllDevices(this.bmsContextId, option.nodeId);
            this.getAllData().then(()=>{
                this.pageSelected = this.PAGES.selection;
            });
        },
        removed (option) {
            this.showDialog = false;
        },
        async createLinks () {
            this.pageSelected = this.PAGES.creation;
            // const promises = this.bmsDevices.map(({ id }) => {
            //    // return SpinalBacnetPluginService.linkProfilToDevice(
            //    //    this.bmsContextId,
            //    //    id,
            //    //    this.deviceSelected
            //    // );
            // });
            const ids = this.bmsDevices.map((el)=>el.id);
            const listeLength = ids.length;
            let isError = false;
            while(!isError && ids.length > 0){
                const id = ids.shift();
                try {
                    await (0, _spinalEnvViewerPluginNetworkTreeService.LinkBmsDeviceService).linkProfilToBmsDevice(this.bmsContextId, id, this.deviceSelected);
                    this.percent = Math.floor(100 * (listeLength - ids.length) / listeLength);
                } catch (error) {
                    console.error(error);
                    isError = true;
                }
            }
            if (isError) {
                this.pageSelected = this.PAGES.error;
                return;
            }
            this.pageSelected = this.PAGES.success;
        },
        closeDialog (closeResult) {
            if (typeof this.onFinised === "function") this.onFinised(closeResult);
        },
        getAllData () {
            // return deviceProfilService
            return (0, _spinalEnvViewerPluginNetworkTreeService.DeviceProfileUtilities).getDeviceContextTreeStructure().then((result)=>{
                this.data = result;
                this.updateProfils();
                return;
            });
        },
        disabled () {
            return !this.deviceSelected || this.pageSelected === this.PAGES.success;
        },
        getItemsList (deviceId) {
            const found = this.devices.find((el)=>el.id === deviceId);
            if (found) return found.itemList;
        },
        /* Selection */ selectContext (id) {
            this.contextSelected = id;
        },
        selectProfil (id) {
            this.profilSelected = id;
        },
        selectDevice (id) {
            this.deviceSelected = id;
        },
        /* Update */ updateProfils () {
            this.categories = [];
            if (this.contextSelected) {
                let val = this.data.find((el)=>el.id === this.contextSelected);
                if (val) this.profils = val.profils;
            }
        },
        updateDevices () {
            this.devices = [];
            if (this.profilSelected) {
                let val = this.profils.find((el)=>el.id === this.profilSelected);
                if (val) this.devices = val.devices;
            }
        },
        getAllDevices (contextId, nodeId) {
            return (0, _spinalEnvViewerGraphService.SpinalGraphService).findInContext(nodeId, contextId, (node)=>{
                if (node.getType().get() === (0, _spinalModelBmsnetwork.SpinalBmsDevice).nodeTypeName) {
                    (0, _spinalEnvViewerGraphService.SpinalGraphService)._addNode(node);
                    return true;
                }
                return false;
            }).then((result)=>{
                return result.map((el)=>el.get());
            });
        }
    },
    watch: {
        async contextSelected () {
            await this.updateProfils();
            this.profilSelected = undefined;
        },
        async profilSelected () {
            this.updateDevices();
            this.deviceSelected = undefined;
        }
    }
};
var options = typeof scriptExports === 'function' ? scriptExports.options : scriptExports;
exports.default = options; // parcel transformer vue2 compiler hack

},{"spinal-env-viewer-graph-service":"9n7zp","spinal-model-bmsnetwork":"gzkbg","spinal-env-viewer-plugin-network-tree-service":"7oQhf","../components/links/LinkComponent.vue":"hwp9s","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"hwp9s":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let script;
let initialize = ()=>{
    script = require("ad8227e5bd51d771");
    if (script.__esModule) script = script.default;
    script.render = require("a8bf472a76c5d484").render;
    script.staticRenderFns = require("a8bf472a76c5d484").staticRenderFns;
    script._scopeId = "data-v-25863f";
    script.__cssModules = require("f7c2c507f74a08eb").default;
    require("565dcd725b7286f8").default(script);
    script.__scopeId = 'data-v-25863f';
    script.__file = "LinkComponent.vue";
};
initialize();
exports.default = script;

},{"ad8227e5bd51d771":"kNnyF","a8bf472a76c5d484":"8J4Lz","f7c2c507f74a08eb":"kkZQW","565dcd725b7286f8":"3g0f4","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"kNnyF":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _linkToGroupTemplateVue = require("./linkToGroupTemplate.vue");
var _linkToGroupTemplateVueDefault = parcelHelpers.interopDefault(_linkToGroupTemplateVue);
var scriptExports = {
    name: "selectionComponent",
    props: {
        context_title: {},
        category_title: {},
        group_title: {},
        data: {},
        profils: {},
        devices: {},
        contextSelected: {},
        profilSelected: {},
        deviceSelected: {}
    },
    components: {
        "link-template": (0, _linkToGroupTemplateVueDefault.default)
    },
    methods: {
        selectContext (res) {
            this.$emit("selectContext", res);
        },
        selectProfil (res) {
            this.$emit("selectProfil", res);
        },
        selectDevice (res) {
            this.$emit("selectDevice", res);
        }
    }
};
var options = typeof scriptExports === 'function' ? scriptExports.options : scriptExports;
exports.default = options; // parcel transformer vue2 compiler hack

},{"./linkToGroupTemplate.vue":"dCYL0","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"dCYL0":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let script;
let initialize = ()=>{
    script = require("47d88857e33b656c");
    if (script.__esModule) script = script.default;
    script.render = require("9571f73afe1c7de4").render;
    script.staticRenderFns = require("9571f73afe1c7de4").staticRenderFns;
    script._scopeId = "data-v-87b1df";
    script.__cssModules = require("31a715c74a902764").default;
    require("d28a797b5215928e").default(script);
    script.__scopeId = 'data-v-87b1df';
    script.__file = "linkToGroupTemplate.vue";
};
initialize();
exports.default = script;

},{"47d88857e33b656c":"gtCot","9571f73afe1c7de4":"2ZVsQ","31a715c74a902764":"4sfQD","d28a797b5215928e":"lS8Hq","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"gtCot":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var scriptExports = {
    name: "linkToGroupTemplate",
    props: [
        "data",
        "title",
        "itemSelected",
        "disableBtn"
    ],
    methods: {
        createEvent () {
            this.$emit("create");
        },
        selectItem (id) {
            this.$emit("select", id);
        }
    }
};
var options = typeof scriptExports === 'function' ? scriptExports.options : scriptExports;
exports.default = options; // parcel transformer vue2 compiler hack

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"2ZVsQ":[function(require,module,exports,__globalThis) {
var render = function() {
    var _vm = this;
    var _h = _vm.$createElement;
    var _c = _vm._self._c || _h;
    return _c('div', {
        staticClass: "subContent"
    }, [
        _c('div', {
            staticClass: "title"
        }, [
            _c('div', [
                _vm._v(_vm._s(_vm.title))
            ])
        ]),
        _vm._v(" "),
        _c('md-content', {
            staticClass: "container md-scrollbar"
        }, [
            _c('md-list', _vm._l(_vm.data, function(item, index) {
                return _c('md-list-item', {
                    directives: [
                        {
                            name: "tooltip",
                            rawName: "v-tooltip",
                            value: item.name,
                            expression: "item.name"
                        }
                    ],
                    key: index,
                    staticClass: "list-item",
                    class: {
                        'selected': item.id === _vm.itemSelected
                    },
                    on: {
                        "click": function($event) {
                            return _vm.selectItem(item.id);
                        }
                    }
                }, [
                    _c('span', {
                        staticClass: "md-list-item-text"
                    }, [
                        _vm._v(_vm._s(item.name))
                    ])
                ]);
            }), 1)
        ], 1)
    ], 1);
};
var staticRenderFns = [];
exports.render = render;
exports.staticRenderFns = staticRenderFns;

},{}],"4sfQD":[function() {},{}],"lS8Hq":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let NOOP = ()=>{};
exports.default = (script)=>{};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"8J4Lz":[function(require,module,exports,__globalThis) {
var render = function() {
    var _vm = this;
    var _h = _vm.$createElement;
    var _c = _vm._self._c || _h;
    return _c('div', {
        staticClass: "selection_container"
    }, [
        _c('div', {
            staticClass: "section"
        }, [
            _c('link-template', {
                attrs: {
                    "title": _vm.context_title,
                    "data": _vm.data,
                    "itemSelected": _vm.contextSelected
                },
                on: {
                    "select": _vm.selectContext
                }
            })
        ], 1),
        _vm._v(" "),
        _c('div', {
            staticClass: "section"
        }, [
            _c('link-template', {
                attrs: {
                    "title": _vm.category_title,
                    "data": _vm.profils,
                    "itemSelected": _vm.profilSelected
                },
                on: {
                    "select": _vm.selectProfil
                }
            })
        ], 1),
        _vm._v(" "),
        _c('div', {
            staticClass: "section"
        }, [
            _c('link-template', {
                attrs: {
                    "title": _vm.group_title,
                    "data": _vm.devices,
                    "itemSelected": _vm.deviceSelected
                },
                on: {
                    "select": _vm.selectDevice
                }
            })
        ], 1)
    ]);
};
var staticRenderFns = [];
exports.render = render;
exports.staticRenderFns = staticRenderFns;

},{}],"kkZQW":[function() {},{}],"3g0f4":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let NOOP = ()=>{};
exports.default = (script)=>{};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"jXayh":[function(require,module,exports,__globalThis) {
var render = function() {
    var _vm = this;
    var _h = _vm.$createElement;
    var _c = _vm._self._c || _h;
    return _c('md-dialog', {
        staticClass: "mdDialogContainer",
        attrs: {
            "md-active": _vm.showDialog
        },
        on: {
            "update:mdActive": function($event) {
                _vm.showDialog = $event;
            },
            "update:md-active": function($event) {
                _vm.showDialog = $event;
            },
            "md-closed": function($event) {
                return _vm.closeDialog(false);
            }
        }
    }, [
        _c('md-dialog-title', {
            staticClass: "dialogTitle"
        }, [
            _vm._v("Select Profil ")
        ]),
        _vm._v(" "),
        _c('md-dialog-content', {
            staticClass: "content"
        }, [
            _vm.pageSelected === _vm.PAGES.selection ? _c('link-component', {
                attrs: {
                    "context_title": 'Profils',
                    "category_title": 'Categories',
                    "group_title": 'Devices',
                    "data": _vm.data,
                    "profils": _vm.profils,
                    "devices": _vm.devices,
                    "contextSelected": _vm.contextSelected,
                    "profilSelected": _vm.profilSelected,
                    "deviceSelected": _vm.deviceSelected
                },
                on: {
                    "selectContext": _vm.selectContext,
                    "selectProfil": _vm.selectProfil,
                    "selectDevice": _vm.selectDevice
                }
            }) : _vm.pageSelected === _vm.PAGES.loading ? _c('div', {
                staticClass: "loading"
            }, [
                _c('md-progress-spinner', {
                    attrs: {
                        "md-mode": "indeterminate"
                    }
                })
            ], 1) : _vm.pageSelected === _vm.PAGES.success ? _c('div', {
                staticClass: "loading"
            }, [
                _c('md-icon', {
                    staticClass: "md-size-5x"
                }, [
                    _vm._v("done")
                ])
            ], 1) : _vm.pageSelected === _vm.PAGES.error ? _c('div', {
                staticClass: "loading"
            }, [
                _c('md-icon', {
                    staticClass: "md-size-5x"
                }, [
                    _vm._v("error_outline")
                ])
            ], 1) : _vm.pageSelected === _vm.PAGES.creation ? _c('div', {
                staticClass: "progress-bar"
            }, [
                _c('div', {
                    staticClass: "percent-number"
                }, [
                    _vm._v(_vm._s(_vm.percent) + " %")
                ]),
                _vm._v(" "),
                _c('md-progress-bar', {
                    staticClass: "percent-bar",
                    attrs: {
                        "md-mode": "buffer",
                        "md-value": _vm.percent
                    }
                })
            ], 1) : _vm._e()
        ], 1),
        _vm._v(" "),
        _c('md-dialog-actions', [
            _c('md-button', {
                staticClass: "md-primary",
                on: {
                    "click": function($event) {
                        return _vm.closeDialog(false);
                    }
                }
            }, [
                _vm._v("Close")
            ]),
            _vm._v(" "),
            _c('md-button', {
                staticClass: "md-primary",
                attrs: {
                    "disabled": _vm.disabled()
                },
                on: {
                    "click": _vm.createLinks
                }
            }, [
                _vm._v("Link")
            ])
        ], 1)
    ], 1);
};
var staticRenderFns = [];
exports.render = render;
exports.staticRenderFns = staticRenderFns;

},{}],"1j1Uj":[function() {},{}],"eWVes":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let NOOP = ()=>{};
exports.default = (script)=>{};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"ivlsP":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let script;
let initialize = ()=>{
    script = require("c06199695197066a");
    if (script.__esModule) script = script.default;
    script.render = require("d3d4493ae206228a").render;
    script.staticRenderFns = require("d3d4493ae206228a").staticRenderFns;
    script._scopeId = "data-v-a08510";
    script.__cssModules = require("a23d99b305902eba").default;
    require("3de9178dc2a3475d").default(script);
    script.__scopeId = 'data-v-a08510';
    script.__file = "unLinkToProfilDialog.vue";
};
initialize();
exports.default = script;

},{"c06199695197066a":"gItpp","d3d4493ae206228a":"1UpKG","a23d99b305902eba":"tUfil","3de9178dc2a3475d":"3fpsQ","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"gItpp":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _spinalEnvViewerGraphService = require("spinal-env-viewer-graph-service");
var _spinalModelBmsnetwork = require("spinal-model-bmsnetwork");
// import { SpinalBacnetPluginService } from "../../../service";
// import deviceProfilService from "../../js/devices_profil_services";
var _spinalEnvViewerPluginNetworkTreeService = require("spinal-env-viewer-plugin-network-tree-service");
var _linkComponentVue = require("../components/links/LinkComponent.vue");
var _linkComponentVueDefault = parcelHelpers.interopDefault(_linkComponentVue);
var scriptExports = {
    name: "dialogComponent",
    components: {
        "link-component": (0, _linkComponentVueDefault.default)
    },
    props: [
        "onFinised"
    ],
    data () {
        this.bmsDevices;
        this.bmsContextId;
        this.PAGES = {
            selection: 0,
            result: 1,
            loading: 2,
            success: 3,
            error: 4,
            creation: 5
        };
        // this.validMaps = new Map();
        // this.invalidMaps = new Map();
        return {
            resultMaps: new Map(),
            showDialog: true,
            pageSelected: this.PAGES.selection,
            percent: 0
        };
    },
    mounted () {
    // EventBus.$on("itemCreated", (id) => {
    //    this.pageSelected = this.PAGES.loading;
    //    this.getAllData().then(() => {
    //       this.pageSelected = this.PAGES.selection;
    //    });
    // });
    },
    methods: {
        async opened (option) {
            this.pageSelected = this.PAGES.loading;
            this.bmsContextId = option.bmsContextId;
            this.bmsDevices = await this.getAllDevices(this.bmsContextId, option.nodeId);
            this.pageSelected = this.PAGES.selection;
        },
        removed (option) {
            this.showDialog = false;
        },
        async unLink () {
            this.pageSelected = this.PAGES.creation;
            const ids = this.bmsDevices.map((el)=>el.id);
            const listeLength = ids.length;
            let isError = false;
            while(!isError && ids.length > 0){
                const id = ids.shift();
                try {
                    await (0, _spinalEnvViewerPluginNetworkTreeService.LinkBmsDeviceService).unLinkProfilToBmsDevice(this.bmsContextId, id);
                    this.percent = Math.floor(100 * (listeLength - ids.length) / listeLength);
                } catch (error) {
                    console.error(error);
                    isError = true;
                }
            }
            if (isError) {
                this.pageSelected = this.PAGES.error;
                return;
            }
            this.pageSelected = this.PAGES.success;
        },
        closeDialog (closeResult) {
            if (typeof this.onFinised === "function") this.onFinised(closeResult);
        },
        disabled () {
            return !this.deviceSelected;
        },
        getItemsList (deviceId) {
            const found = this.devices.find((el)=>el.id === deviceId);
            if (found) return found.itemList;
        },
        /* Selection */ selectContext (id) {
            this.contextSelected = id;
        },
        selectProfil (id) {
            this.profilSelected = id;
        },
        selectDevice (id) {
            this.deviceSelected = id;
        },
        /* Update */ updateProfils () {
            this.categories = [];
            if (this.contextSelected) {
                let val = this.data.find((el)=>el.id === this.contextSelected);
                if (val) this.profils = val.profils;
            }
        },
        updateDevices () {
            this.devices = [];
            if (this.profilSelected) {
                let val = this.profils.find((el)=>el.id === this.profilSelected);
                if (val) this.devices = val.devices;
            }
        },
        getAllDevices (contextId, nodeId) {
            return (0, _spinalEnvViewerGraphService.SpinalGraphService).findInContext(nodeId, contextId, (node)=>{
                if (node.getType().get() === (0, _spinalModelBmsnetwork.SpinalBmsDevice).nodeTypeName) {
                    (0, _spinalEnvViewerGraphService.SpinalGraphService)._addNode(node);
                    return true;
                }
                return false;
            }).then((result)=>{
                return result.map((el)=>el.get());
            });
        }
    },
    watch: {
        async contextSelected () {
            await this.updateProfils();
            this.profilSelected = undefined;
        },
        async profilSelected () {
            this.updateDevices();
            this.deviceSelected = undefined;
        }
    }
};
var options = typeof scriptExports === 'function' ? scriptExports.options : scriptExports;
exports.default = options; // parcel transformer vue2 compiler hack

},{"spinal-env-viewer-graph-service":"9n7zp","spinal-model-bmsnetwork":"gzkbg","spinal-env-viewer-plugin-network-tree-service":"7oQhf","../components/links/LinkComponent.vue":"hwp9s","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"1UpKG":[function(require,module,exports,__globalThis) {
var render = function() {
    var _vm = this;
    var _h = _vm.$createElement;
    var _c = _vm._self._c || _h;
    return _c('md-dialog', {
        staticClass: "mdDialogContainer",
        attrs: {
            "md-active": _vm.showDialog
        },
        on: {
            "update:mdActive": function($event) {
                _vm.showDialog = $event;
            },
            "update:md-active": function($event) {
                _vm.showDialog = $event;
            },
            "md-closed": function($event) {
                return _vm.closeDialog(false);
            }
        }
    }, [
        _c('md-dialog-title', {
            staticClass: "dialogTitle"
        }, [
            _vm._v("Unlink device to Profil\n  ")
        ]),
        _vm._v(" "),
        _c('md-dialog-content', {
            staticClass: "content"
        }, [
            _vm.pageSelected === _vm.PAGES.selection ? _c('div', {
                staticClass: "loading"
            }, [
                _vm._v("\n      Do you want unlink devices to profil ?\n    ")
            ]) : _vm.pageSelected === _vm.PAGES.loading ? _c('div', {
                staticClass: "loading"
            }, [
                _c('md-progress-spinner', {
                    attrs: {
                        "md-mode": "indeterminate"
                    }
                })
            ], 1) : _vm.pageSelected === _vm.PAGES.success ? _c('div', {
                staticClass: "loading"
            }, [
                _c('md-icon', {
                    staticClass: "md-size-5x"
                }, [
                    _vm._v("done")
                ])
            ], 1) : _vm.pageSelected === _vm.PAGES.error ? _c('div', {
                staticClass: "loading"
            }, [
                _c('md-icon', {
                    staticClass: "md-size-5x"
                }, [
                    _vm._v("error_outline")
                ])
            ], 1) : _vm.pageSelected === _vm.PAGES.creation ? _c('div', {
                staticClass: "progress-bar"
            }, [
                _c('div', {
                    staticClass: "percent-number"
                }, [
                    _vm._v(_vm._s(_vm.percent) + " %")
                ]),
                _vm._v(" "),
                _c('md-progress-bar', {
                    staticClass: "percent-bar",
                    attrs: {
                        "md-mode": "buffer",
                        "md-value": _vm.percent
                    }
                })
            ], 1) : _vm._e()
        ]),
        _vm._v(" "),
        _c('md-dialog-actions', [
            _c('md-button', {
                staticClass: "md-primary",
                on: {
                    "click": function($event) {
                        return _vm.closeDialog(false);
                    }
                }
            }, [
                _vm._v("Close")
            ]),
            _vm._v(" "),
            _c('md-button', {
                staticClass: "md-primary",
                attrs: {
                    "disabled": _vm.pageSelected !== _vm.PAGES.selection
                },
                on: {
                    "click": _vm.unLink
                }
            }, [
                _vm._v("Yes")
            ])
        ], 1)
    ], 1);
};
var staticRenderFns = [];
exports.render = render;
exports.staticRenderFns = staticRenderFns;

},{}],"tUfil":[function() {},{}],"3fpsQ":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let NOOP = ()=>{};
exports.default = (script)=>{};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"ewGJz":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let script;
let initialize = ()=>{
    script = require("4d78e1e94b43370c");
    if (script.__esModule) script = script.default;
    script.render = require("6b84499cac638edd").render;
    script.staticRenderFns = require("6b84499cac638edd").staticRenderFns;
    script._scopeId = "data-v-527934";
    script.__cssModules = require("a77c1ac2732ecf98").default;
    require("e2a7740d25284eb3").default(script);
    script.__scopeId = 'data-v-527934';
    script.__file = "linkToBimAutomate.vue";
};
initialize();
exports.default = script;

},{"4d78e1e94b43370c":"lTYPS","6b84499cac638edd":"8wN3S","a77c1ac2732ecf98":"38LCS","e2a7740d25284eb3":"csXYM","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"lTYPS":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var scriptExports = {
    name: "linkToBimAutomateDialog",
    props: [
        "onFinised"
    ],
    data () {
        this.PAGES = {
            selection: 0,
            configuration: 1,
            result: 2,
            loading: 3,
            success: 4,
            error: 5
        };
        return {
            showDialog: true
        };
    },
    methods: {
        opened (option) {},
        removed (save) {
            save;
            this.showDialog = false;
        },
        closeDialog (closeResult) {
            if (typeof this.onFinised === "function") this.onFinised(closeResult);
        },
        createLink () {}
    }
};
var options = typeof scriptExports === 'function' ? scriptExports.options : scriptExports;
exports.default = options; // parcel transformer vue2 compiler hack

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"8wN3S":[function(require,module,exports,__globalThis) {
var render = function() {
    var _vm = this;
    var _h = _vm.$createElement;
    var _c = _vm._self._c || _h;
    return _c('md-dialog', {
        staticClass: "mdDialogContainer",
        attrs: {
            "md-active": _vm.showDialog
        },
        on: {
            "update:mdActive": function($event) {
                _vm.showDialog = $event;
            },
            "update:md-active": function($event) {
                _vm.showDialog = $event;
            },
            "md-closed": function($event) {
                return _vm.closeDialog(false);
            }
        }
    }, [
        _c('md-dialog-title', {
            staticClass: "dialogTitle"
        }, [
            _vm._v("Hello")
        ]),
        _vm._v(" "),
        _c('md-dialog-content', {
            staticClass: "content"
        }, [
            _c('h1', [
                _vm._v("Hello world")
            ])
        ]),
        _vm._v(" "),
        _c('md-dialog-actions', [
            _c('md-button', {
                staticClass: "md-primary",
                on: {
                    "click": function($event) {
                        return _vm.closeDialog(false);
                    }
                }
            }, [
                _vm._v("Close")
            ]),
            _vm._v(" "),
            _c('md-button', {
                staticClass: "md-primary",
                on: {
                    "click": _vm.createLink
                }
            }, [
                _vm._v("Link")
            ])
        ], 1)
    ], 1);
};
var staticRenderFns = [];
exports.render = render;
exports.staticRenderFns = staticRenderFns;

},{}],"38LCS":[function() {},{}],"csXYM":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let NOOP = ()=>{};
exports.default = (script)=>{};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"efzs6":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let script;
let initialize = ()=>{
    script = require("22ca749b08afb3e6");
    if (script.__esModule) script = script.default;
    script.render = require("b8433ab0cef0c538").render;
    script.staticRenderFns = require("b8433ab0cef0c538").staticRenderFns;
    script._scopeId = "data-v-ced8d9";
    script.__cssModules = require("a0eba56f6f51b97").default;
    require("ed4ef9afd91df934").default(script);
    script.__scopeId = 'data-v-ced8d9';
    script.__file = "getBacnetValue.vue";
};
initialize();
exports.default = script;

},{"22ca749b08afb3e6":"2EJsa","b8433ab0cef0c538":"8Ejs7","a0eba56f6f51b97":"9vQED","ed4ef9afd91df934":"3gugq","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"2EJsa":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _spinalEnvViewerGraphService = require("spinal-env-viewer-graph-service");
var _constants = require("../../js/constants");
var _spinalModelBacnet = require("spinal-model-bacnet");
var _spinalModelBmsnetwork = require("spinal-model-bmsnetwork");
var _utilities = require("../../js/utilities");
var _utilitiesDefault = parcelHelpers.interopDefault(_utilities);
var scriptExports = {
    name: "GetBacnetValueDialog",
    props: [
        "onFinised"
    ],
    data () {
        this.PAGES = {
            selection: 0,
            loading: 1,
            creation: 2,
            success: 3,
            error: 4
        };
        this.MESSAGES = (0, _constants.MESSAGES);
        this.context = null;
        this.graph = null;
        this.selectedNode = null;
        this.network = null;
        return {
            sensor_types: [
                ...(0, _constants.SENSOR_TYPES)
            ],
            pageSelected: this.PAGES.creation,
            showDialog: true,
            devices: []
        };
    },
    methods: {
        async opened (option) {
            this.pageSelected = this.PAGES.loading;
            this.context = option.context;
            this.graph = option.graph;
            this.selectedNode = option.selectedNode;
            const promises = [
                (0, _utilitiesDefault.default).getNetwork(this.selectedNode, this.context),
                this.getBmsDevices(this.context, this.selectedNode)
            ];
            const [network, devices] = await Promise.all(promises);
            this.network = network;
            this.devices = devices;
            // this.network = await this._getNetwork(this.context, this.selectedNode);
            this.pageSelected = this.PAGES.selection;
        },
        removed (save) {
            save;
            this.showDialog = false;
        },
        disabled () {
            if (this.pageSelected !== this.PAGES.selection) return true;
            const found = this.sensor_types.find((el)=>el.checked);
            if (found) return false;
            return true;
        },
        getSensorSelected () {
            return this.sensor_types.reduce((list, sensor)=>{
                if (sensor.checked) list.push(sensor.value);
                return list;
            }, []);
        },
        closeDialog (closeResult) {
            if (typeof this.onFinised === "function") this.onFinised(closeResult);
        },
        async getAllBacnetValues () {
            this.pageSelected = this.PAGES.creation;
            const sensors = this.getSensorSelected();
            const devices = [
                ...this.devices
            ];
            const organ = await (0, _utilitiesDefault.default).getOrgan(this.network, this.context);
            this.getBacnetVal(devices, sensors, organ);
        },
        async getBacnetVal (devices, sensors, organ) {
            while(devices.length > 0 && this.showDialog){
                const device = devices.shift();
                const listenerModel = new (0, _spinalModelBacnet.SpinalBacnetValueModel)(this.graph, this.context, organ, this.network, device.node, sensors);
                await listenerModel.addToGraph();
                // bind the listener state to update the progress and message of the device
                // this function wait until the process is finished (success or error) before going to the next device
                await this.bindListenerState(listenerModel, device);
            }
        // const value = next.value;
        },
        bindListenerState (model, device) {
            return new Promise((resolve)=>{
                let progressProcess, modelProcess;
                modelProcess = model.state.bind(()=>{
                    const state = model.state.get();
                    switch(state){
                        case (0, _spinalModelBacnet.BACNET_VALUES_STATE).recover:
                            device.message = this.MESSAGES.recover;
                            device.progress = -1;
                            break;
                        case (0, _spinalModelBacnet.BACNET_VALUES_STATE).progress:
                            progressProcess = model.progress.bind(()=>device.progress = model.progress.get());
                            break;
                        case (0, _spinalModelBacnet.BACNET_VALUES_STATE).success:
                        case (0, _spinalModelBacnet.BACNET_VALUES_STATE).error:
                            model.state.unbind(modelProcess);
                            model.progress.unbind(progressProcess);
                            device.message = this.MESSAGES[state];
                            device.progress = -1;
                            resolve(state === (0, _spinalModelBacnet.BACNET_VALUES_STATE).success);
                            break;
                    }
                });
            });
        },
        // async _getNetwork(context, startNode) {
        // const info = SpinalGraphService.getInfo(nodeId);
        // const nodeType = info.type.get();
        // if (nodeType === SpinalBmsNetwork.nodeTypeName) {
        //    const parents = await SpinalGraphService.getParents(nodeId, [SpinalBmsNetwork.relationName]);
        //    const organ = parents.find((parent) => parent.type.get() === SpinalOrganConfigModel.TYPE);
        //    // console.log("organ", organ);
        //    if (organ) return SpinalGraphService.getRealNode(organ.id.get());
        // } else {
        //    const networks = await SpinalGraphService.getChildrenInContext(
        //       contextId,
        //       contextId
        //    );
        //    const parentId = await this._getParent(nodeId);
        //    for (const network of networks) {
        //       const id = network.id.get();
        //       const childId = SpinalGraphService.getChildrenIds(id);
        //       if (childId.indexOf(parentId) !== -1) {
        //          return SpinalGraphService.getRealNode(id);
        //       }
        //    }
        // }
        // },
        // _getOrgan(network) {
        //    if (network) {
        //       return network.getElement();
        //    }
        // },
        async getBmsDevices (context, startNode) {
            let devices = await (0, _utilitiesDefault.default).getBmsDevices(context, startNode);
            return devices.map((device)=>({
                    info: device.info.get(),
                    progress: -1,
                    message: this.MESSAGES.wait,
                    node: device
                }));
        },
        async _getParent (nodeId) {
            const realNode = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(nodeId);
            const parents = await realNode.getParents([
                (0, _spinalModelBmsnetwork.SpinalBmsDevice).relationName
            ]);
            const found = parents.find((el)=>el.getType().get() === (0, _spinalModelBmsnetwork.SpinalBmsNetwork).nodeTypeName);
            if (found) {
                (0, _spinalEnvViewerGraphService.SpinalGraphService)._addNode(found);
                return found.getId().get();
            }
        }
    }
};
var options = typeof scriptExports === 'function' ? scriptExports.options : scriptExports;
exports.default = options; // parcel transformer vue2 compiler hack

},{"spinal-env-viewer-graph-service":"9n7zp","../../js/constants":"b57yW","spinal-model-bacnet":"fxyeC","spinal-model-bmsnetwork":"gzkbg","../../js/utilities":"3JXbK","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"8Ejs7":[function(require,module,exports,__globalThis) {
var render = function() {
    var _vm = this;
    var _h = _vm.$createElement;
    var _c = _vm._self._c || _h;
    return _c('md-dialog', {
        staticClass: "mdDialogContainer",
        attrs: {
            "md-active": _vm.showDialog
        },
        on: {
            "update:mdActive": function($event) {
                _vm.showDialog = $event;
            },
            "update:md-active": function($event) {
                _vm.showDialog = $event;
            },
            "md-closed": function($event) {
                return _vm.closeDialog(false);
            }
        }
    }, [
        _c('md-dialog-title', {
            staticClass: "dialogTitle"
        }, [
            _vm._v("Get Bacnet Values")
        ]),
        _vm._v(" "),
        _c('md-dialog-content', {
            staticClass: "content"
        }, [
            _vm.pageSelected === _vm.PAGES.selection ? _c('div', {
                staticClass: "itemList"
            }, _vm._l(_vm.sensor_types, function(item) {
                return _c('div', {
                    key: item.id,
                    staticClass: "itemList-item"
                }, [
                    _c('md-checkbox', {
                        staticClass: "md-primary",
                        model: {
                            value: item.checked,
                            callback: function($$v) {
                                _vm.$set(item, "checked", $$v);
                            },
                            expression: "item.checked"
                        }
                    }, [
                        _vm._v("\n               " + _vm._s(item.name) + "\n            ")
                    ])
                ], 1);
            }), 0) : _vm.pageSelected === _vm.PAGES.creation ? _c('div', {
                staticClass: "devicesProgress"
            }, _vm._l(_vm.devices, function(device) {
                return _c('div', {
                    key: device.info.id,
                    staticClass: "device"
                }, [
                    _c('div', {
                        staticClass: "name"
                    }, [
                        _vm._v(_vm._s(device.info.name))
                    ]),
                    _vm._v(" "),
                    device.progress != -1 ? _c('div', {
                        staticClass: "progress-bar"
                    }, [
                        _c('div', {
                            staticClass: "progress-value"
                        }, [
                            _c('md-progress-bar', {
                                attrs: {
                                    "md-mode": "buffer",
                                    "md-value": device.progress
                                }
                            })
                        ], 1),
                        _vm._v(" "),
                        _c('div', {
                            staticClass: "progress-number"
                        }, [
                            _vm._v(_vm._s(device.progress) + " %")
                        ])
                    ]) : _c('div', {
                        staticClass: "progress-bar"
                    }, [
                        _c('div', {
                            staticClass: "message",
                            class: device.message.id
                        }, [
                            _vm._v(_vm._s(device.message.text))
                        ])
                    ])
                ]);
            }), 0) : _c('div', {
                staticClass: "state"
            }, [
                _vm.pageSelected === _vm.PAGES.loading ? _c('md-progress-spinner', {
                    attrs: {
                        "md-mode": " indeterminate"
                    }
                }) : _vm.pageSelected === _vm.PAGES.success ? _c('md-icon', {
                    staticClass: "md-size-5x"
                }, [
                    _vm._v("done")
                ]) : _vm.pageSelected === _vm.PAGES.error ? _c('md-icon', {
                    staticClass: "md-size-5x"
                }, [
                    _vm._v("error_outline")
                ]) : _vm._e()
            ], 1)
        ]),
        _vm._v(" "),
        _c('md-dialog-actions', [
            _c('md-button', {
                staticClass: "md-primary",
                on: {
                    "click": function($event) {
                        return _vm.closeDialog(false);
                    }
                }
            }, [
                _vm._v("Close")
            ]),
            _vm._v(" "),
            _c('md-button', {
                staticClass: "md-primary",
                attrs: {
                    "disabled": _vm.disabled()
                },
                on: {
                    "click": _vm.getAllBacnetValues
                }
            }, [
                _vm._v("GET Bacnet")
            ])
        ], 1)
    ], 1);
};
var staticRenderFns = [];
exports.render = render;
exports.staticRenderFns = staticRenderFns;

},{}],"9vQED":[function() {},{}],"3gugq":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let NOOP = ()=>{};
exports.default = (script)=>{};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"8tDGt":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let script;
let initialize = ()=>{
    script = require("b157274393aacb4c");
    if (script.__esModule) script = script.default;
    script.render = require("f2f2cda092b0cf31").render;
    script.staticRenderFns = require("f2f2cda092b0cf31").staticRenderFns;
    script._scopeId = "data-v-20b5bd";
    script.__cssModules = require("a66b6d722a0fcece").default;
    require("585bbb68201dd434").default(script);
    script.__scopeId = 'data-v-20b5bd';
    script.__file = "createSubNetwork.vue";
};
initialize();
exports.default = script;

},{"b157274393aacb4c":"cjTWB","f2f2cda092b0cf31":"ewugW","a66b6d722a0fcece":"2Id7J","585bbb68201dd434":"k9qgp","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"cjTWB":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _spinalEnvViewerGraphService = require("spinal-env-viewer-graph-service");
var _spinalModelBmsnetwork = require("spinal-model-bmsnetwork");
var scriptExports = {
    name: "createSubNetworkDialog",
    props: [
        "onFinised"
    ],
    data () {
        return {
            showDialog: true,
            inputValue: "",
            selectedNode: null,
            context: null,
            loading: false
        };
    },
    methods: {
        opened ({ selectedNode, context }) {
            this.selectedNode = selectedNode;
            this.context = context;
        },
        async removed (option) {
            if (option.closeResult && option.inputValue.trim().length > 0) {
                const parentId = this.selectedNode.id.get();
                const contextId = this.context.id.get();
                const info = {
                    name: option.inputValue.trim(),
                    type: (0, _spinalModelBmsnetwork.SpinalBmsNetwork).nodeTypeName
                };
                const subnetwork = new (0, _spinalModelBmsnetwork.SpinalBmsNetwork)(info.name, info.type);
                const nodeId = (0, _spinalEnvViewerGraphService.SpinalGraphService).createNode(info, subnetwork);
                this.loading = true;
                await (0, _spinalEnvViewerGraphService.SpinalGraphService).addChildInContext(parentId, nodeId, contextId, (0, _spinalModelBmsnetwork.SpinalBmsNetwork).relationName, (0, _spinalEnvViewerGraphService.SPINAL_RELATION_PTR_LST_TYPE));
            }
            this.showDialog = false;
        },
        closeDialog (closeResult) {
            if (typeof this.onFinised === "function") this.onFinised({
                closeResult,
                inputValue: this.inputValue
            });
        }
    }
};
var options = typeof scriptExports === 'function' ? scriptExports.options : scriptExports;
exports.default = options; // parcel transformer vue2 compiler hack

},{"spinal-env-viewer-graph-service":"9n7zp","spinal-model-bmsnetwork":"gzkbg","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"ewugW":[function(require,module,exports,__globalThis) {
var render = function() {
    var _vm = this;
    var _h = _vm.$createElement;
    var _c = _vm._self._c || _h;
    return _c('md-dialog', {
        attrs: {
            "md-active": _vm.showDialog
        },
        on: {
            "update:mdActive": function($event) {
                _vm.showDialog = $event;
            },
            "update:md-active": function($event) {
                _vm.showDialog = $event;
            },
            "md-closed": function($event) {
                return _vm.closeDialog(false);
            }
        }
    }, [
        _c('md-dialog-title', [
            _vm._v("Create BMS subnetwork")
        ]),
        _vm._v(" "),
        _c('md-dialog-content', [
            !_vm.loading ? _c('md-field', [
                _c('label', [
                    _vm._v("Subnetwork Name")
                ]),
                _vm._v(" "),
                _c('md-input', {
                    model: {
                        value: _vm.inputValue,
                        callback: function($$v) {
                            _vm.inputValue = $$v;
                        },
                        expression: "inputValue"
                    }
                })
            ], 1) : _c('md-progress-spinner', {
                attrs: {
                    "md-mode": "indeterminate"
                }
            })
        ], 1),
        _vm._v(" "),
        _c('md-dialog-actions', [
            _c('md-button', {
                staticClass: "md-primary",
                on: {
                    "click": function($event) {
                        return _vm.closeDialog(false);
                    }
                }
            }, [
                _vm._v("Close")
            ]),
            _vm._v(" "),
            _c('md-button', {
                staticClass: "md-primary",
                attrs: {
                    "disabled": !(_vm.inputValue.trim().length > 0)
                },
                on: {
                    "click": function($event) {
                        return _vm.closeDialog(true);
                    }
                }
            }, [
                _vm._v("Save")
            ])
        ], 1)
    ], 1);
};
var staticRenderFns = [];
exports.render = render;
exports.staticRenderFns = staticRenderFns;

},{}],"2Id7J":[function() {},{}],"k9qgp":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let NOOP = ()=>{};
exports.default = (script)=>{};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"l8ooA":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let script;
let initialize = ()=>{
    script = require("b890a502dd4aa7dd");
    if (script.__esModule) script = script.default;
    script.render = require("6a39af631d2198d8").render;
    script.staticRenderFns = require("6a39af631d2198d8").staticRenderFns;
    script._scopeId = "data-v-4f0aa2";
    script.__cssModules = require("2843ddda08686854").default;
    require("24812b9d1e7bcb76").default(script);
    script.__scopeId = 'data-v-4f0aa2';
    script.__file = "createDevice.vue";
};
initialize();
exports.default = script;

},{"b890a502dd4aa7dd":"jmMcP","6a39af631d2198d8":"jQJEM","2843ddda08686854":"f6xbB","24812b9d1e7bcb76":"4oYS7","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"jmMcP":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _spinalEnvViewerGraphService = require("spinal-env-viewer-graph-service");
var _spinalModelBmsnetwork = require("spinal-model-bmsnetwork");
var _spinalEnvViewerPluginExcelManagerService = require("spinal-env-viewer-plugin-excel-manager-service");
var _spinalEnvViewerPluginExcelManagerServiceDefault = parcelHelpers.interopDefault(_spinalEnvViewerPluginExcelManagerService);
const createEmptyDevice = (id)=>({
        id,
        name: "",
        ip: "",
        deviceId: "",
        description: "",
        created: false,
        error: null
    });
var scriptExports = {
    name: "createBmsDeviceDialog",
    props: [
        "onFinised"
    ],
    data () {
        const STATUS = {
            loading: "loading",
            loaded: "loaded",
            success: "success",
            error: "error"
        };
        return {
            STATUS,
            showDialog: true,
            selectedNode: null,
            context: null,
            status: STATUS.loaded,
            nextRowId: 1,
            devices: [
                createEmptyDevice(0)
            ],
            importError: null,
            showValidation: false
        };
    },
    computed: {
        isValidForm () {
            return this.devices.length > 0 && this.devices.every((device)=>device.created || this.isValidValue(device.name) && this.isValidValue(device.ip) && this.isValidValue(device.deviceId));
        },
        createdCount () {
            return this.devices.filter((device)=>device.created).length;
        }
    },
    methods: {
        opened ({ selectedNode, context }) {
            this.selectedNode = selectedNode;
            this.context = context;
            this.status = this.STATUS.loaded;
            this.devices = [
                createEmptyDevice(0)
            ];
            this.nextRowId = 1;
            this.importError = null;
            this.showValidation = false;
        },
        removed () {
            this.showDialog = false;
        },
        isValidValue (value) {
            return typeof value === "string" && value.trim().length > 0;
        },
        addRow () {
            this.devices.push(createEmptyDevice(this.nextRowId++));
            this.importError = null;
        },
        removeRow (index) {
            if (this.devices.length <= 1) return;
            this.devices.splice(index, 1);
        },
        resetRows () {
            this.devices = [
                createEmptyDevice(this.nextRowId++)
            ];
            this.status = this.STATUS.loaded;
            this.importError = null;
            this.showValidation = false;
        },
        uploadFile () {
            this.importError = null;
            this.$refs.fileInput.value = "";
            this.$refs.fileInput.click();
        },
        async handleFileUpload (event) {
            const [file] = event.target.files || [];
            if (!file) return;
            try {
                const workbook = await (0, _spinalEnvViewerPluginExcelManagerServiceDefault.default).convertExcelToJson(file);
                const rows = Object.keys(workbook).reduce((allRows, sheetName)=>{
                    const sheetRows = workbook[sheetName];
                    if (Array.isArray(sheetRows)) allRows.push(...sheetRows);
                    return allRows;
                }, []);
                if (rows.length === 0) throw new Error("The selected Excel file contains no device rows.");
                this.devices = rows.map((row, index)=>({
                        ...createEmptyDevice(this.nextRowId + index),
                        name: this.getExcelValue(row, [
                            "name",
                            "devicename"
                        ]),
                        ip: this.getExcelValue(row, [
                            "ip",
                            "address",
                            "ipaddress"
                        ]),
                        deviceId: this.getExcelValue(row, [
                            "deviceid",
                            "bacnetdeviceid"
                        ]),
                        description: this.getExcelValue(row, [
                            "description",
                            "comment"
                        ])
                    }));
                this.nextRowId += rows.length;
                this.status = this.STATUS.loaded;
                this.showValidation = true;
            } catch (error) {
                console.error("Failed to import BACnet devices from Excel", error);
                this.importError = `Impossible de lire le fichier Excel : ${error.message || error}`;
            } finally{
                event.target.value = "";
            }
        },
        getExcelValue (row, acceptedHeaders) {
            const header = Object.keys(row).find((key)=>{
                const normalizedKey = key.replace(/[\s_-]/g, "").toLowerCase();
                return acceptedHeaders.includes(normalizedKey);
            });
            if (!header || row[header] === undefined || row[header] === null) return "";
            return String(row[header]).trim();
        },
        async createDevices () {
            if (!this.isValidForm || !this.selectedNode || !this.context) return;
            this.status = this.STATUS.loading;
            this.importError = null;
            for (const device of this.devices){
                if (device.created) continue;
                device.error = null;
                try {
                    await this.createDevice(device);
                    device.created = true;
                } catch (error) {
                    console.error(`Failed to create BACnet device "${device.name}"`, error);
                    device.error = error.message || "Device creation failed.";
                }
            }
            this.status = this.devices.every((device)=>device.created) ? this.STATUS.success : this.STATUS.error;
        },
        async createDevice (device) {
            const parentId = this.selectedNode.id.get();
            const contextId = this.context.id.get();
            const name = device.name.trim();
            const ip = device.ip.trim();
            const deviceId = device.deviceId.trim();
            const description = device.description.trim();
            const model = new (0, _spinalModelBmsnetwork.SpinalBmsDevice)(name, (0, _spinalModelBmsnetwork.SpinalBmsDevice).nodeTypeName, "", deviceId);
            model.add_attr({
                deviceId,
                address: ip,
                typeId: 8,
                description
            });
            const nodeId = (0, _spinalEnvViewerGraphService.SpinalGraphService).createNode({
                type: (0, _spinalModelBmsnetwork.SpinalBmsDevice).nodeTypeName,
                name
            }, model);
            const realNode = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(nodeId);
            for (const attr of model._attribute_names){
                const value = model[attr];
                const key = attr === "id" ? "idNetwork" : attr;
                realNode.info.mod_attr(key, value);
            }
            await (0, _spinalEnvViewerGraphService.SpinalGraphService).addChildInContext(parentId, nodeId, contextId, (0, _spinalModelBmsnetwork.SpinalBmsDevice).relationName, (0, _spinalEnvViewerGraphService.SPINAL_RELATION_PTR_LST_TYPE));
        },
        closeDialog (closeResult) {
            if (typeof this.onFinised === "function") this.onFinised({
                closeResult,
                devices: this.devices.map(({ name, ip, deviceId, description })=>({
                        name,
                        ip,
                        deviceId,
                        description
                    }))
            });
        }
    }
};
var options = typeof scriptExports === 'function' ? scriptExports.options : scriptExports;
exports.default = options; // parcel transformer vue2 compiler hack

},{"spinal-env-viewer-graph-service":"9n7zp","spinal-model-bmsnetwork":"gzkbg","spinal-env-viewer-plugin-excel-manager-service":"d1IEa","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"jQJEM":[function(require,module,exports,__globalThis) {
var render = function() {
    var _vm = this;
    var _h = _vm.$createElement;
    var _c = _vm._self._c || _h;
    return _c('md-dialog', {
        staticClass: "create-device-dialog",
        attrs: {
            "md-active": _vm.showDialog
        },
        on: {
            "update:mdActive": function($event) {
                _vm.showDialog = $event;
            },
            "update:md-active": function($event) {
                _vm.showDialog = $event;
            },
            "md-closed": function($event) {
                return _vm.closeDialog(false);
            }
        }
    }, [
        _c('md-dialog-title', [
            _vm._v("Create BACnet devices")
        ]),
        _vm._v(" "),
        _c('md-dialog-content', [
            _vm.status === _vm.STATUS.loaded || _vm.status === _vm.STATUS.error ? [
                _c('div', {
                    staticClass: "toolbar"
                }, [
                    _c('md-button', {
                        staticClass: "md-dense md-primary",
                        attrs: {
                            "flat": ""
                        },
                        on: {
                            "click": _vm.addRow
                        }
                    }, [
                        _c('md-icon', [
                            _vm._v("add")
                        ]),
                        _vm._v("\n          Add row\n        ")
                    ], 1),
                    _vm._v(" "),
                    _c('md-button', {
                        staticClass: "md-dense md-accent",
                        on: {
                            "click": _vm.resetRows
                        }
                    }, [
                        _c('md-icon', [
                            _vm._v("clear")
                        ]),
                        _vm._v("\n          Reset\n        ")
                    ], 1),
                    _vm._v(" "),
                    _c('md-button', {
                        staticClass: "md-dense",
                        on: {
                            "click": _vm.uploadFile
                        }
                    }, [
                        _c('md-icon', [
                            _vm._v("file_upload")
                        ]),
                        _vm._v("\n          Upload Excel\n        ")
                    ], 1),
                    _vm._v(" "),
                    _c('input', {
                        ref: "fileInput",
                        staticClass: "file-input",
                        attrs: {
                            "type": "file",
                            "accept": ".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel"
                        },
                        on: {
                            "change": _vm.handleFileUpload
                        }
                    })
                ], 1),
                _vm._v(" "),
                _vm.importError ? _c('div', {
                    staticClass: "message error"
                }, [
                    _vm._v(_vm._s(_vm.importError))
                ]) : _vm._e(),
                _vm._v(" "),
                _vm.status === _vm.STATUS.error ? _c('div', {
                    staticClass: "message error"
                }, [
                    _vm._v("\n        Certains devices n\u2019ont pas pu \xeatre cr\xe9\xe9s. Corrige les lignes signal\xe9es puis r\xe9essaie.\n      ")
                ]) : _vm._e(),
                _vm._v(" "),
                _c('div', {
                    staticClass: "table-scroll"
                }, [
                    _c('div', {
                        staticClass: "device-row table-header"
                    }, [
                        _c('span', [
                            _vm._v("Name")
                        ]),
                        _vm._v(" "),
                        _c('span', [
                            _vm._v("IP / Address")
                        ]),
                        _vm._v(" "),
                        _c('span', [
                            _vm._v("Device ID")
                        ]),
                        _vm._v(" "),
                        _c('span', [
                            _vm._v("Description")
                        ]),
                        _vm._v(" "),
                        _c('span', {
                            attrs: {
                                "aria-hidden": "true"
                            }
                        })
                    ]),
                    _vm._v(" "),
                    _vm._l(_vm.devices, function(device, index) {
                        return _c('div', {
                            key: device.id,
                            staticClass: "device-row"
                        }, [
                            _c('md-field', {
                                class: {
                                    'md-invalid': _vm.showValidation && !_vm.isValidValue(device.name)
                                }
                            }, [
                                _c('label', [
                                    _vm._v("Name *")
                                ]),
                                _vm._v(" "),
                                _c('md-input', {
                                    attrs: {
                                        "disabled": device.created
                                    },
                                    model: {
                                        value: device.name,
                                        callback: function($$v) {
                                            _vm.$set(device, "name", $$v);
                                        },
                                        expression: "device.name"
                                    }
                                })
                            ], 1),
                            _vm._v(" "),
                            _c('md-field', {
                                class: {
                                    'md-invalid': _vm.showValidation && !_vm.isValidValue(device.ip)
                                }
                            }, [
                                _c('label', [
                                    _vm._v("IP / Address *")
                                ]),
                                _vm._v(" "),
                                _c('md-input', {
                                    attrs: {
                                        "disabled": device.created
                                    },
                                    model: {
                                        value: device.ip,
                                        callback: function($$v) {
                                            _vm.$set(device, "ip", $$v);
                                        },
                                        expression: "device.ip"
                                    }
                                })
                            ], 1),
                            _vm._v(" "),
                            _c('md-field', {
                                class: {
                                    'md-invalid': _vm.showValidation && !_vm.isValidValue(device.deviceId)
                                }
                            }, [
                                _c('label', [
                                    _vm._v("Device ID *")
                                ]),
                                _vm._v(" "),
                                _c('md-input', {
                                    attrs: {
                                        "disabled": device.created
                                    },
                                    model: {
                                        value: device.deviceId,
                                        callback: function($$v) {
                                            _vm.$set(device, "deviceId", $$v);
                                        },
                                        expression: "device.deviceId"
                                    }
                                })
                            ], 1),
                            _vm._v(" "),
                            _c('md-field', [
                                _c('label', [
                                    _vm._v("Description")
                                ]),
                                _vm._v(" "),
                                _c('md-input', {
                                    attrs: {
                                        "disabled": device.created
                                    },
                                    model: {
                                        value: device.description,
                                        callback: function($$v) {
                                            _vm.$set(device, "description", $$v);
                                        },
                                        expression: "device.description"
                                    }
                                })
                            ], 1),
                            _vm._v(" "),
                            _c('md-button', {
                                directives: [
                                    {
                                        name: "tooltip",
                                        rawName: "v-tooltip",
                                        value: 'Remove row',
                                        expression: "'Remove row'"
                                    }
                                ],
                                staticClass: "md-icon-button md-accent remove-row",
                                attrs: {
                                    "disabled": _vm.devices.length === 1 || device.created || _vm.status === _vm.STATUS.loading
                                },
                                on: {
                                    "click": function($event) {
                                        return _vm.removeRow(index);
                                    }
                                }
                            }, [
                                _c('md-icon', [
                                    _vm._v("delete_outline")
                                ])
                            ], 1),
                            _vm._v(" "),
                            device.error ? _c('div', {
                                staticClass: "row-error"
                            }, [
                                _vm._v(_vm._s(device.error))
                            ]) : _vm._e()
                        ], 1);
                    })
                ], 2)
            ] : _vm.status === _vm.STATUS.loading ? _c('div', {
                staticClass: "state"
            }, [
                _c('md-progress-spinner', {
                    attrs: {
                        "md-mode": "indeterminate"
                    }
                }),
                _vm._v(" "),
                _c('span', [
                    _vm._v("Creating devices\u2026")
                ])
            ], 1) : _vm.status === _vm.STATUS.success ? _c('div', {
                staticClass: "state"
            }, [
                _c('md-icon', {
                    staticClass: "md-size-5x success"
                }, [
                    _vm._v("check")
                ]),
                _vm._v(" "),
                _c('span', [
                    _vm._v(_vm._s(_vm.createdCount) + " device(s) created successfully.")
                ])
            ], 1) : _vm._e()
        ], 2),
        _vm._v(" "),
        _c('md-dialog-actions', [
            _c('md-button', {
                on: {
                    "click": function($event) {
                        return _vm.closeDialog(false);
                    }
                }
            }, [
                _vm._v("Close")
            ]),
            _vm._v(" "),
            _vm.status === _vm.STATUS.loaded || _vm.status === _vm.STATUS.error ? _c('md-button', {
                staticClass: "md-primary",
                attrs: {
                    "disabled": !_vm.isValidForm
                },
                on: {
                    "click": _vm.createDevices
                }
            }, [
                _vm._v("\n      " + _vm._s(_vm.status === _vm.STATUS.error ? "Retry failed" : "Create devices") + "\n    ")
            ]) : _vm._e(),
            _vm._v(" "),
            _vm.status === _vm.STATUS.success ? _c('md-button', {
                staticClass: "md-primary",
                on: {
                    "click": function($event) {
                        return _vm.closeDialog(true);
                    }
                }
            }, [
                _vm._v("Done")
            ]) : _vm._e()
        ], 1)
    ], 1);
};
var staticRenderFns = [];
exports.render = render;
exports.staticRenderFns = staticRenderFns;

},{}],"f6xbB":[function() {},{}],"4oYS7":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let NOOP = ()=>{};
exports.default = (script)=>{};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"dGOfE":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let script;
let initialize = ()=>{
    script = require("b5adb26153a6b21");
    if (script.__esModule) script = script.default;
    script.render = require("2f81a0ac9fd13ac9").render;
    script.staticRenderFns = require("2f81a0ac9fd13ac9").staticRenderFns;
    script._scopeId = "data-v-7d9ad1";
    script.__cssModules = require("a90872a7df301b06").default;
    require("410294cf753eceae").default(script);
    script.__scopeId = 'data-v-7d9ad1';
    script.__file = "generateTreeFromProfile.vue";
};
initialize();
exports.default = script;

},{"b5adb26153a6b21":"ahTUM","2f81a0ac9fd13ac9":"5ZSEx","a90872a7df301b06":"9cY2e","410294cf753eceae":"4a6aV","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"ahTUM":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _spinalEnvViewerGraphService = require("spinal-env-viewer-graph-service");
var _spinalModelBmsnetwork = require("spinal-model-bmsnetwork");
var _utilities = require("../../js/utilities");
var _utilitiesDefault = parcelHelpers.interopDefault(_utilities);
var _constants = require("../../js/constants");
var scriptExports = {
    name: "generateTreeFromProfileDialog",
    props: [
        "onFinised"
    ],
    data () {
        return {
            showDialog: true,
            devices: [],
            context: null,
            loadingProfiles: true,
            generatingAll: false
        };
    },
    computed: {
        canGenerateAll () {
            return !this.loadingProfiles && !this.devices.some((item)=>item.generating) && this.devices.some((item)=>item.profile);
        }
    },
    methods: {
        async opened ({ devices = [], context }) {
            try {
                this.devices = devices.map((device)=>({
                        device,
                        profile: null,
                        loadingProfile: true,
                        generating: false,
                        generated: false,
                        error: null
                    }));
                this.context = context;
                this.loadingProfiles = true;
                this.devices = devices.map((device)=>({
                        device,
                        profile: null,
                        loadingProfile: true,
                        generating: false,
                        generated: false,
                        error: null
                    }));
                await this.getDevicesProfile();
            } catch (error) {
                console.error(error);
            }
            this.loadingProfiles = false;
        },
        removed () {
            this.showDialog = false;
        },
        getDevicesProfile () {
            const promises = this.devices.map(async (item)=>{
                (0, _spinalEnvViewerGraphService.SpinalGraphService)._addNode(item.device); // Example of using SpinalGraphService
                return (0, _utilitiesDefault.default).getProfilLinkedToDevice(item.device);
            });
            return Promise.allSettled(promises).then((results)=>{
                for(let i = 0; i < results.length; i++){
                    const result = results[i];
                    const item = this.devices[i];
                    if (result.status === "fulfilled") item.profile = result.value;
                    else {
                        console.error(result.reason);
                        item.error = result.reason.message || String(result.reason);
                    }
                    item.loadingProfile = false;
                }
            });
        // await Promise.all(this.devices.map(async (item) => {
        //   try {
        //     item.profile = await utilities.getProfilLinkedToDevice(item.device);
        //   } catch (error) {
        //     console.error(error);
        //     item.error = error.message || String(error);
        //   } finally {
        //     item.loadingProfile = false;
        //   }
        // }));
        },
        async generateAll () {
            if (!this.canGenerateAll || this.generatingAll) return;
            this.generatingAll = true;
            try {
                for (const item of this.devices)if (item.profile) await this.generateTree(item);
            } finally{
                this.generatingAll = false;
            }
        },
        filterAndGetIntervalData (intervals) {
            const data = [];
            for (const { children = [], monitoring = {} } of intervals){
                const isMonitoring = monitoring.Monitoring === true || monitoring.Monitoring === 1 || String(monitoring.Monitoring).toLowerCase() === "true";
                if (isMonitoring) data.push(...children);
            }
            return data;
        },
        getNewEndpointGroup (type) {
            const typeName = (0, _constants.ObjectTypesCodeToName)[type] || "unknown";
            const typeNameFormatted = typeName.toLowerCase().replace(/^object_/, "");
            return {
                name: typeNameFormatted,
                type: typeNameFormatted,
                id: type,
                children: [],
                path: ""
            };
        },
        formatEndpoint (endpoint) {
            return {
                name: endpoint.name || "unnamed endpoint",
                id: endpoint.instance,
                typeId: endpoint.type,
                path: "",
                currentValue: "null",
                description: "",
                unit: "",
                max_present_value: "",
                min_present_value: ""
            };
        },
        _classifyEndpointsByType (endpoints) {
            const groups = {};
            for (const endpoint of endpoints){
                const type = endpoint.type;
                if (!groups[type]) groups[type] = this.getNewEndpointGroup(type);
                groups[type].children.push(this.formatEndpoint(endpoint));
            }
            return groups;
        },
        async generateTree (item) {
            if (!item.profile || !this.context || item.generating) return;
            item.generating = true;
            item.error = null;
            item.generated = false;
            try {
                (0, _spinalEnvViewerGraphService.SpinalGraphService)._addNode(item.profile);
                const intervals = await (0, _utilitiesDefault.default).getProfilIntervals(item.profile.getId().get());
                const profileEndpoints = this.filterAndGetIntervalData(intervals);
                for (const endpoint of profileEndpoints){
                    if (!endpoint.name || !Number.isFinite(endpoint.instance) || !Number.isFinite(endpoint.type)) throw new Error(`Invalid profile endpoint: ${endpoint.name || "unnamed endpoint"}`);
                }
                const endpointGroups = Object.values(this._classifyEndpointsByType(profileEndpoints));
                const deviceId = item.device.getId().get();
                const contextId = this.context.getId().get();
                const existingGroups = await item.device.getChildren([
                    (0, _spinalModelBmsnetwork.SpinalBmsEndpointGroup).relationName
                ]);
                await this.createGroupTreeStructure(existingGroups, endpointGroups, deviceId, contextId);
                item.generated = true;
            } catch (error) {
                console.error(error);
                item.error = error.message || String(error);
            } finally{
                item.generating = false;
            }
        },
        closeDialog (closeResult) {
            if (typeof this.onFinised === "function") this.onFinised({
                closeResult
            });
        },
        async createBmsEndpointGroupNode (groupInfo, deviceId, contextId) {
            const groupModel = new (0, _spinalModelBmsnetwork.SpinalBmsEndpointGroup)(groupInfo.name, (0, _spinalModelBmsnetwork.SpinalBmsEndpointGroup).nodeTypeName, groupInfo.path, groupInfo.id);
            let endpointGroupId = (0, _spinalEnvViewerGraphService.SpinalGraphService).createNode({
                name: groupInfo.name,
                type: (0, _spinalModelBmsnetwork.SpinalBmsEndpointGroup).nodeTypeName
            }, groupModel);
            const realNode = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(endpointGroupId);
            this._copyElementModelInInfo(realNode, groupModel);
            await (0, _spinalEnvViewerGraphService.SpinalGraphService).addChildInContext(deviceId, endpointGroupId, contextId, (0, _spinalModelBmsnetwork.SpinalBmsEndpointGroup).relationName, (0, _spinalEnvViewerGraphService.SPINAL_RELATION_PTR_LST_TYPE));
            return realNode;
        },
        async createBmsEndpointNode (endpointInfo, endpointGroupId, contextId) {
            const endpointModel = new (0, _spinalModelBmsnetwork.SpinalBmsEndpoint)(endpointInfo.name, endpointInfo.path, endpointInfo.currentValue, endpointInfo.unit, "", (0, _spinalModelBmsnetwork.SpinalBmsEndpoint).nodeTypeName, endpointInfo.id);
            endpointModel.add_attr({
                typeId: endpointInfo.typeId
            });
            const endpointNodeId = (0, _spinalEnvViewerGraphService.SpinalGraphService).createNode({
                name: endpointInfo.name,
                type: (0, _spinalModelBmsnetwork.SpinalBmsEndpoint).nodeTypeName
            }, endpointModel);
            await (0, _spinalEnvViewerGraphService.SpinalGraphService).addChildInContext(endpointGroupId, endpointNodeId, contextId, (0, _spinalModelBmsnetwork.SpinalBmsEndpoint).relationName, (0, _spinalEnvViewerGraphService.SPINAL_RELATION_PTR_LST_TYPE));
            const realNode = (0, _spinalEnvViewerGraphService.SpinalGraphService).getRealNode(endpointNodeId);
            this._copyElementModelInInfo(realNode, endpointModel);
            return realNode;
        },
        _copyElementModelInInfo (realNode, element) {
            for (const key of element._attribute_names){
                const tempValue = element[key];
                const tempKey = key == 'id' ? 'idNetwork' : key;
                realNode.info.mod_attr(tempKey, tempValue);
            }
        },
        async createGroupTreeStructure (existingGroups, endpointGroups, deviceId, contextId) {
            const existingGroupIdToNode = existingGroups.reduce((acc, group)=>{
                if (group.info.idNetwork) acc[group.info.idNetwork.get()] = group;
                return acc;
            }, {});
            const promises = [];
            for (const groupInfo of endpointGroups)promises.push(this._createEndpointGroupNode(groupInfo, deviceId, contextId, existingGroupIdToNode));
            return Promise.all(promises);
        },
        async _createEndpointGroupNode (groupInfo, deviceId, contextId, existingGroupIdToNode) {
            let existingGroup = existingGroupIdToNode[groupInfo.id] || existingGroupIdToNode[groupInfo.id.toString()];
            if (!existingGroup) {
                existingGroup = await this.createBmsEndpointGroupNode(groupInfo, deviceId, contextId);
                existingGroupIdToNode[groupInfo.id] = existingGroup;
            } else for(const key in groupInfo){
                if (key === 'children' || key === 'id' || !existingGroup.info[key]) continue;
                const value = groupInfo[key];
                existingGroup.info[key].set(value);
            }
            const existingEndpoints = await existingGroup.getChildren([
                (0, _spinalModelBmsnetwork.SpinalBmsEndpoint).relationName
            ]);
            const existingEndpointsObj = existingEndpoints.reduce((acc, endpoint)=>{
                acc[`${endpoint.info.typeId.get()}_${endpoint.info.idNetwork.get()}`] = endpoint;
                return acc;
            }, {});
            return this.generateEndpointsInGroup(existingGroup.getId().get(), contextId, groupInfo.children, existingEndpointsObj);
        },
        generateEndpointsInGroup (groupId, contextId, endpoints, existingEndpointsObj) {
            const promises = [];
            for (const endpointInfo of endpoints){
                const endpointKey = `${endpointInfo.typeId}_${endpointInfo.id}`;
                if (existingEndpointsObj[endpointKey]) continue;
                promises.push(this.createBmsEndpointNode(endpointInfo, groupId, contextId).then((endpointNode)=>{
                    existingEndpointsObj[endpointKey] = endpointNode;
                }));
            }
            return Promise.all(promises);
        }
    }
};
var options = typeof scriptExports === 'function' ? scriptExports.options : scriptExports;
exports.default = options; // parcel transformer vue2 compiler hack

},{"spinal-env-viewer-graph-service":"9n7zp","spinal-model-bmsnetwork":"gzkbg","../../js/utilities":"3JXbK","../../js/constants":"b57yW","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"5ZSEx":[function(require,module,exports,__globalThis) {
var render = function() {
    var _vm = this;
    var _h = _vm.$createElement;
    var _c = _vm._self._c || _h;
    return _c('md-dialog', {
        attrs: {
            "md-active": _vm.showDialog
        },
        on: {
            "update:mdActive": function($event) {
                _vm.showDialog = $event;
            },
            "update:md-active": function($event) {
                _vm.showDialog = $event;
            },
            "md-closed": function($event) {
                return _vm.closeDialog(false);
            }
        }
    }, [
        _c('md-dialog-title', [
            _vm._v("Generate tree from profile")
        ]),
        _vm._v(" "),
        _c('md-dialog-content', {
            attrs: {
                "width": "500"
            }
        }, [
            _vm.loadingProfiles ? _c('div', {
                staticClass: "state"
            }, [
                _c('md-progress-spinner', {
                    attrs: {
                        "md-mode": "indeterminate"
                    }
                })
            ], 1) : _vm.devices.length === 0 ? _c('div', {
                staticClass: "state"
            }, [
                _vm._v("\n      No devices found.\n    ")
            ]) : _c('div', {
                staticClass: "devices-list"
            }, [
                _c('div', {
                    staticClass: "header"
                }, [
                    _c('md-button', {
                        staticClass: "md-primary",
                        attrs: {
                            "disabled": !_vm.canGenerateAll || _vm.generatingAll
                        },
                        on: {
                            "click": _vm.generateAll
                        }
                    }, [
                        _vm.generatingAll ? _c('md-progress-spinner', {
                            attrs: {
                                "md-mode": "indeterminate",
                                "md-diameter": 20
                            }
                        }) : _c('span', [
                            _vm._v("Generate all")
                        ])
                    ], 1)
                ], 1),
                _vm._v(" "),
                _vm._l(_vm.devices, function(item) {
                    return _c('div', {
                        key: item.device.getId().get(),
                        staticClass: "device-row"
                    }, [
                        _c('div', {
                            staticClass: "device-info"
                        }, [
                            _c('strong', [
                                _vm._v(_vm._s(item.device.getName().get()))
                            ]),
                            _vm._v(" "),
                            item.loadingProfile ? _c('span', [
                                _vm._v("Loading profile...")
                            ]) : item.profile ? _c('span', {
                                staticClass: "success"
                            }, [
                                _vm._v("Profile linked")
                            ]) : _c('span', {
                                staticClass: "error"
                            }, [
                                _vm._v("No profile linked")
                            ]),
                            _vm._v(" "),
                            item.generated ? _c('span', {
                                staticClass: "success"
                            }, [
                                _vm._v("Tree generated")
                            ]) : _vm._e(),
                            _vm._v(" "),
                            item.error ? _c('span', {
                                staticClass: "error"
                            }, [
                                _vm._v(_vm._s(item.error))
                            ]) : _vm._e()
                        ]),
                        _vm._v(" "),
                        _c('md-button', {
                            staticClass: "md-primary",
                            attrs: {
                                "disabled": !item.profile || item.loadingProfile || item.generating || _vm.generatingAll
                            },
                            on: {
                                "click": function($event) {
                                    return _vm.generateTree(item);
                                }
                            }
                        }, [
                            item.generating ? _c('md-progress-spinner', {
                                attrs: {
                                    "md-mode": "indeterminate",
                                    "md-diameter": 20
                                }
                            }) : _c('span', [
                                _vm._v(_vm._s(item.generated ? "Regenerate" : "Generate tree"))
                            ])
                        ], 1)
                    ], 1);
                })
            ], 2)
        ]),
        _vm._v(" "),
        _c('md-dialog-actions', [
            _c('md-button', {
                staticClass: "md-primary",
                on: {
                    "click": function($event) {
                        return _vm.closeDialog(false);
                    }
                }
            }, [
                _vm._v("Close")
            ])
        ], 1)
    ], 1);
};
var staticRenderFns = [];
exports.render = render;
exports.staticRenderFns = staticRenderFns;

},{}],"9cY2e":[function() {},{}],"4a6aV":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
let NOOP = ()=>{};
exports.default = (script)=>{};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"9Nkbe":[function(require,module,exports,__globalThis) {
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
const bimService_1 = require("edfb101c687f070e");
exports.bimObjectManagerService = bimService_1.default;

},{"edfb101c687f070e":"cXqcc"}],"cXqcc":[function(require,module,exports,__globalThis) {
"use strict";
var __awaiter = this && this.__awaiter || function(thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function(resolve, reject) {
        function fulfilled(value) {
            try {
                step(generator.next(value));
            } catch (e) {
                reject(e);
            }
        }
        function rejected(value) {
            try {
                step(generator["throw"](value));
            } catch (e) {
                reject(e);
            }
        }
        function step(result) {
            result.done ? resolve(result.value) : new P(function(resolve) {
                resolve(result.value);
            }).then(fulfilled, rejected);
        }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", {
    value: true
});
class BimObjectManagerService {
    constructor(){}
    getAllBimObjectsProperties(model) {
        return this.getBimObjectProperties([
            {
                model: model,
                selection: this.getLeafDbIds(model).selection
            }
        ]);
    }
    getBimObjectProperties(argBimObjects) {
        // let properties = [];
        let bimOjects = Array.isArray(argBimObjects) ? argBimObjects : [
            argBimObjects
        ];
        let promises = bimOjects.map((el)=>{
            return this._getProperties(el.model, el.selection);
        });
        return Promise.all(promises).then((res)=>{
            return res;
        });
    }
    getLeafDbIds(model, rootId) {
        const tree = model.getInstanceTree();
        const dbIds = [];
        if (typeof rootId === "undefined") rootId = [
            tree.nodeAccess.rootId
        ];
        else rootId = Array.isArray(rootId) ? rootId : [
            rootId
        ];
        rootId.forEach((el)=>{
            const queue = [
                el
            ];
            let hasChildren;
            while(queue.length){
                let id = queue.pop();
                hasChildren = false;
                tree.enumNodeChildren(id, (childId)=>{
                    hasChildren = true;
                    queue.push(childId);
                });
                if (!hasChildren) dbIds.push(id);
            }
        });
        return {
            model: model,
            selection: dbIds
        };
    }
    getBimObjectsByPropertiesName(model, properties) {
        return this.getAllBimObjectsProperties(model).then((res)=>{
            let result = [];
            for(let i = 0; i < res.length; i++){
                const element = res[i];
                for(let j = 0; j < element.properties.length; j++){
                    const property = element.properties[j];
                    if (typeof this._getLabel(property, properties) !== "undefined") result.push(property);
                // }
                }
                return result;
            }
        });
    }
    getBimObjectsValidated(referential, regEx) {
        return this.getBimObjectProperties(referential).then((res)=>{
            return res.map((element)=>{
                return {
                    model: element.model,
                    properties: element.properties.filter((el)=>{
                        return this._isValid(el, regEx);
                    })
                };
            });
        });
    }
    getBimObjectsByName(model, bimObjectName, labelName) {
        return new Promise((resolve)=>{
            model.search(bimObjectName.trim(), (res)=>__awaiter(this, void 0, void 0, function*() {
                    let properties = yield this.getBimObjectProperties([
                        {
                            model: model,
                            selection: res
                        }
                    ]);
                    resolve(properties);
                }), ()=>{
                resolve([]);
            }, labelName);
        });
    }
    ////////////////////////////////////////////////////////////////////////
    //                             PRIVATES                               //
    ////////////////////////////////////////////////////////////////////////
    _getProperties(model, selection) {
        return __awaiter(this, void 0, void 0, function*() {
            let properties = selection.map((el)=>{
                return new Promise((resolve)=>{
                    model.getProperties(el, (res)=>{
                        // properties.push(res);
                        resolve(res);
                    }, (err)=>{
                        resolve(undefined);
                    });
                });
            });
            return {
                model: model,
                properties: yield Promise.all(properties)
            };
        });
    }
    _getAllDbIds(model) {
        var instanceTree = model.getData().instanceTree;
        var allDbIdsStr = Object.keys(instanceTree.nodeAccess.dbIdToIndex);
        return allDbIdsStr.map(function(id) {
            return parseInt(id);
        });
    }
    _getLabel(bim, properties) {
        for(let i = 0; i < properties.length; i++){
            const propertieValue = properties[i].value;
            const propertyName = properties[i].name;
            const found = bim.properties.find((el)=>{
                return typeof propertieValue === "undefined" || propertieValue.length === 0 ? el.displayName.toLowerCase() === propertyName.trim().toLocaleLowerCase() : el.displayName.toLowerCase() === propertyName.trim().toLocaleLowerCase() && propertieValue == el.displayValue;
            });
            if (typeof found === "undefined") return undefined;
        }
        return true;
    }
    _isValid(el, regEx) {
        for(let i = 0; i < regEx.length; i++){
            let nameRegex = regEx[i].nameRegex;
            let valueRegex = regEx[i].valueRegex;
            let found = el.properties.find((res)=>{
                if (typeof valueRegex === "undefined") return nameRegex.test(res.displayName);
                return nameRegex.test(res.displayName) && valueRegex.test(res.displayValue);
            });
            if (typeof found === "undefined") return false;
        }
        return true;
    }
}
exports.default = new BimObjectManagerService();

},{}],"3vmkr":[function(require,module,exports,__globalThis) {
// Copyright Joyent, Inc. and other Node contributors.
//
// Permission is hereby granted, free of charge, to any person obtaining a
// copy of this software and associated documentation files (the
// "Software"), to deal in the Software without restriction, including
// without limitation the rights to use, copy, modify, merge, publish,
// distribute, sublicense, and/or sell copies of the Software, and to permit
// persons to whom the Software is furnished to do so, subject to the
// following conditions:
//
// The above copyright notice and this permission notice shall be included
// in all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
// OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
// MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN
// NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
// DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
// OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE
// USE OR OTHER DEALINGS IN THE SOFTWARE.
'use strict';
/*<replacement>*/ var Buffer = require("2a29807c689a070a").Buffer;
/*</replacement>*/ var isEncoding = Buffer.isEncoding || function(encoding) {
    encoding = '' + encoding;
    switch(encoding && encoding.toLowerCase()){
        case 'hex':
        case 'utf8':
        case 'utf-8':
        case 'ascii':
        case 'binary':
        case 'base64':
        case 'ucs2':
        case 'ucs-2':
        case 'utf16le':
        case 'utf-16le':
        case 'raw':
            return true;
        default:
            return false;
    }
};
function _normalizeEncoding(enc) {
    if (!enc) return 'utf8';
    var retried;
    while(true)switch(enc){
        case 'utf8':
        case 'utf-8':
            return 'utf8';
        case 'ucs2':
        case 'ucs-2':
        case 'utf16le':
        case 'utf-16le':
            return 'utf16le';
        case 'latin1':
        case 'binary':
            return 'latin1';
        case 'base64':
        case 'ascii':
        case 'hex':
            return enc;
        default:
            if (retried) return; // undefined
            enc = ('' + enc).toLowerCase();
            retried = true;
    }
}
// Do not cache `Buffer.isEncoding` when checking encoding names as some
// modules monkey-patch it to support additional encodings
function normalizeEncoding(enc) {
    var nenc = _normalizeEncoding(enc);
    if (typeof nenc !== 'string' && (Buffer.isEncoding === isEncoding || !isEncoding(enc))) throw new Error('Unknown encoding: ' + enc);
    return nenc || enc;
}
// StringDecoder provides an interface for efficiently splitting a series of
// buffers into a series of JS strings without breaking apart multi-byte
// characters.
exports.StringDecoder = StringDecoder;
function StringDecoder(encoding) {
    this.encoding = normalizeEncoding(encoding);
    var nb;
    switch(this.encoding){
        case 'utf16le':
            this.text = utf16Text;
            this.end = utf16End;
            nb = 4;
            break;
        case 'utf8':
            this.fillLast = utf8FillLast;
            nb = 4;
            break;
        case 'base64':
            this.text = base64Text;
            this.end = base64End;
            nb = 3;
            break;
        default:
            this.write = simpleWrite;
            this.end = simpleEnd;
            return;
    }
    this.lastNeed = 0;
    this.lastTotal = 0;
    this.lastChar = Buffer.allocUnsafe(nb);
}
StringDecoder.prototype.write = function(buf) {
    if (buf.length === 0) return '';
    var r;
    var i;
    if (this.lastNeed) {
        r = this.fillLast(buf);
        if (r === undefined) return '';
        i = this.lastNeed;
        this.lastNeed = 0;
    } else i = 0;
    if (i < buf.length) return r ? r + this.text(buf, i) : this.text(buf, i);
    return r || '';
};
StringDecoder.prototype.end = utf8End;
// Returns only complete characters in a Buffer
StringDecoder.prototype.text = utf8Text;
// Attempts to complete a partial non-UTF-8 character using bytes from a Buffer
StringDecoder.prototype.fillLast = function(buf) {
    if (this.lastNeed <= buf.length) {
        buf.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, this.lastNeed);
        return this.lastChar.toString(this.encoding, 0, this.lastTotal);
    }
    buf.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, buf.length);
    this.lastNeed -= buf.length;
};
// Checks the type of a UTF-8 byte, whether it's ASCII, a leading byte, or a
// continuation byte. If an invalid byte is detected, -2 is returned.
function utf8CheckByte(byte) {
    if (byte <= 0x7F) return 0;
    else if (byte >> 5 === 0x06) return 2;
    else if (byte >> 4 === 0x0E) return 3;
    else if (byte >> 3 === 0x1E) return 4;
    return byte >> 6 === 0x02 ? -1 : -2;
}
// Checks at most 3 bytes at the end of a Buffer in order to detect an
// incomplete multi-byte UTF-8 character. The total number of bytes (2, 3, or 4)
// needed to complete the UTF-8 character (if applicable) are returned.
function utf8CheckIncomplete(self, buf, i) {
    var j = buf.length - 1;
    if (j < i) return 0;
    var nb = utf8CheckByte(buf[j]);
    if (nb >= 0) {
        if (nb > 0) self.lastNeed = nb - 1;
        return nb;
    }
    if (--j < i || nb === -2) return 0;
    nb = utf8CheckByte(buf[j]);
    if (nb >= 0) {
        if (nb > 0) self.lastNeed = nb - 2;
        return nb;
    }
    if (--j < i || nb === -2) return 0;
    nb = utf8CheckByte(buf[j]);
    if (nb >= 0) {
        if (nb > 0) {
            if (nb === 2) nb = 0;
            else self.lastNeed = nb - 3;
        }
        return nb;
    }
    return 0;
}
// Validates as many continuation bytes for a multi-byte UTF-8 character as
// needed or are available. If we see a non-continuation byte where we expect
// one, we "replace" the validated continuation bytes we've seen so far with
// a single UTF-8 replacement character ('\ufffd'), to match v8's UTF-8 decoding
// behavior. The continuation byte check is included three times in the case
// where all of the continuation bytes for a character exist in the same buffer.
// It is also done this way as a slight performance increase instead of using a
// loop.
function utf8CheckExtraBytes(self, buf, p) {
    if ((buf[0] & 0xC0) !== 0x80) {
        self.lastNeed = 0;
        return '\ufffd';
    }
    if (self.lastNeed > 1 && buf.length > 1) {
        if ((buf[1] & 0xC0) !== 0x80) {
            self.lastNeed = 1;
            return '\ufffd';
        }
        if (self.lastNeed > 2 && buf.length > 2) {
            if ((buf[2] & 0xC0) !== 0x80) {
                self.lastNeed = 2;
                return '\ufffd';
            }
        }
    }
}
// Attempts to complete a multi-byte UTF-8 character using bytes from a Buffer.
function utf8FillLast(buf) {
    var p = this.lastTotal - this.lastNeed;
    var r = utf8CheckExtraBytes(this, buf, p);
    if (r !== undefined) return r;
    if (this.lastNeed <= buf.length) {
        buf.copy(this.lastChar, p, 0, this.lastNeed);
        return this.lastChar.toString(this.encoding, 0, this.lastTotal);
    }
    buf.copy(this.lastChar, p, 0, buf.length);
    this.lastNeed -= buf.length;
}
// Returns all complete UTF-8 characters in a Buffer. If the Buffer ended on a
// partial character, the character's bytes are buffered until the required
// number of bytes are available.
function utf8Text(buf, i) {
    var total = utf8CheckIncomplete(this, buf, i);
    if (!this.lastNeed) return buf.toString('utf8', i);
    this.lastTotal = total;
    var end = buf.length - (total - this.lastNeed);
    buf.copy(this.lastChar, 0, end);
    return buf.toString('utf8', i, end);
}
// For UTF-8, a replacement character is added when ending on a partial
// character.
function utf8End(buf) {
    var r = buf && buf.length ? this.write(buf) : '';
    if (this.lastNeed) return r + '\ufffd';
    return r;
}
// UTF-16LE typically needs two bytes per character, but even if we have an even
// number of bytes available, we need to check if we end on a leading/high
// surrogate. In that case, we need to wait for the next two bytes in order to
// decode the last character properly.
function utf16Text(buf, i) {
    if ((buf.length - i) % 2 === 0) {
        var r = buf.toString('utf16le', i);
        if (r) {
            var c = r.charCodeAt(r.length - 1);
            if (c >= 0xD800 && c <= 0xDBFF) {
                this.lastNeed = 2;
                this.lastTotal = 4;
                this.lastChar[0] = buf[buf.length - 2];
                this.lastChar[1] = buf[buf.length - 1];
                return r.slice(0, -1);
            }
        }
        return r;
    }
    this.lastNeed = 1;
    this.lastTotal = 2;
    this.lastChar[0] = buf[buf.length - 1];
    return buf.toString('utf16le', i, buf.length - 1);
}
// For UTF-16LE we do not explicitly append special replacement characters if we
// end on a partial character, we simply let v8 handle that.
function utf16End(buf) {
    var r = buf && buf.length ? this.write(buf) : '';
    if (this.lastNeed) {
        var end = this.lastTotal - this.lastNeed;
        return r + this.lastChar.toString('utf16le', 0, end);
    }
    return r;
}
function base64Text(buf, i) {
    var n = (buf.length - i) % 3;
    if (n === 0) return buf.toString('base64', i);
    this.lastNeed = 3 - n;
    this.lastTotal = 3;
    if (n === 1) this.lastChar[0] = buf[buf.length - 1];
    else {
        this.lastChar[0] = buf[buf.length - 2];
        this.lastChar[1] = buf[buf.length - 1];
    }
    return buf.toString('base64', i, buf.length - n);
}
function base64End(buf) {
    var r = buf && buf.length ? this.write(buf) : '';
    if (this.lastNeed) return r + this.lastChar.toString('base64', 0, 3 - this.lastNeed);
    return r;
}
// Pass bytes on through for single-byte encodings (e.g. ascii, latin1, hex)
function simpleWrite(buf) {
    return buf.toString(this.encoding);
}
function simpleEnd(buf) {
    return buf && buf.length ? this.write(buf) : '';
}

},{"2a29807c689a070a":"eW7r9"}],"eW7r9":[function(require,module,exports,__globalThis) {
/*! safe-buffer. MIT License. Feross Aboukhadijeh <https://feross.org/opensource> */ /* eslint-disable node/no-deprecated-api */ var buffer = require("7e0d6ecd698c3ca6");
var Buffer = buffer.Buffer;
// alternative to using Object.keys for old browsers
function copyProps(src, dst) {
    for(var key in src)dst[key] = src[key];
}
if (Buffer.from && Buffer.alloc && Buffer.allocUnsafe && Buffer.allocUnsafeSlow) module.exports = buffer;
else {
    // Copy properties from require('buffer')
    copyProps(buffer, exports);
    exports.Buffer = SafeBuffer;
}
function SafeBuffer(arg, encodingOrOffset, length) {
    return Buffer(arg, encodingOrOffset, length);
}
SafeBuffer.prototype = Object.create(Buffer.prototype);
// Copy static methods from Buffer
copyProps(Buffer, SafeBuffer);
SafeBuffer.from = function(arg, encodingOrOffset, length) {
    if (typeof arg === 'number') throw new TypeError('Argument must not be a number');
    return Buffer(arg, encodingOrOffset, length);
};
SafeBuffer.alloc = function(size, fill, encoding) {
    if (typeof size !== 'number') throw new TypeError('Argument must be a number');
    var buf = Buffer(size);
    if (fill !== undefined) {
        if (typeof encoding === 'string') buf.fill(fill, encoding);
        else buf.fill(fill);
    } else buf.fill(0);
    return buf;
};
SafeBuffer.allocUnsafe = function(size) {
    if (typeof size !== 'number') throw new TypeError('Argument must be a number');
    return Buffer(size);
};
SafeBuffer.allocUnsafeSlow = function(size) {
    if (typeof size !== 'number') throw new TypeError('Argument must be a number');
    return buffer.SlowBuffer(size);
};

},{"7e0d6ecd698c3ca6":"fCgem"}]},[], null, "parcelRequire94c2")

//# sourceMappingURL=spinal-env-viewer-plugin-bacnet-manager.981a40e8.js.map
