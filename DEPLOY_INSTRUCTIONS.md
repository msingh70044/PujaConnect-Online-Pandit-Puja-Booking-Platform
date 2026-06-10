This repository now contains a GitHub Actions workflow that will build the frontend
and deploy the `frontend/dist` output to GitHub Pages whenever you push to `main`.

Follow these steps locally to push this repository to your GitHub repo:

1. (Optional) Initialize git if the repo isn't already:

```bash
cd c:\Users\HP\OneDrive\Desktop\mukul
git init
```

2. Add the remote for your GitHub repository (replace with your URL if different):

```bash
git remote add origin https://github.com/msingh70044/PujaConnect-Online-Pandit-Puja-Booking-Platform.git
```

3. Commit and push the current files to `main`:

```bash
git checkout -b main
git add -A
git commit -m "Add frontend and deploy workflow"
git push -u origin main
```

After the push completes, the GitHub Actions workflow will run and deploy the site to GitHub Pages.

You can view the Pages URL after the action completes at:

`https://<your-github-username>.github.io/PujaConnect-Online-Pandit-Puja-Booking-Platform/`

If you prefer the action to publish to a custom domain or different branch, edit
`.github/workflows/deploy.yml` and change the `publish_dir` or action inputs.
