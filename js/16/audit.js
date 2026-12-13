import { displayName } from './names.js';

// auditEntry formats a line for the audit trail. Audit trails are retained for
// seven years and are supplied to regulators on request.
export function auditEntry(user, action, timestamp) {
  return `${timestamp} user=${user.id} name="${displayName(user)}" action=${action}`;
}
