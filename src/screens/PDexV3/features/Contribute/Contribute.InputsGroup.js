import React from 'react';
import {View} from 'react-native';
import PropTypes from 'prop-types';
import {AddBreakLine, TradeInputAmount} from '@components/core';
import withInput from '@screens/PDexV3/features/Contribute/Contribute.enhanceInput';
import {useSelector} from 'react-redux';
import {
  contributeDataSelector,
  outputAmountSelector,
  inputAmountSelector, testInputAmountSelector
} from '@screens/PDexV3/features/Contribute/Contribute.selector';
import styled from '@screens/PDexV3/features/Contribute/Contribute.styled';
import {Field} from 'redux-form';
import {formConfigs} from '@screens/PDexV3/features/Contribute/Contribute.constant';
import {validator} from '@components/core/reduxForm';

const InputsGroup = ({ onChangeInput, onChangeOutput }) => {
  const { inputToken, outputToken } = useSelector(contributeDataSelector);
  const inputAmount = useSelector(inputAmountSelector);
  const outputAmount = useSelector(outputAmountSelector);
  const test = useSelector(testInputAmountSelector)(formConfigs.inputToken);
  return (
    <View style={styled.wrapInput}>
      <Field
        component={TradeInputAmount}
        name={formConfigs.inputToken}
        hasInfinityIcon
        symbol={inputToken && inputToken?.symbol}
        validate={[
          ...validator.combinedAmount,
        ]}
        onChangeText={onChangeInput}
        // editableInput={inputAmount.isLoading}
        loadingBalance={inputAmount.isLoading}
      />
      <AddBreakLine />
      <Field
        component={TradeInputAmount}
        name={formConfigs.outputToken} //
        hasInfinityIcon
        symbol={outputToken && outputToken?.symbol}
        validate={[
          ...validator.combinedAmount,
        ]}
        onChangeText={onChangeOutput}
        // editableInput={outputAmount.isLoading}
        loadingBalance={outputAmount.isLoading}
      />
    </View>
  );
};

InputsGroup.propTypes = {
  onChangeInput: PropTypes.func.isRequired,
  onChangeOutput: PropTypes.func.isRequired
};

export default withInput(React.memo(InputsGroup));
