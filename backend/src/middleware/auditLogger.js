const AuditLog = require('../models/AuditLog');

const auditLogger = (action, resource) => {
  return async (req, res, next) => {
    const originalSend = res.json.bind(res);

    res.json = function (data) {
      if (res.statusCode >= 200 && res.statusCode < 300 && req.user) {
        AuditLog.create({
          user: req.user._id,
          action,
          resource,
          resourceId: req.params.id || (data && data.data && data.data._id),
          details: { method: req.method, path: req.originalUrl },
          ipAddress: req.ip,
          userAgent: req.get('user-agent'),
        }).catch((err) => console.error('Audit log error:', err.message));
      }
      return originalSend(data);
    };

    next();
  };
};

module.exports = auditLogger;
