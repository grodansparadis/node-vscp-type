const assert = require('assert');
const vscp_type = require('./vscp-type.js');

// Constants
assert.strictEqual(vscp_type.VSCP_TYPE_MEASUREMENT_FORCE, 11);

// Lookup type token by class and type number
assert.strictEqual(vscp_type(1, 3), 'VSCP_TYPE_ALARM_SOUND');
assert.strictEqual(vscp_type(10, 6), 'VSCP_TYPE_MEASUREMENT_TEMPERATURE');
assert.strictEqual(vscp_type(10, 11), 'VSCP_TYPE_MEASUREMENT_FORCE');
assert.strictEqual(vscp_type(65535, 12), 'VSCP2_TYPE_VSCPD_DRV3_CONFIG');
assert.strictEqual(vscp_type(10, 9999), undefined);

console.log('node-vscp-type: all tests passed');
