/* Генерирует materials.csv из materials.json (для импорта в Google Таблицу). */
'use strict';
const fs = require('fs');
const path = require('path');
const { toCSV } = require('../lib/data');
const materials = require('../materials.json');
fs.writeFileSync(path.join(__dirname, '..', 'materials.csv'), '﻿' + toCSV(materials), 'utf8');
console.log('materials.csv: ' + materials.length + ' rows');
