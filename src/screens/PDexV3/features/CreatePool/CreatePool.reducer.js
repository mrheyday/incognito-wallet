import TYPES from '@screens/PDexV3/features/CreatePool/CreatePool.constant';

const initialState = {
  inputTokenID: '',
  outputTokenID: '',
  inputText: '',
  inputValue: 0,
  outputText: '',
  outputValue: 0
};

const createPoolReducer = (state = initialState, action) => {
  switch (action.type) {
  case TYPES.ACTION_UPDATE_CREATE_POOL_VALUE: {
    return {
      ...state,
      ...action?.payload,
    };
  }
  case TYPES.ACTION_SET_INPUT_TOKEN_IDSTR: {
    return {
      ...state,
      inputTokenID: action?.payload,
    };
  }
  case TYPES.ACTION_SET_OUTPUT_TOKEN_IDSTR: {
    return {
      ...state,
      outputTokenID: action?.payload,
    };
  }
  default:
    return state;
  }
};

export default createPoolReducer;
