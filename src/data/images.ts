import coffeeFlatwhite from "@/assets/coffee-flatwhite.png";
import coffeeOatlatte from "@/assets/coffee-oatlatte.png";
import coffeeColdbrew from "@/assets/coffee-coldbrew.png";
import coffeeCold from "@/assets/coffee-cold.png";
import teaMatcha from "@/assets/tea-matcha.png";
import pastryCroissant from "@/assets/pastry-croissant.png";
import pastryPainchocolat from "@/assets/pastry-painchocolat.png";
import pastryCinnamonroll from "@/assets/pastry-cinnamonroll.png";
import breakfastToast from "@/assets/breakfast-toast.png";
import breakfastGranola from "@/assets/breakfast-granola.png";
import smoothieBerry from "@/assets/smoothie-berry.png";
import shakeChocolate from "@/assets/shake-chocolate.png";
import snackSandwich from "@/assets/snack-sandwich.png";
import dessertBrownie from "@/assets/dessert-brownie.png";

const imageMap: Record<string, string> = {
  "1": coffeeFlatwhite,
  "2": coffeeOatlatte,
  "3": coffeeColdbrew,
  "6": teaMatcha,
  "9": pastryCroissant,
  "10": breakfastToast,
  "11": breakfastGranola,
  "12": smoothieBerry,
  "13": pastryPainchocolat,
  "14": pastryCinnamonroll,
  "18": coffeeCold,
  "19": coffeeCold,
  "22": shakeChocolate,
  "23": shakeChocolate,
  "26": snackSandwich,
  "27": snackSandwich,
  "31": dessertBrownie,
};

export function getItemImage(id: string): string | undefined {
  return imageMap[id];
}
