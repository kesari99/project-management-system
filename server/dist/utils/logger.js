"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logger = void 0;
const isSilent = () => process.env.LOG_LEVEL === 'silent';
exports.logger = {
    debug: (msg, meta) => {
        if (isSilent())
            return;
        console.debug(msg, meta !== undefined ? meta : '');
    },
    info: (msg, meta) => {
        if (isSilent())
            return;
        console.info(msg, meta !== undefined ? meta : '');
    },
    warn: (msg, meta) => {
        console.warn(msg, meta !== undefined ? meta : '');
    },
    error: (msg, meta) => {
        console.error(msg, meta !== undefined ? meta : '');
    },
};
//# sourceMappingURL=logger.js.map