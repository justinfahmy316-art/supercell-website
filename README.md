# OPEN WORLD NEXT GEN — Unity 6 Prototype

Eigenständiges Open-World-Action- und Fahrspiel mit Unity 6 und URP. Dieses Repository enthält die Quellcode-Grundlage eines 3D-Prototyps, nicht bereits ein fertiges AAA-Spiel.

## Aktueller Ausbaustand
- Erweiterte prozedural erzeugte Region mit 7×7-Straßennetz, 36 Stadtblöcken und verbundenen Kreuzungen
- Innenstadt, Parks, Strandpromenade, Hafen, Flughafen, Waldgebiet und südliches Dorf
- Gebäude-Fensterflächen und einfache Fassadendetails
- Third-Person-Spielersteuerung, Sprint und Sprung
- Steuerbares Fahrzeug mit Rigidbody-Fahrphysik und Fahrzeugwechsel
- 18 einfache KI-Verkehrsfahrzeuge auf sechs Rundkursen
- 49 zeitgesteuerte Kreuzungssignale; KI-Verkehr reagiert vereinfacht auf Rot und Hindernisse
- Zwei unabhängige Polizeistreifen mit eigenem Fahrzeugdesign
- Polizeilicht und prozedural erzeugter Sirenenton bei Übernahme eines Polizeiautos (G / Gamepad-Ost-Taste)
- Spieler und Passanten mit einfachem prozeduralem Arm-/Bein-Walk-Cycle
- Tageszeit und Regen
- Drei Stadtrundfahrt-Checkpoints (Innenstadt, Flughafen, Hafen)
- HUD mit FPS-/CPU-/GPU-/RAM-Anzeige sowie Minikarte mit Spieler-, Orts- und Missionsmarkern
- Speichern/Laden von Spieler- und Fahrzeugpose, Fahrzeugauswahl, Wetter, Uhrzeit und Missionsfortschritt
- Tastatur/Maus sowie Gamepad-Eingabe über Unity Input System
- Editor-Menüs zum Erzeugen der Startszene und zum Erstellen eines Windows-x64-Builds
- Python-basierter statischer Projektcheck und GitHub-Actions-Workflow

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

## Statischer Projektcheck
Mit Python 3 kann die Projektstruktur geprüft werden:

```bash
python Tools/validate_project.py
```

Dieser Check ersetzt keinen Unity-Kompiliertest, Play-Mode-Test oder Windows-Build.

## Noch offen
Die riesige gestreamte Open World, hochwertige Figuren-/Fahrzeugmodelle, vollständige Animationssets, begehbare Innenräume, große Story-Kampagne, Wirtschaft/Immobilien, umfangreiche Nebenmissionen, Boote/Flugzeuge und Online-Modus fehlen noch. Unity-Kompilierung, Windows-EXE, FPS-/RAM-Messung und Stabilitätstests auf dem Lenovo müssen noch durchgeführt werden. Es werden daher keine Leistungs- oder Fehlerfreiheitsversprechen abgegeben.
