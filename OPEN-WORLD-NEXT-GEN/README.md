# OPEN-WORLD NEXT GEN — Unity 6 Prototype

Eigenständiges Open-World-Action- und Fahrspiel mit Unity 6 und URP.

## Aktueller Ausbaustand
Die aktuelle Projektversion enthält:
- Prozedural erzeugte Stadtregion mit einem 5×5-Straßenraster und Kreuzungen
- Third-Person-Spielersteuerung mit Sprint und Sprung
- Steuerbares Fahrzeug mit Rigidbody-Fahrphysik und Ein-/Aussteigen
- Zwölf einfache KI-Verkehrsfahrzeuge auf mehreren verbundenen Rundkursen
- 25 zeitgesteuerte Kreuzungsampeln; KI-Verkehr hält bei Rot
- Zwei unabhängige Polizeistreifen mit eigenem Fahrzeugdesign
- Polizeilicht und prozedural erzeugter Sirenenton bei Übernahme eines Polizeiautos (G / Gamepad-Ost-Taste)
- Spieler und Passanten mit einfachem prozeduralem Arm-/Bein-Walk-Cycle
- Tageszeit und Regen
- Drei Stadtrundfahrt-Checkpoints
- HUD mit FPS-/CPU-/GPU-/RAM-Anzeige
- Speichern/Laden von Position, Fahrzeug, Wetter, Uhrzeit und Missionsfortschritt

## Projektvoraussetzungen
- Unity Hub
- Unity 6.0 (Projektversion 6000.0.35f1)
- Windows 11
- Kein Raytracing erforderlich

## Start
1. Projekt-ZIP entpacken und den Ordner OPEN-WORLD-NEXT-GEN in Unity Hub hinzufügen.
2. Projekt mit Unity 6 öffnen und Paketimport abwarten.
3. Im Unity-Menü OPEN WORLD → 1 - Prepare Project and Main Scene ausführen.
4. Assets/Scenes/Main.unity öffnen und Play drücken.
5. Mit OPEN WORLD → 2 - Build Windows Player einen Windows-x64-Build erstellen.

## Steuerung
| Aktion | Tastatur | Gamepad |
|---|---|---|
| Laufen / Lenken | WASD | Linker Stick |
| Kamera | Maus | Rechter Stick |
| Sprint | Shift | L1 |
| Springen / Bremsen | Leertaste | Cross / linker Trigger |
| Auto betreten / verlassen | F | Triangle |
| Regen | F5 | — |
| Speichern / Laden | F6 / F9 | — |
| Pause | Esc | Options / Start |
| Polizeilicht und Sirene (im Polizeiauto) | G | Ost-Taste / Circle |

## Offene Arbeiten
Die aktuelle Version ist weiterhin ein Prototyp mit einfachen prozeduralen Platzhaltermodellen. Die riesige gestreamte Open World, hochqualitative Figuren- und Fahrzeugmodelle, vollständige Animationssets, begehbare Innenräume, umfangreiche Story-Kampagne, Immobilien-/Wirtschaftssysteme, Boote/Flugzeuge und Online-Modus fehlen noch.

Unity-Kompilierung, Windows-Build, FPS-/RAM-Messung und Stabilitätstests auf dem Lenovo IdeaPad 3i Slim sind noch nicht bestätigt. Es werden daher keine 30/60-FPS- oder Fehlerfreiheitsversprechen abgegeben.
