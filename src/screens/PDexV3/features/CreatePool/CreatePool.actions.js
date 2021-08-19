import TYPES from '@screens/PDexV3/features/CreatePool/CreatePool.constant';
import {parseInputWithText, pDexV3Selector} from '@screens/PDexV3';
import {ExHandler} from '@services/exception';
import {inputTokenSelector, outputTokenSelector} from '@screens/PDexV3/features/CreatePool/CreatePool.selector';

const actionUpdateCreatePoolValue = (payload) => ({
  type: TYPES.ACTION_UPDATE_CREATE_POOL_VALUE,
  payload,
});
const actionSetInputTokenIDStr = (payload) => ({
  type: TYPES.ACTION_SET_INPUT_TOKEN_IDSTR,
  payload,
});
const actionSetOutputTokenIDStr = (payload) => ({
  type: TYPES.ACTION_SET_OUTPUT_TOKEN_IDSTR,
  payload,
});
const actionChangeInput = (newInput) => async (dispatch, getState) => {
  try {
    const state = getState();
    const inputToken = inputTokenSelector(state);
    const inputValue = parseInputWithText({ text: newInput, token: inputToken });
    dispatch(actionUpdateCreatePoolValue({ inputText: newInput, inputValue }));
  } catch (error) {
    new ExHandler(error).showErrorToast();
  }
};
const actionChangeOutput = (newOutput) => async (dispatch, getState) => {
  try {
    const state = getState();
    const outputToken = outputTokenSelector(state);
    const outputValue = parseInputWithText({ text: newOutput, token: outputToken });
    dispatch(actionUpdateCreatePoolValue({ outputText: newOutput, outputValue }));
  } catch (error) {
    new ExHandler(error).showErrorToast();
  }
};
const actionChangeInputTokenIDStr = (tokenID) => async (dispatch, getState) => {
  try {
    const state = getState();
    const inputToken = inputTokenSelector(state);
    const outputToken = outputTokenSelector(state);
    if (tokenID === outputToken?.tokenId) {
      dispatch(actionSetOutputTokenIDStr(inputToken?.tokenId));
    }
    dispatch(actionSetInputTokenIDStr(tokenID));
  } catch (error) {
    new ExHandler(error).showErrorToast();
  }
};
const actionChangeOutputTokenIDStr = (tokenID) => async (dispatch, getState) => {
  try {
    const state = getState();
    const inputToken = inputTokenSelector(state);
    const outputToken = outputTokenSelector(state);
    if (tokenID === inputToken?.tokenId) {
      dispatch(actionSetInputTokenIDStr(outputToken?.tokenId));
    }
    dispatch(actionSetOutputTokenIDStr(tokenID));
  } catch (error) {
    new ExHandler(error).showErrorToast();
  }
};
export default ({
  actionChangeInput,
  actionChangeOutput,
  actionChangeInputTokenIDStr,
  actionChangeOutputTokenIDStr,
});
