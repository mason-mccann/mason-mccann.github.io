# About

Hi! I'm Mason McCann, a programmer from Seattle, Washington, with a focus on real-time interactive simulations. I enjoy building games, engines, and anything that has me learning something new.

# Projects

## Running Rampant

Team size: 8
Dates: Sep – Dec 2026
Role: Programmer
Tech: Unity, C#

Running Rampant is a mobile infinite runner game with rogue-lite elements. Built as a live service project, it sends gameplay telemetry, with the goal of improving the user experience based on real data. The player must run, jump, attack, and pick up items to go farther and farther each time.

### Core Systems

- Refactored the game's audio into an AudioManager and sound emitters, with a mixer and volume sliders
- Simplified how the game moves between the menus, gameplay and game over screens

### Player

- Built the lunge ability, including its animation, colliders and particle effects

### Items and Stats

Items change the player's stats, so I built the systems behind both, along with tools that let designers make new items without writing code.

- A stats system that items can modify, covering health, fury and the player's other stats
- Items that take effect when picked up or when triggered during a run
- Custom Unity inspectors that let designers create, organize and preview items

### UI

- A reusable popup system that the game's menus are built on
- The offering menu and the code that manages it

### Code Quality

- Automated tests for the stats, item and UI systems
- Organized the project's scripts and namespaces, and added shared code style settings

## Kreg's Toolbox

Team size: 8
Dates: Sep 2025 – Apr 2026
Role: Programmer
Tech: C++, Vulkan, Jolt Physics
Video: https://www.youtube.com/watch?v=5XQm3lwc3t8

Kreg's Toolbox is a custom 3D engine and editor, built from scratch with a Vulkan renderer, that lets someone with no coding experience make their own game. Start from premade objects, edit them in the editor, and build their behavior with node-based scripting.

### Ray Casting

- Wrote the engine's Ray class, used to find what a ray hits in the scene
- Debug drawing of rays, to see where they go and what they hit
- New objects placed in the editor spawn where the ray hits
- A two-way map (Bimap) used by the physics system

### Physics

- Worked on bringing the Jolt Physics library into the engine
- Shape casting and a shape cache in the revised physics system
- Physics messages to set and add velocity, including on a single axis, used by the player
- Fixed how physics bodies scale

### Editor

- Refactored the editor system and got basic object editing working
- Fixed object ghosting and a camera bug
- Line drawing in the renderer
- Generated the engine's Doxygen documentation

## C.O.F.F.E.E.

Team size: 8
Dates: Sep 2024 – Apr 2025
Role: Tech Lead
Tech: C++, OpenGL, GLFW, GLEW, GLAD, ImGui
Video: trailers/coffee-trailer.mp4
Poster: trailers/coffee-poster.png

C.O.F.F.E.E. is a fast arcade barista simulator where you make coffee for a colorful cast of characters. Manage ingredients and remember recipes while on company time. Don't take too long or you'll have some unhappy customers!

### Leadership

- Planned work, tracked tasks, and assigned roles and responsibilities
- Reviewed teammates' commits and pushes
- Helped teammates get unblocked

### Engine Architecture

- Designed the architecture of the team's custom engine
- Made diagrams to visualize the engine's structure
- Set up the engine project and its Platform layer: the window, fullscreen, window focus and the game's icon
- Wrote the timestep that gives every system its delta time
- Built the input system, including mouse position and mouse buttons, and added Dear ImGui to the engine
- Worked on the scene system, loading multiple scenes, and the Stream class that reads game data from files

### Graphics

- Wrote C++ classes that wrap OpenGL objects: Shader, VertexArray, VertexBuffer and ElementArrayBuffer
- Wrote all or most of the Mesh, Sprite, Texture and Shader code
- Wrote the renderer for meshes, sprites, objects and text
- Built the mesh library and refactored the camera, renderer and graphics system
- Added sprite highlighting and render layers

### Tools

- In-place vector: a custom C++ container that keeps every element at a fixed memory address, so pointers to elements stay valid
- OpenGL debugger: a macro that wraps any OpenGL call and checks for errors after it
- Collider debugger: draws collider outlines, colored by type (static, dynamic or trigger)
- Trace log: colored log output, and a fix for it only appearing in release builds
- A singleton macro for the engine's systems

### Engine Systems (wrote or major contributor)

- Collision, Input, Graphics, ImGui backend and Cheat systems

### Collision and Physics

- Reworked the Collider component and collision resolution
- Fixed collision and physics bugs, moved transforms to glm vectors, and tuned gravity

### Text

All of the game's text, from labels to customer dialogue, runs through a FontLibrary and Text component that render fonts with FreeType.

- Text, text box and customer dialogue rendering, all loaded from files
- Centered text and text that scales correctly in fullscreen
- Each day's dialogue is parsed from its own file
- ImGui editor for changing text and text boxes while the game runs

### Gameplay

- Customer movement and the waiting and ordering sequence
- Hover labels that show what each item is, on every dispenser
- The cup stack and item highlighting
- Splash screen, fade transitions, buttons, and the win and lose screens

### Builds and Documentation

- Fixed release-only bugs, including an audio bug
- Doxygen comments, file headers and third-party licenses

## Supperless Slime

Team size: 4
Dates: Jan – Apr 2024
Role: Programmer
Tech: C++, DGL, FMOD
Video: trailers/supperless-slime-trailer.mp4

Supperless Slime is an action game about a hungry slime exploring an endless world. Attack the creatures and objects around you, collect the food they drop, and fill your bar to win.

### Procedural Generation

The endless world is built in code as the player explores it. Map generation was the biggest part of my work on the game.

- Procedurally generated tiles, enemies and environment pieces
- Tile generation, including grass and other tile types
- Made food particles fly to the player, with the amount based on what was destroyed

### Gameplay and Physics

- Tile map
- Collisions: the Collision, Collider and ColliderSystem code
- Physics, including knockback
- Player attack and the weapon code behind it
- Player animation, including the bounce attack
- Damage, enemy attacks, and a short immunity after the player is hit
- Game balancing

### Enemies and Bosses

- Worked on the five enemy levels and their behavior
- The boss and its minions, including when and where the boss spawns

### Engine

- Entity code and the entity system manager
- A mesh library, plus work on the mesh and sprite code
- Fixed memory errors
- The base of the tutorial scene, and updates to the pause screen

## The Last of Goob

Team size: 3
Dates: Oct – Dec 2023
Role: Programmer
Tech: C, CProcessing

The Last of Goob is a survival game where you must stay alive until the timer runs out. You have only three shots. Pick up the ones that miss or wait for them to return, while the enemy gets faster and tougher.

### Gameplay

- Player movement and attack
- Enemy behavior
- Player–enemy interactions
- Collisions
- Tile map
- World building
- Win condition: reaching the win screen when the timer runs out

### Programming

- Architecture and systems design
- Code quality reviews
- Build management

### Leadership

- Task tracking
- Assigned roles and responsibilities
