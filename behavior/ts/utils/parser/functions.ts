import { Tokens } from "../lexer";
import { Ast } from "./parser";

interface Props {
  next: (type: string) => Tokens;
  plusMinus: () => Ast;
  peek: () => string;
}

export const functions: Record<string, (props: Props) => Ast> = {
  SIN: ({ next, plusMinus }) => {
    const operator = next("SIN").value;
    next("LEFT_PAREN");
    const ast = plusMinus();
    next("RIGHT_PAREN");

    return {
      type: "FUNCTION",
      operator,
      args: [ast],
    };
  },

  COS: ({ next, plusMinus }) => {
    const operator = next("COS").value;
    next("LEFT_PAREN");
    const ast = plusMinus();
    next("RIGHT_PAREN");

    return {
      type: "FUNCTION",
      operator,
      args: [ast],
    };
  },

  TAN: ({ next, plusMinus }) => {
    const operator = next("TAN").value;
    next("LEFT_PAREN");
    const ast = plusMinus();
    next("RIGHT_PAREN");

    return {
      type: "FUNCTION",
      operator,
      args: [ast],
    };
  },

  HYPOT: ({ next, plusMinus, peek }) => {
    const operator = next("HYPOT").value;
    next("LEFT_PAREN");
    const args: Ast[] = [plusMinus()];

    while (true) {
      if (peek() !== "COMMA") break;
      next(peek());
      args.push(plusMinus());
    }

    next("RIGHT_PAREN");

    return {
      type: "FUNCTION",
      operator,
      args,
    };
  },

  FLOOR: ({ next, plusMinus }) => {
    const operator = next("FLOOR").value;
    next("LEFT_PAREN");
    const ast = plusMinus();
    next("RIGHT_PAREN");

    return {
      type: "FUNCTION",
      operator,
      args: [ast],
    };
  },

  ROUND: ({ next, plusMinus }) => {
    const operator = next("ROUND").value;
    next("LEFT_PAREN");
    const ast = plusMinus();
    next("RIGHT_PAREN");

    return {
      type: "FUNCTION",
      operator,
      args: [ast],
    };
  },
};
