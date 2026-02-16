import { Tokens } from "../lexer";
import { others } from "./others";
import { functions } from "./functions";

export interface Ast {
  type?: string;
  body?: Ast[];
  operator?: string;
  left?: Ast;
  right?: Ast;
  value?: string;
  args?: Ast[];
}

export function parser(tokens: Tokens[], isVars: boolean) {
  const astProgram: Ast = {
    type: "PROGRAM",
    body: [],
  };

  let index: number = 0;

  const next = (type: string) => {
    if (!tokens[index]) {
      throw new Error(`§cUnexpected '${tokens[index - 1].value}' token.`);
    }

    if (tokens[index].type !== type) {
      throw new Error(`§cUnexpected '${tokens[index].value}'§c token.`);
    }

    return tokens[index++];
  };

  const peek = () => {
    if (index >= tokens.length) return "EOF";
    return tokens[index].type;
  };

  const variable = (): Ast => {
    const left = next("IDENTIFIER");

    if (peek() === "LEFT_PAREN") {
      next("LEFT_PAREN");
      const args: Ast[] = [plusMinus()];

      while (true) {
        if (peek() !== "COMMA") break;
        next(peek());
        args.push(plusMinus());
      }

      next("RIGHT_PAREN");

      const ast: Ast = {
        type: "VARFUNC",
        operator: next("ASSIGN").value,
        left: {
          type: "IDEFUNC",
          value: left.value,
          args,
        },
        right: plusMinus(),
      };

      if (peek() === "END") next("END");

      return ast;
    }

    const ast: Ast = {
      type: "VARIABLE",
      operator: next("ASSIGN").value,
      left,
      right: plusMinus(),
    };

    if (peek() === "END") next("END");

    return ast;
  };

  const plusMinus = (): Ast => {
    let ast: Ast = multiplyDivider();

    while (true) {
      if (peek() !== "PLUS" && peek() !== "MINUS") break;
      ast = {
        type: "OPERATION",
        operator: next(peek()).value,
        left: ast,
        right: multiplyDivider(),
      };
    }

    return ast;
  };

  const multiplyDivider = (): Ast => {
    let ast: Ast = minus();

    while (true) {
      if (peek() !== "MULTIPLY" && peek() !== "DIVIDER") break;
      ast = {
        type: "OPERATION",
        operator: next(peek()).value,
        left: ast,
        right: minus(),
      };
    }

    return ast;
  };

  const minus = (): Ast => {
    if (peek() !== "MINUS") return expoRoot();

    return {
      type: "UNI_OPERATION",
      operator: next("MINUS").value,
      left: minus(),
    };
  };

  const expoRoot = (): Ast => {
    let ast: Ast = factorPercent();

    while (true) {
      if (peek() !== "EXPO" && peek() !== "ROOT") break;
      ast = {
        type: "OPERATION",
        operator: next(peek()).value,
        left: ast,
        right: factorPercent(),
      };
    }

    return ast;
  };

  const factorPercent = (): Ast => {
    let ast: Ast = expression();

    while (true) {
      if (peek() !== "FACTOR" && peek() !== "PERCENT") break;
      ast = {
        type: "UNI_OPERATION",
        operator: next(peek()).value,
        left: ast,
      };
    }

    return ast;
  };

  const expression = (): Ast => {
    if (others[peek()]) {
      return others[peek()]({
        next,
        plusMinus,
        peek,
      });
    }

    if (functions[peek()]) {
      return functions[peek()]({
        next,
        plusMinus,
        peek,
      });
    }

    const { type, value } = next("NUMBER");

    return {
      type,
      value,
    };
  };

  while (true) {
    if (peek() === "EOF") break;
    astProgram.body?.push(isVars ? variable() : plusMinus());
  }

  return astProgram;
}
