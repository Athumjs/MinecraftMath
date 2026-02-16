# MinecraftMath

Math in Minecraft

> This project is an experiment and contains bugs.

## Documentation

```ts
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
```

## Using

```bash
git clone --depth 1 https://github.com/Athumjs/minecraftmath.git
cd minecraftmath
```

> Move the **behavior** and **resource** folders to **behavior_packs** and **resource_packs** in your game. Open a world with this addon and use the **/math** command or pick up the **Math** item in creative mode.

## Examples

```
/math "10 + 10"
```

```
/math "a" "a = 10 + 10"
```

```
/math "a(10, 10)" "a(x, y) = x + y"
```
