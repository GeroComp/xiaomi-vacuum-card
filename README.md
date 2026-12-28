# Xiaomi X20 Max – karta pro Home Assistant

Lovelace karta pro přehled a ovládání robotického vysavače Xiaomi.

![Náhled karty](preview.png)

*Náhled s ukázkovými hodnotami.*

## Funkce

- Stav vysavače, nabíjení, baterie a sací výkon.
- Životnost filtru, hlavního a bočního kartáče a sáčku.
- Tlačítka Spustit, Pozastavit, Zastavit a Do stanice.
- Ikona baterie mění tvar i barvu podle nabití a ukazuje nabíjení.
- Linky během uklízení ožívají: záře od středu, pulz od středu, dýchání, běžící světlo, blikání, dvojité bliknutí, pohyblivé úseky nebo bez animace.
- Volitelná barva linek a záře. Při chybě vysavače linky červeně blikají.
- Celá karta se škáluje společně.
- Vizuální editor entit a vlastního pozadí.
- Více karet pro více vysavačů.

## Instalace přes HACS

1. Otevřete **HACS → ⋮ → Vlastní repozitáře**.
2. Vložte adresu tohoto repozitáře, typ **Dashboard**.
3. Stáhněte kartu a obnovte prohlížeč (Ctrl+F5).
4. Přidejte kartu:

```yaml
type: custom:xiaomi-x20max-card
```

## Ruční instalace

1. Zkopírujte oba soubory z `dist` do `/config/www/`.
2. Přidejte zdroj `/local/xiaomi-vacuum-card.js` jako **modul JavaScript**.
3. Obnovte stránku (Ctrl+F5).

## Nastavení

Výchozí entity odpovídají modelu `d109gl`. Pro jiný vysavač vyberte v editoru všechny entity.

```yaml
type: custom:xiaomi-x20max-card
# image: /local/moje_pozadi.jpg   # prázdné = přibalený obrázek
line_style: glow                  # glow, grow, breathe, run, blink, flash, segments, none
line_color: [0, 200, 255]         # nebo '#00c8ff'
glow_color: [214, 247, 255]
entities:
  vacuum: vacuum.xiaomi_d109gl_8a3e_robot_cleaner
  charging: sensor.xiaomi_d109gl_8a3e_charging_state
  battery: sensor.xiaomi_d109gl_8a3e_battery_level
  filter: sensor.xiaomi_d109gl_8a3e_filter_life_level
  brush: sensor.xiaomi_d109gl_8a3e_brush_life_level
  side_brush: sensor.xiaomi_d109gl_8a3e_brush_life_level_2
  dust_bag: sensor.xiaomi_d109gl_8a3e_dust_bag_life_level
```
