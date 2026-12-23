---
name: backup-pg-usb
description: Audit et exécution des sauvegardes PostgreSQL (voiceinsight_db, itil_incidents_db) et des bundles Git hors ligne vers les supports USB (KINGSTON, KINGSTON64, KINGSTON128) sur Megatrend.
---

# Skill : Sauvegardes PostgreSQL & Bundles Git vers USB (`backup-pg-usb`)

## Objectif
Garantir la résilience et la souveraineté des données de Causal Consulting sur `Megatrend` (`192.168.30.102`) sans dépendre du cloud.

## Procédure standard
1. Vérifier la clé USB montée et l'espace libre : `df -h | grep -i kingston`
2. Définir le dossier : `BACKUP_DIR="/media/tiana/KINGSTON/backups/$(date +%Y-%m-%d)" && mkdir -p "$BACKUP_DIR"`
3. Sauvegarder PostgreSQL (utilisateur `tiana`) :
   - `pg_dump -U tiana -Fc voiceinsight_db > "$BACKUP_DIR/voiceinsight_db.dump"`
   - `pg_dump -U tiana -Fc itil_incidents_db > "$BACKUP_DIR/itil_incidents_db.dump"`
4. Créer les bundles Git hors ligne :
   - `git -C ~/.openclaw/workspace bundle create "$BACKUP_DIR/openclaw-main.bundle" --all`
   - `git -C ~/.openclaw/workspace-vity bundle create "$BACKUP_DIR/openclaw-vity.bundle" --all`
   - `git -C ~/.openclaw/workspace-itil bundle create "$BACKUP_DIR/openclaw-itil.bundle" --all`
5. Contrôler les fichiers générés : `ls -lh "$BACKUP_DIR"`
