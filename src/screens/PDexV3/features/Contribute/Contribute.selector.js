import {createSelector} from 'reselect';
import {formatBalance, getPoolSize, parseInputWithText} from '@screens/PDexV3';
import {getExchangeRate} from '@screens/Liquidity3/Liquidity3.utils';
import helper from '@src/constants/helper';
import {getPrivacyDataByTokenID as getPrivacyDataByTokenIDSelector} from '@src/redux/selectors/selectedPrivacy';
import {getDataByShareIdSelector} from '@src/screens/PDexV3/features/Portfolio/Portfolio.selector';
import {sharedSelector} from '@src/redux/selectors';
import {formValueSelector} from 'redux-form';
import {formConfigs} from '@screens/PDexV3/features/Contribute/Contribute.constant';
import format from '@utils/format';
import {getInputAmount} from '@screens/PDexV3/features/Contribute/Contribute.utils';

export const contributeSelector = createSelector(
  (state) => state.pDexV3,
  ({ contribute }) => {
    return contribute;
  },
);
export const contributePoolIDSelector = createSelector(
  contributeSelector,
  ({ poolId }) => poolId,
);
export const contributePoolDetailSelector = createSelector(
  contributeSelector,
  ({ poolDetail }) => poolDetail,
);

export const balanceSelector = createSelector(
  contributeSelector,
  ({ inputBalance, outputBalance }) => ({
    inputBalance,
    outputBalance
  }),
);

export const contributeValueSelector = createSelector(
  contributeSelector,
  ({ inputValue, inputText, outputValue, outputText }) => ({
    inputValue,
    inputText,
    outputValue,
    outputText,
  }),
);

export const statusContributeSelector = createSelector(
  contributeSelector,
  ({ isFetching, isFetched, isFetchingBalance, isFetchedBalance }) => {
    const isLoading = (isFetching && !isFetched);
    const isError = !isFetching && !isFetched;
    return {
      isLoading,
      isError,
      isFetchingBalance,
      isFetchedBalance
    };
  },
);

export const tokenSelector = createSelector(
  contributeSelector,
  getPrivacyDataByTokenIDSelector,
  ({ inputToken, outputToken }, getPrivacyDataByTokenID) => {
    if (!inputToken || !outputToken) return {};
    const _inputToken = getPrivacyDataByTokenID(inputToken);
    const _outputToken = getPrivacyDataByTokenID(outputToken);
    return {
      inputToken: _inputToken,
      outputToken: _outputToken
    };
  },
);

export const contributeDataSelector = createSelector(
  contributePoolDetailSelector,
  getPrivacyDataByTokenIDSelector,
  getDataByShareIdSelector,
  balanceSelector,
  statusContributeSelector,
  tokenSelector,
  (
    poolDetail,
    getPrivacyDataByTokenID,
    getDataShareByPoolId,
    { inputBalance, outputBalance },
    { isFetchingBalance, isFetchedBalance },
    { inputToken, outputToken }
  ) => {
    if (!poolDetail || !inputToken || !outputToken) return {};
    const { poolId, amp, token1Value: token1PoolValue, token2Value: token2PoolValue } = poolDetail;
    const shareStr = getDataShareByPoolId(poolId)?.shareStr || '0 (0%)';
    const exchangeRateStr = getExchangeRate(inputToken, outputToken, token1PoolValue, token2PoolValue);
    const poolSize = getPoolSize(inputToken, outputToken, token1PoolValue, token2PoolValue);
    const balanceStr = formatBalance(inputToken, outputToken, inputBalance, outputBalance);
    const hookFactories = [
      {
        label: 'AMP',
        value: amp,
        info: helper.HELPER_CONSTANT.AMP
      },
      {
        label: 'Balance',
        value: balanceStr,
        loading: isFetchingBalance && !isFetchedBalance
      },
      {
        label: 'Share',
        value: shareStr,
      },
      {
        label: 'Exchange rate',
        value: exchangeRateStr,
      },
      {
        label: 'Pool size',
        value: poolSize,
      },
    ];
    return {
      ...poolDetail,
      hookFactories,
      inputToken,
      outputToken,
      token1PoolValue,
      token2PoolValue,
    };
  }
);

export const inputAmountStrSelector = createSelector(
  (state) => state,
  (state) => {
    const selector = formValueSelector(formConfigs.formName);
    return selector(state, formConfigs.inputToken) || '';
  },
);

export const outputAmountStrSelector = createSelector(
  (state) => state,
  (state) => {
    const selector = formValueSelector(formConfigs.formName);
    return selector(state, formConfigs.outputToken) || '';
  },
);

export const inputAmountSelector = createSelector(
  inputAmountStrSelector,
  sharedSelector.isGettingBalance,
  contributeDataSelector,
  (inputAmountStr, isGettingBalance, { inputToken }) => {
    let isLoading = true;
    let amountValue = 0;
    if (inputToken) {
      isLoading = isGettingBalance.includes(inputToken.tokenId);
      amountValue = parseInputWithText({ text: inputAmountStr, token: inputToken });
    }
    return {
      amountStr: inputAmountStr,
      amountValue,
      inputToken,
      isLoading
    };
  },
);

export const outputAmountSelector = createSelector(
  outputAmountStrSelector,
  sharedSelector.isGettingBalance,
  contributeDataSelector,
  (outputAmountStr, isGettingBalance, { outputToken }) => {
    let isLoading = true;
    let amountValue = 0;
    let balance = 0;
    let balanceStr = '';
    if (outputToken) {
      isLoading = isGettingBalance.includes(outputToken.tokenId);
      amountValue = parseInputWithText({ text: outputAmountStr, token: outputToken });
    }
    return {
      amountStr: outputAmountStr,
      amountValue,
      outputToken,
      isLoading
    };
  },
);

export const testInputAmountSelector = createSelector(
  (state) => state,
  sharedSelector.isGettingBalance,
  tokenSelector,
  getInputAmount
);
