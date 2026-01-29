"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SHARED_CONSTANT = void 0;
exports.SHARED_CONSTANT = "Hello from Shared Package";
__exportStar(require("./types"), exports);
__exportStar(require("./data/sport-categories"), exports);
__exportStar(require("./data/mock-marketplace-data"), exports);
__exportStar(require("./data/expanded-mock-data"), exports);
__exportStar(require("./data/global-athlete-db"), exports);
__exportStar(require("./services/scout-service"), exports);
