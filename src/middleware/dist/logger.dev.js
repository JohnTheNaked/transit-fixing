"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.logEvent = void 0;

var _axios = _interopRequireDefault(require("axios"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

// middleware/logger.js
var logEvent = function logEvent(eventType, userId) {
  var timestamp, ipAddress, logData;
  return regeneratorRuntime.async(function logEvent$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          timestamp = new Date().toISOString();
          _context.next = 3;
          return regeneratorRuntime.awrap(_axios["default"].get('https://api.ipify.org?format=json').then(function (res) {
            return res.data.ip;
          }));

        case 3:
          ipAddress = _context.sent;
          logData = {
            eventType: eventType,
            userId: userId,
            timestamp: timestamp,
            ipAddress: ipAddress
          }; // Save the log data to a local storage or send to a server (to be implemented)

          console.log('Log Event:', logData);

        case 6:
        case "end":
          return _context.stop();
      }
    }
  });
};

exports.logEvent = logEvent;
//# sourceMappingURL=logger.dev.js.map
