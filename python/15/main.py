import os
import tempfile

from recipe import Ingredient, Recipe

pancakes = Recipe(
    title="Blueberry pancakes",
    serves=4,
    ingredients=[
        Ingredient("plain flour", 200),
        Ingredient("milk", 300),
        Ingredient("egg", 100),
        Ingredient("butter", 25),
        Ingredient("caster sugar", 20),
        Ingredient("blueberries", 150),
    ],
    method=[
        "Whisk the flour, sugar, eggs and milk into a smooth batter.",
        "Stir in the blueberries.",
        "Fry ladlefuls in butter for 2 minutes a side.",
    ],
)

print(pancakes.to_markdown())
print()
print(pancakes.scaled(2).to_markdown(imperial=True))

with tempfile.TemporaryDirectory() as tmp:
    path = os.path.join(tmp, "pancakes.json")
    pancakes.scaled(6).save(path)
    loaded = Recipe.load(path)
    print()
    print(f"reloaded: {loaded.title}, serves {loaded.serves}, {loaded.ingredients[0].grams:g}g flour")

try:
    Recipe("Toast", 1, [Ingredient("bread", 40)], ["Toast it."]).to_markdown()
except ValueError as e:
    print("error:", e)
