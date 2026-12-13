export class Experiments {
  #assignments = new Map();

  constructor(experiments) {
    this.experiments = new Map(experiments.map((e) => [e.name, e]));
  }

  // variantFor puts a user in one of an experiment's variants, in proportion
  // to the variants' weights. A user always gets the same variant once
  // assigned.
  variantFor(experimentName, userId) {
    const experiment = this.experiments.get(experimentName);
    if (!experiment) {
      throw new Error(`no experiment called "${experimentName}"`);
    }
    if (!experiment.running) {
      return experiment.variants[0].name;
    }

    const key = `${experimentName}:${userId}`;
    if (!this.#assignments.has(key)) {
      const total = experiment.variants.reduce((sum, v) => sum + v.weight, 0);
      let roll = Math.random() * total;
      const chosen = experiment.variants.find((v) => (roll -= v.weight) < 0) ?? experiment.variants.at(-1);
      this.#assignments.set(key, chosen.name);
    }
    return this.#assignments.get(key);
  }
}
