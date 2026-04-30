/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

const CustsItemQasDaoImpl = require('../daosimplements/CustsItemQasDaoImpl');
const CustsItemQasDao = require('../daos/CustsItemQasDao');

// ---------------------- BEGIN: Customer Item Qas APIs ---------------------- //

// BEGIN: Custs Item Qas List
const getCustsItemQasList = (reqBody, tokenData, callback) => {
  const obj = CustsItemQasDaoImpl.getCustsItemQasList(reqBody, tokenData);
  CustsItemQasDao.getCustsItemQasList(reqBody.crntPgNum, reqBody.pageLimit, obj, callback);
};
// END: Custs Item Qas List

// ---------------------- END: Customer Item Qas APIs ---------------------- //

module.exports = {
  getCustsItemQasList
}
