/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

const CustsItemQasCtrl = require('../../controllers/CustsItemQasCtrl');

module.exports.controller = (app) => {

  app.get('/', CustsItemQasCtrl.apiServerStatus);

  app.post('/kmvc/custs/item/qas/list', CustsItemQasCtrl.getCustsItemQasList);

} 
