# Game Scripts — ressources de projet

Ces exemples ne font pas partie du runtime Engine. Importer les fichiers .wls dans Script Studio, puis les attacher aux GameObjects appropriés. Configurer les champs publics et composants requis dans l'Inspector. Les 12 scripts Slime Quest sont repris sans modification du catalogue Engine au commit 55174f9d86f8f29ccb0f5876a8bb20ed02739b9c. Les autres sont des exemples de départ, pas des jeux complets. Les mouvements directs ne remplacent pas un contrôleur physique/navigation.

## Organisation

- [Slime-Quest/Player/Mouvement.wls](Slime-Quest/Player/Mouvement.wls) — Voir le guide Slime Quest
- [Slime-Quest/Player/Jump.wls](Slime-Quest/Player/Jump.wls) — Voir le guide Slime Quest
- [Slime-Quest/Player/Orientation.wls](Slime-Quest/Player/Orientation.wls) — Voir le guide Slime Quest
- [Slime-Quest/Camera/CameraFollow.wls](Slime-Quest/Camera/CameraFollow.wls) — Voir le guide Slime Quest
- [Slime-Quest/Platforms/MovingPlatform.wls](Slime-Quest/Platforms/MovingPlatform.wls) — Voir le guide Slime Quest
- [Slime-Quest/Player/PlayerAnimation.wls](Slime-Quest/Player/PlayerAnimation.wls) — Voir le guide Slime Quest
- [Slime-Quest/Enemies/SlimeAI.wls](Slime-Quest/Enemies/SlimeAI.wls) — Voir le guide Slime Quest
- [Slime-Quest/Enemies/FlyingEnemy.wls](Slime-Quest/Enemies/FlyingEnemy.wls) — Voir le guide Slime Quest
- [Slime-Quest/Items/Coin.wls](Slime-Quest/Items/Coin.wls) — Voir le guide Slime Quest
- [Slime-Quest/Player/Health.wls](Slime-Quest/Player/Health.wls) — Voir le guide Slime Quest
- [Slime-Quest/Player/Respawn.wls](Slime-Quest/Player/Respawn.wls) — Voir le guide Slime Quest
- [Slime-Quest/Levels/LevelExit.wls](Slime-Quest/Levels/LevelExit.wls) — Voir le guide Slime Quest
- [Common/Camera/FollowTarget.wls](Common/Camera/FollowTarget.wls) — GameObject target; Camera
- [Common/Interaction/InteractionSignal.wls](Common/Interaction/InteractionSignal.wls) — Event subscriber
- [Common/State/HealthEvents.wls](Common/State/HealthEvents.wls) — Event sender
- [Common/Scene/ScenePortal.wls](Common/Scene/ScenePortal.wls) — Collider2D trigger; Player tag
- [Iron-Defiance/Units/MoveToTarget.wls](Iron-Defiance/Units/MoveToTarget.wls) — Target GameObject; Non-physics prototype movement
- [Iron-Defiance/Orders/OrderListener.wls](Iron-Defiance/Orders/OrderListener.wls) — Targeted event source; Movement adapter
- [Iron-Defiance/Economy/ResourceAccount.wls](Iron-Defiance/Economy/ResourceAccount.wls) — Resource event producer
- [Iron-Defiance/Economy/ResourceProducer.wls](Iron-Defiance/Economy/ResourceProducer.wls) — One ResourceAccount subscriber
- [Racing/Race/RaceClock.wls](Racing/Race/RaceClock.wls) — Race start and finish events
- [Racing/Race/RaceStart.wls](Racing/Race/RaceStart.wls) — RaceClock
- [Racing/Checkpoints/Checkpoint2D.wls](Racing/Checkpoints/Checkpoint2D.wls) — Collider2D trigger; Player tag
- [Racing/Checkpoints/CheckpointSequence.wls](Racing/Checkpoints/CheckpointSequence.wls) — Checkpoint events; Single racer prototype
- [Horror/Interaction/DoorSwitch.wls](Horror/Interaction/DoorSwitch.wls) — Door GameObject; door.toggle event
- [Horror/Inventory/Battery.wls](Horror/Inventory/Battery.wls) — light.toggle event; Light adapter
- [Horror/Environment/LightSwitch.wls](Horror/Environment/LightSwitch.wls) — Light component
- [Horror/AI/Patrol.wls](Horror/AI/Patrol.wls) — Non-physics prototype movement
- [Horror/Inventory/KeyPickup2D.wls](Horror/Inventory/KeyPickup2D.wls) — Collider2D trigger; Player tag
- [Horror/Inventory/KeyState.wls](Horror/Inventory/KeyState.wls) — KeyPickup2D

## Validation

Le workflow compile et importe chaque fichier avec le compilateur réel de WarLike Engine épinglé au commit ci-dessus. Il ne valide pas encore Play, les collisions, les interactions entre scripts ou l'export. Les versions C#, Blueprint et WarNode ne sont pas incluses dans ce lot. Aucun script n'est injecté dans un projet automatiquement.
