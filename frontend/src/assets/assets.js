// Local image assets extracted from Stitch HTML.
// Note: 4 images in the Stitch HTML were hosted on lh3.googleusercontent.com/aida/...
// and require browser session cookies to download (hort_cumin, mosaic_cargo_plane,
// fert_crop_protection); those fall back to the closest local Stitch images below.

import logoNavbar from './images/logo-at-02-686993.png'
import logoFooter from './images/logo-at-01-18c841.png'

import heroPortLogistics from './images/hero_port_logistics.jpg'
import aboutPortShip from './images/about_port_ship.jpg'
import prodSteelStraps from './images/prod_steel_straps.jpg'
import prodFertilizers from './images/prod_fertilizers.jpg'
import prodNutrition from './images/prod_nutrition.jpg'
import prodSeafood from './images/prod_seafood.jpg'
import prodHorticulture from './images/prod_horticulture.jpg'
import prodAgriFoods from './images/prod_agri_foods.jpg'
import mosaicContainers from './images/mosaic_containers.jpg'
import boduppalMap from './images/boduppal_map.jpg'

// Steel Straps
import heroSteelStraps from './images/hero_steel_straps.jpg'
import steelSealsClips from './images/steel_seals_clips.jpg'
import steelPackedBundles from './images/steel_packed_bundles.jpg'

// Fertilizers & Agri Inputs
import heroFertilizers from './images/hero_fertilizers.jpg'
import fertUrea from './images/fert_urea.jpg'
import fertDap from './images/fert_dap.jpg'
import fertMop from './images/fert_mop.jpg'
import fertNpk from './images/fert_npk.jpg'
import fertOrganic from './images/fert_organic.jpg'
import fertMicronutrients from './images/fert_micronutrients.jpg'
import fertSoilConditioners from './images/fert_soil_conditioners.jpg'
import fertWaterSoluble from './images/fert_water_soluble.jpg'

// Nutrition & Healthcare
import heroNutrition from './images/hero_nutrition.jpg'
import nutriVitamins from './images/nutri_vitamins.jpg'
import nutriImmunity from './images/nutri_immunity.jpg'
import nutriBeauty from './images/nutri_beauty.jpg'
import nutriSports from './images/nutri_sports.jpg'
import nutriWeight from './images/nutri_weight.jpg'
import nutriHeartJoint from './images/nutri_heart_joint.jpg'
import nutriGut from './images/nutri_gut.jpg'
import nutriFertility from './images/nutri_fertility.jpg'
import nutriBrainSleep from './images/nutri_brain_sleep.jpg'

// Sea & Aquatic Foods
import heroSeafood from './images/hero_seafood.jpg'
import seafoodFreshFish from './images/seafood_fresh_fish.jpg'
import seafoodCrab from './images/seafood_crab.jpg'
import seafoodSquid from './images/seafood_squid.jpg'
import seafoodMusselsClams from './images/seafood_mussels_clams.jpg'
import seafoodOctopus from './images/seafood_octopus.jpg'
import seafoodFillets from './images/seafood_fillets.jpg'
import seafoodValueAdded from './images/seafood_value_added.jpg'
import seafoodFrozen from './images/seafood_frozen.jpg'

// Horticultural Products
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
import hortStarAnise from './images/hort_star_anise.jpg'
import hortRedChillies from './images/hort_red_chillies.jpg'
import hortTurmeric from './images/hort_turmeric.jpg'
import hortCoriander from './images/hort_coriander.jpg'
import hortFenugreek from './images/hort_fenugreek.jpg'

// Processed & Agri Foods
import heroAgriFoods from './images/hero_agrifoods.jpg'
import agriRice from './images/agri_rice.jpg'
import agriWheat from './images/agri_wheat.jpg'
import agriPulses from './images/agri_pulses.jpg'
import agriOils from './images/agri_oils.jpg'
import agriSpices from './images/agri_spices.jpg'
import agriFruits from './images/agri_fruits.jpg'
import agriVegetables from './images/agri_vegetables.jpg'
import agriNuts from './images/agri_nuts.jpg'
import agriPickles from './images/agri_pickles.jpg'

export const IMAGES = {
  logoNavbar,
  logoFooter,

  // Home
  heroPortLogistics,
  aboutPortShip,
  prodSteelStraps,
  prodFertilizers,
  prodNutrition,
  prodSeafood,
  prodHorticulture,
  prodAgriFoods,
  mosaicContainers,
  mosaicCargoPlane: aboutPortShip,
  packagingWarehouse: steelPackedBundles,
  boduppalMap,

  // Steel Straps
  heroSteelStraps,
  steelSealsClips,
  steelPackedBundles,

  // Fertilizers & Agri Inputs
  heroFertilizers,
  fertUrea,
  fertDap,
  fertMop,
  fertNpk,
  fertOrganic,
  fertMicronutrients,
  fertSoilConditioners,
  fertWaterSoluble,
  fertCropProtection: heroFertilizers,

  // Nutrition & Healthcare
  heroNutrition,
  nutriVitamins,
  nutriImmunity,
  nutriBeauty,
  nutriSports,
  nutriWeight,
  nutriHeartJoint,
  nutriGut,
  nutriFertility,
  nutriBrainSleep,

  // Sea & Aquatic Foods
  heroSeafood,
  seafoodFreshFish,
  seafoodCrab,
  seafoodSquid,
  seafoodMusselsClams,
  seafoodOctopus,
  seafoodFillets,
  seafoodValueAdded,
  seafoodFrozen,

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
  hortStarAnise,
  hortRedChillies,
  hortTurmeric,
  hortCumin: hortCinnamon,
  hortCoriander,
  hortFenugreek,

  // Processed & Agri Foods
  heroAgriFoods,
  agriRice,
  agriWheat,
  agriPulses,
  agriOils,
  agriSpices,
  agriFruits,
  agriVegetables,
  agriNuts,
  agriPickles,
}
