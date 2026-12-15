# Entwicklungsstatus — Ausbaustufe 3

## Neu ergänzt
- Stadtregion auf ein 7×7-Straßennetz und sechs mal sechs Stadtblöcke erweitert.
- Verbindungen zu Flughafen, Waldgebiet und südlichem Dorf sowie erweiterte Küstenstraße, Strand und Hafen angelegt.
- Einfache Fensterflächen und Fassadendetails zu Gebäuden ergänzt.
- Verkehr auf drei Rundkursgrößen ausgeweitet: 18 KI-Fahrzeuge und 49 Kreuzungssignale.
- Minikarte mit Spielerposition, Ortsmarkern und aktivem Missionsziel ergänzt.
- Prozedurale Arm-/Bein-Animationen für Spielfigur und Passanten ergänzt.
- Zwei Polizeistreifen, Lichtbalken und prozedural erzeugten Sirenenton ergänzt.
- Save/Load erweitert: Spieler-/Fahrzeugpose, Fahrzeugzuordnung, Uhrzeit, Regenstatus und Missionsfortschritt.
- HUD zeigt FPS sowie CPU-, GPU- und RAM-Informationen.
- Statisches Python-Projektprüfskript und GitHub-Actions-Workflow ergänzt.

## Statische Prüfungen
- Projektprüfskript erfolgreich ausgeführt: 17 C#-Dateien und erforderliche Projektdateien geprüft.
- C#-Klammern, Strings und Kommentare auf grundlegende strukturelle Fehler geprüft.
- Unity-Package-Manifest als gültiges JSON eingelesen.
- ZIP-Archiv auf Integrität geprüft.
- Diese Prüfungen ersetzen keinen Unity-Kompiliertest.

## Noch nicht bestätigt
Unity wurde in dieser Umgebung nicht ausgeführt. Es gibt keinen bestätigten Unity-Compiler-/Play-Mode-Test, keinen erstellten Windows-Build und keine echten FPS-, Speicher- oder Stabilitätsmessungen. Die KI ist vereinfachte Wegpunkt-KI und benötigt weitere Tests an Kreuzungen, Kreuzungen mit mehreren Fahrzeugen und bei Fußgängerquerungen.

## Nächste Schritte
1. Projekt in Unity 6 öffnen und Setup-Menü ausführen.
2. Unity-Console-Fehler beheben und einen Windows-Build erstellen.
3. Ampelverhalten, Polizei, Controller, Save/Load und Kollisionen im Play Mode testen.
4. Lenovo-Hardware ermitteln und Leistung messen.
5. Danach hochwertige Modelle/Animationen, Innenräume, weitere Missionen und zusätzliche Stadtviertel ergänzen.
