# Xiaomi vysavač – karta pro Home Assistant

## Instalace přes HACS
1. HACS → ⋮ → Vlastní repozitáře, vložte adresu repozitáře, typ **Dashboard**.
2. Stáhněte kartu a obnovte prohlížeč (Ctrl+F5).
3. Přidejte kartu:

```yaml
type: custom:xiaomi-vacuum-card
```

## Ruční instalace
Zkopírujte oba soubory z `dist` do `/config/www/` a přidejte zdroj `/local/xiaomi-vacuum-card.js` jako modul JavaScript.

## Nastavení
Entity a vlastní pozadí (`image`) upravíte v editoru karty.
