mkdir -p ~/projects/causal-consulting
cd ~/projects/causal-consulting
git init -b main

mkdir -p causal-conductive/{ui,cnv,acim,preprocess,router,shared}
mkdir -p causal-orchestration/{scoring,maister,correlation,audit,engine,shared}
mkdir -p causal-cloud/{api,db,auth,storage,queue}

touch causal-conductive/README.md causal-orchestration/README.md causal-cloud/README.md
git add .
git commit -m "Chore: Initialisation de l'architecture systémique Causal Consulting"

for branch in discovery engagement transformation integration; do
  git checkout -b "$branch" main
done
git checkout main