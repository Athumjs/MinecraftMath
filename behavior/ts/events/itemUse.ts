import { world } from "@minecraft/server";
import { ModalFormData } from "@minecraft/server-ui";

const docs: Record<string, string[]> = {
  operations: [
    "§a'+' - addition operator",
    "§a'-' - subtraction operator",
    "§a'*' - multiplication operator",
    "§a'/' - division operator",
    "§a'#' - root operator",
    "§b  - 'a # b' - returns the a-th root of b",
    "§a'^' - exponentiation operator",
    "§a'%%' - percentage suffix",
    "§a'!' - factorial suffix",
  ],

  functions: [
    "§a'sin(x)' - cosine function",
    "§b  - returns the sine of x (x in radians)",
    "§a'cos(x)' - sine function",
    "§b  - returns the cosine of x (x in radians)",
    "§a'tan(x)' - tangent function",
    "§b  - returns the tangent of x (x in radians)",
    "§a'hypot(x, y)' - hypotenuse function",
    "§b  - returns sqrt(x² + y²)",
    "§a'floor(x)' - floor function",
    "§b  - returns the greatest integer less than or equal to x",
    "§a'round(x)' - round function",
    "§b  - returns x rounded to the nearest integer",
    "§a'random()' - random function",
    "§b  - returns a random value in the range (0, 1)",
  ],

  variables: [
    "§a'x = value;' - variable assignment",
    "§b  - assigns a value to a variable",
    "§a'f(x, y) = expression;' - function definition",
    "§b  - defines a function with parameters",
  ],
};

world.afterEvents.itemUse.subscribe((ev) => {
  if (ev.itemStack.typeId !== "jj:math") return;

  const form = new ModalFormData();
  form.title("Math");

  form.textField("Math", "Ex. 1+1");
  form.textField("Variables", "Ex. a=1");

  form.label("Math operations:");

  for (const doc of docs.operations) {
    form.label(doc);
  }

  form.divider();

  form.label("Math functions:");

  for (const doc of docs.functions) {
    form.label(doc);
  }

  form.divider();

  form.label("Math variables:");

  for (const doc of docs.variables) {
    form.label(doc);
  }

  form.show(ev.source).then(({ canceled, formValues }) => {
    if (canceled || !formValues) return;

    ev.source.runCommand(
      `/math ${JSON.stringify(formValues[0])} ${JSON.stringify(formValues[1])}`,
    );
  });
});
