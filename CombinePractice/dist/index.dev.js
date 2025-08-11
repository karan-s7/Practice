"use strict";

var express = require('express');

var app = express();

var mongoose = require('mongoose');

var host = "127.0.0.1";
var port = 5500;
var uri = "mongodb+srv://karan072527a1:Karan2004@clustermain.bsurc.mongodb.net/?retryWrites=true&w=majority&appName=ClusterMain";
mongoose.connect(uri, {
  dbName: 'Products'
}).then(function () {
  console.log("Database Connected");
})["catch"](function (err) {
  console.error("Error", err.message);
});
var document = new mongoose.Schema({
  Name: String,
  RAM: String,
  Cost: Number
});
var coll = mongoose.model("Mobiles", document);
app.get('/', function (req, res) {
  res.sendFile(__dirname + '/index.html');
});
app.use(express.urlencoded({
  extended: true
}));
app.post('/submit', function _callee(req, res) {
  var _req$body, Name, RAM, Cost, newDoc;

  return regeneratorRuntime.async(function _callee$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          _req$body = req.body, Name = _req$body.Name, RAM = _req$body.RAM, Cost = _req$body.Cost;
          newDoc = new coll({
            Name: Name,
            RAM: RAM,
            Cost: Cost
          });
          _context.next = 5;
          return regeneratorRuntime.awrap(newDoc.save());

        case 5:
          res.redirect('/all');
          _context.next = 11;
          break;

        case 8:
          _context.prev = 8;
          _context.t0 = _context["catch"](0);

          (function (err) {
            console.error("Error", err.message);
            res.send('Error saving data');
          });

        case 11:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[0, 8]]);
});
app.get('/all', function _callee2(req, res) {
  var result;
  return regeneratorRuntime.async(function _callee2$(_context2) {
    while (1) {
      switch (_context2.prev = _context2.next) {
        case 0:
          _context2.prev = 0;
          _context2.next = 3;
          return regeneratorRuntime.awrap(coll.find());

        case 3:
          result = _context2.sent;
          res.json(result);
          _context2.next = 10;
          break;

        case 7:
          _context2.prev = 7;
          _context2.t0 = _context2["catch"](0);

          (function (err) {
            console.error("Error", err.message);
            res.send('Error saving data');
          });

        case 10:
        case "end":
          return _context2.stop();
      }
    }
  }, null, null, [[0, 7]]);
});
app.put('/update', function _callee3(req, res) {
  return regeneratorRuntime.async(function _callee3$(_context3) {
    while (1) {
      switch (_context3.prev = _context3.next) {
        case 0:
          _context3.prev = 0;
          _context3.next = 3;
          return regeneratorRuntime.awrap(coll.updateMany({
            Name: "Realme"
          }, {
            $set: {
              Cost: 1000000
            }
          }));

        case 3:
          res.send('Data updated successfully');
          _context3.next = 9;
          break;

        case 6:
          _context3.prev = 6;
          _context3.t0 = _context3["catch"](0);

          (function (err) {
            console.error("Error", err.message);
            res.send('Error saving data');
          });

        case 9:
        case "end":
          return _context3.stop();
      }
    }
  }, null, null, [[0, 6]]);
});
app["delete"]('/delete', function _callee4(req, res) {
  return regeneratorRuntime.async(function _callee4$(_context4) {
    while (1) {
      switch (_context4.prev = _context4.next) {
        case 0:
          _context4.prev = 0;
          _context4.next = 3;
          return regeneratorRuntime.awrap(coll.deleteOne({
            Name: "Nokio"
          }));

        case 3:
          res.send('Data updated successfully');
          _context4.next = 9;
          break;

        case 6:
          _context4.prev = 6;
          _context4.t0 = _context4["catch"](0);

          (function (err) {
            console.error("Error", err.message);
            res.send('Error saving data');
          });

        case 9:
        case "end":
          return _context4.stop();
      }
    }
  }, null, null, [[0, 6]]);
});
app.listen(port, host, function () {
  console.log("Server is running on port 5500 http://".concat(host, ":").concat(port));
});