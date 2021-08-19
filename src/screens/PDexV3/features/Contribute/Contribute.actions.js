import TYPES from '@screens/PDexV3/features/Contribute/Contribute.constant';
import { ExHandler } from '@services/exception';
import {
  contributeDataSelector,
  contributePoolIDSelector
} from '@screens/PDexV3/features/Contribute/Contribute.selector';
import {calculateContributeValue, parseInputWithText} from '@screens/PDexV3/PDexV3.utils';
import Util from '@utils/Util';
import {pDexV3Selector} from '@screens/PDexV3';
import {getDefaultAccountWalletSelector} from '@src/redux/selectors/shared';
import {batch} from 'react-redux';
import { PrivacyVersion } from 'incognito-chain-web-js/build/wallet';

const actionUpdateContributePoolID = ({ poolId }) => ({
  type: TYPES.ACTION_UPDATE_POOL_ID,
  payload: poolId,
});

const actionUpdatePoolDetail = (payload) => ({
  type: TYPES.ACTION_UPDATE_POOL_DETAIL,
  payload,
});

const actionFetching = () => ({
  type: TYPES.ACTION_FETCHING,
});

const actionFetched = () => ({
  type: TYPES.ACTION_FETCHED,
});

const actionFetchFail = () => ({
  type: TYPES.ACTION_FETCH_FAIL,
});

const actionUpdateContributeValue = (payload) => ({
  type: TYPES.ACTION_UPDATE_CONTRIBUTE_VALUE,
  payload,
});

const actionUpdateBalance = (payload) => ({
  type: TYPES.ACTION_UPDATE_BALANCE,
  payload,
});

const actionFeeContribute = () => ({
  type: TYPES.ACTION_FREE_CONTRIBUTE,
});

const actionFetchingBalance = () => ({
  type: TYPES.ACTION_FETCHING_BALANCE,
});

const actionFetchedBalance = () => ({
  type: TYPES.ACTION_FETCHED_BALANCE,
});

const actionLoadingBalance = ({ tokenID1, tokenID2 }) => async (dispatch, getState) => {
  try {
    const state = getState();
    if (!tokenID1 || !tokenID1) return;
    dispatch(actionFetchingBalance());
    const accountWallet = getDefaultAccountWalletSelector(state);
    const tasks = [
      accountWallet.getBalance({ tokenID: tokenID1, version: PrivacyVersion.ver2 }),
      accountWallet.getBalance({ tokenID: tokenID2, version: PrivacyVersion.ver2 }),
    ];
    const [inputBalance, outputBalance] = await Promise.all(tasks);
    dispatch(actionUpdateBalance({ inputBalance, outputBalance }));
  } catch (error) {
    new ExHandler(error).showErrorToast();
  } finally {
    dispatch(actionFetchedBalance());
  }
};

const actionFetchData = () => async (dispatch, getState) => {
  try {
    const state = getState();
    const pdex3 = pDexV3Selector(state);
    const { isFetching } = pdex3?.contribute;
    if (isFetching) return;
    dispatch(actionFetching());
    /** mockup data, remove release */
    await Util.sleep(3000);
    const poolID = contributePoolIDSelector(state);
    const listPoolsDetail = [{
      poolId: poolID,
      token1Value: 100000,
      token2Value: 10000,
      token1Id:
        '4584d5e9b2fc0337dfb17f4b5bb025e5b82c38cfa4f54e8a3d4fcdd03954ff82',
      token2Id:
        '0000000000000000000000000000000000000000000000000000000000000004',
      share: 152323,
      volume: 132130,
      '24H': 5,
      price: 10,
      amp: 2,
      apy: 60,
      verified: true,
      priceChange: 12123,
    }];
    if (listPoolsDetail.length > 0) {
      const poolDetail = listPoolsDetail.find(pool => pool.poolId === poolID);
      if (!poolDetail) return;
      const { token1Id, token2Id } = poolDetail;
      batch(() => {
        dispatch(actionUpdatePoolDetail(poolDetail));
        dispatch(actionLoadingBalance({ tokenID1: token1Id, tokenID2: token2Id }));
      });
    }
  } catch (error) {
    dispatch(actionFetchFail());
    new ExHandler(error).showErrorToast();
  } finally {
    dispatch(actionFetched());
  }
};

const actionChangeInput = (newInput) => async (dispatch, getState) => {
  try {
    const state = getState();
    const { token1, token2, token1PoolValue, token2PoolValue, } = contributeDataSelector(state);
    const inputValue = parseInputWithText({ text: newInput, token: token1 });
    const { text: outputText, value: outputValue } = calculateContributeValue({
      inputValue,
      outputToken: token2,
      inputPool: token1PoolValue,
      outputPool: token2PoolValue,
      isInput: true
    });
    dispatch(actionUpdateContributeValue({
      inputText: newInput,
      inputValue,
      outputText,
      outputValue
    }));
  } catch (error) {
    new ExHandler(error).showErrorToast();
  }
};

const actionChangeOutput = (newOutput) => async (dispatch, getState) => {
  try {
    const state = getState();
    const { token1, token2, token1PoolValue, token2PoolValue, } = contributeDataSelector(state);
    const outputValue = parseInputWithText({ text: newOutput, token: token2 });
    const { text: inputText, value: inputValue } = calculateContributeValue({
      inputValue: outputValue,
      outputToken: token1,
      inputPool: token2PoolValue,
      outputPool: token1PoolValue,
      isInput: true
    });
    dispatch(actionUpdateContributeValue({
      inputText,
      inputValue,
      outputText: newOutput,
      outputValue,
    }));
  } catch (error) {
    new ExHandler(error).showErrorToast();
  }
};

export default ({
  actionUpdateContributePoolID,
  actionUpdatePoolDetail,
  actionFetchData,
  actionUpdateContributeValue,
  actionChangeInput,
  actionChangeOutput,
  actionLoadingBalance,
  actionFeeContribute,
});
