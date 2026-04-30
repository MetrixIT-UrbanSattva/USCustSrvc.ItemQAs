/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

const logger = require('../lib/logger');
const CustsItemQas = require('../schemas/CustsItemQas');
const SetRes = require('../SetRes');

// ---------------------- BEGIN: Customer Item Qas APIs ---------------------- //

// BEGIN: Custs Item Qas List 
const getCustsItemQasList = (pageNumber, pageLimit, obj, callback) => {
  var resultObj = { custsItemQasListCount: 0, custsItemQasList: [] };
  CustsItemQas.find(obj.query).skip((pageNumber - 1) * pageLimit).limit(pageLimit).sort(obj.sortQuery).exec((error, resObj) => {
    if (error) {
      logger.error('Un-konwn Error occured in daos/CustsItemQasDao.js at getCustsItemQasList:' + error);
      const errMsg = SetRes.unKnownErr(resultObj);
      callback(errMsg);
    } else if (resObj && resObj.length > 0) {
      resultObj = { custsItemQasListCount: resObj.length, custsItemQasList: resObj };
      CustsItemQas.countDocuments(obj.query).exec((errorCount, resultCount) => {
        if (errorCount) {
          logger.error('Un-known Error occured in daos/CustsItemQasDao.js, at getCustsItemQasList(countDocuments):' + errorCount);
          const result = SetRes.responseData(resultObj);
          callback(result);
        } else if (resultCount) {
          resultObj = { custsItemQasListCount: resultCount, custsItemQasList: resObj };
          const result = SetRes.responseData(resultObj);
          callback(result);
        } else {
          const result = SetRes.responseData(resultObj);
          callback(result);
        }
      });
    } else {
      const noData = SetRes.noData(resultObj);
      callback(noData);
    }
  })
}
// END: Custs Item Qas List 
// ---------------------- END: Customer Item Qas APIs ---------------------- //

module.exports = {
  getCustsItemQasList
}
