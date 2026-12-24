// Local image assets extracted from Stitch HTML.
// Note: 12 images in the Stitch HTML were hosted on lh3.googleusercontent.com/aida/...
// and require browser session cookies to download; those are mapped to the closest
// local Stitch images below and documented in the final checklist.

import logoMain from './images/logo-at-02-686993.png'
import heroPortLogistics from './images/hero_port_logistics.jpg'
import aboutPortShip from './images/about_port_ship.jpg'
import prodSteelStraps from './images/prod_steel_straps.jpg'
import prodFertilizers from './images/prod_fertilizers.jpg'
import prodNutrition from './images/prod_nutrition.jpg'
import prodSeafood from './images/prod_seafood.jpg'

import heroSeafood from './images/hero_seafood.jpg'
import seafoodFreshFish from './images/seafood_fresh_fish.jpg'
import seafoodCrab from './images/seafood_crab.jpg'
import seafoodSquid from './images/seafood_squid.jpg'
import seafoodMusselsClams from './images/seafood_mussels_clams.jpg'
import seafoodOctopus from './images/seafood_octopus.jpg'
import seafoodFillets from './images/seafood_fillets.jpg'
import seafoodValueAdded from './images/seafood_value_added.jpg'

import heroHorticulture from './images/hero_horticulture.jpg'
import hortAlmonds from './images/hort_almonds.jpg'
import hortCashews from './images/hort_cashews.jpg'
import hortWalnuts from './images/hort_walnuts.jpg'
import hortPistachios from './images/hort_pistachios.jpg'
import hortRaisins from './images/hort_raisins.jpg'
import hortBlackPepper from './images/hort_black_pepper.jpg'
import hortCardamom from './images/hort_cardamom.jpg'
import hortCinnamon from './images/hort_cinnamon.jpg'
import hortCloves from './images/hort_cloves.jpg'

export const IMAGES = {
  logoNavbar: logoMain,
  // Fallback for lh3-hosted footer logo (logo-at-01-18c841.png)
  logoFooter: logoMain,

  heroPortLogistics,
  aboutPortShip,
  prodSteelStraps,
  prodFertilizers,
  prodNutrition,
  prodSeafood,

  // Fallbacks for lh3-hosted Home images
  prodHorticulture: heroHorticulture,
  prodAgriFoods: prodFertilizers,
  mosaicContainers: heroPortLogistics,
  mosaicCargoPlane: aboutPortShip,

  // Sea & Aquatic Foods
  heroSeafood,
  seafoodFreshFish,
  seafoodCrab,
  seafoodSquid,
  seafoodMusselsClams,
  seafoodOctopus,
  seafoodFillets,
  seafoodValueAdded,
  // Fallback for lh3-hosted seafood_frozen.jpg
  seafoodFrozen: seafoodValueAdded,

  // Horticultural Products
  heroHorticulture,
  hortAlmonds,
  hortCashews,
  hortWalnuts,
  hortPistachios,
  hortRaisins,
  hortBlackPepper,
  hortCardamom,
  hortCinnamon,
  hortCloves,
  // Fallbacks for lh3-hosted spice images
  hortStarAnise: hortCloves,
  hortRedChillies: hortBlackPepper,
  hortTurmeric: hortCardamom,
  hortCumin: hortCinnamon,
  hortCoriander: hortCardamom,
  hortFenugreek: hortRaisins,
}
