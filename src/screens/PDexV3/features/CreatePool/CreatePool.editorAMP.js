import React from 'react';
import {StyleSheet, View} from 'react-native';
import BaseTextInput from '@components/core/BaseTextInput';
import {COLORS, FONT} from '@src/styles';
import createField from '@components/core/reduxForm/fields/createField';

const styled = StyleSheet.create({
  input: {
    width: '100%',
    color: COLORS.black,
    fontSize: FONT.SIZE.large + 2,
    lineHeight: FONT.SIZE.large + 5,
    fontFamily: FONT.NAME.bold,
  },
});

const EditorAMP = React.memo((props) => {
  const { ...rest } = props || {};
  return (
    <View>
      <BaseTextInput
        style={{
          ...styled.input,
        }}
        keyboardType="decimal-pad"
        ellipsizeMode="tail"
        numberOfLines={1}
        {...rest}
      />
    </View>

  );
});

const renderCustomField = (props) => {
  const { input, onChangeTextCustom, ...rest } = props;
  const { onChange, onFocus, onBlur, ...restInput } = input;
  return <View />;
  // return (
  //   <EditorAMP
  //     {...{
  //       ...rest,
  //       ...restInput,
  //       onChangeText: (text) => {
  //         // onChange(text);
  //       },
  //     }}
  //   />
  // );
};

const RFTEditorAMP = createField({
  fieldName: 'RFTEditorAMP',
  render: renderCustomField,
});

renderCustomField.defaultProps = {};

renderCustomField.propTypes = {};

export default React.memo(RFTEditorAMP);
