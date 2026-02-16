import {
  CommandPermissionLevel,
  CustomCommand,
  CustomCommandParamType,
  Player,
  system,
} from "@minecraft/server";
import { varsFunc } from "./varsFunc";
import { mathFunc } from "./mathFunc";
import { Ast } from "../../utils/parser/parser";

const command: CustomCommand = {
  name: "jj:math",
  description: "math operations",
  permissionLevel: CommandPermissionLevel.Any,
  mandatoryParameters: [
    {
      name: "math",
      type: CustomCommandParamType.String,
    },
  ],
  optionalParameters: [
    {
      name: "variables",
      type: CustomCommandParamType.String,
    },
  ],
};

export interface Variable {
  type: "FUNCTION" | "VARIABLE";
  var?: number;
  func?: (arg: Ast[]) => number;
}

const variables: Record<string, Record<string, Variable>> = {};

system.beforeEvents.startup.subscribe(({ customCommandRegistry }) => {
  customCommandRegistry.registerCommand(
    command,
    (ev, math: string, vars: string) => {
      if (ev.sourceEntity?.typeId !== "minecraft:player") return;
      const player = ev.sourceEntity as Player;

      try {
        if (!math) {
          throw new Error("§cInput invalid.");
        }

        variables[player.name] = {};
        if (vars) varsFunc(vars, variables[player.name]);

        const data = mathFunc(math, variables[player.name]);
        player.sendMessage(`>> §g${data}`);
      } catch (err) {
        player.sendMessage((err as { message: string }).message);
        return {
          status: 1,
        };
      }

      return {
        status: 0,
      };
    },
  );
});
