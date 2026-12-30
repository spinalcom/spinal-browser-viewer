/*
 * Copyright 2026 SpinalCom - www.spinalcom.com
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

/**
 * Asks the hub for the id of a user. The password goes in the body of a POST, never in the address
 * (addresses end up in the logs). A web server in front of an old hub may not know this route
 * (404 or 405): only then the old one is used.
 */
export async function askUserId(serverHost: string, username: string, password: string) {
  try {
    return await axios.post(`${serverHost}/api/user_id`, { username, password });
  } catch (error) {
    const status = (error as any)?.response?.status;
    if (status !== 404 && status !== 405) throw error;
    return axios.get(`${serverHost}/get_user_id`, { params: { u: username, p: password } });
  }
}
