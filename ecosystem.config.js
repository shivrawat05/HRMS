module.exports = {
  apps: [
    {
      name: "hrms",
      script: "./index.js",
      instances: 2,
      exec_mode: "cluster",
      watch: true,
      ignore_watch: ["node_modules", "package.json"],
    },
  ],
};
