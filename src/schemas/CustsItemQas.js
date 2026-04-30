/**
 * Copyright (C) Skill Works IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skill Works IT <contact@skillworksit.com>, Jan 2023
 */

var config = require('config');
var mongoose = require('mongoose');
var {v4: uuidv4} = require('uuid');

mongoose.createConnection(config.mongoDBConnection, {useUnifiedTopology: true, useNewUrlParser: true});
const Schema = mongoose.Schema;

// --- Begin: Customers Item Questions and Answers Schema --- //
const schema = new Schema({
  _id: {type: String, default: uuidv4()},
  vndrOrg: {type: String, required: true}, // ref: config.collVndrsOrgs: VNDR0001
  citd: {type: String, required: true}, // ref: config.collCustsItemDtls: Customers Item Details - Record ID
  voiCode: {type: String, required: true}, // Vendor Organizations Item Code

  // // --- Start: For Future Purpose --- //
  // uId: {type: String, required: false}, // ref: config.collCustsUsrs
  // pName: {type: String, required: false}, // Purti Peru - Full Name
  // mName: {type: String, required: false}, // Muddu Name - Short Name
  // mobCcNum: {type: String, required: false}, // Mobile Number with Country Code
  // emID: {type: String, required: false}, // Email ID
  // refUID: {type: String, required: false}, // Reference Unique ID
  // // --- End: For Future Purpose --- //

  qtn: {type: String, required: true}, // Question
  ans: {type: String, required: true}, // Answer
  qsSeq: {type: Number, default: 0},
  hCount: {type: Number, default: 0}, // Helpfull Count
  lCount: {type: Number, default: 0}, // Likes Count
  dlCount: {type: Number, default: 0}, // Dis Likes Count
  hoda: {type: String, required: true}, // Sale to Customer Status: Active, Inactive, Removed

  delFlag: {type: Boolean, default: false}, // Deleted Flag
  cuRakam: {type: String, required: true}, // Created User Type
  cUser: {type: String, required: true, trim: true}, // Created Users._id
  cUserName: {type: String, required: true}, // Created Users.pName
  cDtStr: {type: String, required: true}, // Date & Time String - Format = YYYY-MM-DD HH:mm:ss
  cDtNum: {type: Number, required: true}, // Date & Time Number
  uuRakam: {type: String, required: true}, // Updated User Type
  uUser: {type: String, required: true, trim: true}, // Updated Users._id
  uUserName: {type: String, required: true}, // Updated Users.pName
  uDtStr: {type: String, required: true}, // Date & Time String - Format = YYYY-MM-DD HH:mm:ss
  uDtNum: {type: Number, required: true}, // Date & Time Number
});

schema.index({qtn: 'text', ans: 'text'});
schema.index({vndrOrg: 1, citd: 1, qtn: 1}, {unique: true});
schema.index({delFlag: -1, voiCode: 1, hoda: 1});
schema.index({qsSeq: 1, hCount: 1, lCount: 1, cDtNum: -1, uDtNum: -1});

module.exports = mongoose.model(config.collCustsItemQAs, schema);
// --- End: Customers Item Questions and Answers Schema --- //
