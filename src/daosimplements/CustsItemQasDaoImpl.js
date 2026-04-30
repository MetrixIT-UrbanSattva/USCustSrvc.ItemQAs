/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

const status = "Active";

// ---------------------- BEGIN: Customer Items Qas APIs ---------------------- //

const getCustsItemQasList = (reqBody, tokenData) => {
  const query = {
    delFlag: false,
    vndrOrg: tokenData.vid,
    hoda: status,
    citd: reqBody.unitId
  }
  const sortQuery = { qsSeq: 1, hCount: 1, lCount: 1, cDtNum: -1, uDtNum: -1 };
  return { query, sortQuery }
};

// ---------------------- End: Customer Items Qas APIs ---------------------- //

module.exports = {
  getCustsItemQasList
}
