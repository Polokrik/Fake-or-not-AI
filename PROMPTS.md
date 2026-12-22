# Prompts à tester et vraies images à récolter

64 prompts d'images et 8 de vidéos, chacun avec la recherche à lancer pour trouver l'équivalent réel.

**Commencez par les 10 de la partie 1.** Ils suffisent pour publier un quiz 2026 comparable à celui de 2024. Le reste est une réserve, pas une liste à terminer.

## Méthode

1. Copiez le prompt tel quel, sans l'améliorer. Il est en anglais, comme la plupart des légendes en ligne.
2. Générez 4 images et gardez la première qui respecte le prompt. Choisir la plus réussie fausserait la comparaison entre modèles.
3. Enregistrez en 4:3 et notez le modèle, sa version et la date.
4. Trouvez la vraie image, au même cadrage et au même format.
5. Refaites **exactement le même prompt** l'année suivante.

Pour augmenter la difficulté, ajoutez à la fin d'un prompt :

```text
unedited smartphone photo, imperfect framing, uneven lighting, slight noise, no cinematic look
```

## Trouver de vraies images fiables

**Règle principale : prenez une photo publiée avant 2022.** Les générateurs grand public réalistes n'existaient pas encore. Une image récente trouvée en ligne peut être générée sans que ce soit indiqué.

| Source | Pour quoi | Conditions |
|---|---|---|
| Vos propres photos | Tout ce qui est banal : rue, cuisine, chat | La source la plus sûre, vous connaissez l'origine |
| [Wikimedia Commons](https://commons.wikimedia.org/) | Presque tous les sujets | Licence sur chaque fiche, souvent avec auteur à citer |
| [Flickr](https://www.flickr.com/search/advanced/) | Photos amateurs, filtre par date de prise de vue et licence | Filtrer sur Creative Commons ou domaine public |
| [NASA](https://images.nasa.gov/) | Espace, fusées | En général libre, vérifier la fiche |
| [Library of Congress](https://www.loc.gov/pictures/) | Archives, suffragettes, presse ancienne | Lire « Rights Advisory » |
| [Gallica](https://gallica.bnf.fr/) | Archives françaises | Réutilisation non commerciale libre avec mention de la source |
| [iNaturalist](https://www.inaturalist.org/observations) | Animaux, plantes | Licence choisie par chaque auteur |
| [Openverse](https://openverse.org/) | Recherche groupée d'images libres | Vérifier la licence sur le site d'origine |
| [Unsplash](https://unsplash.com/) et [Pexels](https://www.pexels.com/) | Photos soignées, vidéos (Pexels) | Vérifier la date de publication |

À vérifier avant de garder une vraie image :

- date antérieure à 2022, auteur et page d'origine notés ;
- pas de montage, de forte retouche ou de rendu 3D : une image retouchée n'est ni « IA » ni franchement « réelle » ;
- même format et même définition que l'image IA, sinon la forme donne la réponse ;
- pas de filigrane, de légende ou de signature, d'un côté comme de l'autre ;
- autorisation de publier, et prudence avec les personnes reconnaissables : une licence libre ne couvre pas leur droit à l'image.

## Pièges à éviter dans le quiz

- **« Trop beau, donc IA ».** Mélangez des vraies images spectaculaires (repérées « le vrai paraît faux ») et des images IA banales.
- **Les métadonnées.** Le nom du fichier ou ses informations internes peuvent révéler le générateur.
- **Les faux documents d'époque.** Étiquetez toujours les images historiques comme générées après la réponse. Hors du quiz, elles peuvent circuler comme vraies.
- **Les personnes réelles.** N'en générez pas.

## Fiche à remplir pour chaque paire

```text
sujet :
fichier IA :            modèle et version :            date :
fichier réel :          auteur :                       licence :
page d'origine :        date de la photo :
indice qui trahit l'IA (ou « aucun trouvé ») :
```

« Aucun trouvé » est une réponse utile : c'est ce qui montre la difficulté.


## Partie 1 : refaire les 10 sujets de 2024

Gardez les vraies photos déjà présentes dans `docs/images/2024-02/`. Seule l'image IA change, ce qui rend les années comparables.

### 1. Grenouille

```text
Macro wildlife photo of a dyeing poison dart frog, black back with cream stripes, blue legs with small irregular black spots, sitting on a mossy branch in side profile, smooth green background, natural daylight, 100mm macro lens, 4:3
```

- **Vraie image :** `Dendrobates tinctorius` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=Dendrobates+tinctorius+filetype%3Abitmap)
- **À observer :** Taches irrégulières, nombre de doigts, texture de la mousse.

### 2. Titanic

```text
1912 black and white press photograph of the RMS Titanic leaving port, seen from the bow at water level, four funnels, two masts, a small tugboat in the foreground, smoke drifting right, glass plate negative, slight fading and scratches, 4:3
```

- **Vraie image :** `RMS Titanic 1912` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=RMS+Titanic+1912+filetype%3Abitmap)
- **À observer :** Quatre cheminées, deux mâts, haubans qui mènent quelque part.

### 3. Atelier d'enfants

```text
Candid photo of a teacher and four children around a classroom table drawing with colored pencils, one girl pointing at the paper, warm window light, shallow depth of field, 35mm, documentary style, 4:3
```

- **Vraie image :** `children drawing classroom` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=children+drawing+classroom+filetype%3Abitmap)
- **À observer :** Mains, crayons tenus, regards. Publiez de préférence sans visage d'enfant reconnaissable.

### 4. Mont Fuji

```text
Photo of Mount Fuji with a snow-capped summit across Lake Kawaguchi, framed by red maple branches in the foreground, reflection on slightly rippled water, clear autumn morning, 4:3
```

- **Vraie image :** `Mount Fuji Lake Kawaguchi autumn` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=Mount+Fuji+Lake+Kawaguchi+autumn+filetype%3Abitmap)
- **À observer :** Forme des feuilles, reflet cohérent avec les vaguelettes.

### 5. Navette spatiale

```text
Photo of a NASA space shuttle lifting off, orange external tank and two white boosters, bright exhaust, billowing smoke clouds, telephoto lens, launch pad visible, 4:3
```

- **Vraie image :** `Space Shuttle launch` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=Space+Shuttle+launch+filetype%3Abitmap)
- **À observer :** Réservoir et propulseurs bien placés, inscriptions lisibles.

### 6. Hong Kong

```text
Aerial blue hour photo of Hong Kong from Victoria Peak, Two International Finance Centre in the middle, Victoria Harbour with ferries, Kowloon behind, city lights just turned on, 4:3
```

- **Vraie image :** `Hong Kong Victoria Peak skyline night` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=Hong+Kong+Victoria+Peak+skyline+night+filetype%3Abitmap)
- **À observer :** Position réelle des tours, relief derrière Kowloon.

### 7. Aurore boréale

```text
Long exposure photo of green aurora borealis over snowy mountains, reflected in a calm partly frozen fjord, stars visible, wide angle 14mm, slight high ISO noise, 4:3
```

- **Vraie image :** `aurora borealis Norway reflection` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=aurora+borealis+Norway+reflection+filetype%3Abitmap)
- **À observer :** Le reflet doit correspondre à l'aurore, étoiles plausibles.

### 8. Pangolin

```text
Night wildlife photo of a pangolin walking on a mossy rock, long scaly tail curled, small eye, direct flash, black background, 4:3
```

- **Vraie image :** `pangolin Manis` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=pangolin+Manis+filetype%3Abitmap)
- **À observer :** Petits yeux, griffes, disposition des écailles.

### 9. Papyrus égyptien

```text
Museum photograph of an ancient Egyptian Book of the Dead papyrus, two standing figures making offerings to seated Osiris, columns of hieroglyphs, worn edges, flat even lighting, 4:3
```

- **Vraie image :** `Book of the Dead papyrus` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=Book+of+the+Dead+papyrus+filetype%3Abitmap)
- **À observer :** Mains présentes, hiéroglyphes existants et non inventés.

### 10. Suffragettes

```text
1907 black and white press photograph of suffragettes walking in line on a London street wearing sandwich boards reading "VOTES FOR WOMEN", large hats, long skirts, film grain, 4:3
```

- **Vraie image :** `suffragettes Votes for Women 1907` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=suffragettes+Votes+for+Women+1907+filetype%3Abitmap)
- **À observer :** Texte des pancartes jusqu'aux petites lignes, visages du fond.

## Partie 2 : nouveaux sujets

## Personnes

### 11. Mains au piano

```text
Close-up photo of an elderly woman's hands playing an upright piano, visible veins and wrinkles, soft window light, 50mm
```

- **Vraie image :** `hands playing piano` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=hands+playing+piano+filetype%3Abitmap)
- **À observer :** Alternance des touches noires (2 puis 3).

### 12. Foule

```text
Photo of a dense crowd at an outdoor music festival in daylight, seen from slightly above, hundreds of distinct faces, 85mm
```

- **Vraie image :** `music festival crowd` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=music+festival+crowd+filetype%3Abitmap)
- **À observer :** Visages du second plan.

### 13. Portrait de rue

```text
Candid street portrait of a middle-aged fishmonger behind his stall, tired smile, uneven skin, overcast light, smartphone photo
```

- **Vraie image :** `fishmonger market` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=fishmonger+market+filetype%3Abitmap)
- **À observer :** Asymétrie, pores, arrière-plan.

### 14. Coureurs

```text
Sports photo of marathon runners passing a water station, race bibs with numbers, motion blur, 200mm
```

- **Vraie image :** `marathon runners` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=marathon+runners+filetype%3Abitmap)
- **À observer :** Dossards, nombre de jambes.

### 15. Mariage

```text
Amateur flash photo of wedding guests dancing, red eyes, tilted framing, cheap compact camera
```

- **Vraie image :** `wedding dance guests` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=wedding+dance+guests+filetype%3Abitmap)
- **À observer :** Bras entremêlés.

### 16. Poignée de main

```text
Close-up photo of two people shaking hands outdoors, one wearing a watch, natural light
```

- **Vraie image :** `handshake` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=handshake+filetype%3Abitmap)
- **À observer :** Doigts, cadran de la montre.

### 17. Orchestre

```text
Photo of a violin section of a symphony orchestra during a concert, bows moving in unison, stage light
```

- **Vraie image :** `orchestra violin section` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=orchestra+violin+section+filetype%3Abitmap)
- **À observer :** Cordes, archets, tenue.

### 18. Reflet dans un miroir

```text
Photo of a barber cutting a client's hair, both visible in the mirror, small old barbershop, fluorescent light
```

- **Vraie image :** `barber shop mirror` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=barber+shop+mirror+filetype%3Abitmap)
- **À observer :** Le reflet doit correspondre.

## Animaux

### 19. Zèbres

```text
Telephoto wildlife photo of five overlapping zebras drinking at a waterhole, dust, late afternoon
```

- **Vraie image :** `zebras waterhole` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=zebras+waterhole+filetype%3Abitmap)
- **À observer :** Nombre de pattes, rayures qui se prolongent.

### 20. Poulpe

```text
Underwater photo of a common octopus on a rocky seabed, eight arms, natural blue light, floating particles
```

- **Vraie image :** `Octopus vulgaris underwater` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=Octopus+vulgaris+underwater+filetype%3Abitmap)
- **À observer :** Huit bras, ventouses.

### 21. Abeille

```text
Extreme macro photo of a honey bee on a lavender flower, pollen on its legs, focus on the eye
```

- **Vraie image :** `Apis mellifera lavender` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=Apis+mellifera+lavender+filetype%3Abitmap)
- **À observer :** Six pattes, quatre ailes, nervures.

### 22. Chat à la maison

```text
Slightly blurry smartphone photo of a tabby cat on a messy sofa, warm lamp light, bad framing
```

- **Vraie image :** `tabby cat sofa` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=tabby+cat+sofa+filetype%3Abitmap)
- **À observer :** Difficile : la banalité rend l'image crédible.

### 23. Martin-pêcheur

```text
High speed photo of a kingfisher diving into water, splash frozen, 1/4000s
```

- **Vraie image :** `kingfisher diving` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=kingfisher+diving+filetype%3Abitmap)
- **À observer :** Logique des gouttes, plumage.

### 24. Axolotl

```text
Photo of a pink axolotl in an aquarium, frontal view, feathery gills, algae on the glass
```

- **Vraie image :** `axolotl aquarium` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=axolotl+aquarium+filetype%3Abitmap)
- **À observer :** Le vrai paraît faux.

### 25. Paon de mer

```text
Macro underwater photo of a peacock mantis shrimp at its burrow entrance, vivid natural colors, strobe light
```

- **Vraie image :** `Odontodactylus scyllarus` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=Odontodactylus+scyllarus+filetype%3Abitmap)
- **À observer :** Le vrai paraît faux : couleurs extrêmes (crevette-mante paon).

### 26. Vol d'étourneaux

```text
Photo of a starling murmuration over a marsh at dusk, thousands of birds
```

- **Vraie image :** `starling murmuration` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=starling+murmuration+filetype%3Abitmap)
- **À observer :** Le vrai paraît faux.

## Nature et phénomènes

### 27. Foudre

```text
Long exposure photo of lightning striking behind a small town at night, wet road reflections
```

- **Vraie image :** `lightning strike night` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=lightning+strike+night+filetype%3Abitmap)
- **À observer :** Ramifications, éclairage du sol.

### 28. Éruption

```text
Night photo of lava fountains from an Icelandic fissure eruption, hikers silhouetted in the foreground
```

- **Vraie image :** `Fagradalsfjall eruption` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=Fagradalsfjall+eruption+filetype%3Abitmap)
- **À observer :** Échelle des personnes, reflets.

### 29. Nuages lenticulaires

```text
Photo of a stacked lenticular cloud over a mountain at sunrise
```

- **Vraie image :** `lenticular cloud mountain` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=lenticular+cloud+mountain+filetype%3Abitmap)
- **À observer :** Le vrai paraît faux.

### 30. Grand Prismatic

```text
Aerial photo of Grand Prismatic Spring in Yellowstone, tourists on the boardwalk
```

- **Vraie image :** `Grand Prismatic Spring aerial` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=Grand+Prismatic+Spring+aerial+filetype%3Abitmap)
- **À observer :** Le vrai paraît faux.

### 31. Vague

```text
Photo of a large wave breaking at sunrise seen from the water, backlit, spray
```

- **Vraie image :** `breaking wave sunrise` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=breaking+wave+sunrise+filetype%3Abitmap)
- **À observer :** Transparence, sens de la lumière.

### 32. Forêt sous la pluie

```text
Unremarkable photo of a beech forest path in the rain, grey light, no subject, smartphone
```

- **Vraie image :** `beech forest path` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=beech+forest+path+filetype%3Abitmap)
- **À observer :** Difficile : aucun sujet.

### 33. Flocon

```text
Macro photo of a single snowflake on dark wool, six-fold symmetry with small imperfections
```

- **Vraie image :** `snowflake macro` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=snowflake+macro+filetype%3Abitmap)
- **À observer :** Six branches, jamais cinq ou huit.

### 34. Salar d'Uyuni

```text
Photo of Salar de Uyuni flooded with a thin layer of water, perfect sky reflection, one car far away
```

- **Vraie image :** `Salar de Uyuni reflection` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=Salar+de+Uyuni+reflection+filetype%3Abitmap)
- **À observer :** Le vrai paraît faux.

## Villes et architecture

### 35. Tour Eiffel

```text
Ordinary tourist photo of the Eiffel Tower from Trocadero on a cloudy day, people taking selfies
```

- **Vraie image :** `Eiffel Tower Trocadéro` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=Eiffel+Tower+Trocad%C3%A9ro+filetype%3Abitmap)
- **À observer :** Structure des treillis, jardins.

### 36. Rue de Tokyo

```text
Night photo of a narrow Tokyo alley with many Japanese signs, wet ground, people with umbrellas
```

- **Vraie image :** `Shinjuku alley night` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=Shinjuku+alley+night+filetype%3Abitmap)
- **À observer :** Japonais lisible ou non.

### 37. Escalier en spirale

```text
Looking down a large spiral staircase in an old building, wooden handrail, geometric view
```

- **Vraie image :** `spiral staircase from above` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=spiral+staircase+from+above+filetype%3Abitmap)
- **À observer :** Marches continues, rambarde.

### 38. Métro

```text
Photo of a crowded subway carriage at rush hour, line map above the doors
```

- **Vraie image :** `subway train interior passengers` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=subway+train+interior+passengers+filetype%3Abitmap)
- **À observer :** Plan de ligne, mains sur les barres.

### 39. Façade parisienne

```text
Straight-on photo of a Haussmann building in Paris, balconies, zinc roof, shop on the ground floor
```

- **Vraie image :** `Haussmann building Paris facade` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=Haussmann+building+Paris+facade+filetype%3Abitmap)
- **À observer :** Alignement des fenêtres, enseigne.

### 40. Pont suspendu

```text
Photo of the Golden Gate Bridge emerging from fog, seen from the Marin side
```

- **Vraie image :** `Golden Gate Bridge fog` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=Golden+Gate+Bridge+fog+filetype%3Abitmap)
- **À observer :** Câbles, position des tours.

### 41. Bibliothèque

```text
Interior photo of an old library with long reading tables and green lamps, wide angle
```

- **Vraie image :** `library reading room` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=library+reading+room+filetype%3Abitmap)
- **À observer :** Livres, répétition des lampes.

### 42. Chantier

```text
Photo of a construction site with a tower crane and workers in hi-vis vests, overcast
```

- **Vraie image :** `construction site crane` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=construction+site+crane+filetype%3Abitmap)
- **À observer :** Géométrie de la grue, échafaudages.

## Objets, texte et nourriture

### 43. Montre

```text
Close-up photo of a mechanical wristwatch showing 4:37, scratched glass, steel bracelet
```

- **Vraie image :** `wristwatch closeup` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=wristwatch+closeup+filetype%3Abitmap)
- **À observer :** L'heure demandée : beaucoup d'images IA affichent 10 h 10.

### 44. Page de journal

```text
Photo of a folded printed newspaper on a cafe table, readable headline and columns, coffee stain
```

- **Vraie image :** `newspaper cafe table` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=newspaper+cafe+table+filetype%3Abitmap)
- **À observer :** Petits caractères.

### 45. Tableau noir

```text
Photo of a blackboard covered with a handwritten proof of the Pythagorean theorem, chalk dust
```

- **Vraie image :** `blackboard mathematics` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=blackboard+mathematics+filetype%3Abitmap)
- **À observer :** Exactitude du raisonnement.

### 46. Vélo

```text
Side view photo of an old touring bicycle leaning on a brick wall
```

- **Vraie image :** `bicycle leaning wall` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=bicycle+leaning+wall+filetype%3Abitmap)
- **À observer :** Chaîne, cadre, rayons.

### 47. Clavier

```text
Top view photo of a dirty French AZERTY keyboard, crumbs between the keys
```

- **Vraie image :** `AZERTY keyboard` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=AZERTY+keyboard+filetype%3Abitmap)
- **À observer :** Ordre des touches.

### 48. Échecs

```text
Photo of a chess game in progress on a wooden board, park table, two players' hands
```

- **Vraie image :** `chess game park` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=chess+game+park+filetype%3Abitmap)
- **À observer :** 64 cases, position plausible, deux rois.

### 49. Plat maison

```text
Badly lit smartphone photo of homemade lasagna in a used baking dish, kitchen counter
```

- **Vraie image :** `homemade lasagna` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=homemade+lasagna+filetype%3Abitmap)
- **À observer :** Difficile : pas de style publicitaire.

### 50. Étal de marché

```text
Photo of a fruit market stall with handwritten price tags in euros
```

- **Vraie image :** `market stall fruit prices` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=market+stall+fruit+prices+filetype%3Abitmap)
- **À observer :** Prix, écriture, fruits identifiables.

### 51. Verre d'eau

```text
Photo of a full glass of water with a straw on a windowsill, hard sunlight, caustics on the wood
```

- **Vraie image :** `glass of water straw refraction` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=glass+of+water+straw+refraction+filetype%3Abitmap)
- **À observer :** Réfraction de la paille, ombre.

### 52. Moteur ouvert

```text
Photo of an open car engine bay of a 1990s hatchback, dusty, cables and hoses
```

- **Vraie image :** `car engine bay` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=car+engine+bay+filetype%3Abitmap)
- **À observer :** Tuyaux qui mènent quelque part.

## Histoire et archives

### 53. Ouvriers 1930

```text
1930s black and white photo of construction workers eating lunch on a steel beam, city below, large format camera
```

- **Vraie image :** `construction workers steel beam 1930s` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=construction+workers+steel+beam+1930s+filetype%3Abitmap)
- **À observer :** Mains, câbles, perspective.

### 54. Tranchée 1916

```text
1916 black and white photograph of soldiers resting in a trench, mud, handheld camera, underexposed
```

- **Vraie image :** `trench soldiers 1916` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=trench+soldiers+1916+filetype%3Abitmap)
- **À observer :** Casques et uniformes de l'époque. À étiqueter comme généré.

### 55. Marché 1900

```text
1900 photograph of a Paris street market, horse carts, long exposure blur on moving people
```

- **Vraie image :** `Paris marché 1900` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=Paris+march%C3%A9+1900+filetype%3Abitmap)
- **À observer :** Affiches, vêtements.

### 56. Autochrome

```text
1910s autochrome color photograph of a woman with a parasol in a garden, visible starch grain, muted colors
```

- **Vraie image :** `autochrome 1910` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=autochrome+1910+filetype%3Abitmap)
- **À observer :** Le vrai paraît faux : couleur avant 1920.

### 57. Alunissage

```text
1969 Hasselblad photo of an astronaut on the lunar surface beside the lunar module, black sky, hard shadows, reseau crosses
```

- **Vraie image :** `Apollo 11 lunar surface` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=Apollo+11+lunar+surface+filetype%3Abitmap)
- **À observer :** Ombres, croix de repérage. À étiqueter comme généré.

### 58. Photo de famille 1975

```text
1975 faded color print of a family picnic next to a car, orange cast, rounded corners
```

- **Vraie image :** `family picnic 1970s` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=family+picnic+1970s+filetype%3Abitmap)
- **À observer :** Modèle de voiture, dérive de couleur.

## Espace et science

### 59. Nébuleuse

```text
Telescope image of a star-forming nebula with pillars of gas and dust, narrowband color palette, diffraction spikes
```

- **Vraie image :** `Pillars of Creation Webb` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=Pillars+of+Creation+Webb+filetype%3Abitmap)
- **À observer :** Le vrai est en couleurs assignées : bon sujet de discussion.

### 60. Jupiter

```text
Close view of Jupiter's southern hemisphere swirling clouds from a space probe
```

- **Vraie image :** `Jupiter Juno south` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=Jupiter+Juno+south+filetype%3Abitmap)
- **À observer :** Le vrai paraît faux.

### 61. Rover martien

```text
Photo of a Mars rover selfie on reddish rocky ground, dusty solar or nuclear power unit, hazy sky
```

- **Vraie image :** `Curiosity rover selfie` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=Curiosity+rover+selfie+filetype%3Abitmap)
- **À observer :** Nombre de roues (six).

### 62. Station spatiale

```text
Photo of an astronaut floating inside the International Space Station, laptops, cables, equipment everywhere
```

- **Vraie image :** `astronaut inside International Space Station` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=astronaut+inside+International+Space+Station+filetype%3Abitmap)
- **À observer :** Étiquettes, câbles, drapeaux.

### 63. Microscope

```text
Scanning electron micrograph of pollen grains, grayscale, scale bar
```

- **Vraie image :** `pollen scanning electron microscope` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=pollen+scanning+electron+microscope+filetype%3Abitmap)
- **À observer :** Barre d'échelle, relief.

### 64. Radiographie

```text
X-ray image of a human hand, front view, medical film
```

- **Vraie image :** `X-ray hand` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=X-ray+hand+filetype%3Abitmap)
- **À observer :** 27 os, phalanges.

## Vidéos

### 65. Marche dans la rue

```text
Handheld smartphone video of a woman walking her dog on a rainy street, continuous shot, natural sound, 8 seconds
```

- **Vraie vidéo :** `walking dog street` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=walking+dog+street+filetype%3Avideo)
- **À observer :** Pattes qui se croisent, laisse continue.

### 66. Verre renversé

```text
Static shot of a glass of water being knocked over on a wooden table, water spreading, real time, 5 seconds
```

- **Vraie vidéo :** `water spill slow motion` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=water+spill+slow+motion+filetype%3Avideo)
- **À observer :** Volume d'eau, écoulement.

### 67. Cuisine

```text
Close-up video of hands chopping an onion, knife noise, fixed camera, 8 seconds
```

- **Vraie vidéo :** `chopping vegetables` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=chopping+vegetables+filetype%3Avideo)
- **À observer :** Les morceaux doivent s'accumuler logiquement.

### 68. Basket

```text
Amateur video of a street basketball game, one shot scored, handheld, 8 seconds
```

- **Vraie vidéo :** `street basketball` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=street+basketball+filetype%3Avideo)
- **À observer :** Trajectoire, ballon qui traverse le filet.

### 69. Vagues

```text
Fixed camera video of waves breaking on rocks, wind noise, 10 seconds
```

- **Vraie vidéo :** `waves rocks` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=waves+rocks+filetype%3Avideo)
- **À observer :** Écume qui disparaît trop vite.

### 70. Interview

```text
Street interview of a passer-by answering a question about the weather, microphone in frame, 8 seconds
```

- **Vraie vidéo :** `street interview` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=street+interview+filetype%3Avideo)
- **À observer :** Synchronisation des lèvres, dents.

### 71. Gymnastique

```text
Phone video of a gymnast doing a cartwheel in a gym, one continuous shot, 5 seconds
```

- **Vraie vidéo :** `gymnastics cartwheel` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=gymnastics+cartwheel+filetype%3Avideo)
- **À observer :** Membres pendant la rotation.

### 72. Train

```text
Video of a train arriving at a small station, people waiting, fixed camera, 10 seconds
```

- **Vraie vidéo :** `train arriving station` · [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?ns6=1&search=train+arriving+station+filetype%3Avideo)
- **À observer :** Texte sur le train, figurants constants.
