/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

const util = require('../lib/util');
const CustsItemQasSrvc = require('../services/CustsItemQasSrvc');
const token = require('../tokens');
const CustsItemQasCtrlVldn = require('../controllers/CustsItemQasCtrlVldn');

// ---------------------- BEGIN: Customer Item Qas APIs ---------------------- //

const apiServerStatus = (req, res) => {
  const resObj = {httpStatus: 200, status: '200', resData: {message: 'Kaia Mart - Vendor Customers API server is running'}};
  util.sendApiResponse(res, resObj);
}

// BEGIN: Custs Item Qas List
const getCustsItemQasList = (req, res, next) => {
  const lv = CustsItemQasCtrlVldn.listVldn(req);
  if (lv.flag) {
    const decodedData = token.kaiaMartRefreshToken(req.headers.kmvcatoken, res);
    const tv = CustsItemQasCtrlVldn.tknVldn(decodedData);
    if (tv.flag) {
      CustsItemQasSrvc.getCustsItemQasList(req.body, decodedData.tokenData, (resObj) => {
        util.sendApiResponse(res, resObj);
      });
    } else {
      const tr = tv.result;
      util.sendApiResponse(res, tr);
    }
  } else {
    const lr = lv.result;
    util.sendApiResponse(res, lr);
  }
};
//  END: Custs Item Qas List 

// ---------------------- END: Customer Item Qas APIs ---------------------- //

module.exports = {
  apiServerStatus,
  getCustsItemQasList
}
