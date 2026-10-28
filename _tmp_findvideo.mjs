import { get } from './src/db.js';
const rows = get(`SELECT id, title, video_url FROM lessons WHERE video_url IS NOT NULL AND video_url<>'' LIMIT 5`);
console.log(JSON.stringify(rows, null, 1));
