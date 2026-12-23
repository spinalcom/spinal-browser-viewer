/*
 * Copyright 2020 SpinalCom - www.spinalcom.com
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
 */

import axios from 'axios';
import { decriAes, decriB64 } from '../utils/crypt';
import {
  SpinalGraphService,
  SpinalGraph,
} from 'spinal-env-viewer-graph-service';
import {
  ICreateSessionResponse,
  File,
  Ptr,
  Pbr,
  Model,
  FileSystem,
  spinalCore,
} from 'spinal-core-connectorjs';
import { getParameterByName } from '../utils/getParameterByName';
export const USE_REMOTE_CONNECT = getParameterByName('path') ? false : true;
import { loadPlugins } from '../loadPlugins';

const REMOTE_MODE_MESSAGE =
  'This viewer link has no model path. Open the viewer from a link that ends with ?path=…';

// shown on the page: the viewer opened without ?path= cannot load a model
function remoteModeUnavailable(detail: string): Error {
  if (typeof document !== 'undefined' && document.body) {
    const banner = document.createElement('div');
    banner.setAttribute('role', 'alert');
    banner.textContent = REMOTE_MODE_MESSAGE;
    banner.style.cssText =
      'position:fixed;top:0;left:0;right:0;z-index:100000;padding:12px 16px;background:#b00020;color:#fff;font:14px sans-serif;text-align:center';
    document.body.appendChild(banner);
  }
  return new Error(`${REMOTE_MODE_MESSAGE} (${detail})`);
}

// // for debug / dev
// function loadPlugins() {
//   return import('../loadPlugins');
// }
export default class SpinalSystem {
  loadPromise: Map<string, Promise<spinal.Model>>;
  loadedPtr: Map<number, Promise<spinal.Model>>;
  connectPromise: Promise<void>;
  user: { username: string; password: string };
  conn: FileSystem;
  session: ICreateSessionResponse;
  serverHost = window.location.origin;
  get #k() {
    return [10, 95, 124, 68, 55, 24, 90, 57, 34, 65, 81, 22, 75, 7, 110, 1];
  }

  constructor() {
    this.loadPromise = new Map();
    this.loadedPtr = new Map();
  }
  decriJson(encryptedHex) {
    try {
      const str = decriAes(this.#k, encryptedHex);
      return JSON.parse(str);
    } catch (e) {
      const str = decriB64(encryptedHex);
      try {
        return JSON.parse(str);
      } catch (e) {
        return '';
      }
    }
  }

  getauth() {
    if (this.user != null) return this.user;
    const encryptedHex = window.localStorage.getItem('spinalhome_cfg');
    this.user = this.decriJson(encryptedHex);
    return this.user;
  }
  getUser() {
    return this.getauth();
  }
  private async _connect_remote_connect() {
    await loadPlugins();
    const token = localStorage.getItem('tokenKey')!;
    try {
      this.session = await spinalCore.createSession(
        this.serverHost,
        `Bearer ${token}`
      );
    } catch (e) {
      // the SpinalWall API no longer gives hub sessions (createSession removed)
      throw remoteModeUnavailable(`createSession: ${e?.message || e}`);
    }
    if (!Number.isFinite(this.session?.sessionNumber)) {
      // hubs since Oct 2024: the old route answered sessionNumber null
      throw remoteModeUnavailable('createSession: no session number');
    }
    this.conn = spinalCore.connectWithSessionId(
      this.serverHost,
      this.session.sessionNumber,
      token
    );
  }
  private async _connect() {
    await loadPlugins();
    const user = this.getauth();
    if (this.user.username) {
      const response = await axios.get(`${this.serverHost}/get_user_id`, {
        params: {
          u: user.username,
          p: user.password,
        },
      });
      let id = parseInt(response.data);
      if (id > 0) {
        const host = this.serverHost.replace(/https?:\/\//, '');
        this.conn = spinalCore.connect(
          `http://${id}:${user.password}@${host}/`
        );
        return;
      }
    }
    throw new Error('Authentication Connection Error');
  }

  connect() {
    if (this.connectPromise != null) {
      return this.connectPromise;
    }
    FileSystem.CONNECTOR_TYPE = 'Browser';
    if (USE_REMOTE_CONNECT === true) {
      this.connectPromise = this._connect_remote_connect();
    } else {
      this.connectPromise = this._connect();
    }
    return this.connectPromise;
  }
  init() {
    return this.connect();
  }

  getModelPath(): string {
    const cryptedPath = getParameterByName('path');
    if (!cryptedPath) throw new Error('No "path" attribute found in the url');
    try {
      const decripted = decriAes(this.#k, cryptedPath);
      if (decripted[0] !== '/') throw 'not a path';
      return decripted;
    } catch (e) {
      const decripted = decriB64(cryptedPath);
      return decripted;
    }
  }
  getPath() {
    return this.getModelPath();
  }

  async getModel(): Promise<SpinalGraph> {
    if (USE_REMOTE_CONNECT === true) {
      const m = await (<Promise<SpinalGraph>>this.loadRemote());
      await SpinalGraphService.setGraph(m);
      return m;
    } else {
      // try {
      const path = this.getModelPath();
      const m = await (<Promise<SpinalGraph>>this.load(path));
      await SpinalGraphService.setGraph(m);
      return m;
      // } catch (e) {
      // const m = await (<Promise<SpinalGraph>>(
      //   this.load('/__users__/admin/Digital twin')
      // ));
      // await SpinalGraphService.setGraph(m);
      // return m;
      // }
    }
  }
  private async loadRemote(): Promise<SpinalGraph> {
    await this.connect();
    const server_id = this.session.graphServerId;
    const m = <Promise<SpinalGraph>>this.loadedPtr.get(server_id);
    if (m) return m;
    const graph = <Promise<SpinalGraph>>this.conn.load_ptr(server_id);
    this.loadedPtr.set(server_id, graph);
    return graph;
  }

  async load(path: string): Promise<Model> {
    await this.connect();
    const m = this.loadPromise.get(path);
    if (m) return m;
    try {
      const prom = spinalCore.load(this.conn, path);
      this.loadPromise.set(path, prom);
      return await prom;
    } catch (error) {
      throw new Error(`load Error path: '${path}'`);
    }
  }

  async loadPtr(ptr: Ptr | Pbr | File): Promise<Model> {
    if (ptr instanceof File) return this.loadPtr(ptr._ptr);
    await this.connect();
    const server_id: number = ptr.data.value;
    const m = this.loadedPtr.get(server_id);
    if (m) return m;
    try {
      const prom = this.conn.load_ptr(server_id);
      this.loadedPtr.set(server_id, prom);
      return await prom;
    } catch (error) {
      throw new Error(`LoadedPtr Error server_id: '${server_id}'`);
    }
  }

  waitModelRdy<M extends Model>(model: M): Promise<M> {
    if (model._server_id && !FileSystem._tmp_objects[model._server_id]) {
      return Promise.resolve(model);
    } else {
      return new Promise((resolve) => {
        const inter = setInterval(() => {
          if (model._server_id && !FileSystem._tmp_objects[model._server_id]) {
            clearInterval(inter);
            return resolve(model);
          }
        }, 100);
      });
    }
  }
  waitNodeReady() {
    return this.waitModelRdy;
  }
}
