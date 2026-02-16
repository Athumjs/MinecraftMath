import { world } from "@minecraft/server";
import { Variable } from "../commands/math/math";
import { Ast } from "./parser/parser";

export function evaluator(
  ast: Ast,
  variables: Record<string, Variable>,
): number {
  if (ast.type === "PROGRAM") {
    let result = 0;

    ast.body?.forEach((node) => {
      result = evaluator(node, variables);
    });

    return result;
  }

  if (ast.type === "NUMBER") return Number(ast.value);
  if (ast.type === "PI") return Math.PI;
  if (ast.type === "RANDOM") return Math.random();

  if (ast.type === "VARIABLE") {
    const result = evaluator(ast.right!, variables);
    const identifier = ast.left?.value;
    variables[identifier!] = {
      type: "VARIABLE",
      var: result,
    };
    return 0;
  }

  if (ast.type === "VARFUNC") {
    const identifier = ast.left?.value;

    const args = ast.left?.args;

    variables[identifier!] = {
      type: "FUNCTION",
      func: (argsFunc) => {
        for (let i = 0; i < args!.length; i++) {
          if (!argsFunc[i]) {
            throw new Error(`§cUnexpected '${args![i].value}'`);
          }

          variables[args![i].value!] = {
            type: "VARIABLE",
            var: evaluator(argsFunc[i], variables),
          };
        }

        const result = evaluator(ast.right!, variables);
        return result;
      },
    };
    return 0;
  }

  if (ast.type === "IDENTIFIER") {
    if (!variables[ast.value!] || variables[ast.value!].type !== "VARIABLE") {
      throw new Error(`§c'${ast.value}' is not defined`);
    }

    return Number(variables[ast.value!].var);
  }

  if (ast.type === "IDEFUNC") {
    if (!variables[ast.value!] || variables[ast.value!].type !== "FUNCTION") {
      throw new Error(`§c'${ast.value}' is not defined`);
    }

    return Number(variables[ast.value!].func?.(ast.args!));
  }

  if (ast.type === "UNI_OPERATION") {
    const value = evaluator(ast.left!, variables);
    return uniOperators[ast.operator!](value);
  }

  if (ast.type === "FUNCTION") {
    const value = ast.args?.map((arg) => evaluator(arg, variables))!;
    return functions[ast.operator!](value);
  }

  const left = ast.left ? evaluator(ast.left, variables) : 0;
  const right = ast.right ? evaluator(ast.right, variables) : 0;

  return Number(biOperators[ast.operator!](left, right).toFixed(10));
}

type BiOperators = Record<string, (left: number, right: number) => number>;

const biOperators: BiOperators = {
  "+": (left, right) => {
    return left + right;
  },

  "-": (left, right) => {
    return left - right;
  },

  "*": (left, right) => {
    return left * right;
  },

  "/": (left, right) => {
    return left / right;
  },

  "^": (left, right) => {
    return left ** right;
  },

  "#": (left, right) => {
    const raiz = 1 / left;
    return right ** raiz;
  },
};

type UniOperators = Record<string, (value: number) => number>;

const uniOperators: UniOperators = {
  "!": (value) => {
    if (value.toString().includes(".")) {
      throw new Error(`§cUnexpected '${value}' float number.`);
    }

    if (value > 100) {
      throw new Error(`§c'${value}' > 100`);
    }

    let result = 1;

    for (let i = 2; i <= value; i++) {
      result *= i;
    }

    return result;
  },

  "-": (value) => {
    return -value;
  },

  "%": (value) => {
    return value / 100;
  },
};

type Functions = Record<string, (values: number[]) => number>;

const functions: Functions = {
  sin: (values) => {
    return Math.sin(values[0]);
  },

  cos: (values) => {
    return Math.cos(values[0]);
  },

  tan: (values) => {
    return Math.tan(values[0]);
  },

  hypot: (values) => {
    return Math.hypot(...values);
  },

  floor: (values) => {
    return Math.floor(values[0]);
  },

  round: (values) => {
    return Math.round(values[0]);
  },
};
