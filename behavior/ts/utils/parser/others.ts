import { Tokens } from "../lexer";
import { Ast } from "./parser";

interface Props {
  next: (type: string) => Tokens;
  plusMinus: () => Ast;
  peek: () => string;
}

export const others: Record<string, (props: Props) => Ast> = {
  LEFT_PAREN: ({ next, plusMinus }) => {
    next("LEFT_PAREN");
    const ast = plusMinus();
    next("RIGHT_PAREN");

    return ast;
  },

  PI: ({ next }) => {
    next("PI");
    return {
      type: "PI",
    };
  },

  RANDOM: ({ next }) => {
    next("RANDOM");
    next("LEFT_PAREN");
    next("RIGHT_PAREN");

    return {
      type: "RANDOM",
    };
  },

  IDENTIFIER: ({ next, peek, plusMinus }) => {
    const value = next("IDENTIFIER").value;

    if (peek() === "LEFT_PAREN") {
      next("LEFT_PAREN");
      const args: Ast[] = [plusMinus()];

      while (true) {
        if (peek() !== "COMMA") break;
        next(peek());
        args.push(plusMinus());
      }

      next("RIGHT_PAREN");

      return {
        type: "IDEFUNC",
        value,
        args,
      };
    }

    return {
      type: "IDENTIFIER",
      value: value,
    };
  },
};
