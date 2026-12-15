# OPEN-WORLD NEXT GEN — Unity Starter Game

Eigenständiges Open-World-Fahrspiel mit Unity 6 und URP.

## Aktueller Stand
Ein Unity-Quellprojekt mit prozedural erzeugter 3D-Stadtregion, Third-Person-Spieler, steuerbarem Auto, einfacher Verkehr-KI, Fußgängern, Wetter-/Tageszeit-Grundsystem, Stadtrundfahrt-Checkpoints und Speicherfunktion wurde erstellt.

**Wichtig:** Das ist eine erste spielbare Grundlage und noch nicht das vollständige AAA-Spiel. Unity wurde in dieser Umgebung nicht ausgeführt; ein erfolgreicher Kompiliertest, Windows-Build und FPS-Test sind daher noch nicht bestätigt.

## Enthaltene Systeme
- Mehrere verbundene Straßen und Kreuzungen als 5×5-Raster
- Gebäude, Parks, Bäume, Laternen, Küste und Hafenrand aus prozeduralen Platzhaltermodellen
- Third-Person-Bewegung, Sprint und Sprung
- Fahrbares Auto, Beschleunigung, Bremsen, Lenkung, Kollisionen und Ein-/Aussteigen
- Einfache KI-Verkehrswagen und Fußgänger
- Tageszeiten, dynamisches Sonnenlicht und Regen
- Drei Stadtrundfahrt-Checkpoints
- HUD, Pause, Hilfe, Speichern und Laden
- Tastatur/Maus sowie Gamepad-Eingabe über Unity Input System

## Projekt starten
1. Unity Hub öffnen und den Projektordner OPEN-WORLD-NEXT-GEN hinzufügen.
2. Projekt mit Unity 6 (6000.0.x) öffnen und den Paketimport abwarten.
3. Im Unity-Menü OPEN WORLD → 1 - Prepare Project and Main Scene ausführen.
4. Assets/Scenes/Main.unity öffnen und Play drücken.
5. Mit OPEN WORLD → 2 - Build Windows Player eine Windows-x64-Version bauen.

Bei fehlender Eingabe: Edit → Project Settings → Player → Active Input Handling auf Input System Package (New) oder Both setzen und Unity neu starten.

## Steuerung
- WASD / linker Stick: laufen und lenken
- Maus / rechter Stick: Kamera
- Shift / L1: sprinten
- Leertaste / Cross: springen bzw. bremsen
- F / Triangle: Auto betreten oder verlassen
- F5: Regen umschalten
- F6: speichern
- F9: laden
- Esc / Options: Pause
- F1: Hilfe ein-/ausblenden

Im Auto: W beschleunigen, S rückwärts/verlangsamen, A/D lenken.

## Noch offen
Große AAA-Welt, hochwertige Figuren und Fahrzeugmodelle, echte Animationssets, begehbare Innenräume, Polizei, vollständige Story-Kampagne, erweiterte Missionen, Boote/Flugzeuge, Wirtschaft/Immobilien, Online-Modus und Installationspaket. FPS, Stabilität und Kompatibilität müssen auf dem konkreten Lenovo getestet werden.

Weitere Details stehen in DEVELOPMENT_STATUS.md.
