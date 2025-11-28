module.exports = {
  apps: [
    {
      name: "bigbin_node",
      script: "app.js", // Change this to your entry point if different
      env: {
        NODE_ENV: "development",
        PORT: 8006
      },
      env_production: {
        NODE_ENV: "production",
        PORT: 8006
      }
    }
  ]
}
