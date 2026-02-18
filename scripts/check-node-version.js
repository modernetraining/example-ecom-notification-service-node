'use strict';
var major = parseInt(process.version.slice(1));
if (major >= 23) {
  process.stderr.write('Error: This package requires Node.js < 23.0.0. Current version: ' + process.version + '\n');
  process.stderr.write('Please use Node.js 20.x or 22.x.\n');
  process.exit(1);
}
