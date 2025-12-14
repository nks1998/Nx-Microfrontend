# Acme — Nx Monorepo (Module Federation demo)

This workspace demonstrates a micro-frontend setup using Nx and Webpack Module Federation.
It includes a host application ("shell") and several remotes (for example: header, sidebar, main, companies, products).

Quick overview
- shell — host/container application (module federation entrypoint)
- header, sidebar, main, companies, products — remote modules (micro-frontends)
- Uses Ant Design for UI components in some remotes

Quick start (local)
1. Install dependencies
   ```sh
   npm install
   # or
   yarn install
   ```

2. Start the host and remotes for local development
   - Start the shell (host):
     ```sh
     npx nx serve shell
     ```
   - Start any remotes you want to work with:
     ```sh
     npx nx serve header
     npx nx serve sidebar
     npx nx serve main
     npx nx serve companies
     npx nx serve products
     ```
   - Optionally start multiple at once:
     ```sh
     npx nx run-many --target=serve --projects header,sidebar,main,companies,products --parallel
     ```

3. Open the host in your browser:
   - Usually available at http://localhost:4200 (check console output for the actual port).

Build & serve production
- Build production artifacts:
  ```sh
  npx nx build shell --configuration production
  npx nx build header --configuration production
  # ...build other remotes
  ```
- Serve a built shell using the static server target:
  ```sh
  npx nx run shell:serve-static
  ```

Testing & Linting
- Run tests:
  ```sh
  npx nx test <project-name>
  ```
- Lint:
  ```sh
  npx nx lint <project-name>
  ```

Working with Ant Design
- If you use antd in a remote, import the CSS once (e.g. `import 'antd/dist/reset.css'`) in the remote entry or root component.
- Consider on-demand imports or babel-plugin-import to reduce bundle size.

Adding a new micro-frontend
1. Generate a new app:
   ```sh
   npx nx g @nx/react:app my-remote
   ```
2. Configure Module Federation for the new app (expose components, add to shell remotes, and share dependencies such as react/react-dom).

Useful links
- Nx documentation: https://nx.dev
- Module Federation docs & plugin: https://module-federation.io
- Ant Design: https://ant.design

If you run into issues, paste the console errors and the command you used to start the apps — that helps diagnose the problem quickly.
