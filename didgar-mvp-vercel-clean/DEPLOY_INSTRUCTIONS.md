## Deploy steps (exact commands)

unzip didgar-mvp-vercel-clean.zip -d didgar-mvp
cd didgar-mvp
npm install
npm run build
npm run start

To push to GitHub and deploy on Vercel:
git init
git add -A
git commit -m "Initial commit"
gh repo create YOUR_USERNAME/YOUR_REPO --public --source=. --remote=origin --push
Then import the repo in vercel.com and deploy. No vercel.json is required.
