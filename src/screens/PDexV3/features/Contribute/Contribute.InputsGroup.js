import React from 'react';
import {View} from 'react-native';
import PropTypes from 'prop-types';
import {AddBreakLine, TradeInputAmount} from '@components/core';
import withInput from '@screens/PDexV3/features/Contribute/Contribute.enhanceInput';
import {useSelector} from 'react-redux';
import {contributeDataSelector, contributeValueSelector} from '@screens/PDexV3/features/Contribute/Contribute.selector';
import styled from '@screens/PDexV3/features/Contribute/Contribute.styled';

const InputsGroup = ({ onChangeInput, onChangeOutput }) => {
  const { token1, token2 } = useSelector(contributeDataSelector);
  const { inputText, outputText } = useSelector(contributeValueSelector);
  return (
    <View style={styled.wrapInput}>
      <TradeInputAmount
        hasInfinityIcon
        symbol={token1 && token1?.symbol}
        onChangeText={onChangeInput}
        value={inputText}
      />
      <AddBreakLine />
      <TradeInputAmount
        hasInfinityIcon
        symbol={token2 && token2?.symbol}
        onChangeText={onChangeOutput}
        value={outputText}
      />
    </View>
  );
};

InputsGroup.propTypes = {
  onChangeInput: PropTypes.func.isRequired,
  onChangeOutput: PropTypes.func.isRequired
};

export default withInput(React.memo(InputsGroup));
