import React from 'react';
import {View} from 'react-native';
import PropTypes from 'prop-types';
import {AddBreakLine, TradeInputAmount} from '@components/core';
import withInput from '@screens/PDexV3/features/CreatePool/CreatePool.enhanceInput';
import {useSelector} from 'react-redux';
import {
  createPoolValueSelector,
  inputTokenSelector,
  outputTokenSelector,
} from '@screens/PDexV3/features/CreatePool/CreatePool.selector';
import styled from '@screens/PDexV3/features/CreatePool/CreatePool.styled';

const InputsGroup = ({ onChangeInput, onChangeOutput, onPressInputSymbol, onPressOutputSymbol }) => {
  const { inputText, outputText } = useSelector(createPoolValueSelector);
  const inputToken = useSelector(inputTokenSelector);
  const outputToken = useSelector(outputTokenSelector);
  return (
    <View style={styled.wrapInput}>
      <TradeInputAmount
        hasInfinityIcon
        canSelectSymbol
        symbol={inputToken?.symbol}
        onChangeText={onChangeInput}
        value={inputText}
        onPressSymbol={onPressInputSymbol}
      />
      <AddBreakLine />
      <TradeInputAmount
        canSelectSymbol
        symbol={outputToken?.symbol}
        onChangeText={onChangeOutput}
        value={outputText}
        onPressSymbol={onPressOutputSymbol}
      />
    </View>
  );
};

InputsGroup.propTypes = {
  onChangeInput: PropTypes.func.isRequired,
  onChangeOutput: PropTypes.func.isRequired,
  onPressInputSymbol: PropTypes.func.isRequired,
  onPressOutputSymbol: PropTypes.func.isRequired,
};

export default withInput(React.memo(InputsGroup));
