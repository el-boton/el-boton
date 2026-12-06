import React from 'react';
import { Input, styled, GetProps } from 'tamagui';

const BaseInput = styled(Input, {
  backgroundColor: '$bgInput',
  borderColor: '$borderStrong',
  borderWidth: 2,
  borderRadius: '$4',
  height: 56,
  color: '$textPrimary',
  paddingHorizontal: '$4',

  focusStyle: {
    borderColor: '$ink',
    backgroundColor: '$bgInput',
  },
});

type BaseProps = GetProps<typeof BaseInput>;

type StyledInputProps = Omit<BaseProps, 'onChangeText'> & {
  onChangeText?: (text: string) => void;
};

export function StyledInput({ onChangeText, ...props }: StyledInputProps) {
  return <BaseInput {...props} onChangeText={onChangeText as any} />;
}
