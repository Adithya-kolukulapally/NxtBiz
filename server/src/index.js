import http from 'node:http';
import { createApp } from './app.js';
import { connectDatabase } from './config/db.js';
import { env } from './config/env.js';
import { configureSocket } from './realtime/socket.js';

async function bootstrap() {
  await connectDatabase();

  const app = createApp();
  const server = http.createServer(app);

  configureSocket(server);

  server.listen(env.PORT, () => {
    console.log(`NxtBiz API listening on port ${env.PORT}`);
    if (!env.REDIS_URL) {
      console.warn('NxtBiz Redis unavailable; future orchestration jobs will use synchronous fallback.');
    }
  });
}

bootstrap().catch((error) => {
  console.error('NxtBiz failed to start', error);
  process.exit(1);
});
