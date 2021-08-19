import SelectedPrivacy from '@models/selectedPrivacy';
import {formValueSelector} from 'redux-form';
import {formConfigs} from '@screens/PDexV3/features/Contribute/Contribute.constant';
import convert from '@utils/convert';
import BigNumber from 'bignumber.js';
import format from '@utils/format';

export const getInputAmount = (
  state,
  isGettingBalance,
  tokens
) => (field) => {
  try {
    const token = tokens[field];
    if (!token || !token.tokenId) {
      return {
        amount: '',
        originalAmount: 0,
      };
    }

    const selector = formValueSelector(formConfigs.formName);

    const amountText = selector(state, field);
    let amount = convert.toNumber(amountText, true) || 0;
    const originalAmount = convert.toOriginalAmount(amount, token.pDecimals);

    return {
      tokenId: token.tokenId,
      symbol: token.symbol,
      pDecimals: token.pDecimals,
      isMainCrypto: token.isMainCrypto,

      // amount,
      // originalAmount,
      // amountText,
      //
      // availableOriginalAmount,
      // availableAmountText,
      // availableAmountNumber,

      loadingBalance: isGettingBalance.includes(token.tokenId),
      balance: token.amount,
      balanceStr: format.amountFull(token.amount, token.pDecimals, false),
    };
    // const selector = formValueSelector(field);
    // const amountText = selector(state, field);
    // let amount = convert.toNumber(amountText, true) || 0;
    // const originalAmount = convert.toOriginalAmount(amount, token.pDecimals);
  } catch (error) {
    console.log('inputAmountSelector error', error);
  }
};
