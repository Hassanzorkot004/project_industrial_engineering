
from pathlib import Path

# Dossiers et fichiers à créer
structure = {
    "src": [
        "App.tsx",
        "main.tsx",
        "index.css",
    ],
    "src/components": [
        "Navbar.tsx",
        "Sidebar.tsx",
        "Footer.tsx",
        "PhaseCard.tsx",
        "ToolCard.tsx",
        "ProgressBar.tsx",
    ],
    "src/pages": [
        "HomePage.tsx",
        "DMAICPage.tsx",
        "PhasePage.tsx",
        "ToolPage.tsx",
        "ExercisePage.tsx",
        "ProgressPage.tsx",
        "AboutPage.tsx",
        "NotFoundPage.tsx",
    ],
    "src/layouts": [
        "MainLayout.tsx",
    ],
    "src/data": [
        "phases.ts",
        "tools.ts",
    ],
    "src/styles": [
        "global.css",
        "components.css",
    ],
    "src/animations": [],
    "src/utils": [],
}

# Création automatique
for folder, filenames in structure.items():

    directory = Path(folder)
    directory.mkdir(parents=True, exist_ok=True)

    for filename in filenames:
        file_path = directory / filename

        if not file_path.exists():
            file_path.touch()
            print(f"Créé : {file_path}")
        else:
            print(f"Déjà existant : {file_path}")

print("\nArchitecture du projet créée avec succès !")
