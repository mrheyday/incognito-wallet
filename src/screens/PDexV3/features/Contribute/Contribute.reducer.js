import TYPES from '@screens/PDexV3/features/Contribute/Contribute.constant';

const initialState = {
  isFetching: false,
  isFetched: false,
  isFetchingBalance: false,
  isFetchedBalance: false,
  poolId: '',
  poolDetail: undefined,
  inputText: '',
  inputValue: 0,
  inputBalance: undefined,
  outputText: '',
  outputValue: 0,
  outputBalance: undefined
};

const contributeReducer = (state = initialState, action) => {
  switch (action.type) {
  case TYPES.ACTION_FETCHING: {
    return {
      ...state,
      isFetching: true,
      isFetched: false
    };
  }
  case TYPES.ACTION_FETCHED: {
    return {
      ...state,
      isFetching: false,
      isFetched: true
    };
  }
  case TYPES.ACTION_FETCH_FAIL: {
    return {
      ...state,
      isFetching: false,
      isFetched: false
    };
  }
  case TYPES.ACTION_FETCHING_BALANCE: {
    return {
      ...state,
      isFetchingBalance: true,
      isFetchedBalance: false,
    };
  }
  case TYPES.ACTION_FETCHED_BALANCE: {
    return {
      ...state,
      isFetchingBalance: false,
      isFetchedBalance: true,
    };
  }
  case TYPES.ACTION_UPDATE_POOL_ID: {
    return {
      ...state,
      poolId: action.payload,
    };
  }
  case TYPES.ACTION_UPDATE_POOL_DETAIL: {
    return {
      ...state,
      poolDetail: action.payload,
    };
  }
  case TYPES.ACTION_UPDATE_CONTRIBUTE_VALUE: {
    return {
      ...state,
      ...action.payload
    };
  }
  case TYPES.ACTION_UPDATE_BALANCE: {
    const { inputBalance, outputBalance } = action?.payload;
    return {
      ...state,
      inputBalance,
      outputBalance,
    };
  }
  case TYPES.ACTION_FREE_CONTRIBUTE: {
    return {
      ...state,
      ...initialState,
    };
  }
  default:
    return state;
  }
};

export default contributeReducer;
