---
name: tc-adm-003-verify-os-kernel-status
description: Audit de l'environnement OS Linux, de la version active du noyau, de la configuration GRUB, du statut DKMS et des signatures MOK pour le cluster Megatrend/Ubuntu, suivi de la synchronisation Git systématique.
---

# Audit du Noyau, GRUB, DKMS et Signatures MOK

## 1. Audit Système & Drivers
bash
echo "=== SYSTEM & KERNEL =" && uname -r && 

echo "= INSTALLED KERNELS =" && dpkg -l | grep -E "linux-image-[0-9]" | awk '{print $2, $3}' && 

echo "= DKMS STATUS =" && dkms status && 

echo "= MOK SIGNATURE VERIFICATION ===" && sudo modinfo nvidia 2>/dev/null | grep -i signer || echo "NVIDIA module not loaded"
## 2. Git Persistence Operation (Obligatoire)
bash
cd ~/voiceinsight-prompts && 

git add skills/ && 

git commit -m "chore(audit): execution and sync of kernel verification status" && 

git push origin main
