import json
from dataclasses import asdict, dataclass

# kcal and grams of protein per 100g.
NUTRITION = {
    "plain flour": (364, 10.3),
    "butter": (717, 0.9),
    "caster sugar": (387, 0.0),
    "egg": (143, 12.6),
    "milk": (42, 3.4),
    "blueberries": (57, 0.7),
}

GRAMS_PER_OUNCE = 28.35


@dataclass
class Ingredient:
    name: str
    grams: float


@dataclass
class Recipe:
    title: str
    serves: int
    ingredients: list[Ingredient]
    method: list[str]

    def scaled(self, serves: int) -> "Recipe":
        factor = serves / self.serves
        return Recipe(
            self.title,
            serves,
            [Ingredient(i.name, round(i.grams * factor, 1)) for i in self.ingredients],
            list(self.method),
        )

    def nutrition_per_serving(self) -> dict[str, float]:
        kcal = protein = 0.0
        for i in self.ingredients:
            per_100 = NUTRITION.get(i.name)
            if per_100 is None:
                raise ValueError(f"no nutrition data for {i.name!r}")
            kcal += per_100[0] * i.grams / 100
            protein += per_100[1] * i.grams / 100
        return {"kcal": round(kcal / self.serves), "protein_g": round(protein / self.serves, 1)}

    def to_markdown(self, imperial: bool = False) -> str:
        lines = [f"# {self.title}", "", f"Serves {self.serves}", "", "## Ingredients", ""]
        for i in self.ingredients:
            amount = f"{i.grams / GRAMS_PER_OUNCE:.1f}oz" if imperial else f"{i.grams:g}g"
            lines.append(f"- {amount} {i.name}")
        lines += ["", "## Method", ""]
        lines += [f"{n}. {step}" for n, step in enumerate(self.method, 1)]
        n = self.nutrition_per_serving()
        lines += ["", f"_Per serving: {n['kcal']} kcal, {n['protein_g']}g protein_"]
        return "\n".join(lines)

    def save(self, path: str) -> None:
        with open(path, "w", encoding="utf-8") as f:
            json.dump(asdict(self), f, indent=2)

    @classmethod
    def load(cls, path: str) -> "Recipe":
        with open(path, encoding="utf-8") as f:
            data = json.load(f)
        data["ingredients"] = [Ingredient(**i) for i in data["ingredients"]]
        return cls(**data)
