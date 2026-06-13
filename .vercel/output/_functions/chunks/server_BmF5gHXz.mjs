import { aZ as pipelineSymbol, e as AstroError, b as ActionCalledFromServerError } from './params-and-props_BFBy1J_Y.mjs';
import { c as createActionsProxy } from './entrypoint_CFHhvMLP.mjs';

const actions = createActionsProxy({
  handleAction: async (param, path, context) => {
    const pipeline = context ? Reflect.get(context, pipelineSymbol) : void 0;
    if (!pipeline) {
      throw new AstroError(ActionCalledFromServerError);
    }
    const action = await pipeline.getAction(path);
    if (!action) throw new Error(`Action not found: ${path}`);
    return action.bind(context)(param);
  }
});

export { actions as a };
