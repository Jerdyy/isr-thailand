/**
 * PM2 process file — keeps Next.js running, restarts on crash, starts on boot.
 *
 * Deploy:
 *   pm2 start ecosystem.config.js
 *   pm2 save
 *   pm2 startup            # one-time, makes PM2 survive reboots
 */
module.exports = {
  apps: [
    {
      name: 'isr-thailand',
      cwd: '/var/www/isr-thailand',
      script: 'node_modules/next/dist/bin/next',
      args: 'start --port 3000 --hostname 127.0.0.1',
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
        PORT: '3000',
      },
      max_memory_restart: '512M',
      error_file: '/var/log/pm2/isr-thailand.err.log',
      out_file: '/var/log/pm2/isr-thailand.out.log',
      time: true,
    },
  ],
};
