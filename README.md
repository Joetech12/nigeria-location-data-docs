# nigeria-location-data docs

Official homepage for the [`nigeria-location-data`](https://www.npmjs.com/package/nigeria-location-data) package. This app is its own project. It is private, so it cannot be published to npm, and it does not live inside the library folder.

The pages import `nigeria-location-data` the same way an app would: from npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy on Vercel

1. Push this folder to its own GitHub repository, `nigeria-location-data-docs`.
2. Import that repository on Vercel.
3. Set the project name to `nigeria-location-data`.
4. Leave the root directory as the repository root.
5. Leave the framework preset on Next.js. Install and build commands stay at the defaults (`npm install`, `npm run build`).

The default URL is then `https://nigeria-location-data.vercel.app`, which is the `homepage` field in the library `package.json`. If Vercel gives you a different URL, change that field in the library before you publish.
