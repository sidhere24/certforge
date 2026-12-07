// The shared bits of the admin console: the page shell every admin route uses.

import { sendHtml } from '../util.js';
import { layout } from '../views.js';

export function adminShell(res, req, user, title, content, active = 'admin') {
  sendHtml(res, layout({ title, user, active, content }));
}
