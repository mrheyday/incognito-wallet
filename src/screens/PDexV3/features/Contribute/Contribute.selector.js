import {createSelector} from 'reselect';
import {formatBalance, getPoolSize} from '@screens/PDexV3';
import {getExchangeRate} from '@screens/Liquidity3/Liquidity3.utils';
import helper from '@src/constants/helper';
import {getPrivacyDataByTokenID as getPrivacyDataByTokenIDSelector} from '@src/redux/selectors/selectedPrivacy';
import {getDataByShareIdSelector} from '@src/screens/PDexV3/features/Portfolio/Portfolio.selector';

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

export const contributeDataSelector = createSelector(
  contributePoolDetailSelector,
  getPrivacyDataByTokenIDSelector,
  getDataByShareIdSelector,
  balanceSelector,
  statusContributeSelector,
  (
    poolDetail,
    getPrivacyDataByTokenID,
    getDataShareByPoolId,
    { inputBalance, outputBalance },
    { isFetchingBalance, isFetchedBalance }) => {
    if (!poolDetail) return {};
    const {
      token1Id,
      token2Id,
      poolId,
      amp,
      token1Value: token1PoolValue,
      token2Value: token2PoolValue,
    } = poolDetail;
    const token1 = getPrivacyDataByTokenID(token1Id);
    const token2 = getPrivacyDataByTokenID(token2Id);
    const shareStr = getDataShareByPoolId(poolId)?.shareStr || '0 (0%)';
    const exchangeRateStr = getExchangeRate(token1, token2, token1PoolValue, token2PoolValue);
    const poolSize = getPoolSize(token1, token2, token1PoolValue, token2PoolValue);
    const balanceStr = formatBalance(token1, token2, inputBalance, outputBalance);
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
      token1,
      token2,
      token1PoolValue,
      token2PoolValue,
    };
  }
);
