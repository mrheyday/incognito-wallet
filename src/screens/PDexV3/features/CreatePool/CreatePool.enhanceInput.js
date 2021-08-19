import React from 'react';
import ErrorBoundary from '@src/components/ErrorBoundary';
import {batch, useDispatch, useSelector} from 'react-redux';
import {createPoolActions} from '@screens/PDexV3/features/CreatePool';
import {
  inputTokensListSelector,
  outputTokensListSelector
} from '@screens/PDexV3/features/CreatePool/CreatePool.selector';
import {useNavigation} from 'react-navigation-hooks/src/Hooks';
import routeNames from '@routers/routeNames';

const enhance = WrappedComp => props => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const outputList = useSelector(outputTokensListSelector);
  const inputList = useSelector(inputTokensListSelector);
  const onChangeInput = (newText) => dispatch(createPoolActions.actionChangeInput(newText));
  const onChangeOutput = (newText) => dispatch(createPoolActions.actionChangeOutput(newText));
  const onSelectInputToken = (tokenID) => {
    batch(() => {
      navigation.navigate(routeNames.CreatePool);
      dispatch(createPoolActions.actionChangeInputTokenIDStr(tokenID));
    });
  };
  const onSelectOutputToken = (tokenID) => {
    batch(() => {
      navigation.navigate(routeNames.CreatePool);
      dispatch(createPoolActions.actionChangeOutputTokenIDStr(tokenID));
    });
  };
  const onPressInputSymbol = () => navigation.navigate(routeNames.SelectTokenTrade, { data: inputList, onSelectToken: onSelectInputToken });
  const onPressOutputSymbol = () => navigation.navigate(routeNames.SelectTokenTrade, { data: outputList, onSelectToken: onSelectOutputToken });
  return (
    <ErrorBoundary>
      <WrappedComp
        {...{
          ...props,
          onChangeInput,
          onChangeOutput,
          onPressInputSymbol,
          onPressOutputSymbol
        }}
      />
    </ErrorBoundary>
  );
};

export default enhance;
