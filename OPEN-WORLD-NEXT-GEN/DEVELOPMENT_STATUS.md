# Entwicklungsstatus — Ausbaustufe 2

## Ergänzt
- Zeitgesteuerte Ampeln an 25 Straßenkreuzungen
- Zwölf KI-Verkehrsfahrzeuge auf mehreren Rundkursen; einfache Ampelstopp- und Hindernisreaktion
- Zwei unabhängige Polizeistreifen
- Polizeilackierung, Blaulicht und ein prozedural erzeugter Sirenenton für ein vom Spieler gefahrenes Polizeiauto
- Prozedurales Figuren-Rig mit Armschwung, Beinschwung und kleiner Körperbewegung
- Speicherdaten umfassen Spieler-/Fahrzeugpose, Fahrzeugauswahl, Uhrzeit, Regenstatus und Missionsfortschritt
- HUD zeigt FPS, CPU, GPU und RAM des laufenden Geräts
- Cursor wird beim Spielen erfasst und im Pausemenü freigegeben

## Statische Prüfungen
- C#-Dateien auf ausgeglichene Klammern und nicht abgeschlossene Zeichenketten geprüft
- Unity-Package-Manifest als gültiges JSON eingelesen
- Veraltete SaveManager-Aufrufe geprüft
- ZIP-Archiv auf Integrität geprüft

## Nicht bestätigt
Unity wurde in dieser Umgebung nicht ausgeführt. Es gibt deshalb keinen bestätigten Unity-Compiler-/Play-Mode-Test, keinen erstellten Windows-Build und keine echten FPS-, Speicher- oder Stabilitätsmessungen. Die statischen Prüfungen ersetzen keinen Unity-Build.

## Nächste Schritte
1. Projekt in Unity 6 öffnen und Setup-Menü ausführen.
2. Unity-Console-Fehler beheben und einen Windows-Build erstellen.
3. Ampel-KI, Polizei, Controller, Save/Load und Fahrzeugkollisionen im Play Mode testen.
4. Zielhardware des Lenovo ermitteln und Leistung messen.
5. Danach Straßennetz, NPC-Verhalten, Animationen und echte Assets erweitern.
