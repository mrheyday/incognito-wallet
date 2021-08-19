import {createSelector} from 'reselect';
import {getPrivacyDataByTokenID as getPrivacyDataByTokenIDSelector} from '@src/redux/selectors/selectedPrivacy';
import { allTokensIDsSelector } from '@src/redux/selectors/token';
import {PRV_ID} from '@src/constants/common';

const createPoolSelector = createSelector(
  (state) => state.pDexV3,
  ({ createPool }) => createPool
);

export const createPoolValueSelector = createSelector(
  createPoolSelector,
  (createPool) => {
    const { inputText, inputValue, outputText, outputValue } = createPool;
    return {
      inputText,
      inputValue,
      outputText,
      outputValue
    };
  }
);

export const inputTokenSelector = createSelector(
  createPoolSelector,
  getPrivacyDataByTokenIDSelector,
  (createPool, getPrivacyDataByTokenID) => {
    let { inputTokenID }  = createPool;
    if (!inputTokenID) inputTokenID = PRV_ID;
    return getPrivacyDataByTokenID(inputTokenID);
  }
);

export const outputTokenSelector = createSelector(
  createPoolSelector,
  getPrivacyDataByTokenIDSelector,
  allTokensIDsSelector,
  (createPool, getPrivacyDataByTokenID, allTokenIDs) => {
    let { outputTokenID }  = createPool;
    if (!outputTokenID) outputTokenID = allTokenIDs[0] !== PRV_ID ? allTokenIDs[0] : allTokenIDs[1];
    return getPrivacyDataByTokenID(outputTokenID);
  }
);

export const createPoolDataSelector = createSelector(
  createPoolValueSelector,
  (data) => {
    return {
      ...data,
    };
  }
);

export const inputTokensListSelector = createSelector(
  inputTokenSelector,
  allTokensIDsSelector,
  getPrivacyDataByTokenIDSelector,
  (inputToken, tokenIDs, getPrivacyDataByTokenID) => {
    if (!tokenIDs) return [];
    return tokenIDs.filter((tokenID) => (tokenID !== inputToken?.tokenId && tokenID)).map(tokenID => getPrivacyDataByTokenID(tokenID));
  }
);

export const outputTokensListSelector = createSelector(
  outputTokenSelector,
  allTokensIDsSelector,
  getPrivacyDataByTokenIDSelector,
  (inputToken, tokenIDs, getPrivacyDataByTokenID) => {
    if (!tokenIDs) return [];
    return tokenIDs.filter((tokenID) => (tokenID !== inputToken?.tokenId)).map(tokenID => getPrivacyDataByTokenID(tokenID));
  }
);
